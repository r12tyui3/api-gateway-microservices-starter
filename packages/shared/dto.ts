// Shared DTOs for communication between services

// Auth Service DTOs
export interface UserDto {
  id: string;
  username: string;
  email: string;
}

export interface LoginRequestDto {
  username: string;
  password: string;
}

export interface LoginResponseDto {
  user: UserDto;
  token: string;
}

// Catalog Service DTOs
export interface ProductDto {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
}

// Order Service DTOs
export interface OrderItemDto {
  productId: string;
  quantity: number;
  price: number;
}

export interface OrderDto {
  id: string;
  userId: string;
  items: OrderItemDto[];
  totalAmount: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
}