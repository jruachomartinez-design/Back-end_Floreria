# Florería Zantedeschia

**Proyecto académico de comercio electrónico**

**Programa:** Ingeniería en Tecnologías de la Información e Innovación Digital  
**Materia:** Formulación de Proyectos de Tecnología  
**Docente:** MCC. Jesús del Toro Robledo  
**Grupo:** 7.º «B» — Equipo 1

## Integrantes

- Sergio Mauricio Ortiz Valdes
- Luis Gerardo Astorga Carranza
- Joan Ariel Ruacho Martinez
- Yuridia Selene Reyes Cortinas

## Contenido

- **[Unidad 1](#unidad-1)**
  - [Problemática y justificación](#problemática-y-justificación)
    - [Problemática real y oportunidad: Pérdida de ventas y mejora de la cantidad de ventas](#problemática-real-y-oportunidad-pérdida-de-ventas-y-mejora-de-la-cantidad-de-ventas)
    - [Justificación](#justificación)
  - [Objetivo general](#objetivo-general)
    - [2.1. Objetivos específicos](#21-objetivos-específicos)
  - [Alcances, limitaciones y MVP](#alcances-limitaciones-y-mvp)
    - [Alcances](#alcances)
    - [Limitaciones](#limitaciones)
    - [MVP – Priorizado](#mvp--priorizado)
  - [Requisitos Funcionales (RF) y Requisitos No Funcionales (RNF)](#requisitos-funcionales-rf-y-requisitos-no-funcionales-rnf)
    - [Requerimientos funcionales (RF)](#requerimientos-funcionales-rf)
    - [Requerimientos No Funcionales (RNF)](#requerimientos-no-funcionales-rnf)
  - [Análisis de riesgos](#análisis-de-riesgos)
  - [Elección de metodología y roles de equipo](#elección-de-metodología-y-roles-de-equipo)
    - [SCRUM](#scrum)
    - [Organización del proyecto](#organización-del-proyecto)
    - [Roles del equipo](#roles-del-equipo)
    - [Responsabilidades compartidas](#responsabilidades-compartidas)
  - [Separación del proyecto en tareas](#separación-del-proyecto-en-tareas)
    - [Fase de análisis](#fase-de-análisis)
    - [Fase de diseño conceptual y visual](#fase-de-diseño-conceptual-y-visual)
    - [Fase de implementación](#fase-de-implementación)
    - [Fase de pruebas](#fase-de-pruebas)
    - [Fase de despliegue](#fase-de-despliegue)
    - [Criterio general de terminado](#criterio-general-de-terminado)
  - [Cronograma](#cronograma)
    - [8.1. Semana 01 (12/10/2028 - 18/10/2028)](#81-semana-01-12102028---18102028)
    - [8.2. Semana 02 (19/10/2028 - 25/10/2028)](#82-semana-02-19102028---25102028)
    - [8.3. Semana 03 (28/10/2028 - 1/11/2028)](#83-semana-03-28102028---1112028)
    - [8.4. Semana 04 (2/11/2028 - 8/11/2028)](#84-semana-04-2112028---8112028)
    - [8.5. Semana 05 (9/11/2028 - 15/11/2028)](#85-semana-05-9112028---15112028)
    - [8.6. Semana 06 (18/11/2028 - 22/11/2028)](#86-semana-06-18112028---22112028)
    - [8.7. Semana 07 (23/11/2028 - 29/11/2028)](#87-semana-07-23112028---29112028)
    - [8.8. Semana 08 (30/11/2028 - 8/12/2028)](#88-semana-08-30112028---8122028)
    - [8.9. Semana 09 (7/12/2028 - 13/12/2028)](#89-semana-09-7122028---13122028)
    - [8.10. Semana 10 (14/12/2028 - 20/12/2028)](#810-semana-10-14122028---20122028)
    - [8.11. Cronograma en GitHub](#811-cronograma-en-github)
  - [Elección de estructura web y tecnologías](#elección-de-estructura-web-y-tecnologías)
    - [Estructura web](#estructura-web)
    - [Tecnologías elegidas](#tecnologías-elegidas)
  - [Wireframes](#wireframes)
    - [Vista de clientes](#vista-de-clientes)
    - [Vista de administrador](#vista-de-administrador)
  - [Definición de contenido](#definición-de-contenido)
    - [9.1. Criterios generales del contenido](#91-criterios-generales-del-contenido)
    - [9.2. Mapa del sitio y navegación](#92-mapa-del-sitio-y-navegación)
    - [9.3. Elementos globales](#93-elementos-globales)
    - [9.4. Contenido de la vista de clientes](#94-contenido-de-la-vista-de-clientes)
    - [9.5. Contenido de la vista de administrador](#95-contenido-de-la-vista-de-administrador)
    - [9.6. Modelo de contenido de producto y pedido](#96-modelo-de-contenido-de-producto-y-pedido)
    - [9.7. Mensajes del sistema](#97-mensajes-del-sistema)
    - [9.8. Contenido del prototipo fuera del alcance del MVP](#98-contenido-del-prototipo-fuera-del-alcance-del-mvp)
- **[Unidad 2](#unidad-2)**
  - [Maquetado y prototipado](#maquetado-y-prototipado)
  - [Justificación técnica de la elección del sistema de control de versiones y plataforma de colaboración: Git y GitHub](#justificación-técnica-de-la-elección-del-sistema-de-control-de-versiones-y-plataforma-de-colaboración-git-y-github)
    - [1. Contexto y necesidades del proyecto](#1-contexto-y-necesidades-del-proyecto)
    - [2. Justificación de Git como sistema de control de versiones](#2-justificación-de-git-como-sistema-de-control-de-versiones)
    - [3. Justificación de GitHub como plataforma de colaboración](#3-justificación-de-github-como-plataforma-de-colaboración)
    - [4. Integración con las prácticas de calidad y verificación](#4-integración-con-las-prácticas-de-calidad-y-verificación)
    - [5. Seguridad y administración del código fuente](#5-seguridad-y-administración-del-código-fuente)
    - [6. Adecuación a las restricciones de tiempo, presupuesto y experiencia](#6-adecuación-a-las-restricciones-de-tiempo-presupuesto-y-experiencia)
    - [7. Evaluación frente a otras alternativas](#7-evaluación-frente-a-otras-alternativas)
    - [8. Estrategia propuesta para la administración de versiones](#8-estrategia-propuesta-para-la-administración-de-versiones)
    - [9. Relación con los requerimientos y objetivos del proyecto](#9-relación-con-los-requerimientos-y-objetivos-del-proyecto)
    - [10. Conclusión de la elección tecnológica](#10-conclusión-de-la-elección-tecnológica)
  - [Definición y diseño del flujo de trabajo (Workflow)](#definición-y-diseño-del-flujo-de-trabajo-workflow)
    - [1. Gestión de Tareas y Planificación del Sprint](#1-gestión-de-tareas-y-planificación-del-sprint)
    - [2. Estrategia de Ramas (Branching Model)](#2-estrategia-de-ramas-branching-model)
    - [3. Convenciones de Desarrollo y Commits](#3-convenciones-de-desarrollo-y-commits)
    - [4. Revisión de Código e Integración (Pull Requests)](#4-revisión-de-código-e-integración-pull-requests)
    - [5. Controles de Calidad y Seguridad (Shift-Left Security)](#5-controles-de-calidad-y-seguridad-shift-left-security)
    - [6. Liberación de Incrementos y Versionado (Releases)](#6-liberación-de-incrementos-y-versionado-releases)
  - [Diagramas](#diagramas)
  - [Diccionario de datos - Florería Zantedeschia](#diccionario-de-datos---florería-zantedeschia)
    - [Introducción](#introducción)
    - [Resumen de tablas](#resumen-de-tablas)
    - [Módulo de usuarios](#módulo-de-usuarios)
    - [Módulo de catálogo](#módulo-de-catálogo)
    - [Módulo de pedidos](#módulo-de-pedidos)
    - [Relaciones](#relaciones)
  - [Configuración y parámetros del entorno de versiones](#configuración-y-parámetros-del-entorno-de-versiones)
    - [1. Propósito y alcance](#1-propósito-y-alcance)
    - [2. Entornos y versiones base](#2-entornos-y-versiones-base)
    - [3. Parámetros iniciales del repositorio](#3-parámetros-iniciales-del-repositorio)
    - [4. Estrategia de ramas y convención de commits](#4-estrategia-de-ramas-y-convención-de-commits)
    - [5. Control de accesos](#5-control-de-accesos)
    - [6. Archivos de exclusión (.gitignore)](#6-archivos-de-exclusión-gitignore)
    - [7. Variables de entorno, llaves y credenciales](#7-variables-de-entorno-llaves-y-credenciales)
    - [8. Archivos de configuración del proyecto](#8-archivos-de-configuración-del-proyecto)
    - [9. Procedimiento para levantar el entorno desde cero](#9-procedimiento-para-levantar-el-entorno-desde-cero)
    - [10. Verificación rápida del entorno](#10-verificación-rápida-del-entorno)
- **[Unidad 3](#unidad-3)**
  - [1. Alineación con el MVP](#1-alineación-con-el-mvp)
  - [2. Implementación: frontend, backend, integración y base de datos](#2-implementación-frontend-backend-integración-y-base-de-datos)
  - [3. Patrones de diseño](#3-patrones-de-diseño)
  - [4. Autenticación: usuario, contraseña, JWT y MFA](#4-autenticación-usuario-contraseña-jwt-y-mfa)
  - [5. Multisesión](#5-multisesión)
  - [6. Recuperación de contraseña](#6-recuperación-de-contraseña)
  - [7. Rutas protegidas del backend](#7-rutas-protegidas-del-backend)
  - [8. Prácticas de seguridad (OWASP Top 10 2021)](#8-prácticas-de-seguridad-owasp-top-10-2021)
  - [9. Control de versiones y políticas de Pull Request](#9-control-de-versiones-y-políticas-de-pull-request)
  - [10. Ejecución reproducible](#10-ejecución-reproducible)
  - [11. Metodología Scrum y análisis de riesgos por sprint](#11-metodología-scrum-y-análisis-de-riesgos-por-sprint)
- **[Unidad 4](#unidad-4)**
  - [1. Plan de pruebas](#1-plan-de-pruebas)
  - [2. Pruebas unitarias](#2-pruebas-unitarias)
  - [3. Pruebas de integración](#3-pruebas-de-integración)
  - [4. Pruebas funcionales y E2E](#4-pruebas-funcionales-y-e2e)
  - [5. Pruebas de seguridad](#5-pruebas-de-seguridad)
  - [6. Casos de prueba](#6-casos-de-prueba)
  - [7. Registro y gestión de defectos](#7-registro-y-gestión-de-defectos)
  - [8. CI/CD](#8-cicd)
  - [9. Despliegue en producción](#9-despliegue-en-producción)
  - [10. Monitoreo y logging](#10-monitoreo-y-logging)
  - [11. Manual de usuario](#11-manual-de-usuario)
  - [12. Resultados y pendientes](#12-resultados-y-pendientes)

---

# Unidad 1

## Problemática y justificación

Zantedeschia es un cliente hipotético. Dicho negocio es una florería dedicada a la venta de arreglos conmemorativos. A pesar de contar con varias sucursales en la ciudad de Torreón, la presencia digital del negocio se ve limitada debido a que el único medio de difusión con el que cuentan es una página web en la que se da a conocer el catálogo de productos que ofrecen; sin embargo, esta herramienta no permite realizar consultas con respecto a los productos disponibles al momento, ni realizar pedidos o compras directamente.

Para proporcionar información a los clientes interesados en comprar en el negocio, la página redirige al WhatsApp de la empresa, en la que los usuarios pueden preguntar por sus dudas y esperar a que un empleado los atienda.

La florería no está convirtiendo suficientes compradores potenciales en ventas mediante sus canales digitales, lo que limita su capacidad de incrementar ingresos y expandir su alcance.

El propietario considera que su sitio web actual, utilizado principalmente como catálogo, no contribuye suficientemente al proceso de venta.

El problema con el medio de difusión existente es que, al necesitar comunicarse directamente mediante mensajes directos para aclarar sus dudas con respecto al negocio, puede quitar la posibilidad de que los clientes o potenciales compradores entren a la página web en primer lugar, lo cual elimina por completo el propósito con el que fue diseñada.

Otra problemática derivada es que, al necesitar el número telefónico del negocio para conocer a detalle los productos y servicios que ofrecen, limita la posibilidad de que nuevos clientes conozcan sus locales, desplazando aún más la utilidad de su medio de difusión principal.

### Problemática real y oportunidad: Pérdida de ventas y mejora de la cantidad de ventas

- Falta de apariencia de la página web
- Falta de funcionalidad en la página web
- Organización en cuestión de abastecimiento y ventas
- Intermitencia entre la redirección del cliente a su whatsapp
- SEO de la página
- Falta de automatización de procesos

### Justificación

El desarrollo de esta solución se justifica por la necesidad de fortalecer la comunicación, atención y venta a través de los canales digitales del negocio. Proporcionar información más completa y accesible sobre los productos puede reducir la incertidumbre de los compradores durante su proceso de decisión, permitiendo resolver una mayor cantidad de dudas directamente desde la plataforma y disminuyendo la necesidad de recurrir inmediatamente a atención personalizada.

La incorporación de un proceso de compra en línea busca simplificar la forma en que actualmente se concretan las transacciones. El proceso actual requiere redirigir al comprador a WhatsApp, esperar la atención del área de ventas, proporcionar información relacionada con la entrega y coordinar distintos medios de pago. Centralizar estas actividades dentro de la plataforma permitiría reducir pasos e intermediarios, facilitando una experiencia de compra más directa y cómoda para el usuario y favoreciendo la posibilidad de futuras compras. Asimismo, la renovación de la interfaz y de la experiencia de navegación busca mejorar la presentación digital del negocio y facilitar la exploración de sus productos. Una plataforma más clara, moderna y accesible puede contribuir a una mejor exposición de la florería frente a clientes actuales y potenciales, fortaleciendo su presencia como canal digital de venta.

## Objetivo general

Aportar valor a la florería para convertir compradores potenciales en ventas, facilitando la interacción y el proceso de compra mediante sus canales digitales. Aumentar la visibilidad de la página por medio del SEO, adaptar y modernizar la plataforma digital de la florería mediante la incorporación de nuevas funcionalidades, como la compra en línea, la mejora de su experiencia visual y de navegación, con el propósito de facilitar el proceso de compra, ampliar el alcance hacia clientes potenciales, incentivar la recurrencia de compra y mejorar la experiencia general de los clientes con el negocio.

### 2.1. Objetivos específicos

Nuestro propósito al alcanzar esta meta es que el negocio expanda el alcance de la empresa con sus clientes y sus potenciales compradores. La ventaja de este objetivo es que le proporciona al cliente un negocio que vende más y que tenga mejor exposición.

Nuestro propósito es que los clientes puedan servirse de una herramienta que mejore su experiencia de compra. La ventaja sería que los clientes tienen una mejor experiencia de compra de flores y por ende una mayor posibilidad de repetir compras en este establecimiento.

Renovar el diseño visual de la página web, buscando ofrecer una interfaz más moderna, limpia y atractiva que contribuya a una experiencia agradable para los usuarios.

Mejorar la navegación y usabilidad de la plataforma, facilitando que los usuarios encuentren información sobre flores y demás productos disponibles.

Simplificar el proceso de compra mediante la integración de compras en línea, reduciendo pasos manuales e intermediarios actualmente necesarios para concretar una transacción.

Facilitar la comunicación entre el cliente y el negocio, permitiendo solicitar atención personalizada durante la búsqueda de productos o el proceso de compra.

Proporcionar información suficiente y accesible sobre cada producto para facilitar la decisión de compra del cliente y reducir la necesidad de recurrir prematuramente a atención personalizada.

## Alcances, limitaciones y MVP

### Alcances

El alcance del proyecto contempla el proceso que inicia cuando un comprador potencial conoce o consulta los productos disponibles de la florería y termina cuando se concreta una venta o se establece contacto para realizarla.

Se considera el rediseño y ampliación funcional de la página web actual de la florería, con el propósito de convertirla de un catálogo informativo en una plataforma capaz de participar directamente en el proceso de compra.

La solución abarca la consulta y búsqueda de productos, la visualización de información detallada de cada artículo, la realización de compras en línea, la captura de la información necesaria para procesar los pedidos y mecanismos que faciliten la comunicación entre los clientes y el negocio. Asimismo, se contemplarán mejoras en la navegación, usabilidad y el look & feel (presentación visual) de la plataforma.

El alcance tecnológico del proyecto se limita al desarrollo y despliegue de la página web con funcionalidad para cumplir el rol de catálogo informativo capaz de buscar y consultar productos, visualización detallada de cada artículo, realización de compras en línea, captura de información necesaria para procesar los pedidos y mecanismos que faciliten la comunicación entre el negocio y sus clientes o potenciales compradores.

Al ser un prototipo de un sitio web funcional y no contar con un cliente real, la implementación de compras en línea se mantendrá únicamente en un entorno de desarrollo, aprovechando las herramientas de prueba que proporcionan plataformas como Stripe. El desarrollo del proyecto no contempla la realización de compras reales.

El sistema estará dirigido principalmente a clientes y compradores potenciales de la florería, así como al personal encargado de administrar la información de productos y atender los pedidos generados mediante la plataforma.

El proyecto no contempla el desarrollo de sistemas completos de contabilidad, nómina, administración de proveedores, control de almacén ni la automatización integral del proceso logístico de entrega, salvo las funciones necesarias para registrar o comunicar la información relacionada con los pedidos.

### Limitaciones

El desarrollo del proyecto estará condicionado por el tiempo disponible durante el periodo académico, por lo que el alcance de la solución deberá ajustarse a las funcionalidades que puedan ser diseñadas, implementadas y validadas dentro del plazo establecido.

Asimismo, el proyecto estará limitado por la cantidad de integrantes del equipo de desarrollo (4 personas) y por la experiencia técnica disponible, especialmente en aquellas tecnologías o herramientas que requieran una curva de aprendizaje adicional. Debido a ello, la implementación de determinadas funcionalidades podrá estar sujeta al tiempo necesario para investigar, aprender y adaptar nuevas tecnologías dentro del entorno del proyecto.

El presupuesto disponible también podrá limitar la integración de servicios externos, herramientas de pago, infraestructura de alojamiento u otros servicios que impliquen costos adicionales. En consecuencia, se priorizará el uso de herramientas gratuitas, versiones de prueba, planes académicos o entornos de desarrollo que permitan demostrar el funcionamiento de las características propuestas sin generar gastos innecesarios.

Finalmente, la solución se enfocará principalmente en la modernización de la plataforma web y en la mejora del proceso de compra digital, por lo que funcionalidades ajenas a este objetivo, como sistemas completos de contabilidad, nómina, gestión de proveedores o automatización integral del reparto, quedarán fuera del alcance inicial del proyecto.

Adicionalmente, algunas funcionalidades del sistema dependerán de servicios o plataformas externas, como la pasarela de pago, el envío de correos electrónicos, el alojamiento de la aplicación o cualquier otro servicio utilizado para complementar las operaciones de la plataforma. Por esta razón, el funcionamiento de dichas características podrá estar condicionado por las restricciones, disponibilidad, límites de uso y condiciones técnicas establecidas por los proveedores correspondientes. Cuando no sea posible utilizar estos servicios en un entorno real, se recurrirá a entornos de prueba o simulaciones que permitan validar el comportamiento esperado de la funcionalidad.

Por tratarse de un prototipo desarrollado con fines académicos y sin la participación de un cliente real durante su operación, las pruebas y validaciones del sistema estarán limitadas al entorno definido para el proyecto. Esto implica que aspectos relacionados con la operación continua del sistema, comportamiento ante grandes cantidades de usuarios, procesamiento de transacciones reales, logística de entregas y mantenimiento a largo plazo no podrán ser evaluados en las mismas condiciones que tendría una plataforma puesta en producción. La validación se concentrará principalmente en comprobar el correcto funcionamiento de los flujos y requerimientos definidos como parte del alcance del proyecto.

### MVP – Priorizado

El Producto Mínimo Viable (MVP) priorizado consistirá en una aplicación web de comercio electrónico capaz de cubrir el ciclo esencial de publicación, consulta y compra de productos, permitiendo validar el funcionamiento de la plataforma mediante una experiencia completa tanto para clientes como para administradores.

En esta primera versión, el sistema permitirá que un usuario cree una cuenta e inicie sesión para acceder a las funcionalidades necesarias para realizar una compra. El usuario podrá buscar productos disponibles, consultar su información detallada y agregarlos a un carrito de compras. Dentro del carrito podrá modificar la cantidad de los productos seleccionados, eliminar aquellos que ya no desee adquirir y finalmente confirmar la compra de uno o varios productos.

Para completar el proceso de compra, el usuario podrá registrar y administrar una dirección de entrega asociada a su cuenta. Una vez confirmada la operación, el sistema deberá registrar la compra y proporcionar al usuario una confirmación de que el proceso fue realizado correctamente.

De manera complementaria, el MVP contará con un panel de administración protegido mediante autenticación. Desde este panel, un administrador podrá consultar, registrar y modificar los productos disponibles en la plataforma, así como realizar su eliminación lógica y controlar su estado de disponibilidad. De esta forma, el catálogo mostrado a los clientes podrá mantenerse actualizado sin necesidad de implementar, en esta etapa, un sistema de control de inventario basado en cantidades.

El propósito principal del MVP será comprobar que la plataforma puede soportar correctamente el flujo fundamental del negocio: un administrador publica y mantiene productos disponibles, un cliente encuentra un producto de su interés, lo agrega a su carrito y completa su compra. Este flujo constituye la propuesta funcional mínima necesaria para demostrar la viabilidad del sistema antes de incorporar funcionalidades adicionales.

Por lo tanto, características como la lista de favoritos, la modificación de información personal y credenciales, el vaciado completo del carrito o la recuperación inmediata de productos eliminados podrán considerarse funcionalidades complementarias para iteraciones posteriores, ya que su ausencia no impide validar el proceso principal de comercialización.

El MVP tampoco contempla funcionalidades que no se encuentran definidas dentro de los requerimientos actuales, como seguimiento de envíos, control de existencias por unidades, promociones, reseñas o recomendaciones de productos. Estas capacidades podrán evaluarse posteriormente de acuerdo con los resultados obtenidos durante la validación de la primera versión.

## Requisitos Funcionales (RF) y Requisitos No Funcionales (RNF)

### Requerimientos funcionales (RF)

Los siguientes requerimientos funcionales se clasifican de acuerdo con los tipos de usuario y roles definidos para el sistema.

#### 4.1.1. Requerimientos Funcionales de Usuario/Cliente

##### RF-USER-01

- **Título:** Usuario crea una cuenta nueva.
- **Descripción:** El usuario podrá crear una cuenta proporcionando los datos requeridos por el sistema para acceder a las funcionalidades exclusivas de usuarios registrados.
- **Fundamento:** Permitir que una persona pueda registrarse en el sistema y acceder a funcionalidades asociadas a una cuenta, como la compra de productos o la gestión de favoritos.
- **Criterio de verificación:** Dado un usuario que proporcione datos válidos para el registro, cuando complete el proceso de creación de cuenta, el sistema deberá registrar la nueva cuenta y permitirle acceder a su interfaz de usuario correspondiente.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-02

- **Título:** Usuario busca productos.
- **Descripción:** El usuario podrá buscar productos registrados mediante el mecanismo de búsqueda proporcionado por el sistema.
- **Fundamento:** Facilitar al usuario la localización de productos sin necesidad de recorrer manualmente todo el catálogo.
- **Criterio de verificación:** Dados uno o más productos registrados que coincidan con el criterio de búsqueda ingresado por el usuario, cuando este realice una búsqueda, el sistema deberá mostrar los productos coincidentes.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-03

- **Título:** Usuario consulta los detalles de un producto.
- **Descripción:** El usuario podrá consultar la información detallada de un producto registrado y visible dentro de la aplicación.
- **Fundamento:** Proporcionar al usuario la información necesaria para conocer las características de un producto.
- **Criterio de verificación:** Dado un producto registrado y visible, cuando el usuario seleccione dicho producto, el sistema deberá mostrar sus datos asociados de manera detallada.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-04

- **Título:** Usuario agrega productos al carrito.
- **Descripción:** El usuario registrado podrá agregar uno o más productos a su carrito para incluirlos en una compra posterior.
- **Fundamento:** Permitir al usuario reunir varios productos y adquirirlos posteriormente mediante una misma compra.
- **Criterio de verificación:** Dado un producto que pueda ser agregado al carrito, cuando el usuario seleccione la opción correspondiente, el sistema deberá incorporar el producto al carrito y mostrarlo dentro de este.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-05

- **Título:** Usuario elimina productos del carrito.
- **Descripción:** El usuario registrado podrá eliminar del carrito uno o más productos que ya no desee incluir en su compra.
- **Fundamento:** Permitir al usuario modificar el contenido de su carrito antes de realizar una compra.
- **Criterio de verificación:** Dado un producto previamente agregado al carrito, cuando el usuario solicite eliminarlo, el sistema deberá remover dicho producto y actualizar el contenido del carrito.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-06

- **Título:** Usuario deshace la eliminación de un producto del carrito.
- **Descripción:** El usuario registrado podrá restaurar al carrito el último producto que haya eliminado.
- **Fundamento:** Permitir al usuario recuperar un producto eliminado del carrito por error o por una decisión posteriormente reconsiderada.
- **Criterio de verificación:** Dado que el usuario haya eliminado un producto del carrito, cuando seleccione la opción de deshacer la eliminación, el sistema deberá restaurar el último producto eliminado al carrito.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-07

- **Título:** Usuario vacía el carrito.
- **Descripción:** El usuario registrado podrá eliminar en una sola acción todos los productos contenidos en su carrito.
- **Fundamento:** Facilitar la eliminación simultánea de todos los productos almacenados en el carrito.
- **Criterio de verificación:** Dado un carrito que contenga uno o más productos, cuando el usuario seleccione la opción de vaciar el carrito, el sistema deberá eliminar todos los productos contenidos en este y mostrarlo vacío.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-08

- **Título:** Usuario aumenta la cantidad de un producto en el carrito.
- **Descripción:** El usuario registrado podrá aumentar la cantidad de unidades de un mismo producto previamente agregado al carrito.
- **Fundamento:** Permitir al usuario adquirir varias unidades de un mismo producto dentro de una sola compra.
- **Criterio de verificación:** Dado un producto existente en el carrito, cuando el usuario aumente su cantidad, el sistema deberá reflejar el incremento correspondiente en la cantidad del producto.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-09

- **Título:** Usuario disminuye la cantidad de un producto en el carrito.
- **Descripción:** El usuario registrado podrá disminuir la cantidad de unidades de un mismo producto previamente agregado al carrito.
- **Fundamento:** Permitir al usuario ajustar la cantidad de unidades de un producto antes de realizar la compra.
- **Criterio de verificación:** Dado un producto existente en el carrito con una cantidad mayor a una unidad, cuando el usuario disminuya su cantidad, el sistema deberá reflejar la reducción correspondiente en el carrito.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-10

- **Título:** Usuario realiza una compra de los productos del carrito.
- **Descripción:** El usuario registrado podrá realizar la compra de uno o más productos agregados previamente a su carrito.
- **Fundamento:** Permitir al usuario adquirir los productos que haya seleccionado dentro del sistema.
- **Criterio de verificación:** Dado un carrito que contenga uno o más productos disponibles para compra, cuando el usuario complete y confirme el proceso de compra definido por el sistema, este deberá registrar la compra y mostrar una confirmación al usuario.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-11

- **Título:** Usuario gestiona una lista de productos favoritos.
- **Descripción:** El usuario registrado podrá conservar productos de su interés dentro de una lista de favoritos.
- **Fundamento:** Permitir al usuario guardar productos de interés para poder consultarlos posteriormente sin necesidad de agregarlos al carrito.
- **Criterio de verificación:** Dado un producto registrado y visible, cuando el usuario lo marque como favorito, el sistema deberá asociarlo a su lista de favoritos y mostrarlo dentro de esta.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-12

- **Título:** Usuario modifica su información personal.
- **Descripción:** El usuario registrado podrá modificar los datos personales almacenados en su cuenta, como nombre, apellidos, teléfono y correo electrónico.
- **Fundamento:** Permitir al usuario mantener actualizada la información asociada a su cuenta.
- **Criterio de verificación:** Dado un usuario autenticado, cuando modifique uno o más datos personales válidos y confirme los cambios, el sistema deberá almacenar y mostrar la información actualizada.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-13

- **Título:** Usuario gestiona sus direcciones de entrega.
- **Descripción:** El usuario registrado podrá agregar, modificar o eliminar las direcciones de entrega asociadas a su cuenta.
- **Fundamento:** Permitir al usuario mantener actualizadas las direcciones utilizadas para la recepción de productos adquiridos mediante la aplicación.
- **Criterio de verificación:** Dada una cuenta de usuario, cuando éste agregue, modifique o elimine una dirección de entrega, el sistema deberá reflejar el cambio correspondiente en las direcciones asociadas a su cuenta.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-14

- **Título:** Usuario administra sus credenciales.
- **Descripción:** El usuario registrado podrá modificar las credenciales permitidas por el sistema para autenticarse en su cuenta.
- **Fundamento:** Permitir al usuario actualizar la información utilizada para acceder a su cuenta.
- **Criterio de verificación:** Dado un usuario autenticado, cuando modifique correctamente una credencial permitida y confirme el cambio, el sistema deberá almacenar la nueva información y utilizarla en autenticaciones posteriores.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-15

- **Título:** Usuario inicia sesión.
- **Descripción:** El usuario registrado podrá iniciar sesión en la aplicación utilizando las credenciales asociadas a su cuenta.
- **Fundamento:** Permitir al usuario autenticarse para acceder a las funcionalidades asociadas a una cuenta registrada.
- **Criterio de verificación:** Dada una cuenta registrada y credenciales válidas, cuando el usuario las ingrese en el formulario de inicio de sesión, el sistema deberá autenticarlo y permitirle acceder a las funcionalidades correspondientes a su cuenta.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-16

- **Título:** Usuario paga un pedido mediante una pasarela de pago.
- **Descripción:** El usuario podrá realizar el pago de un pedido utilizando la pasarela de pago integrada en la aplicación.
- **Fundamento:** Permitir al usuario completar el pago de su pedido en línea mediante un medio de pago electrónico proporcionado por un servicio externo especializado.
- **Criterio de verificación:** Dado un pedido pendiente de pago, cuando el usuario seleccione la opción de pagar y complete correctamente el proceso en la pasarela de pago, el sistema deberá recibir la confirmación de la transacción y registrar el pedido como pagado.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-17

- **Título:** Usuario cierra sesión.
- **Descripción:** El usuario autenticado podrá cerrar su sesión activa dentro de la aplicación. Al hacerlo, el sistema deberá finalizar la sesión y retirar su acceso a las funcionalidades que requieran autenticación.
- **Fundamento:** Permitir al usuario finalizar de manera explícita su acceso autenticado y evitar que su cuenta continúe disponible mediante una sesión que ya no desea utilizar.
- **Criterio de verificación:** Dada una sesión activa de usuario, cuando esté seleccione la opción de cerrar sesión, el sistema deberá invalidar la sesión y redirigirlo a una sección pública de la aplicación. Si posteriormente intenta acceder a una funcionalidad que requiera autenticación, el sistema deberá solicitarle iniciar sesión nuevamente.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-18

- **Título:** Usuario recibe la confirmación de su pedido.
- **Descripción:** El usuario deberá recibir una confirmación después de que su pedido haya sido registrado exitosamente en el sistema. La confirmación deberá incluir el folio asignado al pedido y será enviada al correo electrónico asociado a su cuenta.
- **Fundamento:** Permitir al usuario comprobar que su pedido fue recibido correctamente por el sistema y proporcionarle un identificador que permita hacer referencia al pedido durante su atención posterior.
- **Criterio de verificación:** Dado un pedido registrado exitosamente, el sistema deberá generar un folio único asociado al pedido y enviar al correo electrónico del usuario una confirmación que incluya dicho folio y la información principal del pedido.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-USER-19

- **Título:** Usuario recupera el acceso a su cuenta mediante el restablecimiento de contraseña.
- **Descripción:** El usuario podrá solicitar el restablecimiento de su contraseña cuando no pueda acceder a su cuenta utilizando sus credenciales actuales.
- **Fundamento:** Permitir al usuario recuperar el acceso a su cuenta en caso de haber olvidado su contraseña, sin requerir la intervención de un Administrador.
- **Criterio de verificación:** Dada una cuenta registrada con un correo electrónico asociado, cuando el usuario solicite recuperar su contraseña, el sistema deberá enviar al correo registrado un medio de verificación que permita establecer una nueva contraseña. Una vez completado correctamente el proceso, el usuario deberá poder autenticarse utilizando la nueva contraseña.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

#### 4.1.2. Requerimientos Funcionales de administrador

##### RF-ADMIN-01

- **Título:** Administrador inicia sesión.
- **Descripción:** El usuario Administrador podrá iniciar sesión en el panel de administración utilizando las credenciales válidas asociadas a una cuenta previamente registrada.
- **Fundamento:** Permitir que un usuario Administrador se autentique para acceder a las funcionalidades y privilegios correspondientes a su rol.
- **Criterio de verificación:** Dada una cuenta de Administrador registrada y credenciales válidas, cuando el Administrador las ingrese en el formulario de inicio de sesión, el sistema deberá autenticarlo y permitirle acceder al panel de administración.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-02

- **Título:** Administrador cierra sesión en el panel de administración.
- **Descripción:** El usuario Administrador podrá cerrar su sesión activa desde el panel de administración. Al hacerlo, el sistema deberá finalizar la sesión y retirar su acceso a las funcionalidades protegidas.
- **Fundamento:** Impedir que una sesión administrativa continúe siendo utilizada después de que el Administrador decida finalizarla.
- **Criterio de verificación:** Dada una sesión activa de Administrador, cuando este seleccione la opción de cerrar sesión, el sistema deberá invalidar la sesión y redirigirlo a la pantalla de inicio de sesión. Si posteriormente intenta acceder a una funcionalidad protegida sin autenticarse nuevamente, el sistema deberá denegar el acceso.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-03

- **Título:** Administrador consulta un producto.
- **Descripción:** El usuario Administrador podrá consultar la información de un producto previamente registrado.
- **Fundamento:** Permitir al Administrador revisar la información asociada a los productos registrados en el sistema.
- **Criterio de verificación:** Dado un producto previamente registrado, cuando el Administrador lo consulte, el sistema deberá mostrar el producto junto con sus datos asociados.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-04

- **Título:** Administrador crea un producto.
- **Descripción:** El usuario Administrador podrá registrar un nuevo producto proporcionando los datos requeridos por el sistema.
- **Fundamento:** Permitir al Administrador incorporar nuevos productos al catálogo de la aplicación.
- **Criterio de verificación:** Dados los datos válidos requeridos para un nuevo producto, cuando el Administrador confirme su registro, el sistema deberá almacenar el producto y permitir su consulta posterior con los datos registrados.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-05

- **Título:** Administrador edita un producto.
- **Descripción:** El usuario Administrador podrá modificar los datos asociados a un producto previamente registrado.
- **Fundamento:** Permitir al Administrador mantener actualizada la información de los productos registrados.
- **Criterio de verificación:** Dado un producto previamente registrado, cuando el Administrador modifique uno o más de sus datos válidos y confirme los cambios, el sistema deberá guardar las modificaciones y mostrarlas en consultas posteriores.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-06

- **Título:** Administrador elimina un producto.
- **Descripción:** El usuario Administrador podrá eliminar lógicamente un producto previamente registrado mediante un soft delete.
- **Fundamento:** Permitir retirar productos de la vista del usuario sin eliminar físicamente su información almacenada en el sistema.
- **Criterio de verificación:** Dado un producto previamente registrado, cuando el Administrador solicite su eliminación, el sistema deberá marcarlo como eliminado sin borrar físicamente su registro y deberá dejar de mostrarlo a los usuarios.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-07

- **Título:** Administrador gestiona la cantidad de un producto.
- **Descripción:** El usuario Administrador podrá gestionar la cantidad de un producto previamente registrado entre 0 o más.
- **Fundamento:** Permitir al Administrador indicar si un producto puede encontrarse disponible para los usuarios sin requerir el manejo de existencias o cantidades de inventario.
- **Criterio de verificación:** Dado un producto previamente registrado, cuando el Administrador modifique su estado de disponibilidad, el sistema deberá guardar el nuevo estado y mostrarlo correctamente en las consultas posteriores del producto.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-08

- **Título:** Administrador consulta los pedidos registrados.
- **Descripción:** El usuario Administrador podrá consultar una lista de los pedidos realizados por los usuarios dentro de la aplicación.
- **Fundamento:** Permitir al Administrador conocer los pedidos recibidos y acceder a la información necesaria para iniciar su atención.
- **Criterio de verificación:** Dado uno o más pedidos previamente registrados, cuando el Administrador acceda al panel de pedidos, el sistema deberá mostrar la lista de pedidos disponibles para su consulta.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-09

- **Título:** Administrador consulta el detalle de un pedido.
- **Descripción:** El usuario Administrador podrá consultar la información detallada de un pedido previamente registrado, incluyendo los productos solicitados, sus cantidades, el total correspondiente y los datos necesarios para contactar al usuario.
- **Fundamento:** Permitir al Administrador conocer el contenido de cada pedido y disponer de la información necesaria para continuar su atención mediante WhatsApp.
- **Criterio de verificación:** Dado un pedido previamente registrado, cuando el Administrador seleccione dicho pedido desde el panel de pedidos, el sistema deberá mostrar los productos solicitados, sus cantidades, el total del pedido y los datos de contacto necesarios del usuario.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-10

- **Título:** Administrador recibe una notificación de un nuevo pedido.
- **Descripción:** El sistema deberá notificar al usuario Administrador cuando un nuevo pedido sea registrado por un usuario.
- **Fundamento:** Permitir que el Administrador identifique oportunamente la existencia de nuevos pedidos que requieren atención.
- **Criterio de verificación:** Dado que un usuario complete y registre un nuevo pedido, el sistema deberá generar una notificación visible para el Administrador indicando la existencia del nuevo pedido.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RF-ADMIN-11

- **Título:** Administrador marca un pedido como atendido.
- **Descripción:** El usuario Administrador podrá marcar un pedido previamente registrado como atendido después de iniciar su atención mediante el medio de contacto establecido.
- **Fundamento:** Permitir al Administrador distinguir los pedidos nuevos de aquellos que ya han sido revisados y cuya atención ha comenzado fuera de la aplicación.
- **Criterio de verificación:** Dado un pedido registrado con estado de atención pendiente, cuando el Administrador lo marque como atendido, el sistema deberá guardar el cambio y mostrar el pedido con su nuevo estado en consultas posteriores.
- **Prioridad:** Media.
- **Estado:** Propuesto.

##### RF-ADMIN-12

- **Título:** Administrador restaura un producto eliminado.
- **Descripción:** El usuario Administrador podrá restaurar un producto previamente eliminado mediante soft delete para que vuelva a formar parte del catálogo activo.
- **Fundamento:** Permitir al Administrador recuperar productos eliminados sin necesidad de registrar nuevamente toda su información.
- **Criterio de verificación:** Dado un producto previamente eliminado mediante soft delete, cuando el Administrador solicite su restauración, el sistema deberá retirar su estado de eliminado, conservar sus datos asociados y permitir nuevamente su consulta dentro del catálogo correspondiente.
- **Prioridad:** Media.
- **Estado:** Propuesto.

##### RF-ADMIN-13

- **Título:** Administrador gestiona las categorías de productos.
- **Descripción:** El usuario Administrador podrá crear, consultar, modificar y eliminar categorías utilizadas para clasificar los productos registrados en el sistema.
- **Fundamento:** Permitir al Administrador organizar los productos del catálogo mediante categorías que faciliten su clasificación y consulta.
- **Criterio de verificación:** Dada una categoría de productos, cuando el Administrador realice una operación de creación, modificación o eliminación utilizando datos válidos, el sistema deberá reflejar el cambio correspondiente en las categorías disponibles y conservarlo en consultas posteriores.
- **Prioridad:** Media.
- **Estado:** Propuesto.

##### RF-ADMIN-14

- **Título:** Administrador consulta el panel de resumen.
- **Descripción:** El usuario Administrador podrá acceder a un panel principal que muestre un resumen de la información relevante para la administración de la aplicación.
- **Fundamento:** Permitir al Administrador obtener una visión general del estado actual del sistema y acceder de manera sencilla a sus principales funciones administrativas.
- **Criterio de verificación:** Dado un Administrador autenticado, cuando acceda al panel principal de administración, el sistema deberá mostrar correctamente la información de resumen definida para el sistema y proporcionar acceso a las principales secciones administrativas.
- **Prioridad:** Media.
- **Estado:** Propuesto.

##### RF-ADMIN-15

- **Título:** Administrador recupera el acceso a su cuenta mediante el restablecimiento de contraseña.
- **Descripción:** El usuario Administrador podrá solicitar el restablecimiento de su contraseña cuando no pueda acceder a su cuenta administrativa utilizando sus credenciales actuales.
- **Fundamento:** Permitir al Administrador recuperar el acceso al panel de administración en caso de haber olvidado su contraseña.
- **Criterio de verificación:** Dada una cuenta de Administrador registrada con un correo electrónico asociado, cuando el Administrador solicite recuperar su contraseña, el sistema deberá enviar al correo registrado un medio de verificación que permita establecer una nueva contraseña. Una vez completado correctamente el proceso, el Administrador deberá poder autenticarse utilizando la nueva contraseña.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

### Requerimientos No Funcionales (RNF)

Los siguientes requisitos no funcionales describen el comportamiento del sistema, serán redactados de manera que respeten la plantilla de los requisitos no funcionales de Volere (apariencia, usabilidad, operabilidad, mantenibilidad y seguridad).

#### 4.2.1. Requerimientos no funcionales de apariencia

##### RNF-L&F-01

- **Título:** El sistema presenta una apariencia visual clara y consistente.
- **Descripción:** La interfaz del sistema deberá mantener una apariencia visual sencilla, consistente y orientada a usuarios de un entorno comercial, utilizando elementos visuales que permitan identificar y comprender fácilmente las principales funciones de la aplicación.
- **Fundamento:** El sistema está dirigido a usuarios de un entorno comercial y no requiere conocimientos técnicos especializados para su uso. Una interfaz visual clara y consistente facilita la identificación de las funcionalidades y mejora la experiencia de uso.
- **Criterio de verificación:** Dada una evaluación de la interfaz por parte de usuarios representativos del público objetivo, al menos el 80 % deberá calificar la claridad y facilidad de comprensión visual de la interfaz con una puntuación igual o superior a 4 en una escala de 1 a 5.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-L&F-02 — Consistencia visual

- **Título:** La interfaz deberá mantener consistencia visual.
- **Descripción:** Las diferentes pantallas deberán utilizar de manera consistente los estilos definidos para tipografías, botones, formularios, colores y componentes visuales.
- **Fundamento:** Facilitar que el usuario identifique elementos similares y mantenga una experiencia visual uniforme durante el uso de la aplicación.
- **Criterio de verificación:** En una revisión de las pantallas principales del sistema, los componentes que tengan la misma función deberán utilizar el mismo patrón visual definido en la guía de estilos del proyecto.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-L&F-03 — Identidad visual de la florería

- **Título:** El sistema deberá representar la identidad visual del negocio.
- **Descripción:** La interfaz deberá utilizar los elementos visuales definidos para la florería, tales como logotipo, colores y elementos gráficos autorizados.
- **Fundamento:** Mantener coherencia entre la presencia digital y la identidad comercial del negocio.
- **Criterio de verificación:** Las pantallas principales visibles para clientes deberán utilizar el logotipo y los elementos visuales establecidos en la identidad gráfica aprobada para el negocio.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-L&F-04 — Diseño adaptable

Este podría ir en apariencia o usabilidad según cómo estén clasificando ustedes.

- **Título:** La interfaz deberá adaptarse a diferentes tamaños de pantalla.
- **Descripción:** La aplicación deberá conservar una presentación legible y funcional en dispositivos móviles y computadoras de escritorio.
- **Fundamento:** Los clientes podrán acceder a la tienda desde diferentes tipos de dispositivos.
- **Criterio de verificación:** Las funcionalidades principales deberán poder utilizarse sin pérdida de contenido ni desplazamiento horizontal obligatorio en resoluciones representativas de dispositivos móviles y de escritorio definidas para las pruebas.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

#### 4.2.2. Requerimientos no funcionales de usabilidad

##### RNF-USA-01

- **Título:** El sistema deberá ser comprensible para usuarios sin experiencia previa.
- **Descripción:** La interfaz deberá permitir que usuarios que no hayan utilizado previamente la aplicación, incluyendo aquellos con poca familiaridad con las compras en línea, puedan identificar y utilizar las funcionalidades principales mediante instrucciones, etiquetas y elementos de navegación claros.
- **Fundamento:** La aplicación estará dirigida a un público general, por lo que no se puede asumir que todos los usuarios tengan experiencia previa utilizando tiendas en línea. El sistema deberá facilitar el aprendizaje y uso de sus funciones principales sin requerir conocimientos técnicos ni capacitación previa.
- **Criterio de verificación:** Dado un grupo de usuarios representativos que no hayan utilizado previamente la aplicación, al menos el 80 % deberá completar sin asistencia externa las tareas de buscar un producto, consultar sus detalles, agregarlo al carrito y avanzar hasta el proceso de compra.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-USA-02

- **Título:** El sistema deberá ser fácil de utilizar y permitir el acceso sencillo a sus funcionalidades.
- **Descripción:** La interfaz del sistema deberá permitir que los usuarios localicen la información y accedan a las principales funcionalidades de manera sencilla, utilizando una navegación clara, consistente y comprensible.
- **Fundamento:** El sistema está dirigido a usuarios que no necesariamente poseen conocimientos técnicos, por lo que sus funcionalidades deberán poder utilizarse sin requerir capacitación especializada.
- **Criterio de verificación:** Dado un grupo de usuarios representativos del público objetivo, al menos el 80 % deberá completar correctamente las tareas principales del sistema sin asistencia externa y sin recibir instrucciones adicionales sobre el funcionamiento de la interfaz.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-USA-03 — Retroalimentación de acciones

- **Título:** El sistema deberá informar el resultado de las acciones del usuario.
- **Descripción:** La interfaz deberá proporcionar retroalimentación cuando una acción relevante sea completada, rechazada o produzca un error.
- **Fundamento:** Evitar que el usuario desconozca si una operación fue procesada correctamente.
- **Criterio de verificación:** Después de operaciones como agregar un producto al carrito, modificar información, iniciar sesión o completar una compra, el sistema deberá mostrar una indicación perceptible del resultado de la operación.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-USA-04 — Mensajes de error comprensibles

- **Título:** El sistema deberá presentar mensajes de error comprensibles.
- **Descripción:** Cuando una acción no pueda completarse, el sistema deberá informar al usuario mediante mensajes que describan el problema sin requerir conocimientos técnicos.
- **Fundamento:** Permitir que los usuarios comprendan qué ocurrió y puedan corregir la acción cuando sea posible.
- **Criterio de verificación:** Los errores mostrados en la interfaz no deberán exponer mensajes internos del servidor, código fuente, stack traces ni terminología técnica innecesaria, y deberán indicar la causa o acción correctiva cuando esta pueda determinarse.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-USA-05 — Navegación consistente

- **Título:** El sistema deberá mantener una navegación consistente.
- **Descripción:** Las opciones principales de navegación deberán conservar una ubicación y comportamiento uniforme entre las distintas secciones accesibles al usuario.
- **Fundamento:** Reducir el esfuerzo necesario para aprender y utilizar la aplicación.
- **Criterio de verificación:** Las opciones principales de navegación deberán permanecer disponibles en las vistas principales y mantener el mismo comportamiento durante el recorrido del usuario.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-USA-06 — Compra con pasos comprensibles

- **Título:** El proceso de compra deberá ser comprensible para el usuario.
- **Descripción:** El proceso requerido para completar una compra deberá presentar claramente las acciones y datos solicitados en cada etapa.
- **Fundamento:** Reducir errores y abandono durante el proceso de compra.
- **Criterio de verificación:** En una prueba con usuarios representativos, al menos el 80 % deberá poder completar una compra de prueba sin asistencia externa.
- **Prioridad:** Alta.
Este me parece muy apropiado para tu sistema, porque la venta es literalmente la razón de existir de la app.

#### 4.2.3. Requerimientos no funcionales de operabilidad

##### RNF-OPE-01 — Copias de respaldo

- **Título:** El sistema deberá permitir realizar respaldos de la información persistente.
- **Descripción:** La información almacenada por la aplicación deberá poder respaldarse para reducir el riesgo de pérdida de datos.
- **Fundamento:** Permitir la recuperación de información relevante en caso de pérdida o corrupción de los datos almacenados.
- **Criterio de verificación:** Deberá poder generarse una copia de respaldo de la información persistente y restaurarse en un entorno de prueba conservando los registros respaldados.
- **Prioridad:** Media/Alta.

#### 4.2.4. Requerimientos no funcionales de mantenibilidad

##### RNF-MANT-01 — Código organizado y modular

- **Título:** El sistema deberá mantener una estructura modular.
- **Descripción:** El código fuente deberá organizarse separando las responsabilidades principales del sistema, como usuarios, productos, pedidos, autenticación y administración.
- **Fundamento:** Facilitar la modificación, corrección y extensión de funcionalidades sin afectar innecesariamente otros componentes.
- **Criterio de verificación:** Cada funcionalidad principal definida para el sistema deberá encontrarse contenida dentro del módulo o componente correspondiente y no depender directamente de detalles internos de módulos no relacionados.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-MANT-02 — Configuración externa

- **Título:** El sistema deberá separar la configuración del código fuente.
- **Descripción:** Los valores configurables del sistema, como credenciales de servicios, claves, URLs y parámetros del entorno, deberán mantenerse separados del código fuente.
- **Fundamento:** Facilitar la configuración del sistema entre diferentes entornos y evitar modificaciones directas al código para realizar cambios operativos.
- **Criterio de verificación:** Ninguna credencial, contraseña, clave secreta o parámetro dependiente del entorno deberá encontrarse escrito directamente dentro del código fuente versionado.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-MANT-03 — Pruebas automatizadas

- **Título:** Las funcionalidades críticas deberán contar con pruebas automatizadas.
- **Descripción:** Las operaciones principales del sistema deberán disponer de pruebas automatizadas que permitan detectar regresiones después de modificaciones.
- **Fundamento:** Reducir la probabilidad de introducir errores en funcionalidades previamente implementadas.
- **Criterio de verificación:** Las funcionalidades consideradas críticas —autenticación, carrito, compra y administración de productos— deberán contar con al menos una prueba automatizada de su comportamiento principal.
- **Prioridad:** Media.
- **Estado:** Propuesto.

#### 4.2.5 Requerimientos no funcionales de seguridad

##### RNF-SEG-01 — Contraseñas protegidas

- **Título:** El sistema deberá almacenar las contraseñas de forma segura.
- **Descripción:** Las contraseñas de los usuarios no deberán almacenarse en texto plano.
- **Fundamento:** Evitar la exposición directa de las credenciales de los usuarios en caso de acceso no autorizado a los datos almacenados.
- **Criterio de verificación:** Al consultar el almacenamiento persistente del sistema, ninguna contraseña deberá encontrarse almacenada en su forma original y el proceso de autenticación deberá realizarse mediante comparación con su representación protegida.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-SEG-02 — Acceso restringido al panel administrativo

- **Título:** El sistema deberá restringir las funcionalidades administrativas.
- **Descripción:** Las funcionalidades del panel de administración deberán estar disponibles únicamente para usuarios autenticados con rol Administrador.
- **Fundamento:** Evitar que usuarios no autorizados puedan modificar productos, disponibilidad u otra información administrativa.
- **Criterio de verificación:** Dado un usuario no autenticado o sin rol Administrador, cualquier intento de acceder directamente a una funcionalidad administrativa deberá ser rechazado por el sistema.
- **Prioridad:** Alta.
- **Estado:** Propuesto.

##### RNF-SEG-03 — Validación de entradas

- **Título:** El sistema deberá validar los datos recibidos.
- **Descripción:** Los datos proporcionados por usuarios y administradores deberán validarse antes de ser procesados o almacenados.
- **Fundamento:** Evitar el almacenamiento de información inválida y reducir riesgos derivados del procesamiento de entradas malformadas.
- **Criterio de verificación:** Cuando una solicitud contenga información que no cumpla las reglas definidas para sus campos, el sistema deberá rechazarla sin almacenar los datos inválidos.
- **Prioridad:** Alta.

##### RNF-SEG-04 — Expiración de sesiones

- **Título:** Las sesiones deberán tener una duración limitada.
- **Descripción:** Las sesiones autenticadas no deberán permanecer válidas indefinidamente.
- **Fundamento:** Reducir el riesgo de acceso mediante sesiones abandonadas o credenciales de sesión obtenidas posteriormente.
- **Criterio de verificación:** Una sesión que exceda el periodo de validez establecido deberá dejar de permitir acceso a funcionalidades protegidas y requerir una nueva autenticación.
- **Prioridad:** Media.

## Análisis de riesgos

En este apartado se consideran suposiciones que podrían llegar a afectar el desarrollo del proyecto en cualquiera de sus etapas; se toman en cuenta la gravedad que tendría cada situación en caso de llegar a suceder y la probabilidad de que llegue a ocurrir. La manera de obtener el riesgo calculado es multiplicar el impacto de cada factor por su probabilidad de suceder.

El propósito de esta etapa del análisis es evaluar la viabilidad del proyecto, los riesgos que representa embarcarse en su desarrollo y, en mayor escala, qué tan beneficioso puede resultar el producto final en comparación a las potenciales dificultades u obstáculos.

| Riesgo | Impacto | Probabilidad | Riesgo calculado |
| --- | --- | --- | --- |
| Salida de miembros del equipo | 5 | 1 | 5 |
| Demasiados cambios imprevistos durante el desarrollo | 3 | 2 | 6 |
| Mala comunicación entre miembros del equipo | 1 | 1 | 1 |
| Retraso en el desarrollo por aprender tecnologías nuevas | 2 | 2 | 4 |
| Errores en el análisis del negocio | 5 | 2 | 10 |
| Falta o errores en la documentación | 4 | 1 | 4 |
| Mala estimación del presupuesto | 3 | 2 | 6 |
| Mala toma de decisiones | 4 | 2 | 8 |
| Elección de arquitecturas inadecuadas | 3 | 1 | 3 |
| Escasez o pérdida de recursos (tiempo, dinero, etc.) | 5 | 3 | 15 |
| Falta de realismo en el cronograma | 3 | 3 | 9 |
| Errores en la priorización de tareas | 2 | 3 | 6 |
| Ausencia involuntaria de miembros del equipo | 2 | 3 | 6 |
| Imprevistos en el seguimiento del proyecto | 3 | 4 | 12 |

Teniendo en consideración los valores de riesgo Bajo (1-6), Medio (8-12) y Alto (15-25), podemos afirmar que la mayoría de factores considerados permanecen en un nivel Bajo o Medio, teniendo solo la pérdida de recursos en un nivel Alto.

En general, se puede afirmar que el desarrollo del proyecto no supone riesgos mayores, salvo la pérdida de recursos, imprevistos o errores en el desarrollo o análisis del proyecto. Contar con esta información permite reconocer la importancia de realizar un riguroso análisis tanto del funcionamiento del negocio, así como de la administración de los recursos disponibles.

## Elección de metodología y roles de equipo

### SCRUM

Considerando las características del proyecto, el número de integrantes disponibles y el periodo establecido para concluir el desarrollo, se optó por adoptar Scrum como marco de trabajo ágil para organizar y dar seguimiento a las actividades del equipo.

La elección de Scrum responde principalmente a la necesidad de desarrollar el sistema de manera incremental. En lugar de concentrar todo el trabajo en una única etapa de desarrollo y realizar la validación hasta el final del proyecto, se busca dividir el producto en conjuntos pequeños de funcionalidades que puedan diseñarse, implementarse, probarse y revisarse periódicamente. Esto permitirá detectar errores, dificultades técnicas o desviaciones en los requerimientos con mayor anticipación y realizar los ajustes necesarios antes de continuar con etapas posteriores.

Este enfoque resulta especialmente conveniente debido al tiempo limitado del periodo académico. El proyecto cuenta con un cronograma previamente establecido y una fecha límite de entrega, por lo que mantener una revisión constante del avance permitirá identificar oportunamente retrasos y reorganizar las actividades pendientes de acuerdo con su prioridad. Las funcionalidades esenciales para el Producto Mínimo Viable tendrán prioridad sobre aquellas características complementarias que puedan ser implementadas posteriormente si el tiempo disponible lo permite.

Scrum también proporciona mecanismos que facilitan la comunicación entre los integrantes del equipo. Al trabajar mediante periodos cortos denominados Sprints, todos los miembros podrán conocer las actividades que se encuentran en desarrollo, las tareas pendientes, los problemas encontrados y el progreso realizado hacia los objetivos establecidos. Para este proyecto se propone trabajar con Sprints de aproximadamente una semana, aprovechando la organización semanal utilizada dentro del cronograma general de desarrollo.

Al inicio de cada Sprint se realizará una planificación en la que se seleccionarán las actividades prioritarias que puedan ser atendidas durante dicho periodo. Estas actividades formarán parte del Sprint Backlog y deberán contribuir al cumplimiento de un objetivo concreto del proyecto. Durante el Sprint, los integrantes tendrán comunicación constante respecto al progreso de las tareas y a los impedimentos encontrados.

Al finalizarlo, se revisarán las funcionalidades desarrolladas para comprobar que cumplen con los requerimientos y criterios de aceptación establecidos antes de considerarlas terminadas.

De igual manera, al cierre de cada Sprint se analizará el funcionamiento interno del equipo con la finalidad de identificar problemas relacionados con la coordinación, distribución del trabajo, herramientas utilizadas o decisiones técnicas. Esto permitirá realizar ajustes para las siguientes iteraciones y evitar que los mismos problemas se repitan durante todo el periodo de desarrollo.

La elección de Scrum también considera que las habilidades técnicas de los integrantes del equipo no se concentran en una sola área. Existen diferencias en cuanto a experiencia en programación, documentación, diseño de interfaces y organización técnica. En este contexto, trabajar mediante un equipo multidisciplinario permite aprovechar las fortalezas individuales y distribuir las actividades de acuerdo con las capacidades de cada integrante, manteniendo al mismo tiempo la posibilidad de colaborar en tareas de otras áreas cuando sea necesario.

Esta flexibilidad resulta particularmente importante cuando alguna funcionalidad involucra tecnologías con las que el equipo todavía no cuenta con suficiente experiencia. En lugar de considerar el plan inicial como una secuencia inalterable de actividades, Scrum permite inspeccionar periódicamente los resultados obtenidos y adaptar el trabajo futuro de acuerdo con las dificultades encontradas, el conocimiento adquirido y las necesidades actuales del proyecto.

Por lo tanto, la adopción de Scrum no busca únicamente dividir el proyecto en tareas, sino establecer un proceso continuo de planificación, desarrollo, verificación y adaptación. Mediante este enfoque se pretende disminuir el riesgo de acumular errores hasta las etapas finales del proyecto y mantener una visión compartida del estado actual del producto entre todos los integrantes.

### Organización del proyecto

El trabajo pendiente del proyecto será administrado mediante un Product Backlog, compuesto por las funcionalidades, requerimientos, correcciones y actividades necesarias para alcanzar el Producto Mínimo Viable. Los elementos del backlog serán organizados de acuerdo con su importancia para el funcionamiento del sistema y las dependencias existentes entre las distintas funcionalidades.

Para cada Sprint se seleccionará un conjunto viable de elementos del Product Backlog y se establecerá un objetivo específico. El equipo será responsable de determinar la manera en que se distribuirá y realizará el trabajo seleccionado, tomando en consideración la experiencia de cada integrante y la carga de trabajo existente.

Las funcionalidades terminadas deberán ser revisadas antes de considerarse parte de un incremento válido del producto. Para ello se tomarán como referencia los requerimientos funcionales y no funcionales, así como sus correspondientes criterios de aceptación o verificación. Una funcionalidad no deberá considerarse terminada únicamente por encontrarse implementada, sino hasta haber sido revisada y comprobada de acuerdo con las condiciones establecidas para ella.

La organización mediante Sprints también permitirá mantener una relación directa entre el cronograma general del proyecto y el trabajo realizado por el equipo. De esta manera, el progreso podrá evaluarse periódicamente y no únicamente al finalizar el desarrollo completo de la plataforma.

### Roles del equipo

Scrum establece tres responsabilidades principales dentro del Scrum Team: Product Owner, Scrum Master y Developers. Para adaptar dichas responsabilidades a las características del equipo y del proyecto académico, se propone la siguiente distribución.

Es importante señalar que la asignación de estos roles define principalmente las responsabilidades de coordinación y seguimiento de cada integrante, pero no limita completamente las actividades que pueden realizar. Debido al tamaño reducido del equipo, será necesario que todos los integrantes colaboren en diferentes actividades cuando las necesidades del proyecto lo requieran.

#### Sergio Ortiz — Scrum Master y líder técnico

Sergio Ortiz desempeñará principalmente la responsabilidad de Scrum Master, además de funcionar como referente técnico del equipo durante el desarrollo del proyecto.

Como Scrum Master, será responsable de facilitar la aplicación de Scrum dentro del equipo, promover la comunicación entre los integrantes y procurar que las actividades establecidas para cada Sprint puedan desarrollarse de manera adecuada. También deberá identificar impedimentos que afecten el progreso del equipo y colaborar en la búsqueda de alternativas para resolverlos.

Debido a que cuenta con una visión técnica más amplia sobre las diferentes áreas involucradas en el desarrollo de software, también apoyará al equipo en la evaluación de decisiones relacionadas con arquitectura, backend, frontend, bases de datos, integración de servicios y organización general del código.

Su función como líder técnico no implicará realizar por cuenta propia todas las decisiones o actividades del proyecto. Su propósito será servir como punto de referencia cuando existan dudas técnicas, facilitar la discusión de alternativas y procurar que las decisiones adoptadas sean compatibles con los objetivos y restricciones del sistema.

Entre sus principales responsabilidades estarán:

- Facilitar la planificación y revisión de los Sprints.
- Dar seguimiento al avance general del equipo.
- Identificar y ayudar a resolver impedimentos técnicos u organizativos.
- Apoyar en decisiones relacionadas con arquitectura y tecnologías.
- Participar en el desarrollo de funcionalidades que requieran mayor conocimiento técnico.
- Revisar integraciones entre los diferentes componentes del sistema.
- Promover estándares comunes de desarrollo y calidad.
- Facilitar la comunicación entre los integrantes cuando existan dependencias entre sus actividades.

Aunque Sergio tendrá la responsabilidad adicional de liderazgo técnico dentro del proyecto académico, la distribución específica del trabajo continuará realizándose de manera colaborativa, procurando conservar el principio de autogestión del equipo utilizado por Scrum.

#### Luis Astorga — Product Owner & Developer

Luis Astorga desempeñará principalmente la responsabilidad de Product Owner, manteniendo al mismo tiempo participación directa en actividades de desarrollo y documentación del proyecto.

La elección de este rol se relaciona con su capacidad para trabajar tanto en programación como en la estructuración y documentación de información. Dentro del proyecto será responsable de mantener una visión clara de las funcionalidades que deben ser desarrolladas y de procurar que los elementos del Product Backlog representen correctamente las necesidades previamente identificadas.

Como Product Owner, deberá organizar y priorizar los elementos del Product Backlog considerando la importancia de cada funcionalidad para el Producto Mínimo Viable, así como las restricciones de tiempo existentes. También participará en la aclaración de requerimientos y criterios de aceptación cuando existan dudas durante su implementación.

Entre sus principales responsabilidades estarán:

- Mantener y organizar el Product Backlog.
- Establecer y revisar la prioridad de las funcionalidades.
- Procurar que los elementos del backlog sean claros y comprensibles.
- Verificar que el trabajo desarrollado corresponda con los requerimientos definidos.
- Apoyar en la elaboración y actualización de la documentación del proyecto.
- Registrar decisiones importantes realizadas durante el desarrollo.
- Participar directamente en tareas de programación.
- Colaborar con el Scrum Master y el resto del equipo durante la planificación de cada Sprint.

Debido a que el proyecto no cuenta con un cliente real participando permanentemente en el desarrollo, el Product Owner también servirá como referencia interna para mantener alineadas las decisiones del equipo con las necesidades y objetivos del negocio definidos durante el análisis del proyecto.

#### Ariel Ruacho — Diseño UI & Developer

Ariel Ruacho desempeñará principalmente el rol de Developer, orientando su participación a la implementación de funcionalidades previamente definidas y a las actividades técnicas necesarias para convertir los requerimientos del sistema en componentes funcionales.

Su participación se enfocará principalmente en tareas de desarrollo claramente delimitadas, integración de componentes, adaptación o transformación de información y construcción de funcionalidades cuyo comportamiento haya sido previamente establecido mediante los requerimientos y criterios de aceptación.

Este perfil resulta útil dentro del proceso incremental, ya que permite distribuir trabajo de implementación que requiere constancia y seguimiento sobre especificaciones previamente definidas.

Entre sus principales responsabilidades estarán:

- Implementar funcionalidades correspondientes al Sprint.
- Desarrollar componentes de frontend o backend según las necesidades del proyecto.
- Realizar integración entre componentes previamente definidos.
- Implementar operaciones de consulta, registro, modificación y transformación de información.
- Participar en pruebas y corrección de errores.
- Comunicar oportunamente bloqueos o dificultades encontradas durante una tarea.
- Colaborar en la integración de su trabajo con el desarrollado por los demás integrantes.
- Participar en la estimación y planificación de las actividades técnicas.

#### Yuridia Reyes — Diseño UX/UI

Yuridia Reyes formará parte de los Developers, con una especialización principalmente orientada al diseño de interfaces, experiencia de usuario y presentación visual de la aplicación.

Su experiencia relacionada con entornos visuales, diseño y elementos gráficos será aprovechada para definir y mantener la identidad visual del sistema, así como para procurar que las interfaces desarrolladas sean comprensibles, consistentes y adecuadas para los usuarios finales.

Su participación no se limitará únicamente a la elaboración de elementos gráficos. Dentro de Scrum, el término Developer comprende a los integrantes que contribuyen directamente a la creación del incremento del producto, por lo que las actividades de diseño, prototipado, validación visual e implementación de interfaces forman parte del trabajo necesario para obtener un producto utilizable.

Entre sus principales responsabilidades estarán:

- Diseñar y mantener la identidad visual de la plataforma.
- Elaborar propuestas y prototipos de interfaces.
- Definir distribución, jerarquía y comportamiento visual de las pantallas.
- Mantener consistencia entre colores, tipografías, componentes y elementos gráficos.
- Colaborar en la implementación de las interfaces del frontend.
- Revisar la adaptación de la interfaz a diferentes tamaños de pantalla.
- Apoyar en la evaluación de usabilidad de los flujos principales.
- Verificar que la implementación final conserve las características definidas durante el diseño.

### Responsabilidades compartidas

A pesar de contar con responsabilidades principales diferentes, los cuatro integrantes conformarán un único equipo y compartirán la responsabilidad sobre la calidad del producto desarrollado.

Las tareas no deberán considerarse responsabilidad exclusiva de una persona únicamente por encontrarse relacionadas con su especialidad. Cuando exista disponibilidad o sea necesario resolver algún impedimento, los integrantes podrán colaborar entre sí, revisar el trabajo de otros miembros o participar en actividades distintas a las que realizan habitualmente.

De manera conjunta, el equipo será responsable de mantener actualizado el trabajo correspondiente a cada Sprint, comunicar oportunamente los problemas encontrados, participar en las revisiones del producto y procurar que cada incremento cumpla con los requerimientos y criterios establecidos antes de considerarlo terminado.

La distribución propuesta busca aprovechar las principales fortalezas identificadas dentro del equipo: Sergio Ortiz en coordinación y conocimiento técnico general; Luis Astorga en desarrollo, análisis y documentación; Ariel Ruacho en implementación y ejecución de tareas técnicas; y Yuridia Reyes en diseño, experiencia de usuario e interfaces gráficas. Esta combinación permite conformar un equipo multidisciplinario capaz de atender las diferentes áreas necesarias para desarrollar el prototipo dentro del periodo establecido.

## Separación del proyecto en tareas

Las actividades necesarias para el desarrollo del proyecto se derivan de los requerimientos funcionales y no funcionales definidos previamente, así como de las actividades técnicas necesarias para hacer posible su implementación, verificación y despliegue.

Con la finalidad de mantener trazabilidad entre los requerimientos y el trabajo realizado por el equipo, las actividades se organizarán en las fases de análisis, diseño conceptual y visual, implementación, pruebas y despliegue. Cada actividad contará con un responsable o grupo de responsables, una estimación relativa de esfuerzo, las dependencias necesarias para iniciar su ejecución y un criterio de terminado que permita determinar objetivamente cuándo puede considerarse completada.

Debido a la adopción de Scrum como marco de trabajo, el esfuerzo será estimado utilizando Story Points (SP). Estos valores no representan una cantidad exacta de horas, sino una estimación relativa que considera la complejidad, cantidad de trabajo, incertidumbre y conocimientos necesarios para completar una actividad.

Se utilizará la siguiente escala:

| Story Points | Esfuerzo relativo |
| --- | --- |
| 1 SP | Muy bajo |
| 2 SP | Bajo |
| 3 SP | Medio |
| 5 SP | Alto |
| 8 SP | Muy alto o con incertidumbre considerable |

Las estimaciones podrán ser revisadas por el equipo durante la planificación de cada Sprint conforme se obtenga mayor conocimiento acerca de la implementación.

### Fase de análisis

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Elaborar y mantener el documento de requisitos basado en ISO/IEC/IEEE 29148:2018 | Todos | Análisis general del proyecto | 5 SP | Análisis inicial del problema | El documento contiene contexto, alcance, restricciones, requerimientos funcionales, no funcionales, interfaces y demás apartados definidos para el proyecto, y ha sido revisado por el equipo. |
| Definir requerimientos funcionales | Sergio Ortiz y Luis Astorga | Necesidades de Cliente y Administrador | 5 SP | Definición del alcance y usuarios | Cada funcionalidad contemplada dispone de identificador, descripción, fundamento, criterio de verificación, prioridad y estado. |
| Definir requerimientos no funcionales | Sergio Ortiz y Luis Astorga | Necesidades de calidad, seguridad, usabilidad, mantenibilidad y operabilidad | 5 SP | Alcance y requerimientos funcionales preliminares | Los atributos de calidad relevantes cuentan con requisitos verificables y un criterio objetivo de aceptación. |
| Definir el Producto Mínimo Viable | Sergio Ortiz y Luis Astorga | RF y objetivos del negocio | 3 SP | Requerimientos funcionales preliminares | Se encuentran identificadas y documentadas las funcionalidades mínimas necesarias para validar el propósito principal del sistema. |
| Elaborar el modelo inicial de datos | Sergio Ortiz | RF relacionados con usuarios, productos, categorías, pedidos, carrito y administración | 5 SP | Requerimientos funcionales | Se encuentran identificadas las principales entidades, atributos y relaciones necesarias para soportar las funcionalidades definidas. |
| Elaborar diagrama de contexto | Sergio Ortiz y Luis Astorga | Alcance e interfaces externas | 3 SP | Definición de actores y sistemas externos | El sistema, usuarios, servicios externos y flujos principales de información se encuentran representados y revisados. |
| Elaborar diagrama de clases | Sergio Ortiz y Luis Astorga | RF y modelo de datos | 5 SP | Modelo inicial de datos | Se encuentran representadas las clases principales, sus atributos, responsabilidades y relaciones de acuerdo con el comportamiento previsto del sistema. |

### Fase de diseño conceptual y visual

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Elaborar diagramas de casos de uso | Sergio Ortiz y Luis Astorga | RF de Cliente y Administrador | 5 SP | RF aprobados | Cada funcionalidad principal puede relacionarse con al menos un actor y caso de uso correspondiente. |
| Elaborar diagramas de secuencia | Sergio Ortiz y Luis Astorga | Flujos críticos de los RF | 8 SP | Casos de uso y arquitectura preliminar | Los flujos principales representan correctamente la interacción entre usuario, interfaz, backend, base de datos y servicios externos involucrados. |
| Elaborar modelo conceptual | Sergio Ortiz y Luis Astorga | RF y modelo de datos | 5 SP | Análisis del dominio | Las entidades y relaciones importantes del dominio se encuentran identificadas sin depender todavía de detalles físicos de la base de datos. |
| Elaborar Modelo Entidad-Relación (MER) | Sergio Ortiz y Luis Astorga | Modelo conceptual | 5 SP | Modelo conceptual aprobado | Todas las entidades persistentes, atributos, identificadores y relaciones necesarias se encuentran representadas. |
| Elaborar Modelo Entidad-Relación Extendido (EMER) cuando corresponda | Sergio Ortiz y Luis Astorga | MER | 3 SP | MER | Las especializaciones, generalizaciones u otras relaciones extendidas necesarias se encuentran representadas correctamente. |
| Elaborar bocetos y wireframes | Yuridia Reyes y Ariel Ruacho | RF de interacción y RNF de usabilidad | 5 SP | Casos de uso y flujos principales | Existen wireframes de las pantallas necesarias para catálogo, búsqueda, detalle, carrito, autenticación, compra y administración. |
| Elaborar diseño visual en Figma | Yuridia Reyes y Ariel Ruacho | Wireframes y RNF de apariencia/usabilidad | 8 SP | Wireframes aprobados | Las vistas principales cuentan con diseño visual consistente, componentes reutilizables, tipografía, colores, estados y adaptación prevista para escritorio y dispositivos móviles. |

### Fase de implementación

Las actividades de implementación se descomponen por módulos funcionales. Esto evita considerar “desarrollar el backend” o “desarrollar el frontend” como una sola tarea, debido a que su tamaño impediría estimar correctamente el esfuerzo y verificar objetivamente su terminación.

#### Preparación y persistencia de datos

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Mapear el modelo conceptual al modelo lógico de base de datos | Sergio Ortiz y Luis Astorga | MER/EMER y RF persistentes | 5 SP | Modelo de datos aprobado | Se encuentran definidas tablas, claves primarias, claves foráneas, restricciones y relaciones necesarias para implementar el modelo en el SGBD seleccionado. |
| Configurar proyecto backend y conexión a base de datos | Todos, coordinado por Sergio Ortiz | Infraestructura requerida por todos los RF | 3 SP | Modelo lógico | El backend inicia correctamente, se conecta al SGBD y permite ejecutar migraciones o mecanismos equivalentes sin errores. |
| Crear datos iniciales de prueba | Todos | Necesidades de desarrollo y pruebas | 3 SP | Esquema de base de datos | Existen usuarios, administrador, productos, categorías y demás registros suficientes para probar los principales flujos del sistema. |

#### Autenticación y usuarios

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Implementar registro de clientes | Todos | RF-USER-01 | 5 SP | BD y autenticación base | Un usuario puede registrarse con datos válidos; los datos se almacenan correctamente y los datos inválidos son rechazados. |
| Implementar inicio y cierre de sesión de Cliente | Todos | RF-USER-15 y RF-USER-17 | 5 SP | Registro y autenticación | El sistema autentica credenciales válidas, rechaza las inválidas y termina correctamente una sesión cuando el usuario lo solicita. |
| Implementar autenticación y autorización de Administrador | Todos | RF-ADMIN-01 y RF-ADMIN-02 | 5 SP | Autenticación base | Solo usuarios con rol Administrador pueden acceder a los endpoints y vistas administrativas protegidas. |
| Implementar recuperación de contraseña | Todos | RF-USER-19 y RF-ADMIN-15 | 5 SP | Servicio de correo y autenticación | Un usuario puede solicitar recuperación, recibir un mecanismo de verificación y establecer una nueva contraseña válida. |
| Implementar gestión de información personal, credenciales y direcciones | Todos | RF-USER-12, RF-USER-13 y RF-USER-14 | 5 SP | Autenticación de Cliente | Los cambios válidos se almacenan y pueden consultarse posteriormente desde la cuenta correspondiente. |

#### Catálogo y administración de productos

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Implementar consulta y búsqueda de productos | Todos | RF-USER-02, RF-USER-03 y RF-ADMIN-03 | 5 SP | BD con productos | Cliente y Administrador pueden consultar los productos correspondientes y las búsquedas regresan resultados según los criterios definidos. |
| Implementar creación y edición de productos | Todos | RF-ADMIN-04 y RF-ADMIN-05 | 5 SP | Panel administrativo y modelo de producto | Un Administrador puede registrar y modificar productos, y los cambios permanecen almacenados. |
| Implementar eliminación lógica y restauración de productos | Todos | RF-ADMIN-06 y RF-ADMIN-12 | 5 SP | Gestión de productos | Los productos eliminados dejan de mostrarse al Cliente sin perderse físicamente y pueden ser restaurados posteriormente. |
| Implementar control de disponibilidad o existencia | Todos | RF-ADMIN-07 | 3 SP | Gestión de productos | Los cambios realizados por el Administrador modifican correctamente la disponibilidad mostrada al Cliente y restringen acciones cuando corresponda. |
| Implementar gestión de categorías | Todos | RF-ADMIN-13 | 5 SP | Productos y modelo de categorías | El Administrador puede crear, consultar, editar y desactivar/eliminar categorías, y estas pueden utilizarse para clasificar productos. |
| Implementar favoritos | Todos | RF-USER-11 | 3 SP | Autenticación y catálogo | El Cliente autenticado puede agregar y retirar productos de favoritos y consultar posteriormente su lista. |

#### Carrito y compra

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Implementar agregado de productos al carrito | Todos | RF-USER-04 | 5 SP | Catálogo y disponibilidad | Los productos disponibles pueden agregarse al carrito y permanecen asociados al usuario o sesión correspondiente. |
| Implementar eliminación y vaciado de carrito | Todos | RF-USER-05 y RF-USER-07 | 3 SP | Carrito | El usuario puede eliminar productos individuales o retirar todos los productos y los totales se actualizan correctamente. |
| Implementar deshacer eliminación | Todos | RF-USER-06 | 3 SP | Eliminación del carrito | El último producto eliminado puede ser restaurado con la cantidad que poseía anteriormente. |
| Implementar modificación de cantidades | Todos | RF-USER-08 y RF-USER-09 | 3 SP | Carrito | El usuario puede aumentar o disminuir cantidades respetando las reglas definidas y los importes se recalculan correctamente. |
| Implementar generación de pedido | Todos | RF-USER-10 | 8 SP | Carrito, usuario y direcciones | Una compra confirmada genera un pedido persistente asociado al usuario, productos, cantidades, dirección y total correspondientes. |
| Integrar pasarela de pago en ambiente de prueba | Todos | RF-USER-16 | 8 SP | Pedido generado y servicio de pago | Una transacción de prueba exitosa es confirmada por el proveedor y el sistema actualiza el estado del pedido sin procesar dinero real. |
| Implementar confirmación del pedido por correo | Todos | RF-USER-18 | 5 SP | Pedido y servicio de correo | Todo pedido registrado exitosamente obtiene un folio único y genera el correo de confirmación correspondiente. |

#### Administración de pedidos

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Implementar consulta de pedidos | Todos | RF-ADMIN-08 | 5 SP | Generación de pedidos | El Administrador puede visualizar los pedidos registrados con su información principal. |
| Implementar detalle de pedido | Todos | RF-ADMIN-09 | 3 SP | Consulta de pedidos | El Administrador puede consultar productos, cantidades, total y datos necesarios para atender un pedido. |
| Implementar notificaciones de nuevos pedidos | Todos | RF-ADMIN-10 | 5 SP | Pedidos y panel administrativo | El panel indica la existencia de un nuevo pedido sin requerir revisar manualmente toda la lista. |
| Implementar cambio de estado de atención | Todos | RF-ADMIN-11 | 3 SP | Consulta de pedidos | El Administrador puede cambiar el estado de un pedido y el nuevo estado permanece registrado. |
| Implementar panel de resumen | Todos | RF-ADMIN-14 | 5 SP | Productos, pedidos y usuarios | El Administrador visualiza correctamente la información de resumen definida para el sistema. |

#### Implementación del frontend

La implementación visual se realizará de manera paralela a los servicios correspondientes del backend.

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Implementar catálogo, búsqueda y detalle de producto | Todos | RF-USER-02 y RF-USER-03 | 5 SP | Diseño Figma y API de productos | Las vistas consumen información real del backend y permiten navegar correctamente por el catálogo y los detalles. |
| Implementar vistas de autenticación y cuenta | Todos | RF-USER-01, 12, 13, 14, 15, 17 y 19 | 5 SP | APIs de usuario y autenticación | Los formularios permiten ejecutar correctamente las operaciones correspondientes y muestran retroalimentación al usuario. |
| Implementar carrito | Todos | RF-USER-04 a RF-USER-09 | 5 SP | API de carrito | Las operaciones del carrito pueden realizarse desde la interfaz y sus cambios se reflejan correctamente. |
| Implementar flujo de compra y pago | Todos | RF-USER-10, RF-USER-16 y RF-USER-18 | 8 SP | Carrito, pedidos y pasarela | El usuario puede recorrer desde el carrito hasta la confirmación de una transacción de prueba sin errores bloqueantes. |
| Implementar panel administrativo | Todos | RF-ADMIN-01 a RF-ADMIN-15 | 8 SP | APIs administrativas | Las funcionalidades administrativas previstas pueden ejecutarse mediante la interfaz sin necesidad de interactuar directamente con la API. |
| Implementar diseño adaptable | Todos, con revisión principal de Yuridia Reyes y Ariel Ruacho | RNF de apariencia y usabilidad | 5 SP | Interfaces principales implementadas | Las pantallas prioritarias funcionan correctamente en las resoluciones definidas para escritorio y dispositivos móviles. |

### Fase de pruebas

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Diseñar e implementar pruebas unitarias y automatizadas | Yuridia Reyes y Ariel Ruacho | RNF-MANT relacionado con pruebas y RF críticos | 8 SP | Funcionalidades implementadas | Las funcionalidades críticas cuentan con pruebas automatizadas, estas pueden ejecutarse repetidamente y finalizan satisfactoriamente. |
| Verificar peticiones a la API | Todos | Todos los RF implementados mediante backend | 5 SP | Endpoints implementados | Se han probado casos válidos, inválidos y de autorización mediante Postman u otra herramienta definida y las respuestas corresponden con el comportamiento esperado. |
| Ejecutar pruebas de integración | Todos | Flujos que involucran frontend, backend, BD y servicios externos | 5 SP | Módulos integrados | Los principales componentes intercambian información correctamente y los flujos críticos funcionan de extremo a extremo. |
| Ejecutar pruebas de usabilidad | Todos | RNF de usabilidad | 5 SP | Interfaz estable | Se ejecutan los escenarios definidos con usuarios representativos y se recopilan los resultados necesarios para comprobar los criterios cuantitativos establecidos. |
| Ejecutar pruebas de aceptación de requerimientos | Todos | RF y RNF | 8 SP | Desarrollo funcionalmente completo | Cada requerimiento prioritario ha sido comparado contra su criterio de verificación y se registra como aprobado o pendiente de corrección. |
| Corregir defectos críticos encontrados | Todos | Resultados de pruebas | 5–8 SP | Ejecución de pruebas | No permanecen defectos conocidos que impidan completar los flujos principales definidos en el MVP. |

### Fase de despliegue

| Tarea | Responsable(s) | Derivada de | Esfuerzo | Dependencias | Criterio de terminado |
| --- | --- | --- | --- | --- | --- |
| Preparar o contratar infraestructura de alojamiento | Yuridia Reyes y Ariel Ruacho | Necesidad de despliegue del prototipo | 5 SP | Aplicación suficientemente estable | Existe un entorno accesible capaz de ejecutar frontend, backend y base de datos con la configuración necesaria. |
| Configurar variables y servicios del entorno de despliegue | Yuridia Reyes y Ariel Ruacho | RNF de configuración y seguridad | 3 SP | Infraestructura disponible | Las variables necesarias se encuentran configuradas fuera del código fuente y no existen secretos almacenados en el repositorio. |
| Desplegar frontend, backend y base de datos | Yuridia Reyes y Ariel Ruacho | Producto integrado | 5 SP | Infraestructura y pruebas principales aprobadas | La aplicación puede accederse desde el entorno de despliegue y completar los flujos principales sin depender del entorno local de desarrollo. |
| Ejecutar pruebas posteriores al despliegue | Todos | MVP completo | 3 SP | Aplicación desplegada | Autenticación, catálogo, carrito, compra de prueba y panel administrativo funcionan en el entorno desplegado. |
| Monitorear funcionamiento del prototipo | Todos | Operación del sistema | 3 SP | Despliegue terminado | Durante el periodo definido de evaluación se revisan errores de ejecución, disponibilidad y comportamiento general, documentándose las incidencias encontradas. |

### Criterio general de terminado

Además de los criterios particulares definidos para cada actividad, una funcionalidad desarrollada no podrá considerarse terminada únicamente porque su código haya sido escrito.

Para que un elemento de trabajo pueda considerarse Done, deberá cumplir, cuando corresponda, con las siguientes condiciones:

- La funcionalidad o actividad satisface el requerimiento del cual fue derivada.
- El criterio de aceptación o verificación correspondiente puede demostrarse satisfactoriamente.
- El código compila y ejecuta sin errores que impidan utilizar la funcionalidad.
- Los datos proporcionados por el usuario son validados de acuerdo con las reglas correspondientes.
- Las pruebas automatizadas asociadas continúan ejecutándose correctamente.
- La funcionalidad ha sido integrada con los componentes de los que depende.
- Otro integrante del equipo ha revisado el resultado cuando la naturaleza de la actividad lo permita.
- No existen defectos conocidos de severidad crítica relacionados con la funcionalidad.
- La documentación afectada por el cambio ha sido actualizada.
- El trabajo se encuentra integrado en la versión compartida del proyecto y puede ser demostrado en el entorno de desarrollo o pruebas definido por el equipo.

Este criterio general permitirá evitar que una actividad sea marcada como terminada cuando únicamente se haya completado una parte de su implementación y proporcionará al equipo una referencia común para evaluar los incrementos producidos al finalizar cada Sprint.

## Cronograma

Para el desarrollo del proyecto se optó por un periodo de tiempo de 10 semanas; el mismo inicia el lunes 11 de octubre del 2028 y concluye el 20 de diciembre del 2028. Está por determinar qué integrante del equipo será encargado de cada rol y por lo tanto, las tareas que le corresponden.

### 8.1. Semana 01 (12/10/2028 - 18/10/2028)

#### 8.1.1. G-01 Configurar backend, base de datos y datos de prueba

- **Rol:** General
- **Tipo:** Infra
- **Prioridad:** Alta

**Criterios de aceptación:**

- Proyecto base corriendo con conexión a la BD.
- Migraciones de modelos.
- Seed con productos, categorías, un admin y pedidos de ejemplo (para hacer el panel de pedidos antes del checkout).

#### 8.1.2. G-02 Configurar frontend y layouts base

- **Rol:** General
- **Tipo:** Infra
- **Prioridad:** Alta

**Criterios de aceptación:**

- Layout de cliente, header con buscador, carrito y cuenta; footer; botón flotante de WhatsApp
- Layout de admin: menú lateral y encabezado con el usuario
- Colores y tipografías de la guía de estilo (Playfair Display + Inter)

#### 8.1.3. G-03 Autenticación base, roles y protección de rutas

- **Rol:** General
- **Tipo:** Infra
- **Prioridad:** Alta

**Criterios de aceptación:**

- Contraseñas guardadas con hash
- Sesión o token que lleve el rol del usuario
- Middleware que bloquee rutas de admin a quien no sea admin (401 / 403)
- Pruebas de acceso denegado

### 8.2. Semana 02 (19/10/2028 - 25/10/2028)

#### 8.2.1. RF-ADM-01 Iniciar sesión en el panel de administración

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** A1 -  Inicio de sesión

**Criterios de aceptación:**

- Con credenciales válidas entra al panel
- Con credenciales incorrectas muestra error sin decir cuál dato está mal
- El enlace "Volver al sitio de clientes" funciona

#### 8.2.2. RF-ADM-02 Cerrar sesión

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** Menú lateral

**Criterios de aceptación:**

- La sesión se invalida en el servidor, no solo en el navegador
- Redirige al login
- Si regresa con el botón de atrás o pega una URL del panel, se le niega el acceso

#### 8.2.3. RF-ADM-03 Consultar y buscar productos (incluye eliminados)

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** A2 · Productos

**Criterios de aceptación:**

- Tabla con nombre, SKU, categoría, precio, disponibilidad y estado
- Buscar por nombre o SKU
- Filtros: todos, disponibles, no disponibles, eliminados
- Paginación
- Indicadores: visibles, no disponibles y eliminados

#### 8.2.4. RF-CLI-01 Ver catálogo con disponibilidad

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 01 · Inicio / Catálogo

**Criterios de aceptación:**

- Solo salen productos no eliminados
- Cada tarjeta muestra precio y disponibilidad
- Disponible → "Agregar al carrito"; no disponible → "Preguntar por WhatsApp"
- Chips de categoría

### 8.3. Semana 03 (28/10/2028 - 1/11/2028)

#### 8.3.1. RF-ADM-04 Crear producto con imágenes

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** A3 · Crear / editar producto

**Criterios de aceptación:**

- Formulario con nombre, categoría, precio, SKU, descripción y "qué incluye"
- Validaciones: obligatorios, precio mayor a 0, SKU único
- Subir imágenes JPG o PNG de máximo 5 MB
- Al guardar aparece en la lista de admin y en el catálogo

#### 8.3.2. RF-ADM-05 Editar producto

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** A3 · Crear / editar producto

**Criterios de aceptación:**

- El formulario carga los datos actuales
- Cancelar no guarda nada
- Los cambios se ven en la lista de admin y en el catálogo

#### 8.3.3. RF-CLI-03 Buscar productos

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 02 · Resultados de búsqueda

**Criterios de aceptación:**

- Busca por nombre, descripción o categoría
- Mensaje amigable cuando no hay resultados
- Nunca regresa productos eliminados

#### 8.3.4. RF-CLI-04 Filtrar y ordenar resultados

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 02 · Resultados de búsqueda

**Criterios de aceptación:**

- Filtros: solo disponibles, ocasión y rango de precio
- Botón para limpiar filtros
- Ordenar por relevancia y por precio
- Los filtros se combinan con la búsqueda

#### 8.3.5. RF-CLI-05 Ver detalle de producto

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 03 · Detalle de producto

**Criterios de aceptación:**

- Imágenes, precio, descripción, qué incluye y disponibilidad
- Selector de cantidad y botones de agregar, apartar y WhatsApp
- Si el producto está eliminado, página de "no encontrado"
- "También te puede gustar" es opcional

#### 8.3.6. RF-USER-11 Gestionar lista de productos favoritos

- **Rol:** Cliente
- **Prioridad:** Media
- **Pantallas:** 01, 03 y nueva pantalla "Mis Favoritos" (Cuenta)

**Criterios de aceptación:**

- Botón (icono de corazón) en el catálogo y detalle de producto para agregar/quitar
- Lógica para restringir el botón solo a usuarios con sesión iniciada
- Nueva vista en el perfil del cliente para consultar todos los productos guardados
- Validar que si un administrador elimina (soft delete) un producto, este desaparezca de los favoritos

### 8.4. Semana 04 (2/11/2028 - 8/11/2028)

#### 8.4.1. RF-ADM-08 Eliminar producto (soft delete)

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** A4 · Confirmar eliminación

**Criterios de aceptación:**

- Modal de confirmación con el nombre del producto
- Se marca como eliminado, no se borra de la BD
- Desaparece del catálogo y búsqueda de cliente
- Admin lo sigue viendo como "Eliminado"
- Definir qué pasa si está en el carrito de alguien

#### 8.4.2. RF-ADM-07 Restaurar producto eliminado

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** A2 (botón "Restaurar")

**Criterios de aceptación:**

- Botón "Restaurar" solo en productos eliminados
- Vuelve a ser visible para clientes con sus mismos datos

#### 8.4.3. RF-ADM-08 Cambiar la disponibilidad de un producto

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** A2 (switch en la tabla) y A3

**Criterios de aceptación:**

- Switch en la tabla y en el formulario
- El cliente ve el cambio al recargar
- Un producto no disponible no se puede agregar al carrito

#### 8.4.4. RF-CLI-08 Crear cuenta

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 07 · Crear cuenta

**Criterios de aceptación:**

- Nombre, correo, teléfono, contraseña, confirmación y aceptar aviso de privacidad
- Correo único, contraseña con mínimo de caracteres y que ambas coincidan
- Al terminar queda con sesión iniciada y regresa a donde estaba

#### 8.4.5. RF-CLI-07 Iniciar sesión como cliente

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 07 (pestaña Iniciar sesión)

**Criterios de aceptación:**

- Con datos válidos entra y el header muestra "Hola, [nombre]"
- Error genérico si algo está mal
- Si tiene productos en el carrito antes de entrar, no se pierden

#### 8.4.6. RF-CLI-08 Cerrar sesión como cliente

- **Rol:** Cliente
- **Prioridad:** Alta

**Criterios de aceptación:**

- Opción en el menú de cuenta del header
- Después de cerrar sesión ya no puede ver datos de su cuenta

### 8.5. Semana 05 (9/11/2028 - 15/11/2028)

#### 8.5.1. RF-ADM-09 Administrar categorías / ocasiones

- **Rol:** Admin
- **Prioridad:** Media
- **Pantalla:** Ocasiones Especiales & Campañas + modal "Añadir Nueva Ocasión"

**Criterios de aceptación:**

- Crear, editar y desactivar categorías
- Asignar productos a una categoría
- Las categorías activas salen en los filtros del cliente

#### 8.5.2. RF-ADM-10 Consultar pedidos y apartados

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** A5 · Pedidos y apartados

**Criterios de aceptación:**

- Tabla con folio, cliente, productos, tipo, entrega, total y estado
- Buscar por folio o nombre del cliente
- Filtros por fecha (hoy, semana, todos) y tipo

#### 8.5.3. RF-CLI-10 Agregar producto al carrito

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantallas:** 01, 02, 03 y 04 · Carrito

**Criterios de aceptación:**

- Se puede agregar desde catálogo, búsqueda y detalle
- Si ya estaba, se suma la cantidad
- El contador del header se actualiza
- No deja agregar productos no disponibles
- Definir dónde se guarda el carrito sin sesión y cómo pasa a la cuenta

#### 8.5.4. RF-CLI-11 Eliminar producto del carrito

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 04 · Carrito

**Criterios de aceptación:**

- Botón "Eliminar" en cada producto
- Subtotal y total se recalculan

#### 8.5.5. RF-CLI-12 Deshacer la eliminación en el carrito

- **Rol:** Cliente
- **Prioridad:** Media
- **Pantalla:** 04 · Carrito

**Criterios de aceptación:**

- Después de eliminar sale el aviso con "Deshacer"
- El producto regresa con la misma cantidad
- Solo aplica al último eliminado

#### 8.5.6. RF-CLI-13 Cambiar la cantidad de un producto en el carrito

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 04 · Carrito

**Criterios de aceptación:**

- Botones + y −, mínimo 1
- Subtotal por producto, envío y total se actualizan

### 8.6. Semana 06 (18/11/2028 - 22/11/2028)

#### 8.6.1. RF-ADM-10 Sistema de notificaciones de nuevos pedidos

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** Vista global del panel de administración (Header / Menú lateral)

**Criterios de aceptación:**

- Configurar conexión en tiempo real (WebSockets) o peticiones periódicas (Polling) desde el frontend.
- Indicador visual (icono de campana o globo rojo con contador) siempre visible en el panel.
- La alerta debe mostrar el folio del pedido recién ingresado.
- Al hacer clic en la notificación, redirigir al detalle del pedido y limpiar el contador

#### 8.6.2. RF-ADM-11 Ver el detalle de un pedido

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** Detalle de Orden

**Criterios de aceptación:**

- Datos de contacto del cliente
- Productos, cantidades, entrega, total y estado del pago
- Botón para regresar a la lista

#### 8.6.3. RF-ADM-12 Cambiar el estado de un pedido

- **Rol:** Admin
- **Prioridad:** Alta
- **Pantalla:** Detalle de Orden

**Criterios de aceptación:**

- Estados definidos en G-02
- Solo cambios válidos (no pasar de cancelado a entregado)
- Se guarda quién hizo el cambio y cuándo

### 8.7. Semana 07 (23/11/2028 - 29/11/2028)

#### 8.7.1. RF-ADM-13 Contactar al cliente por WhatsApp desde el pedido

- **Rol:** Admin
- **Prioridad:** Media
- **Pantallas:** A5 y Detalle de Orden

**Criterios de aceptación:**

- Botón que abre wa.me con el teléfono del cliente y el folio en el mensaje
- Solo es un enlace, sin API de WhatsApp

#### 8.7.2. RF-ADM-14 Panel de resumen

- **Rol:** Admin
- **Prioridad:** Media
- **Pantalla:** Vista del Administrador

**Criterios de aceptación:**

- Pedidos de hoy, apartados pendientes, por entregar hoy y ventas del día (prueba)
- Últimos pedidos con enlace a su detalle

#### 8.7.3. RF-CLI-18 Pagar con Stripe (modo de prueba)

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 05 · Checkout

**Criterios de aceptación:**

- Solo llaves de prueba en .env, nunca en el repo
- Con la tarjeta 4242 4242 4242 4242 el pago se aprueba
- Con una tarjeta de prueba de rechazo sale error y el pedido no queda pagado
- El pago se confirma en el servidor (webhook), no solo desde el front
- El total lo calcula el back

#### 8.7.4. RF-CLI-17 Confirmación del pedido y correo

- **Rol:** Cliente
- **Prioridad:** Alta
- **Pantalla:** 08 · Confirmación de compra

**Criterios de aceptación:**

- Pantalla con folio, entrega, dirección, últimos 4 dígitos de la tarjeta y total
- Correo de confirmación (con un servicio de prueba está bien)
- El carrito queda vacío

### 8.8. Semana 08 (30/11/2028 - 8/12/2028)

#### 8.8.1. RF-ADM-15 Recuperar contraseña

- **Rol:** Admin
- **Prioridad:** Baja
- **Pantalla:** A1 ("¿Olvidaste tu contraseña?")

**Criterios de aceptación:**

- Enlace por correo con token que caduque
- Si no da tiempo, quitar el enlace

#### 8.8.2. G-04 Diseño responsivo

- **Rol:** General
- **Prioridad:** Media

**Criterios de aceptación:**

- Vistas de cliente usables en celular (375 px)
- Panel de admin usable al menos en tablet

#### 8.8.3. G-05 Seguridad básica

- **Rol:** General
- **Prioridad:** Alta

**Criterios de aceptación:**

- Validar en el servidor todo lo que llega del front
- Límite de intentos en el login de admin
- Revisar que no haya llaves ni contraseñas en el historial del repo
- Un cliente no puede ver pedidos de otro

#### 8.8.4. G-08 Pruebas de los flujos principales

- **Rol:** General
- **Tipo:** QA
- **Prioridad:** Alta

**Criterios de aceptación:**

- Buscar → agregar al carrito → pagar con Stripe de prueba
- Buscar → apartar sin pagar
- Admin: crear, editar, eliminar, restaurar y cambiar disponibilidad
- Admin: ver pedido y cambiar estado

### 8.9. Semana 09 (7/12/2028 - 13/12/2028)

#### 8.9.1. G-07 Despliegue del prototipo

- **Rol:** General
- **Tipo:** Infra
- **Prioridad:** Alta

**Criterios de aceptación:**

- Front, back y BD publicados en un hosting
- Stripe sigue en modo de prueba
- Datos de demo cargados para la presentación

#### 8.9.2. G-08 Corrección de bugs y revisión final

- **Rol:** General
- **Tipo:** Infra
- **Prioridad:** Alta

**Criterios de aceptación:**

- Cerrar o mover al backlog los bugs abiertos
- Revisión cruzada: cada quien prueba el módulo de otro

_Backlog (sin milestone)_

### 8.10. Semana 10 (14/12/2028 - 20/12/2028)

La última semana está dedicada a concluir y solucionar posibles contratiempos que hayan surgido en las semanas anteriores y que no hayan permitido cerrar el desarrollo en el tiempo previamente establecido.

### 8.11. Cronograma en GitHub

[GitHub Projects — Cronograma del proyecto](https://github.com/users/jruachomartinez-design/projects/4/views/1)

## Elección de estructura web y tecnologías

La selección de la estructura y las tecnologías utilizadas en el proyecto considera principalmente el tipo de aplicación que se pretende desarrollar, la experiencia previa del equipo, el tiempo disponible durante el periodo académico y la facilidad para mantener separados los diferentes componentes del sistema.

Se busca utilizar herramientas que permitan construir una aplicación web organizada, modular y comprensible para los integrantes del equipo, evitando introducir tecnologías cuya complejidad no proporcione un beneficio proporcional a las necesidades actuales del proyecto.

### Estructura web

Para el desarrollo de la plataforma se utilizará una arquitectura cliente-servidor, separando la interfaz utilizada por los usuarios de la lógica encargada de procesar las operaciones y almacenar la información. La solución estará compuesta principalmente por tres niveles: presentación, lógica de aplicación y persistencia de datos.

#### Capa de presentación

La capa de presentación estará constituida por una aplicación web desarrollada mediante Vue.js. Esta será ejecutada desde el navegador del usuario y será responsable de mostrar las diferentes vistas de la plataforma, capturar las acciones realizadas por los usuarios y presentar la información recibida desde el servidor.

La aplicación seguirá principalmente un modelo de Single Page Application (SPA). Esto permitirá que la navegación entre las diferentes secciones de la plataforma pueda realizarse dinámicamente desde el navegador sin requerir que el servidor genere nuevamente una página HTML completa después de cada interacción.

Dentro de esta capa existirán dos conjuntos principales de interfaces:

- Interfaz de Cliente, destinada a la consulta del catálogo, búsqueda de productos, visualización de detalles, gestión del carrito, favoritos, autenticación y realización de pedidos.
- Interfaz de Administración, destinada a usuarios con rol Administrador para la gestión de productos, categorías, disponibilidad, pedidos y demás funcionalidades administrativas.

Ambas interfaces formarán parte del mismo sistema, pero las funciones administrativas estarán restringidas mediante mecanismos de autenticación y autorización.

La navegación entre vistas será administrada mediante un sistema de rutas del lado del cliente. Las vistas públicas, como el catálogo o la consulta de productos, podrán ser utilizadas sin autenticación cuando los requerimientos así lo permitan, mientras que aquellas relacionadas con la cuenta del usuario o el panel administrativo requerirán una sesión válida y los permisos correspondientes.

#### Capa de lógica de aplicación

La lógica principal del sistema será implementada mediante una aplicación backend desarrollada con Node.js, TypeScript y NestJS.

El backend funcionará como intermediario entre la interfaz gráfica y la base de datos. El frontend no tendrá acceso directo a la información almacenada, sino que deberá realizar solicitudes al backend para consultar o modificar los datos del sistema.

La comunicación entre frontend y backend se realizará mediante una API REST, utilizando HTTP como protocolo de comunicación y JSON como formato principal para el intercambio de información.

La API proporcionará los endpoints necesarios para las diferentes áreas funcionales del proyecto, entre ellas:

- Autenticación y usuarios.
- Productos.
- Categorías.
- Carrito de compras.
- Favoritos.
- Pedidos.
- Pagos.
- Administración.

La aplicación backend se organizará de manera modular, separando las responsabilidades correspondientes a los diferentes dominios del sistema. Esta organización pretende evitar concentrar toda la lógica del proyecto en un único componente y facilitar tanto el mantenimiento como las pruebas y modificación de funcionalidades.

El backend también será responsable de validar los datos recibidos, verificar permisos, aplicar las reglas de negocio correspondientes y coordinar la comunicación con servicios externos.

#### Capa de persistencia

La persistencia de información se realizará mediante PostgreSQL como sistema gestor de bases de datos relacional.

La base de datos almacenará la información persistente necesaria para el funcionamiento de la plataforma, incluyendo usuarios, productos, categorías, pedidos, direcciones, relaciones de favoritos, contenido del carrito y demás entidades definidas durante el modelado de datos.

El backend será el único componente de la aplicación que se comunicará directamente con la base de datos. Para facilitar la correspondencia entre las estructuras utilizadas dentro del código y las tablas almacenadas en PostgreSQL, se utilizará TypeORM como Object-Relational Mapper (ORM).

Esto permitirá representar las principales entidades del sistema mediante estructuras de TypeScript y administrar relaciones, consultas y migraciones manteniendo una separación entre la lógica de negocio y los detalles particulares de acceso a la base de datos.

#### Integración con servicios externos

Determinadas funcionalidades podrán requerir comunicación con servicios externos al sistema.

Entre las principales integraciones contempladas se encuentran:

- Una pasarela de pago utilizada exclusivamente en modo de prueba para simular el procesamiento de transacciones.
- Un servicio de correo electrónico para la confirmación de pedidos y procesos relacionados con las cuentas.
- Redirecciones o enlaces hacia WhatsApp para facilitar la comunicación entre los clientes y el personal de la florería.

Estas integraciones serán administradas desde el backend siempre que impliquen información sensible, credenciales privadas o validación del resultado de una operación.

De esta manera, la estructura general propuesta puede representarse mediante el siguiente flujo:

```text
Usuario → Aplicación Vue.js → API REST en NestJS → TypeORM → PostgreSQL
```

Y, cuando sea necesario NestJS para servicios externos de pago, correo o comunicación. Esta separación permitirá desarrollar, probar y mantener individualmente las diferentes partes del sistema. Asimismo, evita que el frontend dependa directamente de la implementación de la base de datos y permite modificar componentes internos sin afectar necesariamente a toda la aplicación.

Debido al tamaño y alcance académico del proyecto, no se considera necesaria una arquitectura distribuida basada en microservicios. El backend será desarrollado como una aplicación modular única, debido a que esta estructura proporciona una separación suficiente de responsabilidades sin introducir la complejidad operativa adicional que implicaría administrar múltiples servicios independientes.

### Tecnologías elegidas

#### Diseño conceptual — StarUML y dbdiagram.io

Para el diseño conceptual del sistema se utilizarán StarUML y dbdiagram.io. StarUML será utilizado principalmente para la elaboración de diagramas UML, como diagramas de clases, casos de uso y diagramas de secuencia. Estos modelos permitirán representar visualmente la estructura y el comportamiento esperado del sistema antes y durante su implementación. El uso de estos diagramas facilitará la discusión de decisiones entre los integrantes del equipo y permitirá detectar inconsistencias conceptuales antes de trasladarlas al código.

Por otra parte, dbdiagram.io será utilizado para representar la estructura de la base de datos. La herramienta permite definir tablas, atributos y relaciones mediante DBML, proporcionando una representación visual del modelo de datos. La combinación de ambas herramientas permitirá separar el modelado general del software del modelado específicamente relacionado con la persistencia de información.

#### Diseño visual y wireframes — Google Drawings y Figma

Para las primeras etapas de diseño de interfaces se utilizará Google Drawings como herramienta para la elaboración rápida de bocetos y wireframes de baja fidelidad. Estos bocetos permitirán definir inicialmente la distribución de elementos, jerarquía de información, navegación y organización general de las diferentes pantallas sin invertir tiempo prematuramente en detalles visuales. Posteriormente se utilizará Figma para desarrollar prototipos de mayor fidelidad y establecer la apariencia visual final del sistema.

En Figma se definirán elementos como:

- Colores.
- Tipografías.
- Botones.
- Formularios.
- Componentes reutilizables.
- Estados visuales.
- Distribución de contenido.
- Adaptación de interfaces a diferentes tamaños de pantalla.

El uso de prototipos permitirá validar la organización visual y los principales flujos de navegación antes de implementar completamente las interfaces.

#### Backend — TypeScript, Node.js y NestJS

El backend será desarrollado utilizando TypeScript sobre Node.js mediante NestJS. Node.js permitirá ejecutar JavaScript y TypeScript del lado del servidor, mientras que NestJS proporcionará una estructura organizada para desarrollar la API y separar las funcionalidades mediante módulos, controladores y servicios. La utilización de TypeScript permitirá definir tipos de manera estática durante el desarrollo, facilitando la detección anticipada de determinados errores y proporcionando herramientas adicionales de autocompletado y análisis del código. NestJS también facilitará la implementación de elementos necesarios para el proyecto, como:

- Validación de datos.
- Autenticación.
- Autorización mediante roles.
- Separación modular.
- Acceso a base de datos.
- Manejo centralizado de errores.
- Pruebas automatizadas.

La elección de esta combinación tecnológica también permite mantener TypeScript como lenguaje principal tanto para la lógica del servidor como, en caso de adoptarlo, para diferentes partes del frontend, reduciendo el número de lenguajes que el equipo necesita mantener durante el proyecto.

#### Frontend — Vue.js, Vue Router, Pinia y Vite

La interfaz web será desarrollada utilizando Vue.js. La principal razón para su elección es la experiencia previa de los integrantes del equipo con este framework, lo cual reduce considerablemente la curva de aprendizaje y permite dedicar una mayor parte del periodo de desarrollo a las funcionalidades específicas del proyecto. Vue permitirá desarrollar la interfaz mediante componentes reutilizables, facilitando la separación de las diferentes secciones y elementos visuales.

Se utilizará Vue Router para administrar la navegación interna de la aplicación. Esto permitirá definir las diferentes rutas correspondientes al catálogo, detalle de productos, carrito, cuenta del usuario y panel administrativo, así como aplicar restricciones de navegación cuando una sección requiera autenticación. Para aquellos datos que necesiten compartirse entre múltiples vistas o componentes se utilizará Pinia como herramienta de administración de estado global.

Pinia será especialmente útil para información como:

- Estado de autenticación.
- Información básica del usuario.
- Contenido del carrito.
- Productos favoritos.
- Información que deba conservarse durante la navegación entre distintas vistas.

No toda la información de la interfaz será almacenada mediante Pinia. Los datos utilizados únicamente por un componente podrán mantenerse dentro de su estado local, evitando utilizar almacenamiento global cuando no resulte necesario.

Finalmente, se utilizará Vite como herramienta de desarrollo y construcción del frontend, permitiendo ejecutar el entorno local, procesar los archivos utilizados por Vue y generar la versión optimizada de la aplicación destinada al despliegue.

#### Persistencia — PostgreSQL y TypeORM

Se utilizará PostgreSQL como sistema gestor de bases de datos principal. La información manejada por el proyecto presenta relaciones claramente definidas entre entidades como usuarios, productos, categorías, pedidos, direcciones y elementos de compra, por lo que un modelo relacional se adapta adecuadamente a las necesidades del sistema. PostgreSQL permitirá definir restricciones, relaciones e integridad entre los diferentes registros almacenados. Esto resulta especialmente importante en operaciones relacionadas con pedidos y usuarios, donde debe mantenerse consistencia entre diferentes entidades.

Para comunicar NestJS con PostgreSQL se utilizará TypeORM. TypeORM permitirá definir entidades y relaciones desde TypeScript, así como administrar operaciones de persistencia y cambios en la estructura de la base de datos mediante migraciones. Como alternativa técnica, en caso de presentarse dificultades durante el despliegue de PostgreSQL dentro del tiempo disponible, podrá considerarse el uso de MySQL, debido a que los integrantes del equipo cuentan con experiencia previa trabajando con este sistema gestor. Debido a que ambos utilizan un modelo relacional, el cambio no modificaría la arquitectura general planteada, aunque requeriría comprobar la compatibilidad de las consultas, tipos y migraciones utilizadas.

#### Pruebas de API — Postman

Se utilizará Postman durante el desarrollo y las pruebas de la API. Esta herramienta permitirá ejecutar manualmente solicitudes HTTP hacia los diferentes endpoints del backend sin depender de que las interfaces del frontend se encuentren terminadas.

Mediante Postman podrán verificarse operaciones como:

- Registro e inicio de sesión.
- Consulta de productos.
- Creación y modificación de registros.
- Operaciones del carrito.
- Generación de pedidos.
- Acceso a rutas protegidas.
- Manejo de solicitudes inválidas.

Esto permitirá desarrollar y probar el backend de manera independiente antes de integrar completamente sus funcionalidades con Vue.

#### Sistema de control de versiones — Git y GitHub

Se utilizará Git como sistema de control de versiones y GitHub como plataforma para almacenar y compartir el repositorio del proyecto. Todos los integrantes del equipo cuentan con experiencia previa utilizando repositorios, ramas, commits y resolución básica de conflictos mediante Git, por lo que la elección permite evitar una curva de aprendizaje adicional. El uso de Git permitirá conservar el historial de modificaciones realizadas sobre el proyecto y trabajar mediante ramas independientes antes de incorporar cambios a las ramas compartidas.

GitHub permitirá centralizar el repositorio y facilitar:

- Colaboración entre integrantes.
- Revisión de cambios.
- Pull Requests.
- Issues.
- Seguimiento del historial.
- Administración de ramas.
- Respaldo remoto del código fuente.

La integración de cambios deberá realizarse procurando evitar modificaciones directas sobre las ramas principales cuando se trate de funcionalidades aún en desarrollo.

#### Administración del trabajo — GitHub Projects

Para administrar el Product Backlog, las actividades correspondientes a los Sprints y el progreso general del proyecto se utilizará GitHub Projects. Su integración directa con GitHub permitirá relacionar las actividades del proyecto con Issues y elementos existentes en el repositorio. Mediante esta herramienta se podrá visualizar el estado de cada actividad utilizando categorías como:

- Pendiente.
- En progreso.
- En revisión.
- Terminada.

Asimismo, podrán registrarse responsables, prioridades, dependencias y demás información utilizada para organizar el desarrollo. La utilización conjunta de GitHub, Issues y GitHub Projects permitirá mantener la administración del código y el seguimiento de actividades dentro de un mismo ecosistema, reduciendo la necesidad de utilizar plataformas adicionales para el control del proyecto.

## Wireframes

### Vista de clientes

### Vista de administrador

Diseño visual de los wireframes digitales en Figma:

[Zantedeschia – Prototipo web florería (Figma)](https://www.figma.com/design/8B9hbomwnvzfCugkOHx48Q/Zantedeschia-%E2%80%93-Prototipo-web-florer%C3%ADa?node-id=129-47&t=9MJUzgKgBL4e6biA-1)

## Definición de contenido

La definición de contenido establece qué información se presentará en cada una de las vistas del sistema, de dónde proviene, quién es responsable de mantenerla y con qué requerimiento se relaciona. Este apartado se elaboró a partir del diseño visual desarrollado en Figma (apartado 10.3) y de los requerimientos funcionales y no funcionales definidos en la sección 4, de manera que el equipo cuente con una referencia común al construir las interfaces en Vue.js y los servicios del backend.

Los textos, nombres de productos, precios, nombres de clientes y cifras que aparecen en el prototipo tienen un carácter ilustrativo. En la aplicación, dicho contenido será sustituido por la información registrada en la base de datos o capturada por los usuarios, conforme a lo descrito en los siguientes apartados.

### 9.1. Criterios generales del contenido

Todo el contenido de la plataforma se redactará en español de México, con un tono cálido, cercano y profesional, acorde con la identidad de una florería dedicada a arreglos conmemorativos. Para dirigirse al Cliente se utilizará la segunda persona del singular («tú»), tal como se presenta en el prototipo (por ejemplo, «¿Ya tienes una cuenta?» o «Tus arreglos y flores predilectas»). En el panel de administración se empleará un lenguaje directo y operativo.

Para mantener la consistencia entre pantallas (RNF-L&F-02), los datos se presentarán con los siguientes formatos:

| Elemento | Formato definido | Ejemplo |
| --- | --- | --- |
| Precios | Signo de pesos, separador de miles con coma, dos decimales y la abreviatura MXN. | $1,250.00 MXN |
| Fechas | Día, mes abreviado y año en listados; dd/mm/aaaa en formularios. | 24 oct 2026 (listados)<br>11/10/2026 (formularios) |
| Horarios | Formato de 24 horas seguido de «hrs». | 14:00 – 19:00 hrs |
| Identificadores | Prefijo según el tipo de registro seguido de un número consecutivo: #PED (pedidos), #FL (productos), #CLI (clientes) y #OC (categorías). | #PED-1024 |
| Teléfonos | Clave de país seguida del número a 10 dígitos. | +52 871 720 4400 |
| Cantidades | Número entero acompañado de la unidad correspondiente. | 2 piezas, 24 tallos |

El contenido del sistema se clasifica en los siguientes tipos, de acuerdo con su origen y con el responsable de mantenerlo actualizado:

| Tipo | Descripción | Ejemplos en el diseño | Responsable |
| --- | --- | --- | --- |
| Institucional y estático | Textos fijos que describen al negocio, así como etiquetas, botones y enlaces de la interfaz, que no cambian con la operación diaria. | Historia, misión y visión; beneficios de la página de inicio; datos de contacto del pie de página. | Equipo de desarrollo, con validación del negocio |
| Catálogo | Información de productos y categorías registrada desde el panel de administración. | Nombre, descripción, precio, imágenes, categorías, cantidad y disponibilidad. | Administrador |
| Transaccional | Información generada a partir de las acciones de compra y atención. | Carrito, folio, totales, fecha y franja de entrega, estado del pedido. | Sistema |
| Datos del Cliente | Información capturada por el Cliente al registrarse, comprar o actualizar su perfil. | Nombre, apellidos, correo, teléfono, direcciones, favoritos y dedicatoria. | Cliente |
| Servicios externos | Contenido procesado o mostrado por servicios de terceros. | Formulario de pago de Stripe (modo de prueba), correo de confirmación y enlace a WhatsApp. | Proveedor externo y sistema |
| Mensajes del sistema | Textos breves de retroalimentación, error, confirmación y estados vacíos. | «Correo o contraseña incorrectos. Inténtalo de nuevo.» | Equipo de desarrollo |

Las imágenes de los productos serán proporcionadas por el Administrador en formato JPG o PNG con un peso máximo de 5 MB, como se indica en el formulario de registro de productos del prototipo. Para conservar la consistencia visual del catálogo, se recomienda utilizar fotografías sobre fondo claro, con el arreglo centrado y una misma proporción en todas las tarjetas. Cada imagen contará con un texto alternativo que describa el arreglo; cuando no se capture uno específico, se generará a partir del nombre del producto.

### 9.2. Mapa del sitio y navegación

La navegación del Cliente se organiza mediante un encabezado con las opciones Inicio, Flores, Nosotros, Pedidos y Favoritos, además del acceso al carrito con un contador de productos y el acceso a la cuenta. El panel de administración utiliza un menú lateral con los módulos principales. Las rutas indicadas son una propuesta para su implementación con Vue Router.

| Vista | Ruta propuesta | Acceso | Requerimientos |
| --- | --- | --- | --- |
| Inicio | / | Público | — |
| Catálogo de flores | /flores | Público | RF-USER-02 |
| Detalle de producto | /flores/:id | Público | RF-USER-03 |
| Registro de cuenta | /registro | Público | RF-USER-01 |
| Inicio de sesión | /iniciar-sesion | Público | RF-USER-15 |
| Restablecer contraseña | /restablecer-contrasena | Público | RF-USER-19 |
| Carrito | /carrito | Cliente autenticado | RF-USER-04 a RF-USER-09 |
| Detalles de entrega | /compra/entrega | Cliente autenticado | RF-USER-10, RF-USER-13 |
| Método de pago | /compra/pago | Cliente autenticado | RF-USER-16 |
| Confirmación de pedido | /compra/confirmacion/:folio | Cliente autenticado | RF-USER-10, RF-USER-18 |
| Pedidos | /pedidos | Cliente autenticado | RF-USER-18 |
| Favoritos | /favoritos | Cliente autenticado | RF-USER-11 |
| Mi perfil | /perfil | Cliente autenticado | RF-USER-12, RF-USER-13, RF-USER-14, RF-USER-17 |
| Inicio de sesión (Administrador) | /admin/iniciar-sesion | Público | RF-ADMIN-01, RF-ADMIN-15 |
| Panel general | /admin | Administrador | RF-ADMIN-10, RF-ADMIN-14 |
| Inventario de flores | /admin/productos | Administrador | RF-ADMIN-03 a RF-ADMIN-07, RF-ADMIN-12 |
| Pedidos (Administrador) | /admin/pedidos | Administrador | RF-ADMIN-08, RF-ADMIN-11 |
| Detalle de pedido | /admin/pedidos/:id | Administrador | RF-ADMIN-09, RF-ADMIN-11 |
| Clientes | /admin/clientes | Administrador | RF-ADMIN-09 |
| Categorías | /admin/categorias | Administrador | RF-ADMIN-13 |

### 9.3. Elementos globales

Los siguientes elementos se repiten en varias pantallas y deberán mantener el mismo contenido y comportamiento en todas ellas (RNF-USA-05).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado (Cliente) | Logotipo «Zantedeschia – Florería · Torreón»; menú Inicio, Flores, Nosotros, Pedidos y Favoritos; ícono de carrito con el número de productos agregados; acceso a «Iniciar sesión» o, si hay una sesión activa, al nombre del Cliente con enlace a «Mi perfil». | Estático y transaccional | Equipo de desarrollo y sistema |
| Pie de página | Logotipo y frase descriptiva del negocio; bloque «Contáctanos» con teléfono, correo y horario de atención (lunes a sábado de 8:00 a 19:00 hrs; domingo de 9:00 a 15:00 hrs); sello «Garantía de Frescura»; enlaces a redes sociales y leyenda de derechos reservados con el año vigente. | Institucional | Equipo de desarrollo |
| Acceso a WhatsApp | Enlace que abre una conversación con el número del negocio y un mensaje inicial prellenado según la pantalla desde la que se solicita (por ejemplo, con el nombre del producto consultado). Se muestra en inicio, catálogo, detalles de entrega y método de pago. | Servicio externo | WhatsApp |
| Aviso de entorno de prueba | Leyenda visible durante el proceso de pago que indica que las transacciones se realizan en modo de prueba y no generan cargos reales. | Mensaje del sistema | Equipo de desarrollo |
| Menú lateral (Administrador) | Logotipo; módulos Vista del Administrador, Inventario de flores, Pedidos, Clientes y Categorías; buscador general; nombre y rol del usuario autenticado; indicador de pedidos nuevos y opción «Cerrar sesión» (RF-ADMIN-02). | Estático y transaccional | Equipo de desarrollo y sistema |

### 9.4. Contenido de la vista de clientes

En los siguientes apartados se describe el contenido de cada pantalla destinada al Cliente. Para cada sección se indica el tipo de contenido y su fuente, de acuerdo con la clasificación del apartado 11.1.

#### 9.4.1. Inicio

Pantalla de bienvenida cuyo propósito es presentar la propuesta de valor de la florería y dirigir al Cliente hacia el catálogo o hacia la atención personalizada.

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Portada principal | Etiqueta «Edición floral selecta», título principal, texto introductorio sobre los arreglos hechos a mano, botón «Ver más / Explorar» que dirige al catálogo y dos distintivos breves: «Tallos de larga duración» y «Empaque sustentable». | Institucional | Equipo de desarrollo |
| Catálogo de temporada | Título y descripción de la sección; tarjetas de categorías destacadas con imagen, ocasión asociada, nombre de la flor, descripción breve, precio inicial (por ejemplo, «Desde $480 MXN») y enlace «Ver más». | Catálogo | Administrador; el precio inicial lo calcula el sistema |
| Beneficios | Título «¿Por qué somos una de las mejores opciones?» y tres bloques con ícono, título y descripción: calidad de las flores, detalles de empaque y entrega puntual. | Institucional | Equipo de desarrollo |
| Contacto directo | Invitación a resolver dudas mediante mensaje y número de WhatsApp del negocio con enlace directo. | Servicio externo | WhatsApp |
| Compromiso y filosofía | Título, dos párrafos sobre el compromiso del negocio con sus clientes y una cita destacada con su atribución. | Institucional | Equipo de desarrollo |

#### 9.4.2. Catálogo de flores

Pantalla principal de consulta de productos. Permite localizar arreglos mediante búsqueda, filtros y ordenamiento, y muestra únicamente los productos que no han sido eliminados por el Administrador (RF-USER-02, RF-ADMIN-06).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Catálogo de flores», etiqueta de temporada y texto introductorio sobre la selección de flores. | Institucional | Equipo de desarrollo |
| Buscador | Campo de texto para buscar por nombre del arreglo, tipo de flor u ocasión, con el texto de ayuda «Busca arreglos, flores u ocasiones…». Al realizar la búsqueda se muestran el término utilizado y el número de coincidencias. | Datos del Cliente y catálogo | Cliente y sistema |
| Barra de resultados | Selector de ordenamiento («Más populares», «Precio: menor a mayor» y «Precio: mayor a menor») y total de variedades encontradas. | Catálogo | Sistema |
| Filtros | Rango de precio (mínimo y máximo en MXN); tonalidad (blanco, rosa, rojo, amarillo, café y demás colores registrados); cantidad de flores por arreglo (12, 24, 50 o 100 tallos); categorías u ocasiones (Aniversario, Cumpleaños, Agradecimiento, Nupcial, etc.); botones «Filtrar productos» y «Limpiar». | Catálogo | Administrador (opciones) y Cliente (selección) |
| Tarjeta de producto | Imagen principal, etiqueta de colección o categoría, nombre del arreglo, descripción breve (máximo dos líneas), precio, indicador de disponibilidad («Disponible» o «No disponible»), botón «Añadir» y botón para marcar como favorito. Si el producto no está disponible, el botón «Añadir» se sustituye por «Preguntar por WhatsApp». | Catálogo | Administrador |
| Bloque informativo | Texto «Cosecha matutina» sobre el origen e hidratación de las flores. | Institucional | Equipo de desarrollo |
| Atención personalizada | Título «¿Deseas una composición a la medida?», texto sobre arreglos para bodas, homenajes o eventos y botones «WhatsApp» y «Visitar atelier» (ubicación de la sucursal). | Institucional y servicio externo | Equipo de desarrollo y WhatsApp |
| Paginación | Página actual y total de páginas («Página 1 de 4 • Mostrando 6 de 24 arreglos») y botones «Anterior» y «Siguiente». | Catálogo | Sistema |
| Sin resultados | Mensaje «No encontramos arreglos con esos criterios» con opción para limpiar los filtros o escribir por WhatsApp. | Mensaje del sistema | Equipo de desarrollo |

#### 9.4.3. Detalle de producto

Muestra la información completa de un producto visible para que el Cliente pueda decidir su compra (RF-USER-03) y agregarlo al carrito (RF-USER-04) o a su lista de favoritos (RF-USER-11).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Galería | Imagen principal del arreglo y miniaturas de las imágenes adicionales registradas. | Catálogo | Administrador |
| Encabezado del producto | Etiqueta de presentación (por ejemplo, «Tallo de exportación 70 cm»), nombre del arreglo y opciones de color cuando el producto las tenga (por ejemplo, Carmesí real, Rosa empolvado y Blanco marfil). | Catálogo | Administrador |
| Descripción botánica | Texto descriptivo del arreglo y atributos complementarios: altura aproximada, aroma y vida estimada en florero. | Catálogo | Administrador |
| Compra | Precio en MXN, indicador de disponibilidad, selector de cantidad, botón «Añadir al carrito» y botón para agregar a favoritos. Si el producto no está disponible, se muestra el aviso correspondiente y el acceso a WhatsApp. | Catálogo y transaccional | Administrador y sistema |
| Categorías | Etiquetas con las categorías u ocasiones asociadas al producto (Aniversario, Cumpleaños, Agradecimiento, etc.). | Catálogo | Administrador |
| Productos relacionados | Título «Obras florales relacionadas» y tres tarjetas de productos de la misma categoría, con la estructura de la tarjeta del catálogo (funcionalidad complementaria). | Catálogo | Sistema |

#### 9.4.4. Carrito

Reúne los productos seleccionados por el Cliente antes de iniciar la compra y permite ajustar su contenido (RF-USER-04 a RF-USER-09).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Carrito» y resumen del contenido (por ejemplo, «1 artículo seleccionado en tu bolsa»). | Transaccional | Sistema |
| Acciones generales | «Restaurar el último artículo», para deshacer la última eliminación (RF-USER-06), y «Limpiar carrito», para vaciarlo por completo (RF-USER-07); esta última solicita confirmación antes de ejecutarse. | Transaccional | Sistema |
| Artículo | Imagen, etiqueta de colección, nombre del producto, composición y variedad, ocasión, selector de cantidad con botones para aumentar y disminuir (RF-USER-08 y RF-USER-09), precio por pieza, subtotal del artículo y opción «Eliminar» (RF-USER-05). | Transaccional | Sistema y Administrador |
| Resumen | Subtotal de productos y número total de piezas; el costo de envío se calcula en el siguiente paso. | Transaccional | Sistema |
| Navegación | Enlace «← Continuar comprando» y botón «Pagar», que dirige a los detalles de entrega. | Estático | Equipo de desarrollo |
| Carrito vacío | Mensaje «Tu carrito está vacío» y botón para volver al catálogo. | Mensaje del sistema | Equipo de desarrollo |

#### 9.4.5. Detalles de entrega

Primer paso del proceso de compra. Captura la forma, fecha y horario de entrega del pedido y permite utilizar las direcciones registradas por el Cliente (RF-USER-10, RF-USER-13).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Detalles de entrega» y texto introductorio sobre el cuidado del pedido desde el taller hasta su destino. | Institucional | Equipo de desarrollo |
| Tipo de entrega | Opción «Recoger en sucursal», con la dirección de la sucursal y la leyenda «Sin costo adicional», u opción «Envío a domicilio», con la lista de direcciones guardadas y la posibilidad de agregar una nueva (calle, número, colonia, código postal, ciudad y referencias). | Datos del Cliente | Cliente |
| Fecha y horario | Fecha de entrega (obligatoria), con la nota «Entregas el mismo día ordenando antes de las 13:00 hrs», y franja horaria preferida (por ejemplo, «Tarde: 14:00 – 19:00 hrs»). | Datos del Cliente | Cliente |
| Dedicatoria | Campo opcional para el mensaje de la tarjeta, con un máximo de 250 caracteres y un ejemplo como texto de ayuda. | Datos del Cliente | Cliente |
| Resumen del pedido | Productos con cantidad y precio, subtotal de flores, costo de envío, tarjeta dedicatoria («Sin costo») y total a pagar con la leyenda «Impuestos incluidos». | Transaccional | Sistema |
| Navegación y ayuda | Botones «Volver a revisar carrito» y «Continuar a método de pago»; enlace «¿Dudas con tu entrega? Contáctanos vía WhatsApp». | Estático y servicio externo | Equipo de desarrollo y WhatsApp |

#### 9.4.6. Método de pago

Segundo paso del proceso de compra. El pago se realiza con tarjeta mediante la pasarela de Stripe en modo de prueba (RF-USER-16), por lo que los datos de la tarjeta se capturan en el componente seguro del proveedor y no se almacenan en la base de datos del sistema.

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Indicador de paso («Finalizar • Método de pago»), título «Método de pago seguro» y leyenda sobre la protección de la transacción. | Institucional | Equipo de desarrollo |
| Aviso de prueba | «Entorno de prueba: los pagos se procesan en modo de prueba de Stripe y no generan cargos reales.» | Mensaje del sistema | Equipo de desarrollo |
| Datos de la tarjeta | Número de tarjeta, nombre del titular, fecha de vencimiento (MM/AA) y código de seguridad (CVV), junto con los logotipos de las tarjetas aceptadas. | Servicio externo | Stripe |
| Confirmación | Botón «Pagar $[total] MXN y confirmar pedido». Mientras se procesa el pago se muestra un indicador de carga y el botón se bloquea para evitar cobros duplicados. | Transaccional | Sistema |
| Resumen | Productos seleccionados con imagen, nombre, descripción breve, cantidad y precio; subtotal de flores, envío, tarjeta dedicatoria y total final. | Transaccional | Sistema |
| Ayuda | Bloque «¿Dudas con tu pago o entrega?» con enlace a WhatsApp. | Servicio externo | WhatsApp |

#### 9.4.7. Confirmación de pedido

Pantalla que se muestra una vez que el pago fue aprobado y el pedido quedó registrado (RF-USER-10). La misma información se envía al correo electrónico del Cliente (RF-USER-18).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Mensaje principal | Ícono de confirmación, título «¡Gracias por tu compra!» y texto que indica que la florería ya recibió el pedido. | Mensaje del sistema | Equipo de desarrollo |
| Datos del pedido | Folio único, fecha de registro, tipo y dirección de entrega, fecha y franja horaria, productos con cantidades, total pagado y método de pago (marca y últimos cuatro dígitos de la tarjeta). | Transaccional | Sistema y Stripe |
| Siguientes pasos | Aviso de que la confirmación se envió al correo registrado y de que la florería podrá contactar al Cliente por WhatsApp; botones «Ver mis pedidos» y «Seguir comprando». | Estático | Equipo de desarrollo |
| Correo de confirmación | Asunto «Confirmación de tu pedido [folio] – Zantedeschia»; saludo con el nombre del Cliente, folio, resumen de productos, total, datos de entrega y datos de contacto del negocio. | Transaccional | Sistema (servicio de correo) |

#### 9.4.8. Pedidos

Permite al Cliente consultar los pedidos que ha realizado y el estado en que se encuentran.

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Pedidos» y texto introductorio sobre el seguimiento de los arreglos solicitados. | Institucional | Equipo de desarrollo |
| Lista de pedidos | Por cada pedido: folio, fecha de registro, imagen y nombre de los productos, ocasión, cantidad, total y estado. | Transaccional | Sistema |
| Estado del pedido | Estado de pago («Pagado» o «Pendiente de pago») y estado de atención («Pendiente» o «Atendido»), este último actualizado por el Administrador (RF-ADMIN-11). | Transaccional | Sistema y Administrador |
| Detalle | Productos, dedicatoria registrada, datos de entrega y desglose del total. | Transaccional | Sistema |
| Sin pedidos | Mensaje «Aún no has realizado pedidos» con botón hacia el catálogo. | Mensaje del sistema | Equipo de desarrollo |

#### 9.4.9. Favoritos

Muestra los productos que el Cliente guardó para consultarlos posteriormente sin necesidad de agregarlos al carrito (RF-USER-11).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título, texto introductorio, número de arreglos guardados (por ejemplo, «3 arreglos guardados») y opción «Limpiar lista». | Transaccional | Sistema |
| Tarjeta de favorito | Imagen, etiquetas de colección y presentación, nombre, descripción breve, precio, disponibilidad, botón «Añadir al carrito» y opción para quitar de favoritos. | Catálogo | Administrador y Cliente |
| Lista vacía | Mensaje «Aún no tienes arreglos favoritos» con botón para explorar el catálogo. | Mensaje del sistema | Equipo de desarrollo |

#### 9.4.10. Mi perfil

Concentra la información de la cuenta del Cliente y las opciones para actualizarla (RF-USER-12, RF-USER-13, RF-USER-14 y RF-USER-17).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Mi perfil», nombre y correo electrónico del Cliente. | Datos del Cliente | Cliente |
| Información personal | Nombre(s), apellido paterno, apellido materno, teléfono móvil (WhatsApp) y correo electrónico, con el indicador «Verificado» cuando corresponda y la nota de que el cambio de correo requiere la contraseña actual. | Datos del Cliente | Cliente |
| Direcciones de entrega | Lista de direcciones guardadas con opciones para agregar, editar, eliminar y marcar una como predeterminada. | Datos del Cliente | Cliente |
| Favoritos | Vista previa de hasta tres productos favoritos y enlace «Explorar favoritos →». | Catálogo | Cliente |
| Seguridad y acceso | Contraseña actual (obligatoria para guardar cambios), nueva contraseña y su confirmación (opcionales), criterios de seguridad (mínimo 8 caracteres, al menos una letra mayúscula y un número) y enlace «¿La olvidaste?». | Datos del Cliente | Cliente |
| Acciones | Botón «Guardar cambios del perfil» y opción «Cerrar sesión» con la leyenda «Tus favoritos y tu carrito quedarán guardados». | Estático | Equipo de desarrollo |

#### 9.4.11. Registro de cuenta

Formulario mediante el cual una persona crea su cuenta de Cliente (RF-USER-01).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Formulario | Nombre, apellido paterno, apellido materno, correo electrónico, contraseña y teléfono. Todos los campos son obligatorios y se validan antes de enviarse (RNF-SEG-03). | Datos del Cliente | Cliente |
| Consentimientos | Casilla obligatoria para aceptar los términos del servicio y el aviso de privacidad, y casilla opcional e independiente para recibir novedades y colecciones de temporada. | Datos del Cliente | Cliente |
| Acciones | Botón «Crear cuenta», enlace «¿Ya tienes una cuenta? Iniciar sesión» y enlace «Volver al sitio de clientes». | Estático | Equipo de desarrollo |

#### 9.4.12. Inicio de sesión y restablecimiento de contraseña

Permite al Cliente autenticarse (RF-USER-15) y recuperar el acceso a su cuenta cuando olvida su contraseña (RF-USER-19).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Inicio de sesión | Campos «Correo electrónico» y «Contraseña», casilla «Recordarme», enlace «¿Olvidaste tu contraseña?», botón «Iniciar sesión» y enlace «¿Aún no tienes una cuenta? Regístrate». | Datos del Cliente | Cliente |
| Mensaje de error | «Correo o contraseña incorrectos. Inténtalo de nuevo.» Por seguridad, el mensaje no indica cuál de los dos datos es incorrecto. | Mensaje del sistema | Equipo de desarrollo |
| Restablecer contraseña | Paso 1: campo de correo electrónico y botón «Enviar enlace». Paso 2, desde el enlace recibido: nueva contraseña, confirmación y botón «Guardar contraseña». | Datos del Cliente | Cliente y sistema (servicio de correo) |

#### 9.4.13. Nosotros

Página institucional que presenta la historia y los valores del negocio. Al tratarse de un cliente hipotético, su contenido es ficticio y deberá validarse con el negocio antes de una eventual puesta en producción.

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Portada | Etiqueta «Floral & botánica», nombre «Zantedeschia Florería» y texto de presentación. | Institucional | Equipo de desarrollo |
| Nuestra historia | Título «Conoce nuestra historia»; dos párrafos sobre el origen del negocio en Torreón y el significado de su nombre (el alcatraz, Zantedeschia aethiopica); cifras destacadas de año de fundación y ramos entregados. | Institucional | Equipo de desarrollo |
| Misión | Título «Nuestra misión», enunciado principal, párrafo complementario y dos compromisos destacados. | Institucional | Equipo de desarrollo |
| Visión | Título «Nuestra visión», enunciado principal, párrafo complementario y compromiso a mediano plazo. | Institucional | Equipo de desarrollo |
| Valores | Tres tarjetas con título y descripción breve: Pasión botánica, Frescura certificada y Trato humano. | Institucional | Equipo de desarrollo |

### 9.5. Contenido de la vista de administrador

Las pantallas del panel de administración están disponibles únicamente para usuarios autenticados con rol Administrador (RNF-SEG-02). Su contenido proviene principalmente de la base de datos y se orienta a la consulta y actualización del catálogo y a la atención de los pedidos.

#### 9.5.1. Inicio de sesión del Administrador

Pantalla de acceso al panel de administración (RF-ADMIN-01) con opción de recuperación de contraseña (RF-ADMIN-15).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Logotipo, título «Panel de administración» y leyenda «Acceso exclusivo para el personal de la florería». | Institucional | Equipo de desarrollo |
| Formulario | Correo electrónico, contraseña, casilla «Recordarme», enlace «¿Olvidaste tu contraseña?» y botón «Iniciar sesión». | Estático | Equipo de desarrollo; las credenciales las captura el Administrador |
| Mensaje de error | «Correo o contraseña incorrectos. Inténtalo de nuevo.» | Mensaje del sistema | Equipo de desarrollo |
| Enlace de salida | «← Volver al sitio de clientes». | Estático | Equipo de desarrollo |

#### 9.5.2. Panel general

Vista principal del panel. Presenta un resumen del estado de la operación y acceso rápido a los módulos administrativos (RF-ADMIN-14), además de los avisos de pedidos nuevos (RF-ADMIN-10).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Etiqueta «Panel de control general», sucursal, saludo «Bienvenido de nuevo, [nombre]» y descripción breve. | Estático y transaccional | Sistema |
| Indicadores | Pedidos registrados en el día, productos vendidos, total de ventas del día (modo de prueba) y promedio por pedido. | Transaccional | Sistema |
| Últimas ventas | Tabla con ID de compra, iniciales y nombre del Cliente, producto principal, fecha, tipo de entrega, total y enlace «Ver orden»; filtros «Todos», «Pendientes» y «Atendidos»; enlace «Ver registro histórico de ventas». | Transaccional | Sistema |
| Ventas por producto | Gráfica de ventas del día agrupadas por tipo de flor y enlace «Ver ventas». | Transaccional | Sistema |
| Alerta de disponibilidad | Lista de productos con cantidad igual a cero o marcados como no disponibles, con su nombre y cantidad actual. | Catálogo | Sistema |
| Notificación de pedido nuevo | Aviso visible en el menú y en el panel cuando se registra un pedido, con folio, nombre del Cliente y hora de registro. | Transaccional | Sistema |

#### 9.5.3. Inventario de flores

Módulo para consultar y administrar los productos del catálogo: consulta (RF-ADMIN-03), registro (RF-ADMIN-04), edición (RF-ADMIN-05), eliminación lógica (RF-ADMIN-06), gestión de cantidad (RF-ADMIN-07) y restauración (RF-ADMIN-12).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Inventario floral» y texto introductorio. | Institucional | Equipo de desarrollo |
| Indicadores | Total de productos registrados, productos disponibles, productos no disponibles y productos eliminados. | Catálogo | Sistema |
| Filtros | Estado de disponibilidad, categoría, filtros rápidos por color y opción para mostrar los productos eliminados. | Catálogo | Sistema |
| Tabla de productos | ID (#FL), foto, nombre del producto, color, categorías, descripción breve, precio, cantidad disponible, estado («Disponible», «No disponible» o «Eliminado») y acciones «Editar», «Eliminar» o «Restaurar», según el estado. | Catálogo | Administrador |
| Acción principal | Botón «+ Añadir nuevo producto», que abre el formulario de producto. | Estático | Equipo de desarrollo |
| Confirmación de eliminación | Ventana con el texto «¿Eliminar “[producto]”? Dejará de mostrarse a los clientes, pero podrás restaurarlo más adelante.» y botones «Cancelar» y «Eliminar». | Mensaje del sistema | Equipo de desarrollo |

#### 9.5.4. Formulario de producto

Ventana utilizada para registrar un producto nuevo (RF-ADMIN-04) o modificar uno existente (RF-ADMIN-05). Los campos obligatorios se validan antes de guardar (RNF-SEG-03).

| Campo | Contenido esperado | Obligatorio |
| --- | --- | --- |
| Nombre del producto | Texto de hasta 80 caracteres (por ejemplo, «Rosas rojas, 24 tallos»). | Sí |
| Descripción | Texto de hasta 500 caracteres que describa flores, follajes y presentación del arreglo. | Sí |
| Precio | Valor numérico mayor a cero, en MXN y con dos decimales. | Sí |
| Cantidad disponible | Número entero igual o mayor a cero. Cuando es cero, el producto se muestra como «No disponible». | Sí |
| Estado | Disponible o No disponible. | Sí |
| Categorías | Una o más categorías registradas (San Valentín, Aniversario, Boda, Flores amarillas, Cumpleaños, etc.). | Sí |
| Colores | Uno o más colores predominantes del arreglo. | No |
| Tallos por arreglo | Número de flores que integran el arreglo (12, 24, 50 o 100). | No |
| Atributos adicionales | Altura aproximada, aroma y vida estimada en florero. | No |
| Imágenes | Una o más imágenes JPG o PNG de hasta 5 MB; la primera se utiliza como imagen principal. | Sí, al menos una |
| Acciones | Botones «Cancelar» y «Guardar». | — |

#### 9.5.5. Pedidos

Lista de los pedidos realizados por los Clientes (RF-ADMIN-08), desde la cual el Administrador puede iniciar su atención y marcarlos como atendidos (RF-ADMIN-11).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Pedidos» y texto introductorio sobre la gestión de pedidos y entregas. | Institucional | Equipo de desarrollo |
| Indicadores | Pedidos totales y pedidos pendientes de atención. | Transaccional | Sistema |
| Filtros | Estado del pedido, categoría y fecha de entrega; filtros rápidos «Todos», «Pendientes» y «Atendidos» con su número de registros. | Transaccional | Sistema |
| Tabla de pedidos | Folio (#PED), foto y nombre del producto principal, categoría, descripción breve, cantidad, fecha y hora de entrega, estado, total y acciones «Ver detalle» y «Marcar como atendido». | Transaccional | Sistema |

#### 9.5.6. Detalle de pedido

Presenta la información completa de un pedido y los datos necesarios para continuar su atención mediante WhatsApp (RF-ADMIN-09, RF-ADMIN-11).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Folio, fecha y hora de registro, nombre del Cliente y enlace «Volver». | Transaccional | Sistema |
| Datos del Cliente | Nombre completo, correo electrónico y teléfono con acceso directo a WhatsApp. | Datos del Cliente | Cliente |
| Composición del pedido | Por cada producto: foto, nombre, categoría, descripción, cantidad, precio y subtotal; total del pedido. | Transaccional | Sistema |
| Datos de entrega | Tipo de entrega, dirección o sucursal, fecha, franja horaria y dedicatoria. | Datos del Cliente | Cliente |
| Estado | Estado de pago y estado de atención, botón «Marcar como atendido» y registro de quién realizó el último cambio y cuándo. | Transaccional | Administrador |
| Contacto por WhatsApp | Botón que abre una conversación con el Cliente con un mensaje prellenado que incluye el folio del pedido. | Servicio externo | WhatsApp |

#### 9.5.7. Clientes

Directorio de consulta que reúne los datos de contacto de los Clientes registrados y su relación con los pedidos. Complementa la consulta del detalle de pedido (RF-ADMIN-09).

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Directorio de clientes», número de clientes registrados y texto introductorio. | Transaccional | Sistema |
| Buscador y filtros | Búsqueda por nombre, correo o teléfono; filtros por estado del último pedido y por categoría. | Transaccional | Sistema |
| Tabla de clientes | ID (#CLI), iniciales y nombre, correo, teléfono, última ocasión y arreglo comprado, estado del último pedido, total acumulado, número de pedidos y acción «Ver pedidos». | Datos del Cliente y transaccional | Cliente y sistema |

#### 9.5.8. Categorías

Módulo para administrar las categorías u ocasiones con las que se clasifican los productos (RF-ADMIN-13). En la interfaz se utilizará el término «categoría» de forma uniforme para referirse a ellas.

| Sección | Contenido | Tipo | Fuente |
| --- | --- | --- | --- |
| Encabezado | Título «Ocasiones especiales y categorías», descripción breve y número de categorías mostradas. | Institucional y catálogo | Equipo de desarrollo y sistema |
| Filtros | Estado de la categoría: «Activa», «Próxima» o «Inactiva». | Catálogo | Sistema |
| Tabla de categorías | ID (#OC), imagen o ícono, productos asociados, nombre de la categoría, estado y acciones «Editar» y «Eliminar». | Catálogo | Administrador |
| Formulario | Nombre de la categoría (obligatorio), estado y asignación de productos mediante un buscador con las opciones «Seleccionar todas» y «Desmarcar todas»; botones «Cancelar» y «Guardar». | Catálogo | Administrador |
| Paginación | «Mostrando 1 a 6 de 18 categorías registradas» y botones «Anterior» y «Siguiente». | Catálogo | Sistema |

### 9.6. Modelo de contenido de producto y pedido

Con el propósito de alinear el diseño visual con el modelo de datos, a continuación se describen los atributos de contenido de las dos entidades que aparecen con mayor frecuencia en las pantallas.

**Producto**

| Atributo | Descripción | Visible para |
| --- | --- | --- |
| Identificador | Clave única con formato #FL-0000. | Administrador |
| Nombre | Nombre comercial del arreglo. | Cliente y Administrador |
| Descripción | Texto descriptivo de flores, follaje y presentación. | Cliente y Administrador |
| Precio | Precio unitario en MXN. | Cliente y Administrador |
| Cantidad disponible | Unidades disponibles (número entero igual o mayor a cero). | Administrador |
| Estado de disponibilidad | Disponible o No disponible. | Cliente y Administrador |
| Categorías | Una o más categorías asociadas. | Cliente y Administrador |
| Colores | Colores predominantes del arreglo. | Cliente y Administrador |
| Tallos por arreglo | Número de flores que integran el arreglo. | Cliente y Administrador |
| Atributos adicionales | Altura aproximada, aroma y vida estimada en florero. | Cliente y Administrador |
| Imágenes | Una o más imágenes con su texto alternativo. | Cliente y Administrador |
| Eliminación lógica | Indicador de eliminación (soft delete) y fecha en que se realizó. | Administrador |

**Pedido**

| Atributo | Descripción | Visible para |
| --- | --- | --- |
| Folio | Identificador único con formato #PED-0000, generado por el sistema. | Cliente y Administrador |
| Cliente | Nombre, correo electrónico y teléfono. | Administrador |
| Productos | Producto, cantidad, precio unitario y subtotal por cada línea del pedido. | Cliente y Administrador |
| Entrega | Tipo de entrega, dirección o sucursal, fecha y franja horaria. | Cliente y Administrador |
| Dedicatoria | Mensaje de la tarjeta, de hasta 250 caracteres. | Cliente y Administrador |
| Importes | Subtotal, costo de envío y total. | Cliente y Administrador |
| Estado de pago | Pendiente de pago, Pagado (prueba) o Rechazado. | Cliente y Administrador |
| Estado de atención | Pendiente o Atendido. | Cliente y Administrador |
| Fechas | Fecha de registro y fecha del último cambio de estado. | Administrador |

### 9.7. Mensajes del sistema

Los mensajes de retroalimentación atienden los requerimientos RNF-USA-03 y RNF-USA-04. Se redactan en lenguaje sencillo, sin términos técnicos y, cuando es posible, indican la acción que puede realizar el usuario.

| Situación | Mensaje | Tipo |
| --- | --- | --- |
| Producto agregado al carrito | «Agregaste “[producto]” a tu carrito.» | Confirmación |
| Producto eliminado del carrito | «Quitaste “[producto]” de tu carrito.» con la acción «Deshacer». | Información |
| Vaciar carrito | «¿Quieres quitar todos los productos de tu carrito?» con los botones «Cancelar» y «Vaciar». | Confirmación |
| Producto agregado a favoritos | «Guardamos “[producto]” en tus favoritos.» | Confirmación |
| Producto no disponible | «Este arreglo no está disponible por ahora. Escríbenos por WhatsApp y te ayudamos a encontrar una opción similar.» | Información |
| Campo obligatorio vacío | «Este campo es obligatorio.» | Error |
| Correo con formato inválido | «Escribe un correo válido, por ejemplo nombre@correo.com.» | Error |
| Contraseñas distintas | «Las contraseñas no coinciden.» | Error |
| Correo ya registrado | «Ya existe una cuenta con este correo. Inicia sesión o recupera tu contraseña.» | Error |
| Credenciales incorrectas | «Correo o contraseña incorrectos. Inténtalo de nuevo.» | Error |
| Recuperación de contraseña | «Si el correo está registrado, te enviaremos un enlace para restablecer tu contraseña.» | Información |
| Sesión expirada | «Tu sesión expiró. Inicia sesión de nuevo para continuar.» (RNF-SEG-04) | Información |
| Pago rechazado | «No pudimos procesar tu pago. Revisa los datos de tu tarjeta o intenta con otra.» | Error |
| Compra exitosa | «¡Gracias por tu compra! Tu pedido [folio] quedó registrado.» | Confirmación |
| Error inesperado | «Algo salió mal. Inténtalo de nuevo en unos minutos.» | Error |
| Producto guardado (Administrador) | «Los cambios de “[producto]” se guardaron correctamente.» | Confirmación |
| Producto eliminado (Administrador) | «“[producto]” se eliminó del catálogo.» con la acción «Restaurar». | Información |
| Pedido atendido (Administrador) | «El pedido [folio] se marcó como atendido.» | Confirmación |
| Pedido nuevo (Administrador) | «Nuevo pedido [folio] de [Cliente].» | Notificación |

### 9.8. Contenido del prototipo fuera del alcance del MVP

El diseño visual incluye algunos elementos que enriquecen la presentación del prototipo, pero que no forman parte de los requerimientos definidos ni del Producto Mínimo Viable descrito en el apartado 3.3. Dichos elementos se tratarán como se indica a continuación.

| Elemento del prototipo | Pantalla | Tratamiento |
| --- | --- | --- |
| Pago con Mercado Pago o PayPal, en efectivo en OXXO y pago en caja | Método de pago | Solo se implementa el pago con tarjeta mediante Stripe en modo de prueba; las demás opciones no se muestran. |
| Guardar la tarjeta para futuras compras | Método de pago | No se implementa; los datos de la tarjeta no se almacenan en el sistema. |
| Código de cortesía o certificado de regalo | Método de pago | Fuera del alcance, al tratarse de una función de promociones. |
| Recibo deducible (CFDI) y facturación | Método de pago y detalle de pedido | Fuera del alcance (contabilidad y facturación). |
| Rastreo en tiempo real y estados detallados de preparación o ruta | Inicio y pedidos | Fuera del alcance (seguimiento de envíos). Se muestran únicamente los estados de pago y de atención, y los textos se redactan sin mencionar rastreo. |
| Nivel de cliente, número de miembro, antigüedad y arreglos recibidos | Mi perfil | Contenido ilustrativo que no se implementa. |
| Detalle de la sesión activa (dispositivo, ubicación e IP) e historial de contraseñas | Mi perfil | Se conserva únicamente la opción «Cerrar sesión» y los criterios básicos de contraseña. |
| Temperatura y humedad de la cámara fría, existencias por sucursal, grado físico y ubicación en cámara | Inventario y detalle de pedido | Fuera del alcance (control de almacén). |
| Precio por tallo o por docena | Inventario | El sistema maneja un precio por producto. |
| Campañas activas y segmentación de clientes | Clientes | Fuera del alcance. |
| Productos relacionados | Detalle de producto | Funcionalidad complementaria; podrá implementarse mostrando productos de la misma categoría si el tiempo lo permite. |
| Cifras de ejemplo (variedades, tallos en cámara, ganancias y clientes registrados) | Panel de administración | Se sustituyen por valores calculados a partir de la base de datos. |

Las definiciones de este apartado constituyen la referencia de contenido para la implementación de las interfaces. Cualquier cambio en el diseño visual que agregue, elimine o modifique contenido deberá reflejarse en esta sección para conservar la trazabilidad con los requerimientos del sistema.

---

# Unidad 2

## Maquetado y prototipado

[Boceto de la florería (Figma)](https://www.figma.com/board/wPO6xFMzauPOJ4q1MtaO5A/boceto-de-floreria?node-id=0-1&t=KskfCtBQ6RtTKnxb-1&desktop-link-click-timestamp=1792744022748&desktop-ul-exp-bucket=po)

## Justificación técnica de la elección del sistema de control de versiones y plataforma de colaboración: Git y GitHub

### 1. Contexto y necesidades del proyecto

Para el desarrollo de la plataforma web de comercio electrónico de la florería Zantedeschia, se ha seleccionado **Git como sistema de control de versiones distribuido y GitHub como plataforma de alojamiento, colaboración y administración del código fuente**. Esta decisión responde a las características técnicas del sistema, la organización del equipo de desarrollo, la metodología de trabajo seleccionada y las restricciones identificadas durante la planificación del proyecto.

La solución propuesta contempla la transformación de una página web principalmente informativa en una aplicación de comercio electrónico que permita consultar productos, administrar cuentas de usuario, gestionar carritos de compra, registrar pedidos y realizar transacciones mediante una pasarela de pago en un entorno de pruebas. Adicionalmente, incorporará un panel administrativo para gestionar productos y consultar los pedidos registrados.

Desde el punto de vista tecnológico, el sistema utilizará una arquitectura organizada en capas, con Vue.js para la interfaz de usuario, NestJS y TypeScript para la lógica de aplicación, PostgreSQL como sistema gestor de bases de datos y TypeORM para administrar la persistencia de información. Esta separación implica que el desarrollo estará distribuido entre diferentes módulos y componentes que, aunque poseen responsabilidades particulares, deberán integrarse correctamente para garantizar el funcionamiento de los procesos principales.

Por ejemplo, la implementación del proceso de compra requerirá coordinar componentes de la interfaz desarrollados en Vue.js, endpoints del backend implementados mediante NestJS, entidades y operaciones de persistencia gestionadas con TypeORM y, cuando corresponda, servicios externos relacionados con el procesamiento de pagos.

Debido a estas dependencias, el proyecto necesita un mecanismo que permita administrar las modificaciones realizadas sobre los distintos componentes, conservar versiones funcionales, identificar el origen de posibles errores y coordinar el trabajo simultáneo de los integrantes sin comprometer innecesariamente la estabilidad del código compartido.

A estas necesidades se suma que el proyecto será desarrollado por un equipo de cuatro integrantes, utilizando Scrum como marco de trabajo ágil y organizando las actividades en Sprints de aproximadamente una semana. El periodo académico disponible exige que las funcionalidades puedan implementarse, revisarse e integrarse de manera incremental, priorizando aquellas necesarias para completar el Producto Mínimo Viable (MVP).

En consecuencia, la elección de las herramientas de control de versiones no se fundamenta únicamente en su popularidad, sino en su capacidad para atender necesidades concretas de colaboración, trazabilidad, integración, mantenibilidad y administración del desarrollo.

### 2. Justificación de Git como sistema de control de versiones

#### 2.1. Control histórico y trazabilidad de las modificaciones

Git permite registrar y administrar diferentes estados del código fuente a lo largo del desarrollo mediante unidades de cambio denominadas *commits*. Cada commit identifica un estado del contenido versionado y conserva información relacionada con la modificación, como su autor, fecha, descripción y relación con otros commits.

Esta característica resulta especialmente importante para Zantedeschia debido a la cantidad de funcionalidades relacionadas entre sí y a la necesidad de realizar modificaciones continuas conforme se implementen y validen los requerimientos del sistema.

Durante el desarrollo, una modificación realizada en un módulo puede ocasionar comportamientos inesperados en otros componentes. Por ejemplo, un cambio en la estructura de los datos asociados a un pedido podría afectar las operaciones de persistencia del backend y la información presentada posteriormente en el panel administrativo.

Mediante el historial de Git, los desarrolladores podrán comparar versiones del código, identificar los archivos modificados y examinar las diferencias introducidas por una implementación determinada. Esto facilitará investigar cuándo se incorporó un cambio y determinar si se encuentra relacionado con un defecto detectado.

Asimismo, Git permite recuperar contenido de versiones anteriores y revertir modificaciones específicas cuando sea necesario. Esta capacidad proporciona un mecanismo de recuperación del código fuente ante errores introducidos durante el desarrollo, disminuyendo el riesgo de perder implementaciones previamente funcionales.

Es importante precisar que estas operaciones no sustituyen las pruebas del sistema ni los respaldos de la base de datos. La recuperación de una versión anterior del código no garantiza, por sí misma, la reversión de modificaciones realizadas sobre información persistente o servicios externos.

Por tanto, el historial de Git se considera una herramienta de trazabilidad y recuperación del código que contribuye a la mantenibilidad del proyecto y al diagnóstico de problemas durante las distintas etapas de implementación.

#### 2.2. Desarrollo paralelo mediante ramas independientes

Una de las principales razones técnicas para utilizar Git es su capacidad para administrar diferentes líneas de desarrollo mediante ramas o *branches*.

Esta característica permitirá que los integrantes del equipo trabajen en funcionalidades distintas sin incorporar inmediatamente sus modificaciones a la versión compartida del sistema.

Su utilidad es particularmente relevante porque el proyecto contempla múltiples áreas funcionales, entre ellas autenticación, administración de usuarios, catálogo de productos, carrito de compras, pedidos y administración del sistema.

Por ejemplo, mientras un integrante implementa los endpoints correspondientes al registro e inicio de sesión, otro puede trabajar en los componentes visuales del catálogo y un tercero desarrollar las operaciones relacionadas con los productos en el backend. Cada actividad podrá realizarse en una rama independiente, conservando una referencia común del proyecto.

La separación mediante ramas reduce la necesidad de incorporar cambios incompletos a la línea principal de desarrollo y permite verificar el funcionamiento de una implementación antes de integrarla.

Además, el modelo de ramas de Git es ligero y facilita la creación de líneas temporales de trabajo, lo que resulta apropiado para tareas relativamente pequeñas como las planteadas en los Sprints semanales.

No obstante, utilizar ramas independientes no elimina automáticamente los conflictos de integración. Cuando diferentes integrantes modifican las mismas secciones de un archivo, pueden producirse conflictos que deberán ser revisados y resueltos manualmente. Git proporciona herramientas para identificar y gestionar estas situaciones, pero la resolución correcta requiere comprender el comportamiento esperado de los componentes involucrados.

Por esta razón, el uso de ramas será complementado con comunicación entre los desarrolladores y revisiones previas a la integración de modificaciones relevantes.

#### 2.3. Modelo distribuido y autonomía del equipo

Git utiliza un modelo de control de versiones distribuido, en el cual cada integrante puede disponer de una copia local del repositorio y de su historial.

Esta característica permite realizar modificaciones, generar commits, consultar versiones anteriores y administrar ramas sin mantener una conexión permanente con el servidor remoto.

Para Zantedeschia, esta capacidad proporciona autonomía a los integrantes, quienes podrán desarrollar y registrar avances desde sus respectivos entornos de trabajo. La disponibilidad del servicio remoto no será un requisito para cada operación local de versionado.

Posteriormente, cuando exista conectividad, las modificaciones podrán compartirse mediante el repositorio remoto y coordinarse con el trabajo desarrollado por los demás participantes.

El modelo distribuido también reduce la dependencia de una única copia central del historial, ya que los repositorios locales contienen información versionada que puede contribuir a recuperar el proyecto ante determinadas fallas del repositorio remoto.

Sin embargo, esta característica no elimina la necesidad de mantener respaldos adicionales ni garantiza que todos los integrantes posean inmediatamente las modificaciones más recientes. La sincronización entre repositorios deberá realizarse como parte de las prácticas de colaboración del equipo.

#### 2.4. Compatibilidad con la arquitectura y tecnologías seleccionadas

Git es independiente de los lenguajes de programación, frameworks y herramientas utilizados para construir la aplicación, por lo que puede integrarse con el conjunto tecnológico definido para Zantedeschia sin imponer cambios sobre su arquitectura.

Mediante el repositorio podrán versionarse archivos de TypeScript, componentes de Vue.js, configuraciones de NestJS, definiciones de entidades de TypeORM, migraciones de base de datos, pruebas automatizadas y documentación técnica.

Esta compatibilidad resulta importante porque el proyecto contempla modificaciones tanto en los componentes de presentación como en la lógica de negocio y la capa de persistencia.

En particular, el versionado de migraciones de TypeORM permitirá conservar un historial de los cambios definidos para la estructura de la base de datos, facilitando que los integrantes conozcan qué modificaciones deben aplicar en sus respectivos entornos. Las migraciones deberán ejecutarse y validarse mediante los procedimientos correspondientes; Git únicamente administrará los archivos que contienen sus definiciones.

De esta manera, Git ofrece un mecanismo común para administrar los distintos artefactos de desarrollo, sin introducir dependencias respecto de un framework o lenguaje específico.

#### 2.5. Contribución a la mantenibilidad del sistema

El proyecto establece mediante el requerimiento **RNF-MANT-01** que el código fuente deberá conservar una organización modular, separando responsabilidades como usuarios, productos, pedidos, autenticación y administración.

Aunque Git no garantiza por sí mismo una arquitectura modular, facilita administrar los cambios realizados sobre los componentes y revisar si una implementación modifica innecesariamente módulos que no deberían encontrarse relacionados.

Asimismo, permite mantener un historial de las decisiones reflejadas en el código y facilita la investigación de defectos introducidos durante su evolución.

Esta capacidad será relevante tanto para realizar correcciones durante el periodo académico como para conservar una base de código comprensible que pueda modificarse posteriormente.

Por lo tanto, Git contribuye al cumplimiento de los objetivos de mantenibilidad al proporcionar trazabilidad, comparación de versiones y mecanismos controlados de integración de modificaciones.

### 3. Justificación de GitHub como plataforma de colaboración

#### 3.1. Centralización y disponibilidad del repositorio compartido

Aunque Git permite administrar versiones localmente, el trabajo colaborativo requiere establecer un medio común para compartir modificaciones y coordinar su integración.

Para satisfacer esta necesidad, se utilizará GitHub como plataforma de alojamiento remoto del repositorio.

GitHub proporcionará un punto de referencia compartido desde el cual los integrantes podrán obtener el código actualizado, publicar sus modificaciones y consultar las contribuciones incorporadas durante el desarrollo.

Esta centralización resulta especialmente conveniente para un equipo pequeño que necesita mantener una visión común del estado del proyecto sin asumir la responsabilidad de instalar, configurar y administrar infraestructura propia destinada al alojamiento de repositorios Git.

La utilización de GitHub también permitirá mantener una copia remota del código versionado, reduciendo el riesgo de pérdida de trabajo ante fallas de un equipo local. Sin embargo, dicho repositorio no reemplazará los respaldos necesarios para la información persistente de PostgreSQL ni constituirá, por sí solo, una estrategia completa de recuperación ante desastres.

La plataforma remota funcionará como un medio de colaboración y conservación del código fuente, complementando las capacidades locales de Git.

#### 3.2. Revisión de código mediante Pull Requests

Una de las principales ventajas de GitHub para el proyecto es la posibilidad de administrar la incorporación de modificaciones mediante *Pull Requests*.

Un Pull Request permite presentar los cambios realizados en una rama, compararlos con la rama de destino y someterlos a revisión antes de integrarlos.

Este mecanismo es importante debido a que los componentes del sistema mantienen dependencias funcionales. Una implementación puede encontrarse terminada desde la perspectiva de un desarrollador, pero ocasionar problemas al interactuar con otros módulos.

Por ejemplo, antes de incorporar una modificación relacionada con la autenticación de usuarios, otro integrante podrá revisar que los cambios mantengan las validaciones correspondientes, respeten los permisos establecidos y sean compatibles con las operaciones que requieren una sesión autenticada.

De manera similar, un Pull Request relacionado con el carrito de compras podrá revisarse para comprobar que las modificaciones correspondan al requerimiento implementado y no alteren innecesariamente otras funcionalidades.

La revisión también permitirá identificar errores de lógica, modificaciones accidentales, código incompleto y posibles inconsistencias con las convenciones técnicas acordadas por el equipo.

Este procedimiento se relaciona directamente con el criterio general de terminado definido para el proyecto, el cual establece que una funcionalidad deberá satisfacer sus requerimientos, superar las verificaciones correspondientes y encontrarse correctamente integrada antes de considerarse completada.

Dado el tamaño del equipo, se propone que los cambios relevantes sean revisados, cuando resulte viable, por al menos un integrante distinto de su autor antes de integrarse a la rama principal.

Es importante señalar que la revisión mediante Pull Requests no garantiza la ausencia de defectos. Su propósito es introducir un punto de control adicional que complemente las pruebas y reduzca el riesgo de integrar modificaciones sin verificar.

#### 3.3. Seguimiento de actividades y trazabilidad mediante Issues

GitHub incorpora un sistema de seguimiento de actividades denominado *Issues*, mediante el cual pueden registrarse funcionalidades pendientes, errores identificados, tareas técnicas y mejoras necesarias.

Esta herramienta resulta apropiada para Zantedeschia porque el proyecto cuenta con requerimientos funcionales y no funcionales identificados individualmente, así como con actividades derivadas de dichos requerimientos.

La utilización de Issues permitirá asociar el trabajo de implementación con las necesidades previamente documentadas.

Por ejemplo, el requerimiento **RF-USER-10**, relacionado con la realización de compras, podrá vincularse con una o varias actividades técnicas necesarias para implementar el flujo correspondiente. Estas actividades podrán registrar su descripción, responsable, prioridad y condiciones necesarias para considerarlas terminadas.

Cuando una actividad implique modificaciones en el código, será posible relacionar el Issue con la rama o Pull Request utilizado para realizar la implementación.

Esto permitirá establecer una secuencia de trazabilidad entre el requerimiento que originó una actividad, el trabajo asignado, las modificaciones efectuadas y su posterior integración.

La trazabilidad es especialmente importante en un proyecto académico porque proporciona evidencia verificable del avance realizado y facilita comprobar que las implementaciones corresponden con el alcance previamente establecido.

De esta manera, GitHub no funcionará exclusivamente como un repositorio de código, sino como un medio para relacionar el desarrollo técnico con la planificación y los requerimientos del sistema.

#### 3.4. Integración con Scrum mediante GitHub Projects

El equipo ha seleccionado Scrum como marco de trabajo para organizar el desarrollo de manera incremental, utilizando Sprints de aproximadamente una semana.

La aplicación de este marco requiere administrar un Product Backlog, seleccionar actividades para cada Sprint, dar seguimiento al trabajo en progreso y revisar periódicamente los incrementos desarrollados.

Para apoyar estas actividades se utilizará GitHub Projects, cuya integración con Issues y Pull Requests permitirá concentrar la planificación y el seguimiento del trabajo dentro del mismo entorno utilizado para la colaboración técnica.

Se propone organizar las actividades mediante estados como **Pendiente, En progreso, En revisión y Terminada**, permitiendo identificar su situación durante cada iteración.

Asimismo, podrán utilizarse campos para registrar responsables, prioridades, estimaciones de esfuerzo mediante Story Points y la iteración correspondiente.

La relación entre GitHub Projects y el repositorio facilitará conocer no solamente cuáles actividades se encuentran pendientes, sino también cuáles cuentan con modificaciones en desarrollo, cuáles están siendo revisadas y cuáles han sido integradas.

Esta información será útil durante la planificación de los Sprints, las revisiones del incremento y las actividades de coordinación del equipo.

Por ejemplo, durante la revisión de un Sprint será posible consultar las actividades comprometidas, examinar los Pull Requests relacionados y verificar si los elementos considerados terminados cuentan con los resultados de implementación y validación correspondientes.

La integración entre administración del trabajo y desarrollo reduce la necesidad de mantener información duplicada en múltiples plataformas. Esto representa una ventaja para un equipo de cuatro integrantes, especialmente considerando que el tiempo disponible deberá concentrarse principalmente en diseñar, implementar y validar el MVP.

No obstante, GitHub Projects será utilizado como una herramienta de apoyo; el cumplimiento de Scrum dependerá de las prácticas de planificación, inspección, adaptación y colaboración que realice el equipo, no de la plataforma por sí misma.

### 4. Integración con las prácticas de calidad y verificación

El proyecto establece mediante el requerimiento **RNF-MANT-03** que las funcionalidades críticas deberán contar con pruebas automatizadas capaces de detectar regresiones después de realizar modificaciones.

Entre estas funcionalidades se incluyen autenticación, carrito de compras, proceso de compra y administración de productos.

La combinación de Git y GitHub favorecerá la aplicación de este requerimiento al permitir relacionar las modificaciones realizadas con sus respectivas pruebas y revisar sus resultados antes de incorporar los cambios a la versión compartida.

Como procedimiento de trabajo, se propone que las funcionalidades desarrolladas sean verificadas localmente antes de presentar un Pull Request. Esta verificación podrá incluir la ejecución de pruebas automatizadas, la comprobación de compilación y las pruebas manuales necesarias según la naturaleza del cambio.

En el caso del backend, Postman permitirá comprobar el comportamiento de los endpoints implementados, incluyendo solicitudes válidas, entradas incorrectas y restricciones de autorización. Los resultados relevantes podrán documentarse como evidencia de la revisión, aunque las pruebas manuales con Postman no sustituyen las pruebas automatizadas requeridas.

Adicionalmente, GitHub ofrece la posibilidad de implementar procesos de integración continua mediante GitHub Actions. Esta herramienta puede ejecutar flujos de trabajo ante eventos del repositorio, como la apertura o actualización de un Pull Request.

En caso de incorporarse durante el desarrollo, podría utilizarse para automatizar la instalación de dependencias, la compilación del proyecto y la ejecución de pruebas.

Su utilización contribuiría a detectar errores antes de integrar modificaciones y proporcionaría resultados verificables asociados a las propuestas de cambio.

Sin embargo, la automatización mediante GitHub Actions se considera una capacidad complementaria y no una condición indispensable para justificar la elección de GitHub. Su implementación deberá ajustarse al tiempo disponible y a las necesidades del equipo.

El beneficio principal radica en que la plataforma permite incorporar progresivamente controles de calidad sin necesidad de cambiar de sistema de control de versiones ni trasladar el código a otro servicio.

### 5. Seguridad y administración del código fuente

La aplicación contempla funcionalidades relacionadas con autenticación, administración de usuarios, pedidos e integración con servicios externos, incluyendo una pasarela de pago utilizada en modo de pruebas.

Por esta razón, resulta necesario mantener una separación clara entre el código fuente y la información sensible utilizada para configurar los distintos entornos.

El requerimiento **RNF-MANT-02** establece que las credenciales, contraseñas, claves secretas y demás parámetros dependientes del entorno no deberán encontrarse escritos directamente en el código versionado.

Para respetar esta condición, se utilizarán mecanismos como archivos de configuración externa y reglas de exclusión mediante .gitignore, evitando incorporar archivos locales con credenciales, secretos de servicios y otra información sensible al repositorio.

Cuando sea necesario documentar las variables requeridas para ejecutar la aplicación, podrán utilizarse archivos de ejemplo que contengan únicamente los nombres de las variables y valores no sensibles.

Es importante reconocer que .gitignore evita la incorporación accidental de archivos no rastreados que coincidan con las reglas establecidas, pero no elimina información que ya haya sido registrada anteriormente en el historial de Git. Por tanto, la revisión de los cambios antes de generar commits y Pull Requests será una práctica necesaria.

GitHub también permitirá administrar el acceso de los colaboradores al repositorio. Dado que el proyecto será desarrollado por cuatro integrantes identificados, los permisos podrán asignarse conforme a las responsabilidades necesarias para consultar, modificar y administrar el código.

Asimismo, el equipo deberá evaluar la visibilidad del repositorio y mantener un control adecuado sobre las personas autorizadas para acceder a su contenido.

Estas medidas contribuirán a la protección de los recursos de desarrollo y disminuirán el riesgo de modificaciones no autorizadas o divulgación accidental de información sensible.

Conviene precisar que GitHub no sustituye los mecanismos de seguridad que deberán implementarse dentro de la aplicación. La validación de entradas, protección de contraseñas, control de acceso por roles y expiración de sesiones continuarán siendo responsabilidades del sistema desarrollado.

### 6. Adecuación a las restricciones de tiempo, presupuesto y experiencia

La selección de Git y GitHub también responde a las limitaciones identificadas durante el análisis de viabilidad del proyecto.

El documento establece que el equipo está integrado por cuatro personas y que el desarrollo se realizará dentro de un periodo académico limitado. Asimismo, reconoce que la incorporación de tecnologías desconocidas puede ocasionar retrasos asociados con el aprendizaje y la adaptación de nuevas herramientas.

En este contexto, resulta significativo que los integrantes cuenten con experiencia previa utilizando Git, repositorios remotos, ramas, commits y mecanismos básicos de resolución de conflictos.

Aprovechar estos conocimientos permitirá reducir el esfuerzo inicial de capacitación y concentrar una mayor proporción del tiempo disponible en las funcionalidades principales de la plataforma.

Desde la perspectiva económica, Git es software libre y puede utilizarse sin costos de licenciamiento. Por su parte, GitHub ofrece modalidades gratuitas que permiten alojar repositorios y colaborar en proyectos, aunque determinadas funcionalidades avanzadas, límites de uso y controles de administración pueden variar según el plan contratado y la visibilidad del repositorio.

Para el alcance académico planteado, las capacidades básicas de alojamiento, colaboración, seguimiento de actividades y revisión de cambios ofrecen una solución adecuada sin requerir inicialmente infraestructura propia de control de versiones.

Esto resulta consistente con la restricción presupuestaria del proyecto, que establece la prioridad de utilizar herramientas gratuitas o recursos que permitan demostrar el funcionamiento del prototipo sin generar gastos innecesarios.

Adicionalmente, el análisis de riesgos identifica situaciones como la pérdida de recursos, los cambios imprevistos, los errores de documentación y los problemas de seguimiento del desarrollo.

El uso conjunto de Git y GitHub puede contribuir a reducir las consecuencias de algunos de estos riesgos, al conservar un historial de modificaciones, facilitar la recuperación de código y proporcionar mecanismos para documentar y supervisar actividades.

Sin embargo, estas herramientas no eliminan los riesgos por sí mismas. Su efectividad dependerá de que el equipo mantenga prácticas adecuadas de versionado, comunicación, revisión y sincronización de cambios.

### 7. Evaluación frente a otras alternativas

La elección de Git y GitHub también puede justificarse al considerar otras soluciones disponibles para el control de versiones y la colaboración.

Entre las alternativas de control de versiones se encuentra Subversion (SVN), que utiliza principalmente un modelo centralizado. Este enfoque puede resultar adecuado para determinados procesos de desarrollo, pero para Zantedeschia se considera más conveniente el modelo distribuido de Git, ya que cada integrante podrá administrar su historial local y trabajar mediante ramas sin depender continuamente del servidor remoto.

El modelo de ramas de Git también resulta apropiado para las actividades de desarrollo incremental, debido a la facilidad con la que permite crear, actualizar e integrar líneas de trabajo independientes.

Respecto a las plataformas de alojamiento, existen alternativas como GitLab y Bitbucket, que también ofrecen administración de repositorios Git, colaboración y herramientas para organizar procesos de desarrollo.

Estas plataformas podrían satisfacer gran parte de los requerimientos identificados y no se consideran técnicamente inadecuadas para el proyecto.

Sin embargo, **la selección de GitHub se fundamenta en su correspondencia con las necesidades actuales del equipo**, particularmente en la experiencia previa de los integrantes y la posibilidad de utilizar conjuntamente repositorios, Pull Requests, Issues y GitHub Projects.

GitLab, por ejemplo, dispone de capacidades de colaboración e integración continua que podrían resultar apropiadas en otros contextos. No obstante, para el alcance y tamaño del proyecto no se ha identificado un requerimiento que obligue a adoptar sus herramientas específicas en lugar de las capacidades disponibles en GitHub.

Del mismo modo, la utilización de una solución de alojamiento autogestionada implicaría asumir responsabilidades adicionales relacionadas con infraestructura, configuración, disponibilidad, actualizaciones y mantenimiento del servicio. Estas actividades no aportan un beneficio proporcional a los objetivos principales del prototipo y podrían consumir recursos necesarios para el desarrollo funcional.

Por lo tanto, la elección de GitHub no implica afirmar que se trate de una plataforma universalmente superior a sus alternativas. Se considera la opción más adecuada para Zantedeschia por su capacidad para cubrir las necesidades identificadas sin introducir complejidad administrativa o una curva de aprendizaje adicional que no resulte necesaria.

### 8. Estrategia propuesta para la administración de versiones

Para aprovechar las capacidades de Git y GitHub de manera consistente, se propone establecer un flujo de colaboración basado en ramas de funcionalidad y revisiones mediante Pull Requests.

La rama main se utilizará como referencia de la versión compartida y previamente revisada del proyecto. Las funcionalidades nuevas, correcciones y modificaciones relevantes se desarrollarán inicialmente en ramas independientes creadas a partir de una base actualizada.

Por ejemplo, una actividad relacionada con autenticación podrá desarrollarse en una rama denominada feature/autenticacion, mientras que los componentes relacionados con el carrito de compras podrán implementarse en feature/carrito.

Los commits deberán representar modificaciones relacionadas entre sí y contar con mensajes descriptivos que permitan comprender el propósito del cambio. Esto facilitará la consulta del historial y el diagnóstico posterior de errores.

Una vez desarrollada y verificada una funcionalidad, el responsable podrá presentar un Pull Request para su revisión. La descripción deberá explicar qué requerimiento o actividad atiende, cuáles fueron los principales cambios realizados y qué verificaciones se ejecutaron.

Cuando corresponda, el Pull Request se relacionará con el Issue de GitHub que representa el trabajo realizado.

Antes de integrar los cambios, se revisará su compatibilidad con los módulos existentes, el cumplimiento de los criterios de aceptación y la ausencia de errores conocidos que impidan completar los flujos prioritarios.

Después de la integración, el equipo deberá verificar que la versión compartida conserve el comportamiento esperado.

La aplicación de este procedimiento permitirá establecer una relación directa entre las actividades planeadas, las implementaciones realizadas y las versiones del sistema disponibles para su validación.

Al concluir un incremento relevante o una versión destinada a demostración, podrán utilizarse etiquetas de Git (*tags*) para identificar el estado exacto del código correspondiente. Esto facilitará reproducir una versión del prototipo y distinguirla de modificaciones posteriores.

Por las características del proyecto, se considera suficiente mantener una estrategia de ramas relativamente sencilla, evitando introducir un modelo complejo de administración de versiones que genere trabajo adicional innecesario para un equipo reducido.

### 9. Relación con los requerimientos y objetivos del proyecto

La elección de Git y GitHub presenta una relación directa con diferentes necesidades identificadas durante la planificación de Zantedeschia.

| Necesidad del proyecto | Contribución de Git y GitHub |
| --- | --- |
| Desarrollo colaborativo de cuatro integrantes | Ramas independientes, repositorio compartido y mecanismos de integración de modificaciones. |
| Implementación modular del frontend y backend | Administración de cambios sobre componentes separados y revisión de modificaciones entre módulos. |
| RNF-MANT-01: Código organizado y modular | Trazabilidad y revisión de cambios para apoyar la conservación de la estructura definida. |
| RNF-MANT-02: Configuración externa | Exclusión de archivos sensibles del versionado y revisión de cambios antes de publicarlos. |
| RNF-MANT-03: Pruebas automatizadas | Versionado de pruebas y posibilidad de ejecutar verificaciones automatizadas asociadas a Pull Requests. |
| Scrum y desarrollo incremental | Integración con Issues y GitHub Projects para administrar el Product Backlog y los Sprints. |
| Validación de requerimientos funcionales | Vinculación entre requerimientos, actividades, modificaciones y evidencias de revisión. |
| Restricciones de tiempo y presupuesto | Aprovechamiento de conocimientos existentes y herramientas gratuitas suficientes para las necesidades iniciales. |
| Riesgo de pérdida de código y errores de implementación | Conservación del historial, repositorios locales y copia remota para facilitar la recuperación e investigación de cambios. |
| Presentación y validación del MVP | Identificación de versiones demostrables mediante commits y etiquetas de Git. |

Esta correspondencia permite comprobar que la selección tecnológica no constituye una decisión aislada, sino que se encuentra alineada con los objetivos del producto, sus atributos de calidad y la organización establecida para su desarrollo.

### 10. Conclusión de la elección tecnológica

Con base en las características técnicas y organizativas de Zantedeschia, se concluye que **Git y GitHub constituyen una combinación adecuada para administrar el control de versiones y la colaboración durante el desarrollo del proyecto**.

Git satisface las necesidades relacionadas con el registro histórico de modificaciones, la recuperación de versiones del código, el desarrollo paralelo mediante ramas y la autonomía de los integrantes a través de su modelo distribuido.

Por su parte, GitHub complementa estas capacidades al proporcionar un repositorio remoto compartido y herramientas para revisar modificaciones, registrar actividades y relacionar el trabajo técnico con los requerimientos y la planificación del proyecto.

La combinación resulta especialmente conveniente debido a la arquitectura modular de la aplicación, la necesidad de integrar funcionalidades desarrolladas por diferentes integrantes y la adopción de Scrum como marco de trabajo incremental.

Además, su utilización es consistente con las restricciones del periodo académico y el presupuesto disponible, ya que permite aprovechar la experiencia previa del equipo y utilizar herramientas suficientes para organizar el desarrollo sin requerir infraestructura adicional de administración de repositorios.

La incorporación de Pull Requests, Issues y GitHub Projects contribuirá a establecer un proceso de desarrollo más organizado y verificable, facilitando la identificación de responsabilidades, la revisión de cambios y el seguimiento de las actividades necesarias para completar el Producto Mínimo Viable.

Por último, es importante reconocer que las herramientas seleccionadas no garantizan por sí mismas la calidad, seguridad o cumplimiento de los requerimientos. Estos resultados dependerán de la correcta aplicación de las prácticas de desarrollo, pruebas, documentación y revisión acordadas por el equipo.

En consecuencia, **la decisión de utilizar Git y GitHub se considera técnicamente justificada por su correspondencia con las necesidades de versionado, colaboración, trazabilidad, integración y mantenibilidad del proyecto**, además de su viabilidad operativa y económica dentro de las condiciones establecidas para Zantedeschia.

## Definición y diseño del flujo de trabajo (Workflow)

El diseño del flujo de trabajo (workflow) para el desarrollo de la plataforma web Zantedeschia establece los procedimientos técnicos y organizativos que el equipo de cuatro integrantes seguirá para planificar, codificar, revisar e integrar el software. Este modelo se fundamenta en las capacidades de Git y GitHub, adaptándose al marco de trabajo de Scrum con Sprints de una semana, la arquitectura dividida en frontend ([Vue.js](http://vue.js)) y backend (Nest/TypeORM), los requerimientos funcionales y no funcionales del sistema.

El objetivo de este flujo es garantizar la estabilidad de la rama principal, prevenir conflictos de integración entre capas arquitectónicas, asegurar el cumplimiento de métricas de calidad y mantener la trazabilidad absoluta desde la concepción de un requerimiento hasta su despliegue en el Producto Mínimo Viable (MVP).

### 1. Gestión de Tareas y Planificación del Sprint

El ciclo de trabajo comienza en GitHub Projects, herramienta que funcionará como el tablero unificado para el seguimiento del Product Backlog y el Sprint Backlog. Para mantener la trazabilidad con la documentación del proyecto, cada requerimiento funcional (ej. RF-USER-10) o no funcional (ej. RNF-MANT-03) se traducirá en uno o múltiples GitHub Issues. Cada Issue deberá contener:

- **Descripción técnica:** Especificación clara de lo que se debe construir (ej. creación de entidad TypeORM, desarrollo de endpoint, maquetado de vista).

- **Criterios de aceptación:** Condiciones técnicas y de negocio que la tarea debe cumplir para considerarse terminada.

- **Etiquetas (Labels):** Categorización del trabajo (frontend, backend, bug, enhancement, database).

- **Asignación:** Identificación del desarrollador responsable (o desarrolladores, en caso de programación en pares).

Durante las sesiones de Sprint Planning, el equipo moverá los Issues seleccionados a la columna "En progreso" (In Progress) del tablero, detonando el inicio del trabajo técnico.

### 2. Estrategia de Ramas (Branching Model)

Para equilibrar la agilidad requerida por Sprints cortos y la estabilidad del código, se implementará un modelo de ramas basado en GitHub Flow, evitando la sobrecarga de flujos complejos como GitFlow convencional, pero manteniendo el aislamiento del desarrollo.

- **Rama main (Principal):** Es la única rama persistente. Contiene código funcional, revisado y estable. Su estado refleja siempre la última versión demostrable del sistema. Nadie en el equipo realizará commits directos sobre esta rama; su actualización ocurre exclusivamente mediante Pull Requests aprobados.

- **Ramas de Funcionalidad (feature/\*):** Creadas a partir de main. Concentran el desarrollo de nuevas características. La nomenclatura debe ser descriptiva y referenciar el componente, por ejemplo: feature/auth-login, feature/catalogo-vue, feature/typeorm-productos.

- **Ramas de Corrección (fix/\*):** Creadas para resolver errores identificados durante las pruebas locales o revisiones. Ejemplo: fix/calculo-carrito, fix/migracion-usuarios.

Esta estructura garantiza que, si el desarrollo de la pasarela de pagos se retrasa, no bloqueará la integración del catálogo de productos, ya que ambos residen en líneas de vida independientes.

### 3. Convenciones de Desarrollo y Commits

Un historial de Git ilegible dificulta la reversión de errores y la revisión de código. Por ello, el equipo adoptará la convención de "Semantic Commits" (Commits Semánticos) para mantener un registro histórico estructurado.

Cada mensaje de commit debe reflejar claramente su impacto:

- `feat(carrito): agrega cálculo dinámico de impuestos`

- `fix(auth): resuelve expiración prematura del token JWT`

- `refactor(db): optimiza consultas a PostgreSQL en el catálogo`

- `test(pedidos): añade pruebas unitarias para validación de stock`

Los desarrolladores realizarán commits frecuentes y atómicos en sus entornos locales. Un commit debe representar un cambio lógico completo, facilitando la identificación de exactamente cuándo y dónde se introdujo una modificación en la capa de NestJS o un componente de Vue.

### 4. Revisión de Código e Integración (Pull Requests)

Una vez que el desarrollador completa la tarea en su rama local y verifica su funcionamiento básico, subirá la rama al repositorio remoto y abrirá un Pull Request (PR) hacia main. Este es el punto crítico de control de calidad del workflow.

El PR no es solo un mecanismo de fusión, sino una auditoría técnica obligatoria. El proceso establece las siguientes reglas:

- **Trazabilidad:** El PR debe vincularse al Issue correspondiente (ej. Closes #12) para automatizar el seguimiento en GitHub Projects.

- **Contexto:** El creador debe proporcionar una breve descripción de los cambios (ej. dependencias añadidas, tablas modificadas).

- **Revisión de Pares:** Siguiendo las directrices del proyecto, se requerirá al menos una aprobación (Approval) de otro miembro del equipo antes de permitir la integración. El revisor evaluará la lógica de negocio, la arquitectura modular (RNF-MANT-01) y la ausencia de malas prácticas.

- **Resolución de Conflictos:** Si el PR presenta conflictos con main (ej. dos desarrolladores modificaron el mismo controlador de NestJS), el autor de la rama es responsable de actualizar su base local (git rebase o git merge main) y resolver el conflicto antes de la revisión final.

### 5. Controles de Calidad y Seguridad (Shift-Left Security)

El workflow integra verificaciones técnicas previas a la fusión para cumplir con los requerimientos no funcionales de seguridad y mantenimiento.

- **Auditoría de Credenciales (RNF-MANT-02):** Antes de crear el PR, el desarrollador debe asegurar que ningún secreto (cadenas de conexión a PostgreSQL, claves JWT, API keys de la pasarela de pagos) esté codificado en duro (hardcoded). El archivo .gitignore debe bloquear estrictamente la subida de los archivos .env. Si el revisor detecta una credencial en el PR, este será rechazado inmediatamente.

- **Verificación de Pruebas (RNF-MANT-03):** Para módulos críticos (pagos, autenticación, carrito), el PR debe incluir la evidencia de las pruebas correspondientes. En el backend, esto implica adjuntar resultados de ejecución de los endpoints críticos en Postman o la ejecución de pruebas automatizadas locales que garanticen que la nueva lógica no rompe las funcionalidades existentes (regresiones).

### 6. Liberación de Incrementos y Versionado (Releases)

Al finalizar el Sprint, la rama main contendrá un nuevo conjunto de funcionalidades integradas. Para consolidar el incremento del Producto Mínimo Viable, se utilizará el sistema de etiquetas (Tags) de Git.

El líder técnico o Scrum Master asignado generará una etiqueta semántica (ej. v0.1.0-alpha o v1.0.0-mvp) para marcar ese punto exacto en el historial. Esto permite al equipo descargar y compilar una versión demostrable garantizada para las sesiones de Sprint Review con los interesados, aislando la demostración de cualquier código inestable o en desarrollo de la siguiente iteración.

## Diagramas

- **MER:** [Diagramas/MER-Zantedeschia.pdf](Diagramas/MER-Zantedeschia.pdf)
- **Diagramas de casos de uso y secuencia:** [Diagramas/Diagramas casos de uso:secuencia.pdf](<Diagramas/Diagramas casos de uso:secuencia.pdf>)

## Diccionario de datos - Florería Zantedeschia

### Introducción

Este diccionario describe las 9 tablas de la base de datos del proyecto Zantedeschia, tomadas del MER: cada campo con su tipo, llaves, restricciones y propósito.

#### Convenciones

| Abreviatura | Significado |
| --- | --- |
| PK | Llave primaria (Primary Key) |
| FK | Llave foránea (Foreign Key) |
| UQ | Valor único en la tabla |
| NN | No nulo (NOT NULL) |
| AI | Autoincremental |

Los tipos de dato están en SQL estándar (compatibles con MySQL y PostgreSQL). Todas las llaves primarias son enteros autoincrementales llamados `id`.

### Resumen de tablas

| Tabla | Módulo | Descripción |
| --- | --- | --- |
| Roles | Usuarios | Catálogo de roles del sistema (Administrador, Cliente). |
| Usuarios | Usuarios | Personas registradas en el sistema y su rol. |
| Direcciones | Usuarios | Domicilios de entrega. |
| Clientes\_Direcciones | Usuarios | Tabla intermedia que asocia direcciones a usuarios con rol Cliente. |
| Categorias | Catálogo | Clasificación de los productos. |
| Productos | Catálogo | Arreglos y artículos que vende la florería. |
| Productos\_Favoritos | Catálogo | Productos marcados como favoritos por un usuario. |
| Pedidos | Pedidos | Encabezado de cada pedido: dirección, fecha y estado. |
| Pedidos\_Productos | Pedidos | Detalle de los productos incluidos en cada pedido. |

### Módulo de usuarios

#### Roles

Catálogo de los roles que puede tener un usuario. Valores esperados: `administrador` y `cliente`.

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único del rol. |
| `nombre` | `VARCHAR(30)` |  | NN, UQ | Nombre del rol ( `administrador` , `cliente` ). |

#### Usuarios

Personas registradas en el sistema, tanto administradores como clientes.

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único del usuario. |
| `rol_id` | `INT` | `FK → Roles.id` | NN | Rol asignado al usuario. |
| `nombre` | `VARCHAR(50)` |  | NN | Nombre(s) del usuario. |
| `apellido_pat` | `VARCHAR(50)` |  | NN | Apellido paterno. |
| `apellido_mat` | `VARCHAR(50)` |  |  | Apellido materno; opcional. |
| `email` | `VARCHAR(100)` |  | NN, UQ | Correo electrónico, usado para iniciar sesión. |
| `telefono` | `VARCHAR(15)` |  |  | Número telefónico de contacto; la API acepta solo 10 dígitos (lada + número). |
| `contraseña` | `VARCHAR(255)` |  | NN | Contraseña cifrada con hash (nunca en texto plano). |

#### Direcciones

Domicilios a los que se pueden entregar los pedidos.

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único de la dirección. |
| `calle` | `VARCHAR(100)` |  | NN | Nombre de la calle. |
| `numero` | `VARCHAR(10)` |  | NN | Número exterior (texto para admitir valores como "123-B"). |
| `colonia` | `VARCHAR(80)` |  | NN | Colonia. |
| `ciudad` | `VARCHAR(60)` |  | NN | Ciudad. |

#### Clientes\_Direcciones

Tabla intermedia que relaciona usuarios con sus direcciones. Solo aplica a usuarios cuyo rol sea `cliente`; esta regla se valida en el back-end.

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único de la asociación. |
| `cliente_id` | `INT` | `FK → Usuarios.id` | NN | Usuario cliente dueño de la dirección. |
| `direccion_id` | `INT` | `FK → Direcciones.id` | NN | Dirección asociada al cliente. |

### Módulo de catálogo

#### Categorias

Clasificación de los productos (por ejemplo: ramos, coronas, arreglos de mesa).

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único de la categoría. |
| `nombre` | `VARCHAR(50)` |  | NN, UQ | Nombre de la categoría. |
| `descripcion` | `VARCHAR(255)` |  |  | Descripción breve de la categoría. |

#### Productos

Arreglos y artículos que ofrece la florería y que se muestran en el catálogo.

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único del producto. |
| `categoria_id` | `INT` | `FK → Categorias.id` | NN | Categoría a la que pertenece el producto. |
| `nombre` | `VARCHAR(100)` |  | NN | Nombre comercial del producto. |
| `descripcion` | `TEXT` |  |  | Descripción detallada que ve el cliente. |
| `imagen` | `VARCHAR(255)` |  |  | Ruta o URL de la imagen del producto. |
| `precio` | `DECIMAL(10,2)` |  | NN, ≥ 0 | Precio unitario actual del producto, en pesos mexicanos. |
| `stock` | `INT` |  | NN, ≥ 0 | Unidades disponibles; 0 = no disponible. |
| `activo` | `BOOLEAN` |  | NN, default TRUE | FALSE = producto eliminado lógicamente (soft delete, RF-ADMIN-07); no se muestra al Cliente. |

#### Productos\_Favoritos

Productos que un usuario guarda como favoritos.

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único del registro. |
| `usuario_id` | `INT` | `FK → Usuarios.id` | NN | Usuario que marcó el favorito. |
| `producto_id` | `INT` | `FK → Productos.id` | NN | Producto marcado como favorito. |

La pareja (usuario\_id, producto\_id) debe ser única para que un usuario no repita el mismo favorito.

### Módulo de pedidos

#### Pedidos

Encabezado de cada pedido realizado por un cliente: a dónde se entrega, cuándo y en qué estado va.

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único del pedido. |
| `cliente_direccion_id` | `INT` | `FK → Clientes_Direcciones.id` | NN | Cliente y dirección de entrega del pedido. |
| `dia` | `TINYINT` |  | NN, 1–31 | Día en que se realizó el pedido. |
| `mes` | `TINYINT` |  | NN, 1–12 | Mes en que se realizó el pedido. |
| `año` | `SMALLINT` |  | NN | Año en que se realizó el pedido. |
| `estado` | `ENUM('apartado', 'pagado', 'atendido')` |  | NN, default 'apartado' | Situación actual del pedido (ver tabla de estados). |

##### Valores de estado

| Valor | Significado |
| --- | --- |
| apartado | El cliente reservó el producto sin pagar en la página (RF-CLIENTE-03). |
| pagado | El pago se confirmó mediante la pasarela de pago (RF-CLIENTE-04). |
| atendido | El personal de la florería ya entregó o cerró el pedido. |

#### Pedidos\_Productos

Detalle de un pedido: qué productos incluye y en qué cantidad.

| Campo | Tipo | Llave | Restricciones | Descripción |
| --- | --- | --- | --- | --- |
| `id` | `INT` | `PK` | NN, AI | Identificador único del renglón. |
| `pedido_id` | `INT` | `FK → Pedidos.id` | NN | Pedido al que pertenece el renglón. |
| `producto_id` | `INT` | `FK → Productos.id` | NN | Producto incluido en el pedido. |
| `cantidad_producto` | `INT` |  | NN, \> 0 | Unidades del producto en el pedido. |
| `precio_total` | `DECIMAL(10,2)` |  | NN, ≥ 0 | Productos.precio × cantidad\_producto al momento de la compra; se guarda para que no cambie si después sube el precio. |

### Relaciones

Las 9 relaciones del MER, leídas de la tabla padre a la tabla hija que guarda la llave foránea.

| Tabla padre | Tabla hija | Cardinalidad | Llave foránea |
| --- | --- | --- | --- |
| `Roles` | `Usuarios` | 1:N | `Usuarios.rol_id` |
| `Usuarios` | `Clientes_Direcciones` | 1:N | `Clientes_Direcciones.cliente_id` |
| `Direcciones` | `Clientes_Direcciones` | 1:N | `Clientes_Direcciones.direccion_id` |
| `Clientes_Direcciones` | `Pedidos` | 1:N | `Pedidos.cliente_direccion_id` |
| `Pedidos` | `Pedidos_Productos` | 1:N | `Pedidos_Productos.pedido_id` |
| `Productos` | `Pedidos_Productos` | 1:N | `Pedidos_Productos.producto_id` |
| `Categorias` | `Productos` | 1:N | `Productos.categoria_id` |
| `Usuarios` | `Productos_Favoritos` | 1:N | `Productos_Favoritos.usuario_id` |
| `Productos` | `Productos_Favoritos` | 1:N | `Productos_Favoritos.producto_id` |

## Configuración y parámetros del entorno de versiones

Proyecto Florería Zantedeschia · Equipo 1 · 7.º «B» · Formulación de Proyectos de Tecnología

### 1. Propósito y alcance

Este documento define cómo se configura el entorno de versiones del proyecto Florería Zantedeschia: las herramientas y versiones base, los parámetros del repositorio, la estrategia de ramas, el control de accesos, los archivos de exclusión, el manejo de variables de entorno y credenciales, y el procedimiento para levantar y validar el sistema desde cero.

Se deriva de la Entrega final del proyecto y respeta sus decisiones: Scrum como marco de trabajo con Sprints de aproximadamente una semana, arquitectura cliente-servidor con API REST, y Git, GitHub y GitHub Projects como herramientas de control de versiones y administración del trabajo. Da cumplimiento directo a los siguientes requerimientos:

- **RNF-MANT-02 — Configuración externa:** ninguna credencial, contraseña, clave secreta o parámetro dependiente del entorno puede estar escrito en el código fuente versionado.

- **RNF-MANT-03 — Pruebas automatizadas:** las funcionalidades críticas (autenticación, carrito, compra y administración de productos) cuentan con pruebas que se ejecutan antes de integrar cambios.

- **RNF-SEG-01 a RNF-SEG-04:** contraseñas protegidas, acceso restringido al panel administrativo, validación de entradas y expiración de sesiones.

- **RNF-OPE-01 — Copias de respaldo:** los respaldos de la base de datos se tratan como información sensible y no se versionan.

Aplica al repositorio del backend (NestJS, TypeScript, TypeORM y PostgreSQL) y sirve de referencia para el frontend (Vue.js y Vite).

### 2. Entornos y versiones base

Como el proyecto es un prototipo académico sin cliente real, se definen tres entornos, y en todos ellos Stripe opera únicamente en modo de prueba.

| Entorno | Uso | Base de datos | Configuración |
| --- | --- | --- | --- |
| Desarrollo | Trabajo diario de cada integrante en su equipo | PostgreSQL local o en contenedor | `.env` local |
| Pruebas | Verificación de integración y pruebas de aceptación al cierre de cada Sprint | PostgreSQL independiente, con datos de prueba | Variables propias de este entorno |
| Despliegue | Prototipo accesible para evaluación | PostgreSQL del proveedor de alojamiento | Variables del servidor y GitHub Secrets |

| Componente | Versión base |
| --- | --- |
| Sistema operativo (desarrollo) | Windows 10/11, o Linux (Ubuntu u otra distribución) |
| Sistema operativo (pruebas y despliegue) | Linux (Ubuntu Server LTS) |
| Node.js | v20.x LTS o superior |
| TypeScript | v5.x |
| Backend | NestJS v10.x con TypeORM |
| Frontend | Vue.js v3.x (Composition API), Vue Router, Pinia y Vite |
| Gestor de paquetes | npm v10.x, con `package-lock.json` versionado |
| Base de datos | PostgreSQL v15.x o v16.x |
| Pruebas de API | Postman |
| Contenedores (opcional) | Docker Engine v24.x o superior y Docker Compose v2.x o superior, para levantar PostgreSQL de forma homogénea |

Como alternativa técnica prevista en la Entrega final, si el despliegue de PostgreSQL presentara dificultades dentro del tiempo disponible, podría usarse MySQL. En ese caso habría que comprobar la compatibilidad de consultas, tipos y migraciones, pero la arquitectura no cambiaría.

### 3. Parámetros iniciales del repositorio

El repositorio central es `jruachomartinez-design/Back-end_Floreria`, con `main` como rama por defecto y el README como documentación principal del proyecto.

| Parámetro | Valor |
| --- | --- |
| Plataforma | GitHub |
| Repositorio | [jruachomartinez-design/Back-end\_Floreria](https://github.com/jruachomartinez-design/Back-end_Floreria) |
| Propietario | Joan Ariel Ruacho Martinez |
| Visibilidad | Pública |
| Rama por defecto | `main` |
| Rama de integración | `develop` |
| Documentación | `README.md` en la raíz |
| Tablero y cronograma | [GitHub Projects — Kanban y cronograma](https://github.com/users/jruachomartinez-design/projects/4/views/1) |
| Estados del tablero | Pendiente, En progreso, En revisión, Terminada |
| Codificación y fin de línea | UTF-8, LF |
| Gestor de paquetes | npm |

Cada integrante configura su identidad de Git antes del primer commit, usando el mismo correo asociado a su cuenta de GitHub para que los commits queden atribuidos correctamente:

```bash
git config --global user.name "Nombre Apellido"
git config --global user.email "correo@ejemplo.com"
git config --global init.defaultBranch main
git config --global core.autocrlf input
```

Como el repositorio es público, cualquier archivo subido queda visible para todos. Por eso las reglas de las secciones 6 y 7 son obligatorias desde el primer commit de código.

### 4. Estrategia de ramas y convención de commits

Se sigue un GitFlow adaptado al tamaño del equipo. La integración se hace siempre por Pull Request: nadie hace commits directos a `main` ni a `develop`.

| Rama | Propósito | Se crea desde | Se integra en |
| --- | --- | --- | --- |
| `main` | Versión estable que se despliega y se presenta al cierre de cada Sprint | — | — |
| `develop` | Integración del trabajo terminado y revisado durante el Sprint | `main` | `main` |
| `feature/<id>-<descripcion>` | Un requerimiento o tarea. Ejemplo: `feature/RF-ADMIN-06-eliminacion-logica` | `develop` | `develop` |
| `fix/<descripcion>` | Corrección de un defecto encontrado en `develop` | `develop` | `develop` |
| `hotfix/<descripcion>` | Corrección urgente sobre la versión estable | `main` | `main` y `develop` |
| `docs/<descripcion>` | Cambios solo de documentación | `develop` | `develop` |

El identificador del nombre de la rama corresponde al requerimiento del que se deriva la tarea, con el formato de la Entrega final, por ejemplo `RF-USER-01` para registro de clientes o `RF-ADMIN-04` para crear un producto.

#### Flujo de trabajo de cada tarea

1. Tomar el Issue asignado en GitHub Projects y moverlo a *En progreso*.

2. Crear la rama desde `develop` actualizada, con el identificador del requerimiento en el nombre.

3. Hacer commits pequeños siguiendo la convención de abajo.

4. Abrir un Pull Request hacia `develop` que referencie el Issue (por ejemplo, `Closes #12`) y mover la tarjeta a *En revisión*.

5. Otro integrante revisa y aprueba; se fusiona y la tarjeta pasa a *Terminada*.

6. Al cierre del Sprint, `develop` se fusiona en `main` y se etiqueta la versión (`v0.1.0`, `v0.2.0`, …).

**Convención de commits.** Se usa Conventional Commits, la misma forma que ya tiene el historial del repositorio:

| Prefijo | Uso |
| --- | --- |
| `feat:` | Nueva funcionalidad |
| `fix:` | Corrección de un error |
| `docs:` | Documentación |
| `refactor:` | Cambio interno sin alterar comportamiento |
| `test:` | Pruebas automatizadas |
| `chore:` | Configuración, dependencias y mantenimiento |

Ejemplo: `feat(productos): agregar eliminación lógica de productos (RF-ADMIN-06)`.

**Criterio para fusionar.** Un Pull Request solo se fusiona cuando el trabajo cumple el criterio general de terminado de la Entrega final: satisface el requerimiento y su criterio de verificación, compila sin errores, valida los datos del usuario, mantiene en verde las pruebas automatizadas, fue revisado por otro integrante, no deja defectos críticos conocidos y actualiza la documentación afectada.

### 5. Control de accesos

Cada integrante tiene solo el permiso que necesita su rol en Scrum, y las ramas principales están protegidas para que ningún cambio entre sin revisión.

#### Permisos en el repositorio

| Integrante | Rol en Scrum | Permiso en GitHub |
| --- | --- | --- |
| Joan Ariel Ruacho Martinez | Diseño UI y Developer | Propietario (Admin) |
| Sergio Mauricio Ortiz Valdes | Scrum Master y líder técnico | Maintain |
| Luis Gerardo Astorga Carranza | Product Owner y Developer | Write |
| Yuridia Selene Reyes Cortinas | Diseño UX/UI y Developer | Write |
| Docente (MCC. Jesús del Toro Robledo) | Evaluación | Read (el repositorio es público) |

Admin puede cambiar la configuración, los accesos y las reglas de protección. Maintain administra Issues, Pull Requests y ramas sin tocar la configuración sensible. Write permite crear ramas, hacer push a ellas y abrir Pull Requests.

#### Reglas de protección de ramas (Settings → Branches → Branch protection rules)

| Regla | `main` | `develop` |
| --- | --- | --- |
| Requerir Pull Request antes de fusionar | Sí | Sí |
| Aprobaciones mínimas | 1 | 1 |
| Descartar aprobaciones si llegan commits nuevos | Sí | Sí |
| Requerir conversaciones resueltas | Sí | Sí |
| Requerir que compile y pasen las pruebas (cuando exista CI) | Sí | Sí |
| Bloquear force push | Sí | Sí |
| Bloquear eliminación de la rama | Sí | Sí |
| Aplicar también a administradores | Sí | No |

#### Acceso de cada integrante

- Cada quien entra con su propia cuenta de GitHub; no se comparten cuentas ni contraseñas.

- Todas las cuentas del equipo tienen activada la autenticación en dos pasos (2FA).

- Para hacer push se usa SSH o un Personal Access Token *fine-grained* limitado a este repositorio, nunca la contraseña de la cuenta.

- Cuando un integrante sale del proyecto, el propietario le retira el acceso y se rotan las llaves que conocía (sección 7).

### 6. Archivos de exclusión (.gitignore)

El `.gitignore` en la raíz evita que se versionen secretos, dependencias, compilados y datos locales. El único archivo de entorno que sí se sube es `.env.example`.

| Categoría | Patrones | Motivo |
| --- | --- | --- |
| Variables de entorno y secretos | `.env`, `.env.*`, `*.pem`, `*.key`, `secrets/` | Contienen contraseñas y llaves (RNF-MANT-02) |
| Dependencias | `node_modules/` | Se reinstalan con `npm ci` |
| Compilados | `dist/`, `build/`, `*.tsbuildinfo` | Se generan a partir del código |
| Pruebas | `coverage/` | Reportes que cambian en cada ejecución |
| Logs | `logs/`, `*.log` | Pueden incluir datos de clientes |
| Imágenes subidas en local | `uploads/` | Datos de prueba de productos |
| Respaldos de base de datos | `backups/`, `*.dump`, `*.sql.gz` | Contienen datos de usuarios (RNF-OPE-01) |
| Datos de contenedores | `pgdata/` | Volumen local de PostgreSQL |
| Postman | `*.postman_environment.json` | Guardan tokens de sesión |
| Editor y sistema operativo | `.idea/`, `.vscode/*`, `.DS_Store`, `Thumbs.db` | Archivos personales de cada equipo |

Contenido del archivo:

```gitignore
# --- variables de entorno y secretos ---
.env
.env.*
!.env.example
*.pem
*.key
secrets/

# --- dependencias ---
node_modules/

# --- compilado de nest / typescript ---
dist/
build/
*.tsbuildinfo

# --- pruebas ---
coverage/

# --- logs ---
logs/
*.log

# --- imagenes de productos subidas en local ---
uploads/
!uploads/.gitkeep

# --- respaldos de la base de datos ---
backups/
*.dump
*.sql.gz

# --- datos de postgres en docker ---
pgdata/

# --- postman: la coleccion si se sube, el environment trae tokens ---
*.postman_environment.json

# --- editores y sistema operativo ---
.idea/
.vscode/*
!.vscode/extensions.json
.DS_Store
Thumbs.db
```

Si un archivo ya se había subido antes de agregarlo al `.gitignore`, se deja de rastrear con `git rm --cached <archivo>` y se hace commit. Si ese archivo tenía una credencial, además se rota la credencial, porque sigue en el historial.

### 7. Variables de entorno, llaves y credenciales

Ninguna credencial se escribe en el código ni se sube al repositorio. En local viven en `.env`; en pruebas y despliegue, en las variables del servidor o en GitHub Secrets (RNF-MANT-02). El repositorio incluye únicamente `.env.example`, con los nombres de las variables y valores ilustrativos, para que cualquier integrante pueda levantar el proyecto copiándolo a `.env`.

#### 7.1. Variables del backend

| Variable | Qué controla | Ejemplo | Cambia por entorno |
| --- | --- | --- | --- |
| `NODE_ENV` | Modo de ejecución de Node.js | `development` / `production` | Sí |
| `PORT` | Puerto de la API de NestJS | `3000` | No |
| `APP_URL` | URL base donde se hospeda el backend | `http://localhost:3000` | Sí |
| `FRONTEND_URL` | Origen permitido por CORS para la SPA de Vue | `http://localhost:5173` | Sí |
| `DB_HOST` | Servidor de PostgreSQL | `localhost` | Sí |
| `DB_PORT` | Puerto de PostgreSQL | `5432` | No |
| `DB_USER` | Usuario de la base de datos | `floreria` | Sí |
| `DB_PASSWORD` | Contraseña de la base de datos | `cambiar_esto` | Sí |
| `DB_NAME` | Nombre de la base de datos | `floreria_dev` | Sí |
| `DB_SYNCHRONIZE` | Sincronización automática de esquema de TypeORM; solo `true` en desarrollo, y en pruebas y despliegue se usan migraciones | `false` | Sí |
| `JWT_SECRET` | Clave para firmar las sesiones | `pon_aqui_una_cadena_larga_y_aleatoria` | Sí |
| `JWT_EXPIRES_IN` | Vigencia de la sesión (RNF-SEG-04) | `2h` | Opcional |
| `STRIPE_SECRET_KEY` | Llave secreta de Stripe, solo de prueba (RF-USER-16) | `sk_test_xxxxxxxx` | Sí |
| `STRIPE_WEBHOOK_SECRET` | Firma para validar webhooks de pago | `whsec_xxxxxxxx` | Sí |
| `MAIL_HOST` | Servidor SMTP para correos de confirmación y restablecimiento | `smtp.ejemplo.com` | Sí |
| `MAIL_PORT` | Puerto SMTP | `587` | No |
| `MAIL_USER` | Usuario del servicio de correo | `usuario` | Sí |
| `MAIL_PASSWORD` | Contraseña o token del servicio de correo | `cambiar_esto` | Sí |
| `MAIL_FROM` | Remitente visible en los correos | `soporte@ejemplo.com` | Opcional |
| `WHATSAPP_NUMBER` | Número de WhatsApp del negocio (no es secreto) | `528700000000` | Sí |

#### 7.2. Variables del frontend

En Vite, solo las variables con prefijo `VITE_` llegan al navegador, por lo que **nunca** deben contener secretos.

| Variable | Qué controla | Ejemplo |
| --- | --- | --- |
| `VITE_API_BASE_URL` | URL de la API que consume Vue | `http://localhost:3000/api` |
| `VITE_STRIPE_PUBLIC_KEY` | Llave pública de Stripe, solo `pk_test_` | `pk_test_xxxxxxxx` |

#### 7.3. Responsables y ubicación de cada credencial

| Credencial | Variables | Dónde vive | Responsable |
| --- | --- | --- | --- |
| Conexión a PostgreSQL | `DB_*` | `.env` local / variables del servidor | Sergio Ortiz |
| Firma de sesiones (JWT) | `JWT_SECRET`, `JWT_EXPIRES_IN` | `.env` local / variables del servidor | Sergio Ortiz |
| Stripe en modo prueba | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | `.env` local / GitHub Secrets | Luis Astorga |
| Servicio de correo | `MAIL_*` | `.env` local / variables del servidor | Ariel Ruacho |
| Despliegue | Tokens del proveedor de alojamiento | GitHub Secrets | Yuridia Reyes y Ariel Ruacho |

#### 7.4. Contenido de .env.example

```dotenv
# copia este archivo como .env y pon tus valores, el .env no se sube

# --- servidor ---
PORT=3000
NODE_ENV=development
APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173

# --- base de datos (postgres local) ---
DB_HOST=localhost
DB_PORT=5432
DB_USER=floreria
DB_PASSWORD=cambiar_esto
DB_NAME=floreria_dev
DB_SYNCHRONIZE=false

# --- sesiones (la expiracion es por el RNF-SEG-04) ---
JWT_SECRET=pon_aqui_una_cadena_larga_y_aleatoria
JWT_EXPIRES_IN=2h

# --- stripe, SOLO llaves de prueba (sk_test_), nada de live ---
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxx

# --- correo para confirmacion de pedidos ---
MAIL_HOST=smtp.ejemplo.com
MAIL_PORT=587
MAIL_USER=usuario
MAIL_PASSWORD=cambiar_esto
MAIL_FROM=soporte@ejemplo.com

# --- whatsapp del negocio (no es secreto, pero cambia por entorno) ---
WHATSAPP_NUMBER=528700000000
```

El frontend tiene su propio `.env.example` con `VITE_API_BASE_URL` y `VITE_STRIPE_PUBLIC_KEY`.

#### 7.5. Reglas para el equipo

- Solo se usan llaves de prueba de Stripe (`sk_test_`); no se generan llaves *live*, porque el proyecto no contempla compras reales.

- En el frontend solo van las llaves públicas (`pk_test_`); la secreta se usa únicamente desde el backend.

- Las credenciales se comparten entre integrantes por un canal privado, nunca en Issues, Pull Requests, commits ni capturas de pantalla.

- Cada entorno tiene sus propios valores; no se reutiliza la contraseña de la base de datos de un entorno en otro.

- En GitHub se activan **Secret scanning** y **Push protection** (Settings → Code security), que bloquean un push si detectan una llave.

- Si una credencial llega a subirse, se revoca y se genera una nueva de inmediato; borrar el commit no basta porque el repositorio es público.

- Las contraseñas de los usuarios de la plataforma se guardan con hash (bcrypt), nunca en texto plano (RNF-SEG-01).

### 8. Archivos de configuración del proyecto

| Archivo | Ubicación | Propósito |
| --- | --- | --- |
| `.gitignore` | Raíz | Evita versionar secretos, dependencias, compilados y datos locales |
| `.env.example` | Raíz del backend y del frontend | Plantilla con las variables requeridas, sin valores reales |
| `package.json` y `package-lock.json` | Raíz de cada módulo | Dependencias y scripts (`build`, `start`, `test`); el lock garantiza las mismas versiones para todos |
| `nest-cli.json` | Raíz del backend | Configuración de compilación de NestJS |
| `tsconfig.json` | Raíz de backend y frontend | Parámetros del compilador de TypeScript |
| `vite.config.ts` | Raíz del frontend | Configuración de Vite: alias de rutas, plugin de Vue y proxy de desarrollo |
| `docker-compose.yml` (opcional) | Raíz | Levanta PostgreSQL en contenedor para tener el mismo entorno en todos los equipos |

### 9. Procedimiento para levantar el entorno desde cero

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/jruachomartinez-design/Back-end_Floreria.git
   cd Back-end_Floreria
   ```

2. **Configurar variables de entorno:** copiar `.env.example` a `.env` y asignar los valores del entorno. En el frontend, hacer lo mismo con su propio `.env.example`.

   ```bash
   cp .env.example .env
   ```

3. **Instalar dependencias** (con `npm ci` se respetan las versiones del `package-lock.json`):

   ```bash
   npm ci
   ```

4. **Iniciar PostgreSQL**, de forma local o en contenedor, y crear la base de datos indicada en `DB_NAME`. Con Docker:

   ```bash
   docker compose up -d
   ```

5. **Ejecutar migraciones y cargar los datos iniciales de prueba** (categorías, productos, usuario administrador y clientes de demostración), según los scripts definidos en `package.json`:

   ```bash
   npm run migration:run
   npm run seed:run
   ```

6. **Arrancar en modo desarrollo:** el backend en `http://localhost:3000` y el frontend en `http://localhost:5173`:

   ```bash
   npm run start:dev
   npm run dev
   ```

### 10. Verificación rápida del entorno

| Qué se verifica | Comando | Resultado esperado |
| --- | --- | --- |
| Versión de Node.js | `node -v` | v20.x.x o superior |
| Versión de npm | `npm -v` | v10.x o superior |
| Estado de Git | `git status` | Rama correcta y ningún archivo `.env` sin ignorar |
| Contenedores (si se usa Docker) | `docker ps` | PostgreSQL en estado *Up*, puerto 5432 |
| Pruebas automatizadas | `npm run test` | Las pruebas de las funcionalidades críticas pasan |

Después del despliegue se repite la verificación en el entorno publicado: autenticación, catálogo, carrito, compra de prueba con Stripe y panel administrativo deben funcionar sin depender del entorno local.

# Unidad 3

En esta unidad se presenta el incremento que construimos en los últimos sprints: el MVP funcionando de punta a punta, con el frontend en Vue conectado al backend en NestJS y a la base de datos en PostgreSQL. También se describen las medidas de seguridad que agregamos (MFA, multisesión, recuperación de contraseña y protección de rutas), la forma en que trabajamos con Git y Pull Requests, y cómo aplicamos Scrum, junto con el análisis de riesgos de cada sprint.

## 1. Alineación con el MVP

En la Unidad 1 todos los requerimientos funcionales aparecían como "Propuesto". Las siguientes tablas muestran su estado al cierre de esta unidad y en qué parte del sistema se encuentra cada uno.

### 1.1. Cliente (RF-USER)

| RF | Requerimiento | Estado | Dónde se implementa |
| --- | --- | --- | --- |
| RF-USER-01 | Crear cuenta | Implementado | `RegistroView` y `POST /auth/signup`. El teléfono es opcional y, si se captura, debe tener 10 dígitos. |
| RF-USER-02 | Buscar productos | Implementado | `FloresView`, con búsqueda que no distingue acentos. |
| RF-USER-03 | Detalle de producto | Implementado | `DetalleFlorView` y `GET /products/:id`. |
| RF-USER-04 a 09 | Carrito: agregar, eliminar, deshacer, vaciar, aumentar y disminuir | Implementado | Store `carrito.js` de Pinia, guardado en `localStorage`. |
| RF-USER-10 | Realizar compra | Implementado | `CompraEntregaView` y `CompraPagoView`. El servidor fija los precios y descuenta el stock al registrar el pedido. |
| RF-USER-11 | Favoritos | Implementado | `FavoritosView` y `/product-favorites`. |
| RF-USER-12 | Editar datos personales | Implementado | Tarjeta de información personal del perfil y `PATCH /auth/me`. Para guardar se pide la contraseña actual. |
| RF-USER-13 | Direcciones de entrega | Implementado | Componente `DireccionesCliente.vue` dentro del perfil. |
| RF-USER-14 | Cambiar credenciales | Implementado | Tarjeta "Seguridad & Acceso" del perfil. Al cambiar la contraseña se cierran las demás sesiones. Ahí mismo se activa MFA y se configura la pregunta secreta. |
| RF-USER-15 | Iniciar sesión | Implementado | `IniciarSesionView`, con un segundo paso cuando la cuenta tiene MFA. |
| RF-USER-16 | Pago con pasarela | Implementado en modo de prueba | `CompraPagoView` usa el formulario de Stripe (Payment Element), así que los datos de la tarjeta no pasan por nuestro servidor. Mercado Pago y OXXO se muestran como "próximamente". Ver [sección 7](#7-rutas-protegidas-del-backend). |
| RF-USER-17 | Cerrar sesión | Implementado | `POST /auth/logout`, que revoca la sesión en el servidor. |
| RF-USER-18 | Confirmación del pedido | Implementado | Al terminar la compra se envía al cliente un correo con el folio, la fecha y dirección de entrega, los productos y el total. `CompraConfirmacionView` permite reenviarlo. |
| RF-USER-19 | Restablecer contraseña | Implementado | Por correo o por pregunta secreta ([sección 6](#6-recuperación-de-contraseña)). |

### 1.2. Administrador (RF-ADMIN)

| RF | Requerimiento | Estado | Dónde se implementa |
| --- | --- | --- | --- |
| RF-ADMIN-01 / 02 | Iniciar y cerrar sesión en el panel | Implementado | `AdminIniciarSesionView`, que solo acepta el rol `admin`. Si un administrador entra por el login de clientes, se le redirige al panel y no puede abrir el carrito, los favoritos ni el proceso de compra. En "Mi cuenta" edita sus datos y contraseña, activa MFA y cierra sus sesiones. |
| RF-ADMIN-03 a 07 | Consultar, crear, editar, eliminar (borrado lógico) y gestionar stock | Implementado | `AdminProductosView`. |
| RF-ADMIN-08 / 09 | Lista y detalle de pedidos | Implementado | `AdminPedidosView` y `AdminPedidoDetalleView`. |
| RF-ADMIN-10 | Notificación de pedidos nuevos | Implementado | El menú del panel consulta `GET /orders/notifications` cada 30 segundos y muestra cuántos pedidos nuevos hay, junto con un aviso que lleva al detalle. También se avisa por correo a los administradores una vez por pedido. |
| RF-ADMIN-11 | Marcar pedido como atendido y contactar | Implementado | Cambio de estado y enlace a WhatsApp en el detalle del pedido. |
| RF-ADMIN-12 | Restaurar producto eliminado | Implementado | Filtro de eliminados en `AdminProductosView`. |
| RF-ADMIN-13 | CRUD de categorías | Implementado | `AdminCategoriasView`. No se puede borrar una categoría que tenga productos. |
| RF-ADMIN-14 | Panel de resumen | Implementado | `AdminPanelView`. |
| RF-ADMIN-15 | Restablecer contraseña | Implementado | Mismo flujo que RF-USER-19; al terminar, el administrador regresa al login del panel. |

## 2. Implementación: frontend, backend, integración y base de datos

| Capa | Tecnología | Organización |
| --- | --- | --- |
| Frontend | Vue 3, Vite, Pinia, Vue Router | `frontend/src/views` (cliente, cuenta y admin), `services/` con un archivo por recurso, `stores/` para la sesión y el carrito, y `layouts/` para la tienda y el panel. |
| Backend | NestJS 11, TypeORM, class-validator | Un módulo por recurso (`users`, `products`, `categories`, `orders`, `order_items`, `addresses`, `customer_addresses`, `product_favorites`, `roles`, `auth`, `payments`), cada uno con su controlador, servicio, DTOs y entidad. |
| Base de datos | PostgreSQL en Aiven, con conexión SSL | Esquema versionado con 6 migraciones en `src/database/migrations`. |
| Pruebas | Jest | 26 suites con 87 pruebas unitarias, que se ejecutan en el CI con cada PR. |

Para la integración, todas las llamadas del frontend pasan por `frontend/src/services/api.js`. Ahí se agrega el token a cada petición y se unifican los mensajes de error del backend. Cuando el servidor responde 401, se intenta renovar la sesión con el refresh token una sola vez y se repite la petición; si varias peticiones fallan al mismo tiempo, comparten esa misma renovación. Si no se logra renovar, se cierra la sesión.

En la base de datos agregamos la migración `1796600000000-AddSessionsMfaRecovery`, que crea la tabla `user_sessions` y añade a `users` las columnas de MFA, pregunta secreta y token de recuperación. La migración solo agrega tablas y columnas, por lo que no modificó los datos que ya teníamos en la base compartida. Además, cuando se intenta borrar un registro con dependencias, como una categoría con productos, el servidor responde 409 en lugar de un error 500.

## 3. Patrones de diseño

| Patrón | Dónde | Por qué lo usamos |
| --- | --- | --- |
| Repository | Servicios de NestJS con `@InjectRepository` (TypeORM) | Los servicios no escriben SQL; el acceso a datos queda en el repositorio. En las pruebas unitarias el repositorio se sustituye por uno simulado (`src/testing/mock-repository.ts`), así que no se necesita la base de datos. |
| Inyección de dependencias (Singleton) | Contenedor de NestJS: `AuthService`, `SessionsService`, `MfaService`, `MailService`, `PaymentsService` | Cada servicio se crea una sola vez y se inyecta donde se necesita, lo que facilita reemplazarlo en las pruebas. |
| Factory | Proveedor `STRIPE_CLIENT` en `PaymentsModule` | Crea el cliente de Stripe a partir de la configuración. Si no hay llave, o la llave no es de prueba, no se crea el cliente y solo se desactiva el pago con tarjeta. |
| Chain of Responsibility / Decorator | Guards (`JwtAuthGuard`, `RolesGuard`, `ThrottlerGuard`) y decoradores (`@Roles`, `@CurrentUser`, `@Throttle`, `@IsStrongPassword`, `@IsMxPhone`) | La seguridad y las validaciones se declaran sobre cada ruta o campo en vez de repetirse dentro de cada método. Cada guard decide si la petición sigue o se rechaza. |
| DTO | Carpetas `src/*/dto` con class-validator, y `@Exclude` en la entidad `User` | Define qué datos entran y salen de la API. Los campos que no están en el DTO se descartan y los hashes nunca se devuelven en una respuesta. |
| Strategy | `MailService` | Según la configuración, el correo se envía por SMTP o se escribe en el log del servidor. El resto del código no cambia entre desarrollo y producción. |
| Facade | `frontend/src/services/*.js` sobre `api.js` | Las vistas llaman funciones como `crearPedido()` sin preocuparse por URLs, cabeceras ni renovación de tokens. |
| Observer | Stores de Pinia (`auth.js`, `carrito.js`) | La barra de navegación, el carrito y el perfil se actualizan solos cuando cambia el estado. |

## 4. Autenticación: usuario, contraseña, JWT y MFA

1. Usuario y contraseña. Las contraseñas se guardan con bcrypt (costo 12). Deben tener entre 8 y 72 caracteres, al menos una mayúscula y un número; la regla se valida tanto en el formulario como en el backend.
2. JWT. Al iniciar sesión se entregan un access token de 15 minutos y un refresh token de 7 días, firmados con secretos distintos de al menos 32 caracteres. Si faltan los secretos, el servidor no arranca. Los dos tokens incluyen el id de la sesión (`sid`).
3. MFA con TOTP (RFC 6238). Desde el perfil, el usuario escanea un código QR con Google Authenticator, Microsoft Authenticator o Authy y lo confirma con un código. A partir de ese momento:
   - Iniciar sesión con la contraseña correcta ya no entrega los tokens. El servidor responde con un `mfa_token` temporal de 5 minutos, que no sirve como token de acceso.
   - La sesión se completa en `POST /auth/mfa/verify` con el código de 6 dígitos de la aplicación.
   - El secreto TOTP se guarda cifrado con AES-256-GCM, y para desactivar MFA se pide un código vigente.

## 5. Multisesión

Cada inicio de sesión crea un registro en `user_sessions` con el hash del refresh token, el navegador, la IP, la última actividad y la fecha de expiración.

| Acción | Endpoint | Resultado |
| --- | --- | --- |
| Ver sesiones | `GET /auth/sessions` | Lista de dispositivos con sesión abierta; se marca la actual. |
| Cerrar una sesión | `DELETE /auth/sessions/:id` | Revoca esa sesión. |
| Cerrar las demás | `DELETE /auth/sessions` | Revoca todas excepto la actual. |

Cerrar una sesión desde otro dispositivo tiene efecto de inmediato, porque `JwtAuthGuard` revisa en cada petición que la sesión del token siga activa. El refresh token cambia cada vez que se usa, y si alguien intenta usar uno anterior se revoca la sesión completa, ya que eso indica que el token pudo haber sido copiado. En el frontend, la tarjeta "Sesiones activas" del perfil muestra los dispositivos y permite cerrarlos.

## 6. Recuperación de contraseña

| Método | Flujo | Controles de seguridad |
| --- | --- | --- |
| Correo electrónico | `POST /auth/password/forgot` envía un enlace a `/restablecer-contrasena`, y `POST /auth/password/reset` guarda la nueva contraseña. | El token es aleatorio (32 bytes), se guarda como hash SHA-256, sirve una sola vez y vence en 30 minutos. La respuesta es la misma exista o no el correo, para no revelar qué cuentas están registradas. |
| Pregunta secreta | Se configura en el perfil confirmando la contraseña actual. Para recuperar se usan `POST /auth/password/question` y `POST /auth/password/reset-with-answer`. | La respuesta se guarda con bcrypt y se compara sin tomar en cuenta acentos ni mayúsculas. |

Con cualquiera de los dos métodos, al cambiar la contraseña se cierran todas las sesiones del usuario, y estas rutas permiten como máximo 5 intentos por minuto. Mientras no se configure el servidor de correo (variables `SMTP_*`), el enlace se escribe en el log del backend, lo que nos permitió probar el flujo en desarrollo. El envío real lo configuramos en la Unidad 4 con Brevo (ver la [sección 9 de la Unidad 4](#9-despliegue-en-producción)).

No implementamos la recuperación por SMS ni por llamada. Ambas requieren un proveedor de telefonía de pago, como Twilio, y eso va en contra de la limitación de presupuesto que planteamos en la Unidad 1 para un prototipo académico. Si más adelante se quisiera agregar, bastaría con una nueva forma de envío junto a `MailService` que use el mismo token de un solo uso.

## 7. Rutas protegidas del backend

Toda ruta que modifica datos exige un JWT válido. El rol `admin` se valida con `RolesGuard`, y los recursos de un cliente (pedidos, direcciones, favoritos y pagos) se filtran por el usuario del token. Si un cliente pide un recurso que no es suyo, recibe 404, para no confirmar que existe.

| Recurso | Público | Cliente autenticado (solo lo propio) | Solo admin |
| --- | --- | --- | --- |
| `/auth` | `signup`, `login`, `mfa/verify`, `refresh`, `password/*` | `me` (`GET` y `PATCH`), `logout`, `sessions`, `mfa/setup`, `mfa/enable`, `mfa/disable`, `security-question` | No aplica |
| `/products` | `GET` | No aplica | `POST`, `PATCH`, `PATCH :id/availability`, `DELETE` |
| `/categories` | `GET` | No aplica | `POST`, `PATCH`, `DELETE` |
| `/orders` | No aplica | `POST` (el pedido siempre nace como "apartado"), `GET`, `POST :id/confirmation` | `PATCH`, `DELETE`, `GET notifications` y consulta de todos los pedidos |
| `/order-items` | No aplica | `POST` (el precio lo fija el servidor), `GET` | `PATCH`, `DELETE` |
| `/payments` | No aplica | `POST intent` y `POST confirm` sobre pedidos propios | No aplica |
| `/customer-addresses`, `/product-favorites` | No aplica | CRUD de lo propio | Todo |
| `/addresses` | No aplica | `POST` | `GET`, `PATCH`, `DELETE` |
| `/users`, `/roles` | No aplica | No aplica | CRUD completo |

El pago con tarjeta funciona así: `POST /payments/intent` calcula el total a partir de los productos del pedido más el envío y crea el cobro en Stripe. Después de que el cliente paga, `POST /payments/confirm` consulta a Stripe y verifica que el cobro se haya completado, que sea del mismo usuario y que el monto coincida. Solo entonces el pedido pasa a "pagado". Si la tarjeta es rechazada, el pedido se queda apartado y el cliente puede intentar de nuevo sin que se duplique. El backend solo acepta llaves de prueba de Stripe (`sk_test_`).

## 8. Prácticas de seguridad (OWASP Top 10 2021)

| Riesgo OWASP | Medidas aplicadas |
| --- | --- |
| A01 Control de acceso roto | Guards por ruta, validación de rol, filtro por dueño y respuesta 404 en recursos ajenos. El cliente no puede elegir el `userId`, los precios ni el estado del pedido; solo el servidor marca un pedido como pagado, después de verificar el cobro con Stripe. |
| A02 Fallas criptográficas | bcrypt para contraseñas y respuestas secretas, SHA-256 para los tokens de sesión y de recuperación, AES-256-GCM para los secretos TOTP y SSL en la conexión a la base de datos. |
| A03 Inyección | Consultas parametrizadas de TypeORM y `ValidationPipe` global con `whitelist`, que descarta los campos que no están declarados en el DTO. |
| A04 Diseño inseguro | Respuestas genéricas en la recuperación de contraseña, tokens de un solo uso con expiración y cierre de sesiones al cambiar la contraseña. |
| A05 Configuración insegura | `helmet` (CSP, HSTS, `X-Frame-Options`, `nosniff`), CORS limitado a `FRONTEND_URL` y secretos únicamente en `.env`. |
| A07 Fallas de identificación y autenticación | MFA, política de contraseñas, límite de peticiones (100 por minuto en general y 5 por minuto en autenticación) y rotación del refresh token con detección de reutilización. |
| A08 Integridad de software y datos | CI con `pnpm install --frozen-lockfile` y `npm ci`, y todo cambio a `main` por PR con plantilla. |
| A09 Registro y monitoreo | Parcial. Los errores no controlados devuelven un 500 genérico sin detalles internos y se registran en la consola del servidor. No contamos con monitoreo centralizado; queda pendiente para cuando se despliegue. |

## 9. Control de versiones y políticas de Pull Request

Trabajamos con ramas `feat/*`, `fix/*` y `docs/*` creadas desde `main` e integradas por Pull Request, con mensajes de commit en formato Conventional Commits. Al 6 de diciembre de 2026 el repositorio suma 27 PRs fusionados (del #34 al #62).

En esta unidad agregamos una plantilla de PR (`.github/pull_request_template.md`) que pide la descripción del cambio, el issue que cierra (`Closes #n`), el tipo de cambio, cómo se probó y una lista de verificación basada en el criterio general de terminado de la Unidad 1: que compile, que pasen las pruebas, que no haya secretos y que la documentación esté al día.

También configuramos integración continua (`.github/workflows/ci.yml`). En cada PR hacia `main` se compila el backend, se ejecutan sus pruebas unitarias y se compila el frontend; si algo falla, el PR no se fusiona. Los PRs #54 a #62 ya siguieron la plantilla y pasaron el CI antes de integrarse.

La protección de la rama `main` (exigir un PR con al menos una aprobación y que el CI pase) se le solicitó al dueño del repositorio, que es quien tiene permisos para activarla en *Settings → Branches*.

Algo que aprendimos es que los primeros 18 PRs se fusionaron sin una aprobación registrada en GitHub, porque la revisión la hacíamos en clase. Con la plantilla, el CI y la protección de rama, esa revisión queda registrada a partir de esta unidad.

## 10. Ejecución reproducible

Se necesita Node.js 22, pnpm 10 y PostgreSQL 14 o superior (local, o la instancia del equipo en Aiven).

```bash
# Backend
cp .env.example .env          # llenar DB_*, JWT_SECRET y JWT_REFRESH_SECRET (mínimo 32 caracteres)
pnpm install
pnpm typeorm migration:run -d src/database/data-source.ts
pnpm seed:admin               # usa ADMIN_EMAIL y ADMIN_PASSWORD del .env
pnpm start:dev                # http://localhost:3000

# Frontend
cd frontend
cp .env.example .env          # VITE_API_URL=http://localhost:3000
npm install
npm run dev                   # http://localhost:5173

# Pruebas
pnpm test                     # backend
cd frontend && npm run build  # compilación del frontend
```

Para generar un secreto se puede usar `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. El archivo `.env` está en `.gitignore` y el repositorio no contiene credenciales; como referencia solo se sube `.env.example`, con los valores vacíos.

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME` | Sí | Conexión a PostgreSQL. |
| `DB_SSL`, `DB_CA_CERT` | Solo con Aiven | SSL y certificado de la CA (`certs/ca.crt`, que no se versiona). |
| `JWT_SECRET`, `JWT_REFRESH_SECRET` | Sí | Firma de los tokens; mínimo 32 caracteres y distintos entre sí. |
| `JWT_EXPIRES_IN`, `JWT_REFRESH_EXPIRES_IN` | No | Por defecto `15m` y `7d`. |
| `FRONTEND_URL` | Sí | CORS y enlaces de los correos. |
| `MFA_ENCRYPTION_KEY` | No | Llave para cifrar los secretos TOTP; si no se define, se deriva de `JWT_SECRET`. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | No | Envío real de correos. En producción usamos Brevo por el puerto 2525 (ver la Unidad 4, sección 9). |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Solo para `seed:admin` | Cuenta de administrador inicial. |
| `STRIPE_SECRET_KEY` | Para pagar con tarjeta | Llave secreta de Stripe en modo de prueba (`sk_test_...`). |
| `VITE_API_URL` (frontend) | Sí | URL del backend. |
| `VITE_STRIPE_PUBLIC_KEY` (frontend) | Para pagar con tarjeta | Llave publicable de Stripe (`pk_test_...`), en `frontend/.env`. |

## 11. Metodología Scrum y análisis de riesgos por sprint

### 11.1. Cómo se aplicó Scrum

Mantuvimos los roles definidos en la Unidad 1: Sergio Ortiz como Scrum Master y líder técnico, Luis Astorga como Product Owner y Developer, y Ariel Ruacho y Yuridia Reyes como Developers con enfoque en diseño UI/UX. Los eventos se adaptaron al calendario de clases:

| Evento | Cómo lo llevamos a cabo |
| --- | --- |
| Sprint Planning | En las clases de lunes y viernes elegíamos los issues del sprint y asignábamos responsables en GitHub. |
| Daily Scrum | No tuvimos una reunión diaria formal. El seguimiento lo hacíamos por el grupo de WhatsApp del equipo, donde compartíamos avances, bloqueos, errores encontrados y pendientes. |
| Sprint Review | En clase presentábamos el avance y recibíamos retroalimentación del docente y del equipo; las correcciones las trabajábamos en casa. |
| Sprint Retrospective | De manera informal, en clase y por el grupo. Las decisiones se reflejaron en cambios de proceso, como dejar de usar la rama `develop` y, en esta unidad, agregar la plantilla de PR y el CI. |
| Artefactos | El Product Backlog y el Sprint Backlog se llevaron como issues de GitHub (37 issues, del #1 al #37). La documentación la redactamos en conjunto en Google Drive o se enviaba por partes al grupo, y después se integró al README. |
| Definition of Done | El criterio general de terminado de la Unidad 1, que ahora forma parte de la plantilla de PR y que el CI revisa en parte de forma automática. |

### 11.2. Sprints según los issues de GitHub

Las fechas se tomaron de la creación y cierre de los issues y de la fusión de los PRs.

| Sprint | Periodo (2026) | Objetivo | Issues / PRs | Resultado |
| --- | --- | --- | --- | --- |
| 1 | 20 al 21 de septiembre | Análisis inicial del problema | #1, #2 | Cerrados |
| 2 | 21 de septiembre al 12 de noviembre | Requerimientos, MVP y diseño conceptual y visual (Unidades 1 y 2) | #3 a #9 | Cerrados el 12 de noviembre |
| 3 | 12 al 21 de noviembre | Repositorio, entorno, base de datos, entidades, registro, autenticación y carrito en el backend | #10 a #12, #14, #15, #17, #19, #22 a #24; PR #34 | Cerrados entre el 13 y el 21 de noviembre |
| 4 | 22 al 29 de noviembre | Productos, login, refresh token, módulo de administración e inicio del frontend | #16, #18, #20, #21; PRs #36, #38 a #40 | Cerrados entre el 28 y el 29 de noviembre; #35 y #37 (vistas) pasaron al siguiente sprint |
| 5 | 30 de noviembre al 6 de diciembre | Vistas del cliente conectadas al backend | PRs #41 a #53 | 13 PRs fusionados |
| 6 | 6 de diciembre | Panel de administración conectado, seguridad (MFA, multisesión y recuperación), rutas protegidas, CI, pago con Stripe, correos de confirmación y documentación | Issues #13, #25 a #33, #35 y #37; PRs #54 a #62 | Issues cerrados y 9 PRs fusionados |

### 11.3. Análisis de riesgos por sprint

Usamos la misma escala de la Unidad 1: impacto (I) y probabilidad (P) del 1 al 5, y riesgo (R) = impacto × probabilidad (Bajo de 1 a 6, Medio de 8 a 12 y Alto de 15 a 25).

**Sprint 1. Análisis**

| Riesgo | I | P | R | Mitigación |
| --- | --- | --- | --- | --- |
| Errores en el análisis del negocio | 5 | 2 | 10 | La problemática se basó en el negocio real y el MVP se limitó a lo indispensable. |
| Cronograma poco realista | 3 | 3 | 9 | Se priorizó el MVP y las funciones secundarias quedaron fuera del alcance. |

**Sprint 2. Requerimientos y diseño**

| Riesgo | I | P | R | Mitigación |
| --- | --- | --- | --- | --- |
| Cambios imprevistos en los requerimientos | 3 | 2 | 6 | Requerimientos con criterios de aceptación y prototipo en Figma antes de programar. |
| Falta o errores en la documentación | 4 | 2 | 8 | Redacción en conjunto en Google Drive y revisión en clase. |
| Sprint largo (siete semanas) sin una versión ejecutable | 3 | 3 | 9 | Sucedió: el desarrollo comenzó hasta noviembre. Lo compensamos con sprints más cortos a partir del sprint 3. |

**Sprint 3. Backend base**

| Riesgo | I | P | R | Mitigación |
| --- | --- | --- | --- | --- |
| Retraso por aprender NestJS y TypeORM | 2 | 3 | 6 | Trabajo en pares en los issues base (#11, #12 y #14). |
| Esquema de base de datos distinto entre integrantes | 4 | 3 | 12 | Base compartida en Aiven y esquema versionado con migraciones. |
| Secretos expuestos en el repositorio | 5 | 2 | 10 | `.env` en `.gitignore` y conexión SSL con un certificado que no se versiona. |

**Sprint 4. Productos, autenticación e inicio del frontend**

| Riesgo | I | P | R | Mitigación |
| --- | --- | --- | --- | --- |
| Conflictos de integración entre backend y frontend | 4 | 3 | 12 | El frontend vive en `frontend/` dentro del mismo repositorio y los DTOs definen el formato de la API. |
| Errores en la priorización de tareas | 2 | 3 | 6 | Las vistas (#35 y #37) se movieron al sprint 5 para terminar primero la API. |
| Expiración del token mientras se usa la aplicación | 3 | 3 | 9 | Refresh token (#20). |

**Sprint 5. Integración de vistas**

| Riesgo | I | P | R | Mitigación |
| --- | --- | --- | --- | --- |
| Integración acumulada al final (13 PRs en tres días) | 4 | 4 | 16 | Sucedió: hubo conflictos de merge (PR #53), que resolvimos conservando las vistas conectadas al backend. |
| Fusiones sin revisión registrada | 4 | 3 | 12 | Sucedió; lo corregimos en el sprint 6 con la plantilla de PR, el CI y la solicitud de protección de rama. |
| Rutas del backend sin protección | 5 | 3 | 15 | Lo detectamos en la revisión del sprint 6 y lo corregimos con guards y filtro por dueño. |

**Sprint 6. Seguridad, pagos y cierre**

| Riesgo | I | P | R | Mitigación |
| --- | --- | --- | --- | --- |
| Que una migración dañe la base compartida | 5 | 2 | 10 | La migración solo agrega tablas y columnas, y la probamos completa antes de integrarla. |
| Sesiones existentes invalidadas por el nuevo formato del token | 2 | 5 | 10 | Se avisó al equipo que bastaba con volver a iniciar sesión una vez. |
| Recuperación por SMS o llamada sin presupuesto | 3 | 5 | 15 | Se implementaron el correo y la pregunta secreta; en la sección 6 se explica cómo podría agregarse después. |
| Cobros reales por error en la pasarela de pago | 5 | 1 | 5 | El backend solo acepta llaves de prueba de Stripe y las llaves nunca se suben al repositorio. |
| Correos que no llegan porque falta configurar SMTP | 3 | 4 | 12 | Mientras tanto, los correos se escriben en el log del servidor para poder probar los flujos. La configuración con Gmail queda pendiente. |
| Poco tiempo para pruebas antes de la entrega | 4 | 3 | 12 | Pruebas unitarias en el CI y pruebas de punta a punta contra la base real y contra Stripe en modo de prueba. |

---

# Unidad 4

En esta unidad nos enfocamos en verificar que el sistema funciona y en ponerlo en línea. Escribimos un plan de pruebas y lo ejecutamos con pruebas automatizadas de cinco tipos: unitarias, de integración, funcionales en navegador, de seguridad y posteriores al despliegue. Registramos en GitHub cada defecto que encontramos, montamos un pipeline de CI/CD y desplegamos la aplicación en Vercel y Render con HTTPS, logging y un endpoint de salud. Al final se incluye el manual de usuario.

| Recurso | Enlace |
| --- | --- |
| Tienda publicada | https://floreria-zantedeschia.vercel.app |
| API publicada | https://floreria-backend-yblr.onrender.com ([estado](https://floreria-backend-yblr.onrender.com/health)) |
| Casos de prueba detallados | [docs/casos-de-prueba.md](docs/casos-de-prueba.md) |
| Manual de usuario | [docs/manual-de-usuario.md](docs/manual-de-usuario.md) |
| Registro de defectos | [Issues con la etiqueta `bug`](https://github.com/jruachomartinez-design/Back-end_Floreria/issues?q=label%3Abug) |
| Ejecuciones del CI | [GitHub Actions](https://github.com/jruachomartinez-design/Back-end_Floreria/actions/workflows/ci.yml) |

## 1. Plan de pruebas

### 1.1. Objetivos

1. Comprobar que los requerimientos funcionales del MVP (RF-USER y RF-ADMIN) funcionan de punta a punta, desde la pantalla hasta la base de datos.
2. Verificar los requerimientos de seguridad (RNF-SEG-01 a 04) y los riesgos del OWASP Top 10 que aplican a una tienda en línea: autenticación, autorización, inyección, XSS, CSRF y manejo de tokens.
3. Encontrar defectos antes de que lleguen a producción y dejar registro de cada uno, con su causa y su corrección.
4. Automatizar las pruebas para que se ejecuten solas en cada Pull Request y que ningún cambio rompa lo que ya funcionaba (RNF-MANT-03).
5. Confirmar que la versión publicada se comporta igual que la local.

### 1.2. Alcance

Dentro del alcance:

- Backend: los 11 módulos de NestJS (servicios, controladores, guards, validaciones y middleware) y las 6 migraciones.
- Frontend: los flujos del cliente (registro, login, catálogo, carrito, compra, pedidos, favoritos, perfil y seguridad) y del administrador (panel, inventario, categorías, pedidos y cuenta).
- Integración entre el frontend, la API y PostgreSQL.
- Pago con Stripe en modo de prueba, con el cobro simulado en las pruebas automáticas.
- Configuración de producción: HTTPS, cabeceras de seguridad, CORS y variables de entorno.

Fuera del alcance:

- Pruebas de carga y rendimiento. El plan gratuito de Render no da resultados representativos.
- Envío real de correos dentro de las pruebas automáticas. Ahí el correo se intercepta y se revisa su contenido sin enviarlo; la entrega real con Brevo la comprobamos a mano en producción.
- Mercado Pago y OXXO, que aparecen como "próximamente".
- Pruebas automáticas en navegadores distintos de Chromium (Firefox y Safari).

### 1.3. Tipos de prueba

| Tipo | Qué verifica | IDs | Herramienta | Cuándo se ejecuta |
| --- | --- | --- | --- | --- |
| Unitarias | Cada servicio, guard y controlador por separado, con la base de datos simulada | Por suite (`*.spec.ts`) | Jest | En cada PR y en cada push a `main` |
| Integración | La API completa (validación, guards, servicios y TypeORM) contra una base PostgreSQL real con las migraciones aplicadas | PI-01 a PI-11 | Jest + Supertest | En cada PR |
| Funcionales de autenticación | MFA, multisesión, refresh token y recuperación de contraseña desde la API | PA-01 a PA-10 | Jest + Supertest + otplib | En cada PR |
| Seguridad | Ataques comunes contra la API, organizados por riesgo OWASP | PS-01 a PS-16 | Jest + Supertest | En cada PR |
| Funcionales / E2E | Un navegador real usando la aplicación completa: Vue, API y PostgreSQL | PF-01 a PF-17 | Playwright | En cada PR |
| Posteriores al despliegue | Que el sitio publicado responda, use HTTPS y mantenga la seguridad | PD-01 a PD-07 | Playwright | Después de cada despliegue |

### 1.4. Entornos

| Entorno | Base de datos | Uso |
| --- | --- | --- |
| Pruebas automáticas (local y CI) | PostgreSQL 16 desechable. En el CI es un contenedor de GitHub Actions; en local, un PostgreSQL en el puerto 54329 | Integración, seguridad y E2E. Antes de empezar se borra el esquema y se corren las migraciones desde cero. |
| Desarrollo | La base compartida del equipo en Aiven | Desarrollo y pruebas manuales. |
| Producción | La misma base de Aiven, con conexión SSL | Pruebas posteriores al despliegue, solo de lectura. |

Para no dañar datos reales por error, `test/support/env.ts` detiene las pruebas si la base configurada no es local (`localhost`, `127.0.0.1` o `postgres`). Además, las pruebas no dependen de servicios externos: el cobro de Stripe se reemplaza por un simulador (`FakeStripe`) y el correo se captura en memoria.

### 1.5. Herramientas

| Herramienta | Para qué |
| --- | --- |
| Jest 30 y ts-jest | Pruebas unitarias, de integración y de seguridad del backend, y reporte de cobertura (Istanbul). |
| Supertest | Peticiones HTTP a la API sin levantar un puerto. |
| Playwright | Pruebas en navegador (Chromium de escritorio y celular Pixel 7), con capturas, video y trazas cuando algo falla. |
| otplib | Generar códigos TOTP en las pruebas de MFA. |
| GitHub Actions | Ejecutar todo en cada PR y guardar los reportes como artefactos. |
| GitHub Issues | Registro y seguimiento de defectos con la etiqueta `bug`. |

### 1.6. Criterios de entrada, aceptación y salida

| Criterio | Condición |
| --- | --- |
| Entrada | El cambio compila (`pnpm build` y `npm run build`) y está en un PR hacia `main`. |
| Aceptación de un caso | El resultado obtenido coincide con el esperado del caso. |
| Aceptación del PR | Pasan los 4 jobs del CI (unitarias, integración y seguridad, E2E y build del frontend). Si alguno falla, el PR no se fusiona. |
| Cobertura mínima | Al menos 80 % de líneas y de funciones en las pruebas unitarias. |
| Defectos | No queda abierto ningún defecto de severidad Crítica o Alta. |
| Salida (entrega) | 100 % de los casos aprobados, despliegue funcionando con las pruebas PD aprobadas y manual de usuario publicado. |

### 1.7. Responsables

| Integrante | Rol en las pruebas |
| --- | --- |
| Yuridia Reyes | Responsable de pruebas: diseño de los casos, ejecución de las pruebas funcionales y registro de defectos. |
| Ariel Ruacho | Responsable de despliegue y pruebas de producción: configuración de Vercel y Render y pruebas posteriores al despliegue. |
| Sergio Ortiz | Scrum Master y líder técnico: automatización (Jest, Playwright y CI) y revisión de los PRs. |
| Luis Astorga | Product Owner: validación de los criterios de aceptación contra los requerimientos. |

### 1.8. Clasificación de defectos

| Severidad | Criterio |
| --- | --- |
| Crítica | Compromete la seguridad, los datos o el dinero: acceso sin permiso, pedidos pagados sin cobro. |
| Alta | Impide un flujo principal o muestra información incorrecta al usuario. |
| Media | Falla en un flujo secundario que tiene una alternativa. |
| Baja | Detalle de validación o de presentación. |

Cada defecto se registra como issue con la etiqueta `bug`. Lleva la severidad, los pasos para reproducirlo, el resultado esperado y el obtenido, la causa y la resolución. Se cierra con el PR que lo corrige (`Closes #n`), y cuando es posible se agrega una prueba que lo detectaría si volviera a aparecer.

## 2. Pruebas unitarias

Las pruebas unitarias están junto a cada archivo (`src/**/*.spec.ts`). Los repositorios de TypeORM se reemplazan por uno simulado (`src/testing/mock-repository.ts`), así que corren en segundos y sin base de datos.

| Resultado | Valor |
| --- | --- |
| Suites | 30 |
| Pruebas | 310, todas aprobadas |
| Cobertura de líneas | 92.6 % |
| Cobertura de funciones | 93.3 % |
| Cobertura de ramas | 80.8 % |

Qué cubren:

- Servicios: reglas de negocio de productos (filtros, búsqueda con comodines escapados y borrado lógico), pedidos (estados permitidos, pedidos ajenos y notificaciones), renglones de pedido (precio fijado por el servidor y descuento y devolución de stock), usuarios (bcrypt, correo único y errores de llave foránea), autenticación, MFA, sesiones, recuperación de contraseña, pagos y correo.
- Guards: `JwtAuthGuard` (token válido y sesión activa) y `RolesGuard`.
- Controladores: `src/controladores.spec.ts` fija la matriz de permisos de las 68 rutas (pública, con sesión o solo admin). Si alguien borra un `@Roles('admin')` por error, la prueba falla antes de llegar a `main`.
- Middleware de logging: formato de la línea, nivel según el estado y que no se registre el health check.

De la medición se excluyen los archivos sin lógica propia: módulos, entidades, DTOs, migraciones y `main.ts`. Al iniciar la unidad la cobertura era de 51 % en líneas y 31 % en funciones, porque varios servicios solo tenían la prueba generada por Nest (`should be defined`). En el PR #83 la subimos al nivel actual.

```bash
pnpm test        # pruebas unitarias
pnpm test:cov    # con reporte de cobertura en coverage/lcov-report/index.html
```

El CI guarda el reporte HTML como artefacto (`cobertura-backend`) en cada ejecución.

![Reporte de cobertura de las pruebas unitarias](docs/img/33-cobertura-unitaria.png)

## 3. Pruebas de integración

Verifican que el frontend, el backend y la base de datos trabajen juntos. Las hicimos en dos niveles:

1. API + base de datos (PI-01 a PI-11, en `test/integracion.e2e-spec.ts`). Levantan la aplicación de NestJS con la misma configuración que producción (`configureApp`: CORS, helmet, validación y serialización) y la conectan a un PostgreSQL real. Después de cada petición revisan la base directamente: que la contraseña se guarde con bcrypt, que el stock se descuente, que el borrado sea lógico.
2. Frontend + API + base de datos (PF-01 a PF-17). Playwright abre la aplicación de Vue, que se comunica con la API real, y esta con PostgreSQL. `test/support/e2e-server.ts` prepara una base desechable con un administrador, una categoría y tres flores de ejemplo.

El caso más completo es PI-08, que recorre una compra de principio a fin: crea el pedido y verifica que el precio lo fije el servidor aunque el cliente envíe otro. Después descuenta el stock, envía los correos al cliente y al administrador y genera la notificación del panel. Cobra 2 × $499 más $120 de envío, confirma el pago con Stripe y deja que el admin marque el pedido como entregado. Al final el cliente ve el pedido en su historial.

Al preparar estas pruebas encontramos que las migraciones fallaban en una base vacía (defecto #75). En la base compartida no se notaba porque ya tenía las tablas.

```bash
pnpm test:e2e    # integración, autenticación y seguridad (58 pruebas)
```

Necesita un PostgreSQL local; los datos de conexión se toman de `TEST_DB_*` (por defecto `localhost:54329`, base `floreria_test`).

## 4. Pruebas funcionales y E2E

Cubren los casos de uso principales desde el punto de vista del usuario, incluidos los que pide la rúbrica: autenticación, recuperación de contraseña y rutas protegidas.

| Caso de uso | API (Jest) | Navegador (Playwright) |
| --- | --- | --- |
| Registro e inicio de sesión | PI-02, PI-03 | PF-01, PF-02, PF-03 |
| Verificación en dos pasos (MFA) | PA-01, PA-02 | PF-15 |
| Multisesión y cierre de sesión | PA-03 a PA-06 | PF-14 |
| Recuperación de contraseña | PA-07, PA-08, PA-09 | PF-16 |
| Cambio de contraseña | PA-10 | No aplica |
| Catálogo y búsqueda | PI-05 | PF-04 |
| Carrito y compra | PI-08, PI-09, PI-10 | PF-05, PF-06 |
| Favoritos | PI-11 | PF-07 |
| Inventario del administrador | PI-06, PI-07 | PF-08, PF-09 |
| Gestión de pedidos | PI-08 | PF-10 |
| Rutas protegidas del frontend | No aplica | PF-11, PF-12, PF-13 |
| Diseño adaptable en celular | No aplica | PF-17 |

Las pruebas en navegador corren en Chromium de escritorio. La búsqueda y la compra completa se repiten en tamaño celular (Pixel 7), y PF-17 revisa que ninguna página se desborde a lo ancho en tres tamaños de celular, para cubrir el diseño adaptable (RNF-L&F-04). El navegador usa español de México y la zona horaria de Torreón; gracias a eso PF-10 encontró que el panel mostraba la fecha de entrega un día antes (defecto #79).

Las corrimos tres veces seguidas sin fallas intermitentes antes de agregarlas al CI. Si una prueba falla, Playwright guarda una captura, un video y la traza de la ejecución.

```bash
cd frontend
npm run test:e2e    # levanta la API de pruebas y Vite automáticamente
```

![Reporte de Playwright](docs/img/34-reporte-playwright.png)

## 5. Pruebas de seguridad

Las pruebas PS-01 a PS-16 (`test/seguridad.e2e-spec.ts`) atacan la API como lo haría alguien malintencionado. Se suman a la matriz de permisos de las pruebas unitarias y a PD-07, que revisa la seguridad en producción.

| Aspecto | Riesgo OWASP | Casos | Qué se comprobó |
| --- | --- | --- | --- |
| Autenticación | A07 | PS-01, PS-04, PS-05, PS-06 | 12 rutas responden 401 sin token; el login no revela si el correo existe; se rechazan contraseñas débiles; el sexto intento de login en un minuto responde 429. |
| Manejo de tokens | A07 | PS-02, PS-03, PA-05, PA-06 | Se rechazan tokens con la firma alterada, firmados con otro secreto, vencidos o con `alg: none`. El logout revoca el token en el servidor y reutilizar un refresh token viejo cierra la sesión. |
| Autorización | A01 | PS-07, PS-09, `controladores.spec.ts` | Un cliente recibe 403 en 9 rutas de administrador. No puede asignarse el rol admin, cambiar el dueño de un pedido, marcarlo como pagado ni fijar precios. |
| Protección de recursos (IDOR) | A01 | PS-08 | Pedidos, favoritos y direcciones de otro cliente responden 404, también al intentar pagarlos o modificarlos. |
| Rutas protegidas del frontend | A01 | PF-11 a PF-14, PD-05 | El panel exige sesión de administrador y un cliente no puede entrar ni con su cuenta. |
| Datos sensibles | A02 | PS-10 | Las respuestas nunca incluyen hashes de contraseña, secretos de MFA ni tokens. |
| Inyección SQL | A03 | PS-11, PS-12 | `' OR '1'='1`, `DROP TABLE` y objetos tipo `{ $ne: null }` no alteran las consultas y se rechazan por validación. |
| XSS | A03 | PS-13 | Un `<script>` se guarda como texto y se responde como JSON; la CSP solo permite scripts propios y Vue escapa el texto al mostrarlo. |
| CSRF | A01 | PS-16 | La API no usa cookies: la sesión viaja en la cabecera `Authorization`, que el navegador no agrega por su cuenta en una petición de otro sitio. |
| Configuración | A05 | PS-14, PS-15, PD-07 | Cabeceras de helmet (HSTS, CSP, `nosniff`, `X-Frame-Options`), sin `X-Powered-By`, y CORS solo para el dominio del frontend, tanto en local como en producción. |

La prueba PS-11 encontró que buscar `%` o `_` devolvía todos los productos, porque se interpretaban como comodines de SQL (defecto #76). No permitía modificar datos, pero sí listar más de lo debido; se corrigió escapando esos caracteres.

## 6. Casos de prueba

Los 61 casos están documentados en [docs/casos-de-prueba.md](docs/casos-de-prueba.md) con ID, descripción, precondiciones, pasos, resultado esperado, resultado obtenido y estado. Cada uno corresponde a una prueba automatizada con el mismo ID en su nombre, así que se puede buscar en el código.

| Tipo | Casos | Ejecuciones | Aprobadas |
| --- | --- | --- | --- |
| Integración (PI) | 11 | 11 | 11 |
| Autenticación (PA) | 10 | 10 | 10 |
| Seguridad (PS) | 16 | 37 | 37 |
| Funcionales en navegador (PF) | 17 | 19 | 19 |
| Posteriores al despliegue (PD) | 7 | 14 | 14 |
| Total | 61 | 91 | 91 |

Algunos casos tienen más ejecuciones que casos porque se repiten para varias rutas (PS-01, PS-07 y PS-08) o en dos dispositivos (PF-04, PF-05 y todos los PD). Además se ejecutan las 310 pruebas unitarias.

Ejemplo de un caso:

| Campo | PF-10 |
| --- | --- |
| Descripción | El pedido de un cliente llega al panel con su fecha y se marca como entregado. |
| Precondiciones | Un cliente compró con entrega el 24/12/2026; el navegador está en la zona horaria de Torreón. |
| Pasos | 1. El administrador abre Pedidos. 2. Abre el detalle del pedido. 3. Cambia el estado a Entregado. |
| Resultado esperado | La lista muestra "24 dic 2026" y "Apartado"; el detalle, "24 de diciembre de 2026"; la fila cambia a "Entregado". |
| Resultado obtenido | Primera ejecución: el panel mostraba 23 dic (defecto #79). Después de la corrección: igual al esperado. |
| Estado | Aprobado |

## 7. Registro y gestión de defectos

Todos los defectos están en GitHub como [issues con la etiqueta `bug`](https://github.com/jruachomartinez-design/Back-end_Floreria/issues?q=label%3Abug). Cada uno incluye severidad, pasos para reproducirlo, resultado esperado y obtenido, causa y resolución. Los defectos #64 a #73 los encontramos durante la Unidad 3; al iniciar esta unidad los registramos como issues y los enlazamos al PR que ya los había corregido, para tener el historial completo en un solo lugar.

| Issue | Descripción | Severidad | Cómo se detectó | Estado | Resolución |
| --- | --- | --- | --- | --- | --- |
| [#64](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/64) | El registro de usuarios responde 500 | Alta | Prueba manual del registro | Cerrado | PR #56: faltaba el secreto del refresh token; ahora el servidor valida al arrancar que existan los dos secretos y no inicia sin ellos. |
| [#65](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/65) | 17 de 20 suites de pruebas unitarias fallaban | Media | Al ejecutar `pnpm test` | Cerrado | PR #54: repositorio simulado compartido, suites reparadas y CI en cada PR. |
| [#66](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/66) | Rutas sin autenticación y sin validar el dueño | Crítica | Revisión de seguridad | Cerrado | PR #54: guards en todas las rutas que modifican datos y filtro por el usuario del token. |
| [#67](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/67) | Borrar una categoría con productos responde 500 | Media | Prueba manual del panel | Cerrado | PR #55: se responde 409 con un mensaje claro. |
| [#68](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/68) | La sesión del frontend falla a los 15 minutos | Alta | Uso del panel | Cerrado | PR #55: renovación automática con el refresh token. |
| [#69](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/69) | `POST /users` permitía crear usuarios sin autenticación | Crítica | Revisión de seguridad | Cerrado | PR #56: la ruta exige rol admin; el registro público va por `/auth/signup`. |
| [#70](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/70) | Un administrador ve la tienda como si fuera cliente | Media | Prueba manual | Cerrado | PR #60: el admin se redirige al panel y no ve carrito, favoritos ni compra. |
| [#71](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/71) | Un cliente podía registrar un pedido como pagado sin pagar | Crítica | Revisión de seguridad | Cerrado | PR #61: el pedido nace apartado y solo el servidor lo marca como pagado tras verificar el cobro con Stripe. |
| [#72](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/72) | El teléfono acepta más de 10 dígitos | Baja | Prueba manual del registro | Cerrado | PR #62: validación de 10 dígitos en el formulario y en el backend. |
| [#73](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/73) | Pantalla negra al navegar a Nosotros y Flores | Alta | Prueba manual de navegación | Cerrado | PR #51. |
| [#75](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/75) | Las migraciones fallan en una base vacía | Alta | Al preparar la base de las pruebas de integración | Cerrado | PR #77: `CREATE TABLE IF NOT EXISTS` para la tabla que TypeORM ya creaba. |
| [#76](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/76) | La búsqueda trata `%` y `_` como comodines | Baja | Prueba de seguridad PS-11 | Cerrado | PR #77: se escapan los comodines antes de consultar. |
| [#79](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/79) | El panel muestra la fecha de entrega un día antes | Alta | Prueba E2E PF-10 | Cerrado | PR #80: las fechas de entrega se tratan como fechas locales y no en UTC. |
| [#84](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/84) | El primer despliegue en Render falla al instalar dependencias | Alta | Primer despliegue | Cerrado | PR #81: versión de pnpm fija e instalación de las herramientas de compilación. |
| [#86](https://github.com/jruachomartinez-design/Back-end_Floreria/issues/86) | La página de inicio se desborda a lo ancho en celular | Media | Prueba manual del sitio publicado en Android y iPhone | Cerrado | PR de este cambio: la foto de la sección de filosofía no tenía tamaño propio y estiraba la página. Se agregó la prueba PF-17. |

| Severidad | Cantidad | Abiertos |
| --- | --- | --- |
| Crítica | 3 | 0 |
| Alta | 6 | 0 |
| Media | 4 | 0 |
| Baja | 2 | 0 |
| Total | 15 | 0 |

Lo que aprendimos: los tres defectos críticos eran de autorización y los encontramos revisando el código, no usando la aplicación, porque desde la interfaz todo se veía bien. Por eso las pruebas de seguridad atacan la API directamente y no a través de la interfaz. También vimos que varios defectos solo aparecen en condiciones distintas a las de desarrollo: una base vacía (#75), otra zona horaria (#79) o el servidor de producción (#84). Esto nos llevó a usar una base desechable en las pruebas, a fijar la zona horaria del navegador y a agregar las pruebas posteriores al despliegue.

## 8. CI/CD

El pipeline está en `.github/workflows/ci.yml` y se ejecuta en cada Pull Request hacia `main` y en cada push a `main`.

| Job | Qué hace | Evidencia |
| --- | --- | --- |
| Backend (build y pruebas) | Instala con `pnpm install --frozen-lockfile`, compila y ejecuta las 310 pruebas unitarias con cobertura. | Artefacto `cobertura-backend` con el reporte HTML. |
| Integración y seguridad | Levanta un contenedor de PostgreSQL 16, aplica las migraciones y ejecuta las 58 pruebas PI, PA y PS. | Log del job. |
| E2E en navegador | Levanta PostgreSQL, la API de pruebas y Vite, e instala Chromium para ejecutar las 19 pruebas de Playwright. | Artefacto `reporte-playwright` con capturas, videos y trazas. |
| Frontend (build) | `npm ci` y compilación de producción de Vite. | Log del job. |

La entrega continua funciona así:

1. Cada PR genera una vista previa del frontend en Vercel, con su propia URL, para revisar los cambios antes de fusionar.
2. Al fusionar un PR a `main`, Vercel publica el frontend y, en cuanto el CI pasa, Render despliega el backend (`autoDeployTrigger: checksPass` en `render.yaml`). Como el PR ya pasó el mismo CI antes de fusionarse, el frontend no se publica con pruebas fallando.
3. Render solo envía tráfico a la versión nueva cuando `/health` responde bien. Si falla, la versión anterior sigue atendiendo.
4. Después del despliegue se ejecutan las pruebas posteriores (`npm run test:produccion`).

Así lo comprobamos el 6 de diciembre: al fusionar el PR #81, el CI pasó y Render y Vercel se actualizaron sin intervención manual.

![Historial de ejecuciones del CI](docs/img/32-ci-historial.png)

## 9. Despliegue en producción

| Componente | Servicio | Detalle |
| --- | --- | --- |
| Frontend | Vercel (plan Hobby) | Compila `frontend/` con Vite y lo sirve desde su CDN. `frontend/vercel.json` reescribe todas las rutas a `index.html` para que Vue Router funcione al recargar. |
| Backend | Render (plan gratuito, Oregón) | Node 22. Se configura con el blueprint `render.yaml`. |
| Base de datos | Aiven PostgreSQL | La misma instancia del equipo, con conexión SSL verificada con el certificado de la CA. |

HTTPS: Vercel y Render emiten y renuevan los certificados TLS automáticamente, y las dos URLs redirigen de HTTP a HTTPS (308 en Vercel y 301 en Render). Además, la API envía `Strict-Transport-Security` para que el navegador use siempre HTTPS. Lo verifica la prueba PD-02.

Variables de entorno. Ningún secreto está en el repositorio; los valores se capturan en el panel de cada servicio:

| Servicio | Variable | Origen del valor |
| --- | --- | --- |
| Render | `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME` | Capturadas en el panel (`sync: false`). |
| Render | `DB_SSL=true`, `DB_CA_CERT=/etc/secrets/ca.crt` | En `render.yaml`. El certificado se sube como Secret File. |
| Render | `JWT_SECRET`, `JWT_REFRESH_SECRET` | Las genera Render al crear el servicio (`generateValue`). Nadie del equipo las conoce. |
| Render | `MFA_ENCRYPTION_KEY` | Capturada en el panel. Es la misma del equipo, porque la base es compartida y los secretos de MFA se cifran con ella. |
| Render | `FRONTEND_URL` | `https://floreria-zantedeschia.vercel.app`. Es el único origen que acepta CORS. |
| Render | `STRIPE_SECRET_KEY` | Llave de prueba (`sk_test_`); el backend rechaza llaves reales. |
| Render | `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Datos de Brevo (`smtp-relay.brevo.com`, puerto `2525`). La llave SMTP se captura en el panel y el remitente es el correo de la florería, verificado en Brevo. |
| Render | `NODE_ENV=production`, `NODE_VERSION=22` | En `render.yaml`. |
| Vercel | `VITE_API_URL` | `https://floreria-backend-yblr.onrender.com`. |
| Vercel | `VITE_STRIPE_PUBLIC_KEY` | Llave publicable de Stripe (`pk_test_`), que está hecha para ser pública. |

Correo. Al principio pensamos usar Gmail, pero desde septiembre de 2025 el plan gratuito de Render bloquea la salida por los puertos de correo 25, 465 y 587, que son los únicos que ofrece Gmail. Por eso usamos Brevo, un servicio de correo con plan gratuito de 300 correos al día que también acepta el puerto 2525, que Render no bloquea. No hubo que cambiar código: `MailService` ya enviaba por SMTP y solo se configuraron las variables. El 6 de diciembre comprobamos que el correo de recuperación de contraseña llega al buzón y que el enlace funciona.

El primer despliegue falló al instalar dependencias, porque Render descargó una versión de pnpm distinta a la del equipo (defecto #84). Fijamos la versión en `package.json` y el segundo despliegue terminó bien.

Evidencias de funcionamiento:

| Sitio publicado | Estado de la API (`/health`) |
| --- | --- |
| ![Catálogo en producción](docs/img/30-produccion-catalogo.png) | ![Respuesta de /health en producción](docs/img/31-produccion-health.png) |

Las pruebas posteriores al despliegue (PD-01 a PD-07, en `frontend/e2e/produccion/`) pasaron 14 de 14 el 6 de diciembre de 2026. Solo leen datos, para no llenar la base real con cuentas o pedidos de prueba.

Limitación: en el plan gratuito, Render apaga el servicio tras 15 minutos sin visitas y la primera petición tarda unos 50 segundos. Para un proyecto académico es aceptable; en un negocio real bastaría con el plan de pago más básico.

## 10. Monitoreo y logging

| Mecanismo | Implementación | Qué permite detectar |
| --- | --- | --- |
| Registro de peticiones | `src/common/request-logger.middleware.ts` escribe una línea por petición: método, ruta, estado, duración, IP y usuario. | Accesos, rutas lentas e intentos de acceso. |
| Niveles de log | `error` para respuestas 5xx; `warn` para 401, 403 y 429; `log` para el resto. | Filtrar los errores y los intentos de acceso no autorizado o de fuerza bruta. |
| Endpoint de salud | `GET /health` ejecuta `SELECT 1` en la base y responde `status`, `database`, `uptime_s` y `timestamp`. Si la base no responde, devuelve 503. | Caídas del servidor o pérdida de conexión con la base. |
| Health check de Render | `healthCheckPath: /health` en `render.yaml`. | Render reinicia el servicio si deja de responder y no publica una versión que falle al arrancar. |
| Logs y métricas de Render | Pestañas Logs y Metrics del servicio. | Buscar en los logs y ver CPU, memoria y tráfico. |
| Errores no controlados | NestJS responde un 500 genérico sin detalles internos y registra el error completo en el log. | Fallas inesperadas sin exponer información al usuario. |

Para no exponer datos sensibles, el registro no guarda cuerpos ni cabeceras de las peticiones, así que no quedan contraseñas ni tokens en los logs. El health check de Render llega cada pocos segundos, así que no se registra salvo que falle, para que no tape el resto del log.

Ejemplo de lo que se ve en los logs (formato simplificado y con las IPs recortadas):

```text
LOG  [HTTP] GET /products 200 12ms ip=201.141.x.x
WARN [HTTP] POST /auth/login 401 95ms ip=201.141.x.x
WARN [HTTP] GET /orders 401 1ms ip=201.141.x.x
LOG  [HTTP] PATCH /orders/12 200 31ms ip=201.141.x.x user=1
```

Como monitoreo externo se puede agregar un monitor gratuito de UptimeRobot que consulte `/health` cada 5 minutos y avise por correo si la API deja de responder. De paso evitaría que el servicio se duerma. Queda como mejora, porque requiere una cuenta del equipo.

## 11. Manual de usuario

El manual está en [docs/manual-de-usuario.md](docs/manual-de-usuario.md), con capturas de cada pantalla. Explica:

- cómo entrar a la tienda y al panel;
- las cuentas de prueba y las tarjetas de prueba de Stripe;
- los flujos del cliente: registro, compra, pedidos, favoritos, perfil, MFA y recuperación de contraseña;
- los flujos del administrador: panel, inventario, categorías, pedidos y cuenta;
- los problemas comunes y su solución.

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Cliente de demostración | `cliente.demo@example.com` | `Demo2026Flores` |
| Administrador | Se entrega al docente por separado | Se entrega al docente por separado |

La cuenta de administrador no se publica porque el repositorio es público y daría acceso al panel de producción.

## 12. Resultados y pendientes

| Criterio | Resultado |
| --- | --- |
| Pruebas unitarias | 310 aprobadas, 92.6 % de líneas y 93.3 % de funciones |
| Integración, autenticación y seguridad | 58 aprobadas |
| E2E en navegador | 19 aprobadas |
| Posteriores al despliegue | 14 aprobadas |
| Defectos | 15 registrados, 15 cerrados |
| CI/CD | 4 jobs por PR, despliegue automático en Render y Vercel |
| Producción | En línea con HTTPS, logging, endpoint de salud y envío de correos |

Pendientes:

- Agregar el monitor de UptimeRobot.
- Cargar el catálogo real de la florería en producción; por ahora tiene un solo producto.
- Activar la protección de la rama `main` (PR con aprobación y CI obligatorio), que depende del dueño del repositorio.
