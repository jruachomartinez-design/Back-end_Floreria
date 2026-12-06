// Crea (o promueve) la cuenta de administrador a partir del .env:
//   ADMIN_EMAIL, ADMIN_PASSWORD y opcionalmente ADMIN_FIRST_NAME / ADMIN_LAST_NAME.
// Uso: pnpm seed:admin   (después de correr las migraciones)
import { hash } from 'bcryptjs';
import dataSource from './data-source';

const PASSWORD_POLICY = /^(?=.*[A-Z])(?=.*\d).{8,72}$/;

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (!email || !PASSWORD_POLICY.test(password)) {
    throw new Error(
      'Define ADMIN_EMAIL y ADMIN_PASSWORD (8-72 caracteres, una mayúscula y un número) en el .env',
    );
  }

  await dataSource.initialize();
  try {
    const roles = await dataSource.query<{ id: number }[]>(
      `SELECT id FROM roles WHERE name = 'admin'`,
    );
    if (!roles.length) {
      throw new Error('No existe el rol admin: corre primero las migraciones');
    }
    const roleId = roles[0].id;
    const passwordHash = await hash(password, 12);

    const existing = await dataSource.query<{ id: number }[]>(
      `SELECT id FROM users WHERE email = $1`,
      [email],
    );
    if (existing.length) {
      await dataSource.query(
        `UPDATE users SET role_id = $1, password_hash = $2 WHERE id = $3`,
        [roleId, passwordHash, existing[0].id],
      );
      console.log(`Usuario ${email} actualizado como administrador.`);
    } else {
      await dataSource.query(
        `INSERT INTO users (role_id, first_name, last_name, email, password_hash)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          roleId,
          process.env.ADMIN_FIRST_NAME?.trim() || 'Administrador',
          process.env.ADMIN_LAST_NAME?.trim() || 'Zantedeschia',
          email,
          passwordHash,
        ],
      );
      console.log(`Administrador ${email} creado.`);
    }
  } finally {
    await dataSource.destroy();
  }
}

main().catch((err: Error) => {
  console.error(err.message);
  process.exit(1);
});
