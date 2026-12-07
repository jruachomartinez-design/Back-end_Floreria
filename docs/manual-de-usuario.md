# Manual de usuario

Florería Zantedeschia, tienda en línea y panel de administración. Este manual explica cómo usar la aplicación publicada, tanto para clientes como para el personal de la florería.

## Contenido

1. [Acceso a la aplicación](#1-acceso-a-la-aplicación)
2. [Cuentas y datos de prueba](#2-cuentas-y-datos-de-prueba)
3. [Cliente: crear cuenta e iniciar sesión](#3-cliente-crear-cuenta-e-iniciar-sesión)
4. [Cliente: catálogo, carrito y compra](#4-cliente-catálogo-carrito-y-compra)
5. [Cliente: pedidos, favoritos y perfil](#5-cliente-pedidos-favoritos-y-perfil)
6. [Seguridad de la cuenta](#6-seguridad-de-la-cuenta)
7. [Recuperar la contraseña](#7-recuperar-la-contraseña)
8. [Administrador: panel de la florería](#8-administrador-panel-de-la-florería)
9. [Problemas comunes](#9-problemas-comunes)

## 1. Acceso a la aplicación

| Qué | Dirección |
| --- | --- |
| Tienda (clientes) | https://floreria-zantedeschia.vercel.app |
| Panel de administración | https://floreria-zantedeschia.vercel.app/admin |

Funciona en cualquier navegador actual (Chrome, Edge, Firefox o Safari), en computadora y en celular. No hay que instalar nada.

El servidor está en el plan gratuito de Render y se apaga tras 15 minutos sin visitas. Si la página abre pero el catálogo tarda en aparecer, hay que esperar unos 50 segundos mientras el servidor arranca; después responde con normalidad.

## 2. Cuentas y datos de prueba

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Cliente de demostración | `cliente.demo@example.com` | `Demo2026Flores` |
| Administrador | Se entrega al docente por separado | Se entrega al docente por separado |

La cuenta de administrador no se publica porque el repositorio es público y cualquiera podría entrar al panel y modificar productos o pedidos reales. El docente la recibe junto con la entrega; si alguien más del equipo la necesita, la pide al Scrum Master.

También se puede crear una cuenta nueva de cliente desde la opción de registro (sección 3).

El pago con tarjeta funciona en modo de prueba de Stripe, así que no se hacen cargos reales:

| Dato | Valor |
| --- | --- |
| Número de tarjeta | `4242 4242 4242 4242` (pago aprobado) |
| Tarjeta rechazada, para probar el error | `4000 0000 0000 0002` |
| Fecha de vencimiento | Cualquier fecha futura, por ejemplo `12/30` |
| CVC | Cualquier número de 3 dígitos |

## 3. Cliente: crear cuenta e iniciar sesión

### Crear una cuenta

1. En la barra superior, toca el icono de persona y elige crear cuenta, o entra a `/registro`.
2. Llena nombre, apellido paterno, correo y contraseña. El apellido materno y el teléfono son opcionales.
3. La contraseña debe tener al menos 8 caracteres, una mayúscula y un número. Si capturas teléfono, deben ser 10 dígitos; se aceptan espacios o guiones (`871 123 4567`).
4. Acepta los términos y presiona Crear cuenta. Entrarás directamente a tu perfil.

![Formulario de registro](img/03-registro.png)

### Iniciar sesión

1. Toca el icono de persona o entra a `/iniciar-sesion`.
2. Escribe tu correo y contraseña.
3. Si activaste la verificación en dos pasos, se te pedirá el código de 6 dígitos de tu aplicación (sección 6).

Después de 5 intentos fallidos en un minuto, el sistema pide esperar antes de volver a intentar. Es una protección contra quien intente adivinar contraseñas.

![Inicio de sesión](img/04-iniciar-sesion.png)

### Cerrar sesión

En el perfil, en la tarjeta Sesiones activas, presiona Cerrar Sesión Segura.

## 4. Cliente: catálogo, carrito y compra

### Ver y buscar flores

En Flores se muestra el catálogo. Puedes:

- Escribir en el buscador (por ejemplo "rosas"); no importa si usas acentos o mayúsculas.
- Filtrar por rango de precio, por categoría o mostrar solo lo que hay en existencia.
- Ordenar con el selector Mostrar.
- Tocar una flor para ver su detalle, precio y piezas disponibles.

![Catálogo](img/02-catalogo.png)

En celular el catálogo se acomoda en una columna:

<img src="img/15-celular-catalogo.png" alt="Catálogo en celular" width="300">

### Agregar al carrito

Desde el catálogo (botón Añadir) o desde el detalle (Añadir al carrito). El icono de la bolsa en la barra superior lleva al carrito.

![Detalle de una flor](img/05-detalle-producto.png)

En el carrito puedes aumentar o disminuir piezas, quitar productos y deshacer si quitaste algo por error. El carrito se guarda en el navegador, así que no se pierde al cerrar la página.

![Carrito](img/06-carrito.png)

### Comprar

La compra tiene tres pasos: entrega, pago y confirmación. Puedes llenar la entrega sin cuenta, pero para confirmar el pago hay que iniciar sesión; el sistema te lleva al login y después te regresa al pago.

1. Entrega. En el carrito presiona Pagar y elige:
   - Recoger en Atelier (Blvd. Independencia #1420, Col. Campestre, Torreón), sin costo.
   - Envío a Domicilio, con costo de $120.00 MXN. Escribe la dirección o elige una guardada.

   Después elige la fecha de entrega y la franja horaria, y presiona Continuar a Método de Pago.

   ![Detalles de entrega](img/07-entrega.png)

2. Pago. Elige una opción:
   - Tarjeta Bancaria: escribe los datos en el formulario seguro de Stripe (en modo de prueba, usa las tarjetas de la sección 2). El pedido queda como Pagado.
   - Pagar en caja: el pedido queda Apartado y se paga al recoger o recibir.
   - Mercado Pago y OXXO aparecen como próximamente.

   ![Método de pago](img/08-pago.png)

3. Confirmación. Verás tu número de pedido (folio), el estado, la fecha y la dirección de entrega. Se envía un correo con el resumen; si no llega, usa Reenviar correo.

   ![Confirmación del pedido](img/09-confirmacion.png)

Si la tarjeta es rechazada, el pedido se queda apartado y puedes intentar de nuevo sin que se duplique.

## 5. Cliente: pedidos, favoritos y perfil

### Mis pedidos

En Pedidos aparece tu historial con el folio, la fecha de entrega, los productos, el total y el estado: Apartado, Pagado o Entregado.

![Historial de pedidos](img/10-mis-pedidos.png)

### Favoritos

Toca el corazón de una flor en el catálogo para guardarla. En Favoritos ves la lista y puedes quitarlas.

### Perfil

En el perfil puedes:

- Editar nombre, apellidos, teléfono y correo. Para guardar se pide tu contraseña actual en la tarjeta Seguridad & Acceso.
- Cambiar tu contraseña. Al hacerlo se cierran tus sesiones en otros dispositivos.
- Agregar, editar o eliminar direcciones de entrega.
- Configurar la seguridad de tu cuenta (sección 6).

![Perfil y seguridad](img/11-perfil-seguridad.png)

## 6. Seguridad de la cuenta

### Verificación en dos pasos

Protege tu cuenta aunque alguien conozca tu contraseña.

1. Instala en tu celular Google Authenticator, Microsoft Authenticator o Authy.
2. En el perfil, presiona Activar verificación en dos pasos.
3. Escanea el código QR con la aplicación (o escribe la clave que aparece debajo).
4. Escribe el código de 6 dígitos que muestra la aplicación y presiona Activar.

Desde ese momento, al iniciar sesión se pide la contraseña y después el código de la aplicación. Para desactivarla se pide un código vigente.

### Pregunta secreta

Sirve para recuperar la contraseña sin acceso a tu correo. En el perfil presiona Configurar pregunta, elige una pregunta de la lista, escribe la respuesta y confirma con tu contraseña actual. Al responder no importan los acentos ni las mayúsculas.

### Sesiones activas

La tarjeta Sesiones activas muestra cada dispositivo donde tienes la cuenta abierta, con navegador, fecha y última actividad. Puedes cerrar la sesión de otro dispositivo (por ejemplo, si olvidaste cerrarla en una computadora prestada) o cerrar todas excepto la actual.

## 7. Recuperar la contraseña

Desde el login presiona ¿Olvidaste tu contraseña?, o entra a `/restablecer-contrasena`. Hay dos formas:

| Forma | Pasos |
| --- | --- |
| Por correo | Escribe tu correo. Llega un enlace que dura 30 minutos y sirve una sola vez; ábrelo y escribe la nueva contraseña. |
| Pregunta secreta | En la pestaña Pregunta secreta escribe tu correo, responde tu pregunta y escribe la nueva contraseña. Solo funciona si la configuraste antes en tu perfil. |

| Por correo | Por pregunta secreta |
| --- | --- |
| ![Recuperar por correo](img/13-recuperar-correo.png) | ![Recuperar por pregunta secreta](img/14-recuperar-pregunta.png) |

Con cualquiera de las dos, al cambiar la contraseña se cierran todas tus sesiones y hay que volver a iniciar sesión.

Los correos los envía Florería Zantedeschia y pueden tardar uno o dos minutos. Si no aparece en la bandeja de entrada, revisa la carpeta de spam.

## 8. Administrador: panel de la florería

### Entrar al panel

Entra a `/admin` con la cuenta de administrador. Si entras por el login de la tienda, el sistema te lleva al panel de todas formas. Las cuentas de cliente no pueden entrar al panel.

Mientras tienes sesión de administrador, la tienda se muestra solo para consulta: no aparecen el carrito, los favoritos ni la compra.

![Login del panel](img/20-admin-login.png)

### Panel general

Resume los pedidos registrados, los entregados, el total cobrado, los pedidos por atender, las flores con 3 piezas o menos y los últimos clientes registrados.

El menú Pedidos muestra cuántos faltan por atender. Cada 30 segundos se revisa si llegaron pedidos nuevos y, si hay, aparece un aviso que lleva al detalle. También se envía un correo a los administradores por cada pedido.

![Panel general](img/21-admin-panel.png)

### Inventario

En Inventario se administran las flores:

| Acción | Cómo |
| --- | --- |
| Agregar | Agregar flor, llenar nombre, cantidad, precio, categoría, descripción y, si se quiere, la URL de una imagen; después Guardar. |
| Editar | Botón Editar en la fila de la flor. |
| Cambiar existencias | Editar la cantidad disponible. Cuando llega a 0 la flor aparece como agotada en la tienda. |
| Eliminar | Botón Eliminar y confirmar. La flor deja de verse en la tienda, pero no se borra: los pedidos anteriores la conservan. |
| Restaurar | En el filtro de disponibilidad elegir Eliminado y presionar Restaurar. |

| Inventario | Agregar flor |
| --- | --- |
| ![Inventario](img/22-admin-inventario.png) | ![Agregar flor](img/23-admin-agregar-flor.png) |

### Categorías

En Categorías se crean, renombran y eliminan las categorías del catálogo. No se puede eliminar una categoría que todavía tenga flores; primero hay que moverlas a otra.

![Categorías](img/24-admin-categorias.png)

### Pedidos

En Pedidos se ven todos los pedidos con cliente, productos, fecha de entrega, total y estado. Se puede buscar por folio, cliente o correo, y filtrar por estado o por fecha de entrega (hoy o mañana).

![Lista de pedidos](img/25-admin-pedidos.png)

En Ver detalle aparecen los datos del cliente, la entrega y los productos. Desde ahí:

- Se cambia el estado del pedido: Apartado, Pagado o Entregado (atendido).
- Se abre WhatsApp con un mensaje listo para el cliente, si registró teléfono.

![Detalle del pedido](img/26-admin-detalle-pedido.png)

### Clientes y Mi cuenta

En Clientes se consulta la lista de clientes registrados con su teléfono, cuántos pedidos han hecho, su último arreglo y el total comprado. Se puede buscar por nombre, correo o teléfono.

![Directorio de clientes](img/27-admin-clientes.png)

En Mi cuenta el administrador edita sus datos y contraseña, activa la verificación en dos pasos y cierra sus sesiones, igual que un cliente en su perfil.

![Mi cuenta del administrador](img/28-admin-cuenta.png)

## 9. Problemas comunes

| Situación | Qué hacer |
| --- | --- |
| El catálogo no carga o tarda mucho | El servidor estaba dormido; espera unos 50 segundos y recarga. |
| "Correo o contraseña incorrectos" | Revisa mayúsculas en la contraseña. Si la olvidaste, usa la recuperación (sección 7). |
| "Demasiados intentos" al iniciar sesión | Se superaron 5 intentos en un minuto; espera un minuto. |
| Me regresó al login mientras usaba la página | La sesión se renueva sola cada 15 minutos. Si se cerró la sesión desde otro dispositivo o cambiaste la contraseña, hay que volver a entrar. |
| No puedo agregar más piezas | No hay suficientes en existencia; la tienda no permite vender más de lo disponible. |
| No me llegó el correo de recuperación o de confirmación | Espera un par de minutos y revisa la carpeta de spam. En la confirmación del pedido puedes usar Reenviar correo. |
| El pago con tarjeta no aparece | El pago con tarjeta requiere la llave de Stripe; mientras no esté configurada se puede usar Pagar en caja. |
| Perdí el celular con la aplicación de verificación | Recupera la contraseña con la pregunta secreta o pide ayuda a la florería para desactivar la verificación. |
