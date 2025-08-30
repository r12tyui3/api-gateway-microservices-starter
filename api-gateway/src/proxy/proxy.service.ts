import { Injectable } from '@nestjs/common';
import { createProxyMiddleware, Options } from 'http-proxy-middleware';

@Injectable()
export class ProxyService {
  getAuthServiceProxy() {
    return createProxyMiddleware({
      target: process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
      changeOrigin: true,
      pathRewrite: {
        '^/api/auth(/|$)(.*)': '/$2',
      },
      // Add timeout settings
      proxyTimeout: 10000,
      timeout: 10000
    });
  }

  getCatalogServiceProxy() {
    return createProxyMiddleware({
      target: process.env.CATALOG_SERVICE_URL || 'http://localhost:3002',
      changeOrigin: true,
      pathRewrite: {
        '^/api/catalog(/|$)(.*)': '/$2',
      },
      // Add timeout settings
      proxyTimeout: 10000,
      timeout: 10000
    });
  }

  getOrderServiceProxy() {
    return createProxyMiddleware({
      target: process.env.ORDER_SERVICE_URL || 'http://localhost:3003',
      changeOrigin: true,
      pathRewrite: {
        '^/api/orders(/|$)(.*)': '/$2',
      },
      // Add timeout settings
      proxyTimeout: 10000,
      timeout: 10000
    });
  }
}