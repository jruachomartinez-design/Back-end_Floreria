import {
  codigoMfa,
  createTestApp,
  PASSWORD,
  registrarCliente,
  resetDatabase,
  TestContext,
} from './support/app';

/**
 * Flujos de autenticación de punta a punta contra la API y la base real:
 * MFA, multisesión, cierre de sesión, renovación de tokens y recuperación de
 * contraseña. IDs PA-xx en el plan de pruebas del README (Unidad 4).
 */
describe('Autenticación', () => {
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

  const login = (email: string, password = PASSWORD) =>
    ctx.http.post('/auth/login').send({ email, password });

  describe('MFA (TOTP)', () => {
    it('PA-01 activar MFA y después iniciar sesión con contraseña + código', async () => {
      const cliente = await registrarCliente(ctx);

      const setup = await ctx.http
        .post('/auth/mfa/setup')
        .set(cliente.auth)
        .expect(200);
      expect(setup.body.qr_code).toMatch(/^data:image\/png;base64,/);
      const secret: string = setup.body.secret;

      await ctx.http
        .post('/auth/mfa/enable')
        .set(cliente.auth)
        .send({ code: '000000' })
        .expect(400);
      await ctx.http
        .post('/auth/mfa/enable')
        .set(cliente.auth)
        .send({ code: codigoMfa(secret) })
        .expect(200);

      // Con MFA, la contraseña sola ya no entrega tokens.
      const paso1 = await login(cliente.email).expect(200);
      expect(paso1.body).toEqual({
        mfa_required: true,
        mfa_token: expect.any(String),
      });

      // El token intermedio no sirve como token de acceso.
      await ctx.http
        .get('/auth/me')
        .set('Authorization', `Bearer ${paso1.body.mfa_token}`)
        .expect(401);

      await ctx.http
        .post('/auth/mfa/verify')
        .send({ mfa_token: paso1.body.mfa_token, code: '123456' })
        .expect(401);
      const paso2 = await ctx.http
        .post('/auth/mfa/verify')
        .send({ mfa_token: paso1.body.mfa_token, code: codigoMfa(secret) })
        .expect(200);
      expect(paso2.body.access_token).toEqual(expect.any(String));

      // El secreto se guarda cifrado, no en claro.
      const [fila] = await ctx.db.query(
        'SELECT mfa_secret FROM users WHERE id = $1',
        [cliente.id],
      );
      expect(fila.mfa_secret).not.toContain(secret);
    });

    it('PA-02 desactivar MFA exige un código vigente', async () => {
      const cliente = await registrarCliente(ctx);
      const setup = await ctx.http
        .post('/auth/mfa/setup')
        .set(cliente.auth)
        .expect(200);
      await ctx.http
        .post('/auth/mfa/enable')
        .set(cliente.auth)
        .send({ code: codigoMfa(setup.body.secret) })
        .expect(200);

      await ctx.http
        .post('/auth/mfa/disable')
        .set(cliente.auth)
        .send({ code: '000000' })
        .expect(400);
      await ctx.http
        .post('/auth/mfa/disable')
        .set(cliente.auth)
        .send({ code: codigoMfa(setup.body.secret) })
        .expect(200);
      const res = await login(cliente.email).expect(200);
      expect(res.body.access_token).toEqual(expect.any(String));
    });
  });

  describe('Multisesión', () => {
    it('PA-03 listar sesiones y cerrar la de otro dispositivo de inmediato', async () => {
      const cliente = await registrarCliente(ctx); // sesión A (registro)
      const b = await login(cliente.email)
        .set('User-Agent', 'Celular de prueba')
        .expect(200);
      const authB = { Authorization: `Bearer ${b.body.access_token}` };

      const sesiones = await ctx.http
        .get('/auth/sessions')
        .set(cliente.auth)
        .expect(200);
      expect(sesiones.body).toHaveLength(2);
      const otra = sesiones.body.find((s: { current: boolean }) => !s.current);
      expect(otra.user_agent).toBe('Celular de prueba');

      await ctx.http
        .delete(`/auth/sessions/${otra.id}`)
        .set(cliente.auth)
        .expect(200);
      // El access token de B todavía no vence, pero la sesión ya no existe.
      await ctx.http.get('/auth/me').set(authB).expect(401);
      await ctx.http.get('/auth/me').set(cliente.auth).expect(200);
    });

    it('PA-04 cerrar todas las demás sesiones conserva la actual', async () => {
      const cliente = await registrarCliente(ctx);
      await login(cliente.email).expect(200);
      await login(cliente.email).expect(200);

      const res = await ctx.http
        .delete('/auth/sessions')
        .set(cliente.auth)
        .expect(200);
      expect(res.body.revoked).toBe(2);
      const sesiones = await ctx.http
        .get('/auth/sessions')
        .set(cliente.auth)
        .expect(200);
      expect(sesiones.body).toHaveLength(1);
    });

    it('PA-05 cerrar sesión revoca el token en el servidor', async () => {
      const cliente = await registrarCliente(ctx);
      await ctx.http.post('/auth/logout').set(cliente.auth).expect(200);
      await ctx.http.get('/auth/me').set(cliente.auth).expect(401);
      await ctx.http
        .post('/auth/refresh')
        .send({ refresh_token: cliente.refresh })
        .expect(401);
    });

    it('PA-06 el refresh token rota y reutilizar uno viejo revoca la sesión', async () => {
      const cliente = await registrarCliente(ctx);

      const nuevo = await ctx.http
        .post('/auth/refresh')
        .send({ refresh_token: cliente.refresh })
        .expect(200);
      expect(nuevo.body.refresh_token).not.toBe(cliente.refresh);

      // Alguien usa el refresh token anterior (posible robo): se revoca la sesión.
      await ctx.http
        .post('/auth/refresh')
        .send({ refresh_token: cliente.refresh })
        .expect(401);
      await ctx.http
        .post('/auth/refresh')
        .send({ refresh_token: nuevo.body.refresh_token })
        .expect(401);
    });
  });

  describe('Recuperación de contraseña', () => {
    it('PA-07 por correo: enlace de un solo uso que cierra todas las sesiones', async () => {
      const cliente = await registrarCliente(ctx);

      await ctx.http
        .post('/auth/password/forgot')
        .send({ email: cliente.email })
        .expect(200);
      const correo = ctx.mails.find((m) => m.to === cliente.email)!;
      const token = /token=([a-f0-9]{64})/.exec(correo.text)![1];

      await ctx.http
        .post('/auth/password/reset')
        .send({ email: cliente.email, token, new_password: 'NuevaClave9' })
        .expect(200);

      await ctx.http.get('/auth/me').set(cliente.auth).expect(401);
      await login(cliente.email).expect(401);
      await login(cliente.email, 'NuevaClave9').expect(200);

      // El mismo enlace no sirve dos veces.
      await ctx.http
        .post('/auth/password/reset')
        .send({ email: cliente.email, token, new_password: 'OtraClave10' })
        .expect(400);
    });

    it('PA-08 un enlace vencido se rechaza', async () => {
      const cliente = await registrarCliente(ctx);
      await ctx.http
        .post('/auth/password/forgot')
        .send({ email: cliente.email })
        .expect(200);
      const token = /token=([a-f0-9]{64})/.exec(ctx.mails[0].text)![1];
      await ctx.db.query(
        `UPDATE users SET password_reset_expires_at = now() - interval '1 minute' WHERE id = $1`,
        [cliente.id],
      );
      await ctx.http
        .post('/auth/password/reset')
        .send({ email: cliente.email, token, new_password: 'NuevaClave9' })
        .expect(400);
    });

    it('PA-09 por pregunta secreta, sin importar acentos ni mayúsculas', async () => {
      const cliente = await registrarCliente(ctx);
      await ctx.http
        .put('/auth/security-question')
        .set(cliente.auth)
        .send({
          question: '¿Nombre de tu primera mascota?',
          answer: 'Canelá',
          current_password: PASSWORD,
        })
        .expect(200);

      const pregunta = await ctx.http
        .post('/auth/password/question')
        .send({ email: cliente.email })
        .expect(200);
      expect(pregunta.body.security_question).toBe(
        '¿Nombre de tu primera mascota?',
      );

      await ctx.http
        .post('/auth/password/reset-with-answer')
        .send({
          email: cliente.email,
          answer: 'Firulais',
          new_password: 'NuevaClave9',
        })
        .expect(401);
      await ctx.http
        .post('/auth/password/reset-with-answer')
        .send({
          email: cliente.email,
          answer: '  CANELA ',
          new_password: 'NuevaClave9',
        })
        .expect(200);
      await login(cliente.email, 'NuevaClave9').expect(200);
    });

    it('PA-10 cambiar la contraseña desde el perfil cierra las demás sesiones', async () => {
      const cliente = await registrarCliente(ctx);
      const otra = await login(cliente.email).expect(200);

      await ctx.http
        .patch('/auth/me')
        .set(cliente.auth)
        .send({ new_password: 'NuevaClave9', current_password: PASSWORD })
        .expect(200);

      await ctx.http
        .get('/auth/me')
        .set('Authorization', `Bearer ${otra.body.access_token}`)
        .expect(401);
      await ctx.http.get('/auth/me').set(cliente.auth).expect(200);
    });
  });
});
