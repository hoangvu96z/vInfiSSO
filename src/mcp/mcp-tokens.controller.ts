import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ArrayMaxSize,
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { SsoAuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { NoStoreCacheInterceptor } from '../security/no-store-cache.interceptor';
import { User } from '../users/user.entity';
import { McpTokensService } from './mcp-tokens.service';

export class CreateMcpTokenDto {
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  name: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  scopes?: string[];

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(3650)
  expiresInDays?: number;
}

@Controller('mcp-tokens')
@UseInterceptors(NoStoreCacheInterceptor)
@UseGuards(SsoAuthGuard)
export class McpTokensController {
  constructor(private readonly mcpTokensService: McpTokensService) {}

  @Get()
  async list(@CurrentUser() user: User) {
    const tokens = await this.mcpTokensService.listTokens(user.id);
    return { tokens };
  }

  @Post()
  async create(@CurrentUser() user: User, @Body() body: CreateMcpTokenDto) {
    return this.mcpTokensService.createToken(user.id, {
      name: body.name,
      scopes: body.scopes,
      expiresInDays: body.expiresInDays,
    });
  }

  @Delete(':id')
  async revoke(
    @CurrentUser() user: User,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    await this.mcpTokensService.revokeToken(user.id, id);
    return { revoked: true };
  }
}
