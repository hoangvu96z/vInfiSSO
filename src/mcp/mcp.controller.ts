import {
  All,
  Controller,
  Delete,
  Get,
  HttpCode,
  Logger,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import type { Request, Response } from 'express';
import { McpServerService } from './mcp-server.service';
import { McpTokensService } from './mcp-tokens.service';

function extractBearerToken(req: Request): string | undefined {
  const header = req.headers.authorization;
  if (typeof header !== 'string') return undefined;
  const [scheme, ...rest] = header.trim().split(/\s+/);
  if (!scheme || scheme.toLowerCase() !== 'bearer') return undefined;
  return rest.join(' ').trim() || undefined;
}

@Controller('mcp')
@UseGuards(ThrottlerGuard)
export class McpController {
  private readonly logger = new Logger(McpController.name);

  constructor(
    private readonly mcpTokensService: McpTokensService,
    private readonly mcpServerService: McpServerService,
  ) {}

  private async authenticate(req: Request, res: Response) {
    const rawToken = extractBearerToken(req);
    const auth = await this.mcpTokensService.authenticateBearerToken(rawToken);
    if (!auth) {
      res.setHeader(
        'WWW-Authenticate',
        'Bearer realm="HuyenHocApp MCP", error="invalid_token"',
      );
      res.status(401).json({
        jsonrpc: '2.0',
        error: {
          code: -32001,
          message:
            'Unauthorized: valid Bearer HuyenHocApp MCP token (hh_mcp_...) is required',
        },
        id: null,
      });
      return null;
    }
    return auth;
  }

  @Post()
  @HttpCode(200)
  async handlePost(@Req() req: Request, @Res() res: Response): Promise<void> {
    const auth = await this.authenticate(req, res);
    if (!auth) return;

    const server = this.mcpServerService.createServerForContext(auth);
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });

    res.on('close', () => {
      void transport.close().catch(() => undefined);
      void server.close().catch(() => undefined);
    });

    try {
      await server.connect(transport);
      await transport.handleRequest(req, res, req.body);
    } catch (error) {
      this.logger.error('Failed to handle MCP POST request', error);
      if (!res.headersSent) {
        res.status(500).json({
          jsonrpc: '2.0',
          error: {
            code: -32603,
            message: 'Internal MCP server error',
          },
          id: null,
        });
      }
    }
  }

  @Get()
  async handleGet(@Req() req: Request, @Res() res: Response): Promise<void> {
    const auth = await this.authenticate(req, res);
    if (!auth) return;
    res.status(405).json({
      jsonrpc: '2.0',
      error: {
        code: -32000,
        message: 'Method not allowed: stateless MCP server uses POST /mcp.',
      },
      id: null,
    });
  }

  @Delete()
  async handleDelete(@Req() req: Request, @Res() res: Response): Promise<void> {
    const auth = await this.authenticate(req, res);
    if (!auth) return;
    res.status(405).json({
      jsonrpc: '2.0',
      error: {
        code: -32000,
        message:
          'Method not allowed: stateless MCP server has no server-side sessions to close.',
      },
      id: null,
    });
  }

  @All()
  handleUnsupportedMethod(@Res() res: Response): void {
    res.status(405).json({
      jsonrpc: '2.0',
      error: {
        code: -32000,
        message: 'Method not allowed on /mcp.',
      },
      id: null,
    });
  }
}
