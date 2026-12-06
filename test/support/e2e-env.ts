// Valores propios del servidor E2E; se cargan antes que ./env.
process.env.TEST_FRONTEND_URL ??= 'http://localhost:5174';
process.env.PORT ??= '3100';
