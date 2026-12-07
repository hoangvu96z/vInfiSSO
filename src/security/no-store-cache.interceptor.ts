import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import type { Response } from 'express';
import { Observable } from 'rxjs';

@Injectable()
export class NoStoreCacheInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const response = context.switchToHttp().getResponse<Response>();
    if (response && typeof response.setHeader === 'function') {
      response.setHeader(
        'Cache-Control',
        'no-store, no-cache, must-revalidate, private',
      );
      response.setHeader('Pragma', 'no-cache');
      response.setHeader('Expires', '0');
    }
    return next.handle();
  }
}
