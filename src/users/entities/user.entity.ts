import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  ManyToOne,
  OneToMany,
  Index,
  Unique,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';

import { Role } from '../../roles/entities/role.entity';
import { CustomerAddress } from '../../customer_addresses/entities/customer_address.entity';
import { ProductFavorite } from '../../product_favorites/entities/product_favorite.entity';
import { Order } from '../../orders/entities/order.entity';

@Entity('users')
@Unique('uq_users_email', ['email'])
@Index('idx_users_role_id', ['roleId'])
export class User {
  @PrimaryGeneratedColumn('identity', {
    generatedIdentity: 'ALWAYS',
    primaryKeyConstraintName: 'users_pkey',
  })
  id!: number;

  @Column({ name: 'role_id', type: 'integer' })
  roleId!: number;

  @Column({ type: 'varchar', length: 50 })
  first_name!: string;

  @Column({ type: 'varchar', length: 50 })
  last_name!: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  second_last_name!: string | null;

  @Column({ type: 'varchar', length: 100 })
  email!: string;

  @Column({ type: 'varchar', length: 15, nullable: true })
  phone!: string | null;

  // Nunca se serializa en respuestas HTTP (ClassSerializerInterceptor global).
  @Exclude()
  @Column({ type: 'varchar', length: 255 })
  password_hash!: string;

  /** Obsoleto: las sesiones viven en user_sessions. Se conserva por compatibilidad. */
  @Exclude()
  @Column({
    name: 'refresh_token_hash',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  refresh_token_hash!: string | null;

  // ---------- Seguridad (Unidad 3) ----------

  /** MFA con TOTP (Google Authenticator, Authy, etc.). */
  @Column({ name: 'mfa_enabled', type: 'boolean', default: false })
  mfa_enabled!: boolean;

  /** Secreto TOTP cifrado con AES-256-GCM (ver MfaService). */
  @Exclude()
  @Column({ name: 'mfa_secret', type: 'varchar', length: 255, nullable: true })
  mfa_secret!: string | null;

  @Column({
    name: 'security_question',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  security_question!: string | null;

  /** Respuesta a la pregunta secreta, normalizada y hasheada con bcrypt. */
  @Exclude()
  @Column({
    name: 'security_answer_hash',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  security_answer_hash!: string | null;

  /** SHA-256 del token enviado por correo para restablecer la contraseña. */
  @Exclude()
  @Column({
    name: 'password_reset_token_hash',
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  password_reset_token_hash!: string | null;

  @Exclude()
  @Column({
    name: 'password_reset_expires_at',
    type: 'timestamptz',
    nullable: true,
  })
  password_reset_expires_at!: Date | null;

  @ManyToOne(() => Role, (role) => role.users, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({
    name: 'role_id',
    foreignKeyConstraintName: 'fk_users_role',
  })
  role!: Role;

  @OneToMany(() => CustomerAddress, (customerAddress) => customerAddress.user)
  customer_addresses!: CustomerAddress[];

  @OneToMany(() => ProductFavorite, (productFavorite) => productFavorite.user)
  product_favorites!: ProductFavorite[];

  @OneToMany(() => Order, (order) => order.user)
  orders!: Order[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
