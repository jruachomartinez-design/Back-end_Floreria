# Casos de prueba

Florería Zantedeschia, Unidad 4. Este documento detalla los 61 casos de prueba del [plan de pruebas](../README.md#1-plan-de-pruebas). Cada caso está automatizado; la columna "Archivo" indica dónde está el código.

Todos los casos se ejecutaron el 6 de diciembre de 2026. Los de las secciones 1 a 4 corren en el CI con cada Pull Request. Los de la sección 5 se ejecutan a mano contra el sitio publicado después de cada despliegue.

Prefijos:

| Prefijo | Tipo | Entorno | Herramienta |
| --- | --- | --- | --- |
| PI | Integración (API + base de datos) | API completa contra PostgreSQL local desechable | Jest + Supertest |
| PA | Funcionales de autenticación (API) | Igual que PI | Jest + Supertest + otplib |
| PS | Seguridad | Igual que PI | Jest + Supertest |
| PF | Funcionales / E2E en navegador | Frontend (Vite) + API + PostgreSQL desechable con datos de ejemplo | Playwright (Chromium) |
| PD | Posteriores al despliegue | Sitio publicado en Vercel y Render | Playwright |

Precondición común de PI, PA y PS: antes de cada caso se vacían las tablas (excepto `roles`), así que cada uno empieza con la base limpia. El correo se intercepta y el cobro con Stripe se simula, para no depender de servicios externos.

Precondición común de PF: el servidor de pruebas (`test/support/e2e-server.ts`) crea un administrador (`admin@zantedeschia.test`), la categoría Ramos y tres flores: Ramo de rosas rojas ($499, 20 piezas), Girasoles de campo ($380, 15) y Orquídea blanca ($650, 5).

Estado: Aprobado significa que el resultado obtenido coincide con el esperado en la última ejecución. Cuando un caso encontró un defecto, se indica en la columna de resultado obtenido con el número de issue.

## 1. Integración (PI)

Archivo: [`test/integracion.e2e-spec.ts`](../test/integracion.e2e-spec.ts)

| ID | Descripción | Precondiciones | Pasos | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| PI-01 | El servicio y la base responden | API levantada | 1. `GET /health` | 200 con `status: ok` y `database: up` | Igual al esperado | Aprobado |
| PI-02 | Registro, login y perfil | Ninguna | 1. `POST /auth/signup` con teléfono<br>2. `POST /auth/login` con el correo en mayúsculas<br>3. `GET /auth/me`<br>4. Consultar `users` en la base | Login 200 con rol `customer`; el perfil no incluye `password_hash`; en la base el hash es bcrypt con costo 12 | Igual al esperado | Aprobado |
| PI-03 | Correo repetido | Cliente registrado | 1. `POST /auth/signup` con el mismo correo | 409 | Igual al esperado | Aprobado |
| PI-04 | Editar perfil | Cliente con sesión | 1. `PATCH /auth/me` con contraseña actual incorrecta<br>2. Repetir con la correcta y teléfono `871 555-1234` | 1: 401. 2: 200 y en la base `first_name` y `phone = 8715551234` | Igual al esperado | Aprobado |
| PI-05 | Publicar y buscar productos | Admin con sesión | 1. Crear "Girasoles de campo" y "Orquídea blanca"<br>2. `GET /products`<br>3. `GET /products?search=GIRASOL`<br>4. `GET /products/:id` | El producto aparece; la búsqueda devuelve solo los girasoles, sin importar mayúsculas | Igual al esperado | Aprobado |
| PI-06 | Borrado lógico y restauración | Producto activo | 1. `DELETE /products/:id`<br>2. `GET /products/:id`<br>3. `PATCH /products/:id/availability` con `is_active: true`<br>4. `GET /products/:id` | 1: 204. 2: 404 y en la base `is_active = false`. 4: 200 | Igual al esperado | Aprobado |
| PI-07 | Categoría con productos | Categoría con un producto | 1. `DELETE /categories/:id` | 409, no 500 | Igual al esperado | Aprobado |
| PI-08 | Flujo completo de compra | Admin, producto de $499 con 10 piezas, cliente con dirección | 1. `POST /orders`<br>2. `POST /order-items` con 2 piezas y `unit_price: 1`<br>3. `POST /orders/:id/confirmation`<br>4. `GET /orders/notifications` (admin)<br>5. `POST /payments/intent` a domicilio y pagar<br>6. `POST /payments/confirm`<br>7. Admin marca `fulfilled`<br>8. Cliente consulta `GET /orders` | Pedido `reserved` a nombre del cliente; precio 499 (no 1); stock 8; correos al cliente y al admin; 1 pendiente; monto 111800 centavos (2 × 499 + 120 de envío); pago confirmado; el historial muestra el pedido entregado | Igual al esperado | Aprobado |
| PI-09 | No vender sin stock | Producto con 1 pieza | 1. Pedir 2 piezas | 400 y el stock sigue en 1 | Igual al esperado | Aprobado |
| PI-10 | Pago no completado | Pedido con un producto | 1. Crear el intento de pago<br>2. Confirmar sin haber pagado | 400 y el pedido sigue `reserved` | Igual al esperado | Aprobado |
| PI-11 | Favoritos | Cliente y producto | 1. Agregar favorito<br>2. Listar<br>3. Quitar<br>4. Listar | 1 favorito, luego 0; `DELETE` responde 204 | Igual al esperado | Aprobado |

## 2. Funcionales de autenticación (PA)

Archivo: [`test/autenticacion.e2e-spec.ts`](../test/autenticacion.e2e-spec.ts)

| ID | Descripción | Precondiciones | Pasos | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| PA-01 | Activar MFA e iniciar sesión con código | Cliente con sesión | 1. `POST /auth/mfa/setup`<br>2. `POST /auth/mfa/enable` con un código incorrecto y luego con el correcto<br>3. `POST /auth/login`<br>4. Usar el `mfa_token` como token de acceso<br>5. `POST /auth/mfa/verify` con código incorrecto y luego correcto | 1: devuelve el QR. 2: 400 y luego 200. 3: solo entrega `mfa_token`, sin tokens de acceso. 4: 401. 5: 401 y luego 200 con los tokens. En la base el secreto no está en texto plano | Igual al esperado | Aprobado |
| PA-02 | Desactivar MFA | Cliente con MFA | 1. `POST /auth/mfa/disable` con código incorrecto<br>2. Repetir con código vigente | 1: 400 y MFA sigue activo. 2: 200 y el login ya no pide código | Igual al esperado | Aprobado |
| PA-03 | Cerrar la sesión de otro dispositivo | Sesión en la computadora y otra desde un "celular" | 1. `GET /auth/sessions`<br>2. `DELETE /auth/sessions/:id` de la del celular<br>3. Usar ambos tokens | 2 sesiones listadas con su navegador; el token del celular responde 401 de inmediato y el de la computadora sigue funcionando | Igual al esperado | Aprobado |
| PA-04 | Cerrar las demás sesiones | Tres sesiones del mismo cliente | 1. `DELETE /auth/sessions`<br>2. `GET /auth/sessions` | Se revocan 2 y solo queda la actual | Igual al esperado | Aprobado |
| PA-05 | Logout revoca en el servidor | Cliente con sesión | 1. `POST /auth/logout`<br>2. Usar el mismo access token<br>3. Usar el refresh token | 401 en ambos | Igual al esperado | Aprobado |
| PA-06 | Rotación del refresh token | Cliente con sesión | 1. `POST /auth/refresh`<br>2. Reutilizar el refresh token anterior<br>3. Usar el token nuevo | El token cambia; reutilizar el viejo responde 401 y revoca toda la sesión, así que el nuevo también deja de servir | Igual al esperado | Aprobado |
| PA-07 | Recuperar por correo | Cliente con sesión | 1. `POST /auth/password/forgot`<br>2. Tomar el token del correo<br>3. `POST /auth/password/reset`<br>4. Iniciar sesión con la contraseña anterior y con la nueva<br>5. Repetir el paso 3 | La sesión abierta se cierra (401); la contraseña anterior ya no sirve y la nueva sí; el enlace no sirve dos veces (400) | Igual al esperado | Aprobado |
| PA-08 | Enlace vencido | Token de recuperación con fecha pasada | 1. `POST /auth/password/reset` | 400 | Igual al esperado | Aprobado |
| PA-09 | Recuperar por pregunta secreta | Cliente con pregunta configurada | 1. `POST /auth/password/question`<br>2. Responder mal<br>3. Responder con otra capitalización y sin acentos<br>4. Iniciar sesión con la nueva contraseña | Se muestra la pregunta; la respuesta incorrecta responde 401; la otra se acepta aunque cambien acentos y mayúsculas y la nueva contraseña funciona | Igual al esperado | Aprobado |
| PA-10 | Cambiar contraseña desde el perfil | Cliente con dos sesiones | 1. `PATCH /auth/me` con `new_password` | La sesión actual sigue funcionando y la otra responde 401 | Igual al esperado | Aprobado |

## 3. Seguridad (PS)

Archivo: [`test/seguridad.e2e-spec.ts`](../test/seguridad.e2e-spec.ts). Los casos PS-01, PS-07 y PS-08 se repiten para varias rutas, por eso las 16 pruebas suman 37 ejecuciones.

| ID | Riesgo OWASP | Descripción | Precondiciones | Pasos | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PS-01 | A07 | Rutas protegidas sin token | Ninguna | 1. Llamar sin token a 12 rutas: `/auth/me`, `/auth/sessions`, `/orders` (GET y POST), `/order-items`, `/product-favorites`, `/customer-addresses`, `POST /addresses`, `/payments/intent`, `POST /products`, `/users`, `/roles` | 401 en todas | Igual al esperado | Aprobado |
| PS-02 | A07 | Token con firma alterada | Cliente con sesión | 1. Cambiar los últimos caracteres del token<br>2. `GET /auth/me` | 401 | Igual al esperado | Aprobado |
| PS-03 | A07 | Tokens falsificados con rol admin | Cliente registrado | 1. Token firmado con otro secreto<br>2. Token vencido<br>3. Token con `alg: none`<br>Todos se usan en `GET /users` | 401 en los tres | Igual al esperado | Aprobado |
| PS-04 | A07 | No revelar si un correo existe | Cliente registrado | 1. Login con contraseña incorrecta<br>2. Login con correo inexistente<br>3. Pedir recuperación para ambos correos | 401 con el mismo mensaje en 1 y 2; respuesta idéntica en 3 | Igual al esperado | Aprobado |
| PS-05 | A07 | Contraseñas débiles | Ninguna | 1. Registrarse con `corta1A`, `sinnumeros`, `sinminuscula1` y `12345678` | 400 en las cuatro | Igual al esperado | Aprobado |
| PS-06 | A07 | Límite de intentos (fuerza bruta) | Límite de peticiones activo | 1. Seis intentos de login fallidos en un minuto | Los primeros cinco responden 401 y el sexto 429 | Igual al esperado | Aprobado |
| PS-07 | A01 | Rutas de admin con sesión de cliente | Cliente con sesión | 1. Llamar a 9 rutas de admin: `/users` (GET y POST), `/roles`, `POST /products`, `POST /categories`, `GET /addresses`, `/orders/notifications`, `PATCH /orders/1`, `DELETE /products/1` | 403 en todas | Igual al esperado | Aprobado |
| PS-08 | A01 | Recursos de otro cliente (IDOR) | Dos clientes, uno con pedido, favorito y dirección | 1. El otro cliente consulta, confirma y paga el pedido ajeno<br>2. Consulta y borra el favorito y la dirección ajenos<br>3. Agrega productos al pedido ajeno | 404 en todo, sin confirmar que el recurso existe | Igual al esperado | Aprobado |
| PS-09 | A01 | Asignación masiva | Admin y producto de $499 | 1. Registrarse enviando `role: admin`<br>2. Crear pedido con `status: paid`<br>3. Crear pedido con el `userId` de otro<br>4. Agregar renglón con `unit_price: 0.01` | 1: queda como `customer`. 2: 400. 3: el pedido queda a su nombre. 4: el precio es 499 | Igual al esperado | Aprobado |
| PS-10 | A02 | Datos sensibles en respuestas | Admin y cliente | 1. `GET /users` como admin | No aparece `password_hash`, `mfa_secret`, `security_answer_hash`, `password_reset_token_hash` ni `refresh_token_hash` | Igual al esperado | Aprobado |
| PS-11 | A03 | Inyección SQL en la búsqueda | Un producto "Tulipanes" | 1. Buscar `' OR '1'='1`, `'; DROP TABLE products; --`, `%` y `_ulipanes` | Ningún resultado y la tabla sigue con 1 producto | Primera ejecución: `%` y `_` devolvían todos los productos (defecto #76). Tras la corrección: igual al esperado | Aprobado |
| PS-12 | A03 | Inyección en login y parámetros | Ninguna | 1. Login con `' OR 1=1 --` y con objetos `{ $ne: null }`<br>2. `GET /products/1 OR 1=1`<br>3. `minPrice=1; DROP TABLE users` | 400 en todos por validación | Igual al esperado | Aprobado |
| PS-13 | A03 | XSS almacenado | Ninguna | 1. Registrarse con nombre `<script>alert("xss")</script>` | Se guarda como texto, la respuesta es JSON y la CSP incluye `script-src 'self'` | Igual al esperado | Aprobado |
| PS-14 | A05 | Cabeceras de seguridad | Ninguna | 1. `GET /products` | `nosniff`, `X-Frame-Options: SAMEORIGIN`, HSTS y CSP presentes; sin `X-Powered-By` | Igual al esperado | Aprobado |
| PS-15 | A05 | CORS | Ninguna | 1. `GET /products` con el origen del frontend<br>2. Preflight de `POST /auth/login` desde un origen ajeno | Solo el frontend recibe `Access-Control-Allow-Origin` | Igual al esperado | Aprobado |
| PS-16 | CSRF | La API no usa cookies | Ninguna | 1. Registrarse y revisar las cabeceras<br>2. `POST /orders` desde un origen ajeno sin cabecera `Authorization` | No se envía `Set-Cookie`; la petición del sitio ajeno responde 401, porque la sesión solo viaja en la cabecera y el navegador no la agrega por su cuenta | Igual al esperado | Aprobado |

## 4. Funcionales en navegador (PF)

Archivos en [`frontend/e2e/`](../frontend/e2e). Corren en Chromium de escritorio; PF-04 y PF-05 también en tamaño celular (Pixel 7) y PF-17 revisa tres anchos de celular. El navegador usa español de México y la zona horaria de Torreón.

| ID | Descripción | Precondiciones | Pasos | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| PF-01 | Registro | Ninguna | 1. Abrir `/registro`<br>2. Llenar nombre, apellido, correo, contraseña y teléfono<br>3. Aceptar términos y crear cuenta | Lleva a `/perfil` con el nombre, correo y teléfono capturados | Igual al esperado | Aprobado |
| PF-02 | Validaciones del registro | Ninguna | 1. Registrarse con teléfono `87112`<br>2. Quitar el teléfono y usar contraseña `debil` | Mensaje "10 dígitos" y no avanza; con contraseña débil tampoco | Igual al esperado | Aprobado |
| PF-03 | Inicio de sesión | Cliente registrado | 1. Cerrar sesión<br>2. Entrar con contraseña incorrecta<br>3. Entrar con la correcta | 2: alerta y se queda en el login. 3: entra al perfil | Igual al esperado | Aprobado |
| PF-04 | Búsqueda | Datos de ejemplo | 1. Abrir `/flores?q=girasol` | Aparecen los girasoles y no la orquídea | Igual al esperado | Aprobado |
| PF-05 | Compra completa | Cliente con sesión | 1. Agregar rosas y girasoles<br>2. Revisar el carrito<br>3. Entrega: recoger, 24/12/2026, primera franja<br>4. Pagar en caja y confirmar<br>5. Abrir `/pedidos`<br>6. Abrir `/carrito` | Total $879.00; pantalla de confirmación con folio; el pedido aparece en el historial con fecha 24/12/2026; el carrito queda vacío | Igual al esperado | Aprobado |
| PF-06 | Pagar exige sesión | Visitante sin sesión | 1. Agregar la orquídea<br>2. Llenar entrega e intentar confirmar | Redirige a `/iniciar-sesion?redirect=/compra/pago` | Igual al esperado | Aprobado |
| PF-07 | Favoritos | Cliente con sesión | 1. En `/flores`, marcar la orquídea como favorita<br>2. Abrir `/favoritos` | La orquídea aparece en la lista | Igual al esperado | Aprobado |
| PF-08 | Publicar una flor | Admin con sesión | 1. Inventario, Agregar flor<br>2. Llenar nombre, cantidad, precio, categoría y descripción<br>3. Guardar<br>4. Abrir `/flores` | La flor aparece en la tabla y en la tienda | Igual al esperado | Aprobado |
| PF-09 | Eliminar y restaurar | Admin con una flor creada en la prueba | 1. Eliminar y aceptar la confirmación<br>2. Revisar `/flores`<br>3. Filtrar eliminados y restaurar<br>4. Revisar `/flores` | Desaparece de la tienda y vuelve al restaurarla | Igual al esperado | Aprobado |
| PF-10 | Pedido en el panel | Cliente compra para el 24/12/2026 | 1. Admin abre Pedidos<br>2. Abre el detalle<br>3. Cambia el estado a Entregado | La fila muestra 24 dic 2026 y Apartado; el detalle muestra 24 de diciembre de 2026; la fila pasa a Entregado | Primera ejecución: el panel mostraba 23 dic (defecto #79). Tras la corrección: igual al esperado | Aprobado |
| PF-11 | Panel sin sesión | Visitante | 1. Abrir `/admin/pedidos` | Redirige al login del panel | Igual al esperado | Aprobado |
| PF-12 | Cliente en el panel | Cliente con sesión | 1. Abrir `/admin`<br>2. Intentar entrar al panel con su cuenta | Redirige al login del panel y muestra error; no entra | Igual al esperado | Aprobado |
| PF-13 | Admin en la tienda | Admin | 1. Entrar por el login de clientes<br>2. Abrir `/carrito`, `/compra/pago`, `/favoritos` y `/perfil`<br>3. Abrir `/flores` | Lo lleva a `/admin`; las rutas de compra lo regresan al panel; `/perfil` lleva a `/admin/cuenta`; el catálogo no muestra botones de añadir | Igual al esperado | Aprobado |
| PF-14 | Cerrar sesión del panel | Admin con sesión | 1. Cerrar sesión<br>2. Volver a `/admin` | Redirige al login del panel | Igual al esperado | Aprobado |
| PF-15 | Activar MFA | Cliente con sesión | 1. Perfil, Activar verificación en dos pasos<br>2. Escribir el código generado con el secreto mostrado<br>3. Cerrar sesión y volver a entrar<br>4. Escribir el código de verificación | Pide el código después de la contraseña y entra al perfil con él | Igual al esperado | Aprobado |
| PF-16 | Recuperar con pregunta secreta | Cliente con pregunta configurada desde el perfil | 1. `/restablecer-contrasena`, pestaña Pregunta secreta<br>2. Escribir el correo, responder y poner contraseña nueva<br>3. Iniciar sesión con la nueva | La contraseña cambia y permite entrar | Igual al esperado | Aprobado |
| PF-17 | Diseño adaptable | Ninguna | 1. Abrir 10 páginas (inicio, nosotros, catálogo, detalle, carrito, entrega, login, registro, recuperación y login del panel)<br>2. Repetir en 360, 390 y 430 px de ancho | Ninguna página es más ancha que la pantalla | Agregado al corregir el defecto #86; con el código anterior falla en el inicio (463 px). Tras la corrección: igual al esperado | Aprobado |

## 5. Posteriores al despliegue (PD)

Archivo: [`frontend/e2e/produccion/smoke.spec.js`](../frontend/e2e/produccion/smoke.spec.js). Se ejecutan con `npm run test:produccion` contra https://floreria-zantedeschia.vercel.app y https://floreria-backend-yblr.onrender.com, en escritorio y celular. Solo leen datos; no crean cuentas ni pedidos en la base de producción.

| ID | Descripción | Precondiciones | Pasos | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| PD-01 | API conectada a la base | Servicio desplegado en Render | 1. `GET /health` (espera hasta 90 s si el servicio estaba dormido) | 200 con `database: up` | Igual al esperado | Aprobado |
| PD-02 | Sitio por HTTPS con datos reales | Frontend desplegado | 1. Abrir `/flores` | URL `https://`, catálogo con productos y peticiones a la API de Render, no a localhost | Igual al esperado | Aprobado |
| PD-03 | Detalle de producto | Al menos un producto | 1. Abrir el primer producto | Muestra el botón Añadir al carrito | Igual al esperado | Aprobado |
| PD-04 | Rutas internas | Frontend desplegado | 1. Abrir directamente `/iniciar-sesion` | 200, sin 404 (reescritura de `vercel.json`) | Igual al esperado | Aprobado |
| PD-05 | Panel protegido | Visitante | 1. Abrir `/admin/pedidos` | Redirige al login del panel | Igual al esperado | Aprobado |
| PD-06 | Login rechazado | Visitante | 1. Iniciar sesión con datos inexistentes | Alerta de error y se queda en el login | Igual al esperado | Aprobado |
| PD-07 | Seguridad de la API publicada | Servicio desplegado | 1. `GET /orders` sin token<br>2. `GET /products` con el origen del frontend<br>3. Con un origen ajeno | 1: 401. 2: HSTS, `nosniff` y CORS para Vercel. 3: sin cabecera CORS | Igual al esperado | Aprobado |

## 6. Resumen de la ejecución

| Tipo | Casos | Ejecuciones | Aprobadas | Defectos encontrados |
| --- | --- | --- | --- | --- |
| Integración (PI) | 11 | 11 | 11 | #75 (al preparar la base de pruebas) |
| Autenticación (PA) | 10 | 10 | 10 | Ninguno |
| Seguridad (PS) | 16 | 37 | 37 | #76 |
| Funcionales en navegador (PF) | 17 | 19 | 19 | #79 |
| Posteriores al despliegue (PD) | 7 | 14 | 14 | Ninguno |
| Total | 61 | 91 | 91 | 3 |

A esto se suman 310 pruebas unitarias, descritas en la [sección 2 de la Unidad 4](../README.md#2-pruebas-unitarias).
