import { Injectable } from '@nestjs/common';
import { OrderDto } from '@app/shared';

@Injectable()
export class OrdersService {
  private readonly orders: OrderDto[] = [
    {
      id: '1',
      userId: '1',
      items: [
        { productId: '1', quantity: 1, price: 1299.99 },
        { productId: '3', quantity: 1, price: 199.99 },
      ],
      totalAmount: 1499.98,
      status: 'completed',
      createdAt: new Date('2023-01-15'),
    },
    {
      id: '2',
      userId: '2',
      items: [
        { productId: '2', quantity: 1, price: 799.99 },
      ],
      totalAmount: 799.99,
      status: 'pending',
      createdAt: new Date('2023-02-20'),
    },
  ];

  async findAll(): Promise<OrderDto[]> {
    return this.orders;
  }

  async findByUserId(userId: string): Promise<OrderDto[]> {
    return this.orders.filter(order => order.userId === userId);
  }

  async findOne(id: string): Promise<OrderDto | undefined> {
    return this.orders.find(order => order.id === id);
  }
}