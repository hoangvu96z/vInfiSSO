import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  Unique,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity('tuvi_annual_forecasts')
@Unique(['userId', 'chartKey', 'targetYear'])
@Index(['userId', 'targetYear'])
export class TuviAnnualForecast {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'chart_key', type: 'varchar', length: 128 })
  chartKey: string;

  @Column({ name: 'target_year', type: 'int' })
  targetYear: number;

  @Column({
    name: 'formula_version',
    type: 'varchar',
    length: 32,
    default: 'annual-v1',
  })
  formulaVersion: string;

  @Column({ name: 'birth_profile', type: 'jsonb' })
  birthProfile: Record<string, unknown>;

  @Column({ name: 'deterministic_result', type: 'jsonb' })
  deterministicResult: Record<string, unknown>;

  @Column({ name: 'ai_result', type: 'jsonb', nullable: true })
  aiResult: Record<string, unknown> | null;

  @Column({ name: 'ai_model', type: 'varchar', length: 100, nullable: true })
  aiModel: string | null;

  @Column({ name: 'ai_generated_at', type: 'timestamp', nullable: true })
  aiGeneratedAt: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
