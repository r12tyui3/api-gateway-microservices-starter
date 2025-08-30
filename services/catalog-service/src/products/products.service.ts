import { Injectable } from '@nestjs/common';
import { ProductDto } from '@app/shared';

@Injectable()
export class ProductsService {
  private readonly products: ProductDto[] = [
    {
      id: '1',
      name: 'Laptop',
      description: 'High-performance laptop',
      price: 1299.99,
      stock: 10,
    },
    {
      id: '2',
      name: 'Smartphone',
      description: 'Latest smartphone model',
      price: 799.99,
      stock: 15,
    },
    {
      id: '3',
      name: 'Headphones',
      description: 'Noise-cancelling headphones',
      price: 199.99,
      stock: 20,
    },
  ];

  async findAll(): Promise<ProductDto[]> {
    return this.products;
  }

  async findOne(id: string): Promise<ProductDto | undefined> {
    return this.products.find(product => product.id === id);
  }
}