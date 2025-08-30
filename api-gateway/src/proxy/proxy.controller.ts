import { Controller, All, Req, Res, Next } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
import { ProxyService } from './proxy.service';

@Controller('api')
export class ProxyController {
  constructor(private readonly proxyService: ProxyService) {}

  @All('auth/*path')
  authProxy(@Req() req: Request, @Res() res: Response, @Next() next: NextFunction) {
    const proxy = this.proxyService.getAuthServiceProxy();
    proxy(req, res, next);
  }

  @All('catalog/*path')
  catalogProxy(@Req() req: Request, @Res() res: Response, @Next() next: NextFunction) {
    const proxy = this.proxyService.getCatalogServiceProxy();
    proxy(req, res, next);
  }

  @All('orders/*path')
  orderProxy(@Req() req: Request, @Res() res: Response, @Next() next: NextFunction) {
    const proxy = this.proxyService.getOrderServiceProxy();
    proxy(req, res, next);
  }
}