# API Gateway Microservices Starter

A complete microservices architecture with API Gateway pattern, featuring:

- NestJS-based API Gateway and Microservices
- Service Discovery and Routing
- Monitoring with Prometheus and Grafana
- Distributed Tracing with Jaeger

## Architecture

![Architecture Diagram](docs/architecture.png)

### Components

- **API Gateway**: Routes requests to appropriate microservices
- **Auth Service**: Handles authentication and user management
- **Catalog Service**: Manages product catalog
- **Order Service**: Handles order processing
- **Monitoring**: Prometheus and Grafana for metrics collection and visualization
- **Tracing**: Jaeger for distributed tracing

## Getting Started

### Prerequisites

- Node.js (v16+)
- Docker and Docker Compose

### Running the Application

1. Clone the repository

```bash
git clone https://github.com/yourusername/api-gateway-microservices-starter.git
cd api-gateway-microservices-starter
```

2. Start all services using Docker Compose

```bash
docker-compose up -d
```

3. Access the services:

- API Gateway: http://localhost:3000
- Auth Service: http://localhost:3001
- Catalog Service: http://localhost:3002
- Order Service: http://localhost:3003
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3100
- Jaeger UI: http://localhost:16686

## Development

### Running Services Individually

To run each service individually for development:

```bash
# API Gateway
cd api-gateway
npm install
npm run start:dev

# Auth Service
cd services/auth-service
npm install
npm run start:dev

# Catalog Service
cd services/catalog-service
npm install
npm run start:dev

# Order Service
cd services/order-service
npm install
npm run start:dev
```

## API Endpoints

### Auth Service

- `GET /api/auth/users` - Get all users
- `GET /api/auth/users/:username` - Get user by username
- `POST /api/auth/users/login` - Login user

### Catalog Service

- `GET /api/catalog/products` - Get all products
- `GET /api/catalog/products/:id` - Get product by ID

### Order Service

- `GET /api/orders/orders` - Get all orders
- `GET /api/orders/orders/:id` - Get order by ID
- `GET /api/orders/orders/user/:userId` - Get orders by user ID

## Monitoring

- Prometheus is configured to scrape metrics from all services
- Grafana is pre-configured with a Prometheus data source
- Jaeger provides distributed tracing capabilities

## License

This project is licensed under the MIT License - see the LICENSE file for details.