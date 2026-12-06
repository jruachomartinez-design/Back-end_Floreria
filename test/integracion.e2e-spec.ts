import {
  createTestApp,
  crearAdmin,
  crearDireccion,
  crearProducto,
  datosPedido,
  PASSWORD,
  registrarCliente,
  resetDatabase,
  TestContext,
} from './support/app';

/**
 * Pruebas de integración: la API completa (controladores, servicios, guards,
 * validación) contra una base PostgreSQL real con las migraciones aplicadas.
 * IDs PI-xx en el plan de pruebas del README (Unidad 4).
 */
describe('Integración API + base de datos', () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createTestApp();
  });
  beforeEach(async () => {
    await resetDatabase(ctx.db);
    ctx.mails.length = 0;
  });
  afterAll(async () => {
    await ctx.app.close();
  });

  it('PI-01 el servicio y la base de datos responden en /health', async () => {
    const res = await ctx.http.get('/health').expect(200);
    expect(res.body).toMatchObject({ status: 'ok', database: 'up' });
  });

  describe('Cuenta de usuario', () => {
    it('PI-02 registro, inicio de sesión y consulta del perfil', async () => {
      const cliente = await registrarCliente(ctx, { phone: '8711234567' });

      const login = await ctx.http
        .post('/auth/login')
        .send({ email: cliente.email.toUpperCase(), password: PASSWORD })
        .expect(200);
      expect(login.body.user).toMatchObject({
        email: cliente.email,
        role: 'customer',
      });

      const me = await ctx.http.get('/auth/me').set(cliente.auth).expect(200);
      expect(me.body).toMatchObject({ id: cliente.id, phone: '8711234567' });
      expect(me.body).not.toHaveProperty('password_hash');

      const [fila] = await ctx.db.query(
        'SELECT password_hash FROM users WHERE id = $1',
        [cliente.id],
      );
      expect(fila.password_hash).toMatch(/^\$2[aby]\$12\$/);
    });

    it('PI-03 un correo ya registrado responde 409', async () => {
      const cliente = await registrarCliente(ctx);
      await ctx.http
        .post('/auth/signup')
        .send({
          first_name: 'Otra',
          last_name: 'Persona',
          email: cliente.email,
          password: PASSWORD,
        })
        .expect(409);
    });

    it('PI-04 editar el perfil exige la contraseña actual y se guarda en la base', async () => {
      const cliente = await registrarCliente(ctx);

      await ctx.http
        .patch('/auth/me')
        .set(cliente.auth)
        .send({ first_name: 'Ana María', current_password: 'Incorrecta1' })
        .expect(401);

      await ctx.http
        .patch('/auth/me')
        .set(cliente.auth)
        .send({
          first_name: 'Ana María',
          phone: '871 555-1234',
          current_password: PASSWORD,
        })
        .expect(200);

      const [fila] = await ctx.db.query(
        'SELECT first_name, phone FROM users WHERE id = $1',
        [cliente.id],
      );
      expect(fila).toEqual({ first_name: 'Ana María', phone: '8715551234' });
    });
  });

  describe('Catálogo', () => {
    it('PI-05 el admin publica un producto y el público lo encuentra con la búsqueda', async () => {
      const admin = await crearAdmin(ctx);
      const producto = await crearProducto(ctx, admin, {
        name: 'Girasoles de campo',
      });
      await crearProducto(ctx, admin, { name: 'Orquídea blanca' });

      const lista = await ctx.http.get('/products').expect(200);
      expect(lista.body.map((p: { id: number }) => p.id)).toContain(
        producto.id,
      );

      const busqueda = await ctx.http
        .get('/products')
        .query({ search: 'GIRASOL' })
        .expect(200);
      expect(busqueda.body).toHaveLength(1);
      expect(busqueda.body[0].id).toBe(producto.id);

      await ctx.http.get(`/products/${producto.id}`).expect(200);
    });

    it('PI-06 eliminar oculta el producto (borrado lógico) y restaurarlo lo vuelve a mostrar', async () => {
      const admin = await crearAdmin(ctx);
      const producto = await crearProducto(ctx, admin);

      await ctx.http
        .delete(`/products/${producto.id}`)
        .set(admin.auth)
        .expect(204);
      await ctx.http.get(`/products/${producto.id}`).expect(404);
      const [fila] = await ctx.db.query(
        'SELECT is_active FROM products WHERE id = $1',
        [producto.id],
      );
      expect(fila.is_active).toBe(false);

      await ctx.http
        .patch(`/products/${producto.id}/availability`)
        .set(admin.auth)
        .send({ is_active: true })
        .expect(200);
      await ctx.http.get(`/products/${producto.id}`).expect(200);
    });

    it('PI-07 no se puede borrar una categoría con productos (409)', async () => {
      const admin = await crearAdmin(ctx);
      const producto = await crearProducto(ctx, admin);
      await ctx.http
        .delete(`/categories/${producto.categoryId}`)
        .set(admin.auth)
        .expect(409);
    });
  });

  describe('Compra', () => {
    it('PI-08 flujo completo: pedido, renglones, stock, correo, pago y entrega', async () => {
      const admin = await crearAdmin(ctx);
      const producto = await crearProducto(ctx, admin, {
        price: 499,
        stock: 10,
      });
      const cliente = await registrarCliente(ctx);
      const customerAddressId = await crearDireccion(ctx, cliente);

      // 1. El pedido nace apartado y a nombre del usuario del token.
      const pedido = await ctx.http
        .post('/orders')
        .set(cliente.auth)
        .send(datosPedido(customerAddressId))
        .expect(201);
      expect(pedido.body).toMatchObject({
        status: 'reserved',
        userId: cliente.id,
      });

      // 2. El precio lo fija el servidor aunque el cliente envíe otro, y se descuenta el stock.
      const renglon = await ctx.http
        .post('/order-items')
        .set(cliente.auth)
        .send({
          orderId: pedido.body.id,
          productId: producto.id,
          quantity: 2,
          unit_price: 1,
        })
        .expect(201);
      expect(Number(renglon.body.unit_price)).toBe(499);
      const [stock] = await ctx.db.query(
        'SELECT stock FROM products WHERE id = $1',
        [producto.id],
      );
      expect(stock.stock).toBe(8);

      // 3. Correo de confirmación al cliente y aviso al administrador.
      await ctx.http
        .post(`/orders/${pedido.body.id}/confirmation`)
        .set(cliente.auth)
        .expect(200);
      expect(ctx.mails.map((m) => m.to)).toEqual(
        expect.arrayContaining([cliente.email, admin.email]),
      );
      expect(ctx.mails.find((m) => m.to === cliente.email)?.text).toContain(
        `#${pedido.body.id}`,
      );

      const avisos = await ctx.http
        .get('/orders/notifications')
        .set(admin.auth)
        .expect(200);
      expect(avisos.body.pending_count).toBe(1);

      // 4. Pago con tarjeta: el monto lo calcula el servidor (2 × 499 + 120 de envío).
      const intento = await ctx.http
        .post('/payments/intent')
        .set(cliente.auth)
        .send({ orderId: pedido.body.id, delivery_type: 'domicilio' })
        .expect(201);
      expect(intento.body.amount).toBe(111800);
      const paymentIntentId = ctx.stripe.pay(intento.body.client_secret);
      await ctx.http
        .post('/payments/confirm')
        .set(cliente.auth)
        .send({ payment_intent_id: paymentIntentId })
        .expect(200);

      // 5. El admin marca el pedido como entregado y el cliente lo ve en su historial.
      await ctx.http
        .patch(`/orders/${pedido.body.id}`)
        .set(admin.auth)
        .send({ status: 'fulfilled' })
        .expect(200);
      const historial = await ctx.http
        .get('/orders')
        .set(cliente.auth)
        .expect(200);
      expect(historial.body).toHaveLength(1);
      expect(historial.body[0]).toMatchObject({
        id: pedido.body.id,
        status: 'fulfilled',
      });
    });

    it('PI-09 no se vende más de lo que hay en stock', async () => {
      const admin = await crearAdmin(ctx);
      const producto = await crearProducto(ctx, admin, { stock: 1 });
      const cliente = await registrarCliente(ctx);
      const pedido = await ctx.http
        .post('/orders')
        .set(cliente.auth)
        .send(datosPedido(await crearDireccion(ctx, cliente)))
        .expect(201);

      await ctx.http
        .post('/order-items')
        .set(cliente.auth)
        .send({ orderId: pedido.body.id, productId: producto.id, quantity: 2 })
        .expect(400);
      const [stock] = await ctx.db.query(
        'SELECT stock FROM products WHERE id = $1',
        [producto.id],
      );
      expect(stock.stock).toBe(1);
    });

    it('PI-10 un pago no completado deja el pedido apartado', async () => {
      const admin = await crearAdmin(ctx);
      const producto = await crearProducto(ctx, admin);
      const cliente = await registrarCliente(ctx);
      const pedido = await ctx.http
        .post('/orders')
        .set(cliente.auth)
        .send(datosPedido(await crearDireccion(ctx, cliente)))
        .expect(201);
      await ctx.http
        .post('/order-items')
        .set(cliente.auth)
        .send({ orderId: pedido.body.id, productId: producto.id, quantity: 1 })
        .expect(201);

      const intento = await ctx.http
        .post('/payments/intent')
        .set(cliente.auth)
        .send({ orderId: pedido.body.id, delivery_type: 'recoger' })
        .expect(201);
      await ctx.http
        .post('/payments/confirm')
        .set(cliente.auth)
        .send({
          payment_intent_id: intento.body.client_secret.split('_secret_')[0],
        })
        .expect(400);

      const [fila] = await ctx.db.query(
        'SELECT status FROM orders WHERE id = $1',
        [pedido.body.id],
      );
      expect(fila.status).toBe('reserved');
    });
  });

  it('PI-11 favoritos: agregar, listar y quitar', async () => {
    const admin = await crearAdmin(ctx);
    const producto = await crearProducto(ctx, admin);
    const cliente = await registrarCliente(ctx);

    const favorito = await ctx.http
      .post('/product-favorites')
      .set(cliente.auth)
      .send({ productId: producto.id })
      .expect(201);
    const lista = await ctx.http
      .get('/product-favorites')
      .set(cliente.auth)
      .expect(200);
    expect(lista.body).toHaveLength(1);

    await ctx.http
      .delete(`/product-favorites/${favorito.body.id}`)
      .set(cliente.auth)
      .expect(204);
    const vacia = await ctx.http
      .get('/product-favorites')
      .set(cliente.auth)
      .expect(200);
    expect(vacia.body).toHaveLength(0);
  });
});
