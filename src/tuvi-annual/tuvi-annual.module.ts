import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TuviAnnualForecast } from './tuvi-annual-forecast.entity';
import { User } from '../users/user.entity';
import { AuditLog } from '../users/audit-log.entity';
import { TuviAnnualService } from './tuvi-annual.service';
import { TuviAnnualController } from './tuvi-annual.controller';
import { SsoModule } from '../sso/sso.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([TuviAnnualForecast, User, AuditLog]),
    SsoModule,
  ],
  controllers: [TuviAnnualController],
  providers: [TuviAnnualService],
  exports: [TuviAnnualService],
})
export class TuviAnnualModule {}
