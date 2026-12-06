import { JwtService } from '@nestjs/jwt';
import {
  createTestApp,
  crearAdmin,
  crearDireccion,
  crearProducto,
  Cuenta,
  datosPedido,
  PASSWORD,
  registrarCliente,
  resetDatabase,
  TestContext,
} from './support/app';

/**
 * Pruebas de seguridad (OWASP Top 10 2021) contra la API real.
 * IDs PS-xx en el plan de pruebas del README (Unidad 4).
 */
describe('Seguridad', () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createTestApp();
  });
  beforeEach(async () => {
    await resetDatabase(ctx.db);
  });
  afterAll(async () => {
    await ctx.app.close();
  });

  describe('Autenticación y manejo de tokens (A07)', () => {
    const rutasProtegidas: [string, string][] = [
      ['get', '/auth/me'],
      ['get', '/auth/sessions'],
      ['get', '/orders'],
      ['post', '/orders'],
      ['get', '/order-items'],
      ['get', '/product-favorites'],
      ['get', '/customer-addresses'],
      ['post', '/addresses'],
      ['post', '/payments/intent'],
      ['post', '/products'],
      ['get', '/users'],
      ['get', '/roles'],
    ];

    it.each(rutasProtegidas)(
      'PS-01 %s %s sin token responde 401',
      async (metodo, ruta) => {
        await (ctx.http as any)[metodo](ruta).expect(401);
      },
    );

    it('PS-02 un token con la firma alterada se rechaza', async () => {
      const cliente = await registrarCliente(ctx);
      const alterado =
        cliente.token.slice(0, -2) +
        (cliente.token.endsWith('aa') ? 'bb' : 'aa');
      await ctx.http
        .get('/auth/me')
        .set('Authorization', `Bearer ${alterado}`)
        .expect(401);
    });

    it('PS-03 un token firmado con otro secreto, vencido o sin algoritmo se rechaza', async () => {
      const cliente = await registrarCliente(ctx);
      const jwt = new JwtService();
      const base = { sub: cliente.id, role: 'admin', sid: 1 };

      const otroSecreto = jwt.sign(base, {
        secret: 'secreto-del-atacante-0123456789-abcdef',
      });
      const vencido = jwt.sign(
        { ...base, exp: Math.floor(Date.now() / 1000) - 60 },
        { secret: process.env.JWT_SECRET },
      );
      const sinFirma =
        Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString(
          'base64url',
        ) +
        '.' +
        Buffer.from(JSON.stringify(base)).toString('base64url') +
        '.';

      for (const token of [otroSecreto, vencido, sinFirma]) {
        await ctx.http
          .get('/users')
          .set('Authorization', `Bearer ${token}`)
          .expect(401);
      }
    });

    it('PS-04 el mensaje de error no revela si el correo existe', async () => {
      const cliente = await registrarCliente(ctx);
      const malPassword = await ctx.http
        .post('/auth/login')
        .send({ email: cliente.email, password: 'Incorrecta1' })
        .expect(401);
      const noExiste = await ctx.http
        .post('/auth/login')
        .send({ email: 'nadie@prueba.mx', password: 'Incorrecta1' })
        .expect(401);
      expect(malPassword.body.message).toBe(noExiste.body.message);

      const recuperarExiste = await ctx.http
        .post('/auth/password/forgot')
        .send({ email: cliente.email })
        .expect(200);
      const recuperarNoExiste = await ctx.http
        .post('/auth/password/forgot')
        .send({ email: 'nadie@prueba.mx' })
        .expect(200);
      expect(recuperarExiste.body).toEqual(recuperarNoExiste.body);
    });

    it('PS-05 se rechazan contraseñas débiles', async () => {
      for (const password of [
        'corta1A',
        'sinnumeros',
        'SINMINUSCULA1'.toLowerCase(),
        '12345678',
      ]) {
        await ctx.http
          .post('/auth/signup')
          .send({
            first_name: 'A',
            last_name: 'B',
            email: 'debil@prueba.mx',
            password,
          })
          .expect(400);
      }
    });

    it('PS-06 después de 5 intentos de login por minuto responde 429', async () => {
      process.env.DISABLE_THROTTLE = 'false';
      try {
        const intentos: number[] = [];
        for (let i = 0; i < 6; i++) {
          const res = await ctx.http
            .post('/auth/login')
            .send({ email: 'fuerza@bruta.mx', password: 'Intento123' });
          intentos.push(res.status);
        }
        expect(intentos.slice(0, 5)).toEqual([401, 401, 401, 401, 401]);
        expect(intentos[5]).toBe(429);
      } finally {
        process.env.DISABLE_THROTTLE = 'true';
      }
    });
  });

  describe('Autorización y control de acceso (A01)', () => {
    const rutasAdmin: [string, string][] = [
      ['get', '/users'],
      ['post', '/users'],
      ['get', '/roles'],
      ['post', '/products'],
      ['post', '/categories'],
      ['get', '/addresses'],
      ['get', '/orders/notifications'],
      ['patch', '/orders/1'],
      ['delete', '/products/1'],
    ];

    it.each(rutasAdmin)(
      'PS-07 un cliente en %s %s responde 403',
      async (metodo, ruta) => {
        const cliente = await registrarCliente(ctx);
        await (ctx.http as any)
          [metodo](ruta)
          .set(cliente.auth)
          .send({})
          .expect(403);
      },
    );

    describe('PS-08 un cliente no puede ver ni modificar recursos de otro (IDOR)', () => {
      let duena: Cuenta;
      let intruso: Cuenta;
      let pedidoId: number;
      let favoritoId: number;
      let direccionId: number;

      beforeEach(async () => {
        const admin = await crearAdmin(ctx);
        const producto = await crearProducto(ctx, admin);
        duena = await registrarCliente(ctx);
        intruso = await registrarCliente(ctx);
        direccionId = await crearDireccion(ctx, duena);
        const pedido = await ctx.http
          .post('/orders')
          .set(duena.auth)
          .send(datosPedido(direccionId))
          .expect(201);
        pedidoId = pedido.body.id;
        await ctx.http
          .post('/order-items')
          .set(duena.auth)
          .send({ orderId: pedidoId, productId: producto.id, quantity: 1 })
          .expect(201);
        const favorito = await ctx.http
          .post('/product-favorites')
          .set(duena.auth)
          .send({ productId: producto.id })
          .expect(201);
        favoritoId = favorito.body.id;
      });

      it('pedido ajeno: 404 al consultarlo, confirmarlo o pagarlo', async () => {
        await ctx.http.get(`/orders/${pedidoId}`).set(intruso.auth).expect(404);
        await ctx.http
          .post(`/orders/${pedidoId}/confirmation`)
          .set(intruso.auth)
          .expect(404);
        await ctx.http
          .post('/payments/intent')
          .set(intruso.auth)
          .send({ orderId: pedidoId, delivery_type: 'recoger' })
          .expect(404);
        const lista = await ctx.http
          .get('/orders')
          .set(intruso.auth)
          .expect(200);
        expect(lista.body).toHaveLength(0);
      });

      it('favorito y dirección ajenos: 404 al consultarlos o borrarlos', async () => {
        await ctx.http
          .get(`/product-favorites/${favoritoId}`)
          .set(intruso.auth)
          .expect(404);
        await ctx.http
          .delete(`/product-favorites/${favoritoId}`)
          .set(intruso.auth)
          .expect(404);
        await ctx.http
          .get(`/customer-addresses/${direccionId}`)
          .set(intruso.auth)
          .expect(404);
        await ctx.http
          .delete(`/customer-addresses/${direccionId}`)
          .set(intruso.auth)
          .expect(404);
      });

      it('no puede agregar productos al pedido de otro cliente', async () => {
        await ctx.http
          .post('/order-items')
          .set(intruso.auth)
          .send({ orderId: pedidoId, productId: 1, quantity: 1 })
          .expect(404);
      });
    });

    it('PS-09 asignación masiva: el cliente no puede elegir su rol, su dueño, precios ni estados', async () => {
      const admin = await crearAdmin(ctx);
      const producto = await crearProducto(ctx, admin, { price: 499 });

      const signup = await ctx.http
        .post('/auth/signup')
        .send({
          first_name: 'Eva',
          last_name: 'Pérez',
          email: 'eva@prueba.mx',
          password: PASSWORD,
          role: 'admin',
          roleId: 1,
        })
        .expect(201);
      expect(signup.body.user.role).toBe('customer');
      const eva = { Authorization: `Bearer ${signup.body.access_token}` };
      await ctx.http.get('/users').set(eva).expect(403);

      const otro = await registrarCliente(ctx);
      const direccion = await crearDireccion(ctx, {
        ...otro,
        auth: eva,
      });
      await ctx.http
        .post('/orders')
        .set(eva)
        .send({ ...datosPedido(direccion), status: 'paid' })
        .expect(400);
      const pedido = await ctx.http
        .post('/orders')
        .set(eva)
        .send({ ...datosPedido(direccion), userId: otro.id })
        .expect(201);
      expect(pedido.body.userId).toBe(signup.body.user.id);

      const renglon = await ctx.http
        .post('/order-items')
        .set(eva)
        .send({
          orderId: pedido.body.id,
          productId: producto.id,
          quantity: 1,
          unit_price: 0.01,
        })
        .expect(201);
      expect(Number(renglon.body.unit_price)).toBe(499);
    });

    it('PS-10 las respuestas nunca incluyen hashes ni secretos', async () => {
      const admin = await crearAdmin(ctx);
      await registrarCliente(ctx);
      const usuarios = await ctx.http.get('/users').set(admin.auth).expect(200);
      const texto = JSON.stringify(usuarios.body);
      for (const campo of [
        'password_hash',
        'mfa_secret',
        'security_answer_hash',
        'password_reset_token_hash',
        'refresh_token_hash',
      ]) {
        expect(texto).not.toContain(campo);
      }
    });
  });

  describe('Inyección y XSS (A03)', () => {
    it('PS-11 inyección SQL y comodines en la búsqueda no alteran la consulta', async () => {
      const admin = await crearAdmin(ctx);
      await crearProducto(ctx, admin, { name: 'Tulipanes' });

      for (const q of [
        "' OR '1'='1",
        "'; DROP TABLE products; --",
        '%',
        '_ulipanes',
      ]) {
        const res = await ctx.http
          .get('/products')
          .query({ search: q })
          .expect(200);
        expect(res.body).toHaveLength(0);
      }
      const [{ count }] = await ctx.db.query(
        'SELECT count(*)::int AS count FROM products',
      );
      expect(count).toBe(1);
    });

    it('PS-12 inyección en login y parámetros numéricos se rechaza por validación', async () => {
      await ctx.http
        .post('/auth/login')
        .send({ email: "' OR 1=1 --", password: 'x' })
        .expect(400);
      await ctx.http
        .post('/auth/login')
        .send({ email: { $ne: null }, password: { $ne: null } })
        .expect(400);
      await ctx.http.get('/products/1 OR 1=1').expect(400);
      await ctx.http
        .get('/products')
        .query({ minPrice: '1; DROP TABLE users' })
        .expect(400);
    });

    it('PS-13 XSS: el contenido se guarda como texto y se responde como JSON', async () => {
      const carga = '<script>alert("xss")</script>';
      const res = await ctx.http
        .post('/auth/signup')
        .send({
          first_name: carga,
          last_name: 'B',
          email: 'xss@prueba.mx',
          password: PASSWORD,
        })
        .expect(201);
      expect(res.headers['content-type']).toMatch(/^application\/json/);
      expect(res.body.user.first_name).toBe(carga);
      // Vue escapa el texto al mostrarlo; además la CSP bloquea scripts en línea.
      expect(res.headers['content-security-policy']).toContain(
        "script-src 'self'",
      );
    });
  });

  describe('Configuración y CSRF (A05)', () => {
    it('PS-14 cabeceras de seguridad de helmet presentes', async () => {
      const res = await ctx.http.get('/products').expect(200);
      expect(res.headers['x-content-type-options']).toBe('nosniff');
      expect(res.headers['x-frame-options']).toBe('SAMEORIGIN');
      expect(res.headers['strict-transport-security']).toContain('max-age=');
      expect(res.headers['content-security-policy']).toBeDefined();
      expect(res.headers['x-powered-by']).toBeUndefined();
    });

    it('PS-15 CORS solo autoriza al frontend configurado', async () => {
      const permitido = await ctx.http
        .get('/products')
        .set('Origin', 'http://localhost:5173')
        .expect(200);
      expect(permitido.headers['access-control-allow-origin']).toBe(
        'http://localhost:5173',
      );

      const ajeno = await ctx.http
        .options('/auth/login')
        .set('Origin', 'https://sitio-malicioso.com')
        .set('Access-Control-Request-Method', 'POST');
      expect(ajeno.headers['access-control-allow-origin']).toBeUndefined();
    });

    it('PS-16 CSRF: la API no usa cookies, la sesión viaja en la cabecera Authorization', async () => {
      const res = await ctx.http
        .post('/auth/signup')
        .send({
          first_name: 'C',
          last_name: 'D',
          email: 'csrf@prueba.mx',
          password: PASSWORD,
        })
        .expect(201);
      expect(res.headers['set-cookie']).toBeUndefined();
      // Sin la cabecera, una petición "de otro sitio" no está autenticada.
      await ctx.http
        .post('/orders')
        .set('Origin', 'https://sitio-malicioso.com')
        .send({})
        .expect(401);
    });
  });
});
