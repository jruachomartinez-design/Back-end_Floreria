## Descripción

<!-- ¿Qué cambia y por qué? Menciona dependencias nuevas, tablas o migraciones modificadas. -->

Closes #

## Tipo de cambio

- [ ] `feat`: nueva funcionalidad
- [ ] `fix`: corrección de error
- [ ] `docs`: documentación
- [ ] `refactor` / `chore`: sin cambio funcional

## Área

- [ ] Backend (NestJS)
- [ ] Frontend (Vue)
- [ ] Base de datos (entidades / migraciones)

## Cómo se probó

<!-- Pasos para reproducir, endpoints probados en Postman o capturas de pantalla de la vista. -->

## Checklist del autor

- [ ] La rama sale de `main` actualizado y no tiene conflictos (si los hubo, se resolvieron con `git merge main` o `git rebase main` y se describen abajo).
- [ ] El título del PR sigue Conventional Commits (`feat(backend): ...`, `fix(frontend): ...`).
- [ ] `pnpm run build` y `pnpm test` pasan localmente (el CI los vuelve a correr).
- [ ] No se suben secretos: nada de `.env`, contraseñas, llaves JWT ni certificados privados.
- [ ] Las rutas nuevas del backend tienen `JwtAuthGuard` / `@Roles(...)` cuando corresponde.
- [ ] Los DTOs nuevos validan sus campos con `class-validator`.
- [ ] Si cambia el esquema de la base de datos, se incluye la migración.
- [ ] Si cambian variables de entorno, se actualizó `.env.example`.

## Conflictos resueltos

<!-- Si hubo conflictos con main, describe qué archivos y cómo se resolvieron. Si no, escribe "Ninguno". -->

## Checklist del revisor

- [ ] La lógica de negocio es correcta y respeta el alcance del MVP.
- [ ] El código respeta la arquitectura modular (módulo / controlador / servicio / DTO).
- [ ] No hay datos sensibles expuestos en respuestas ni en logs.
- [ ] El CI está en verde.
