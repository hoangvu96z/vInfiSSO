import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotesModule } from '../notes/notes.module';
import { JournalModule } from '../journal/journal.module';
import { ReadingsModule } from '../readings/readings.module';
import { SsoModule } from '../sso/sso.module';
import { StreakModule } from '../streak/streak.module';
import { AuditLog } from '../users/audit-log.entity';
import { McpDivinationService } from './mcp-divination.service';
import { McpServerService } from './mcp-server.service';
import { McpToken } from './mcp-token.entity';
import { McpTokensController } from './mcp-tokens.controller';
import { McpTokensService } from './mcp-tokens.service';
import { McpController } from './mcp.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([McpToken, AuditLog]),
    SsoModule,
    ReadingsModule,
    NotesModule,
    StreakModule,
    JournalModule,
  ],
  controllers: [McpController, McpTokensController],
  providers: [McpTokensService, McpDivinationService, McpServerService],
  exports: [McpTokensService, McpDivinationService, McpServerService],
})
export class McpModule {}
