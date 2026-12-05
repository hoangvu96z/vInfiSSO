import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { OAuthAccount } from './oauth-account.entity';
import { Session } from './session.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true, type: 'varchar', nullable: true })
  username: string | null;

  @Column({ type: 'varchar', nullable: true })
  passwordHash: string | null;

  @Column({ type: 'varchar', nullable: true })
  displayName: string | null;

  @Column({ type: 'varchar', length: 512, nullable: true })
  avatarUrl: string | null;

  @Column({ type: 'bytea', nullable: true })
  avatar: Buffer | null;

  @Column({ type: 'varchar', nullable: true })
  avatarContentType: string | null;

  @Column({ default: false })
  isVerified: boolean;

  @Column({ type: 'varchar', default: 'user' })
  role: string;

  @Column({ type: 'varchar', length: 50, default: 'free' })
  planName: string; // 'free' | 'lite' | 'premium'

  @Column({ name: 'tuvi_default_profile', type: 'jsonb', nullable: true })
  tuviDefaultProfile: Record<string, unknown> | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  emailVerificationToken: string | null;

  @Column({ type: 'timestamp', nullable: true })
  emailVerificationTokenExpiresAt: Date | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  passwordResetToken: string | null;

  @Column({ type: 'timestamp', nullable: true })
  passwordResetTokenExpiresAt: Date | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => OAuthAccount, (oauth) => oauth.user, { cascade: true })
  oauthAccounts: OAuthAccount[];

  @OneToMany(() => Session, (session) => session.user, { cascade: true })
  sessions: Session[];
}
