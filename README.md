# Burger King Web Application

A full-stack web application for Burger King built with Spring Boot backend and React frontend. Users can browse menu items, add products to cart, place orders, and manage their accounts. The application supports multiple categories, shopping cart functionality, and user authentication.

## Features

### Customer Features
- 🔐 User registration and authentication (JWT-based)
- 🍔 Browse products organized by categories
- 🛒 Add products to shopping cart
- 🔍 Search products
- 📦 Place orders (delivery/pickup)
- 👤 User profile management
- 📱 Responsive design for mobile and desktop
- 💳 Indian Rupees (₹) currency support

### Admin Features
- 📊 Admin dashboard
- 🍔 Product management (CRUD operations)
- 📂 Category management
- 📈 Order management
- 👥 User management

## Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - Database operations
- **MySQL/PostgreSQL/H2** - Database
- **JWT** - Token-based authentication
- **Maven** - Build tool

### Frontend
- **React 18**
- **Material-UI (MUI)** - UI components
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Context** - State management
- **React Toastify** - Notifications

### Database
- **MySQL 8.0** (recommended for production)
- **PostgreSQL** (alternative)
- **H2** (default for development)

## Project Structure

```
burgerking-app/
├── backend/                 # Spring Boot Backend
│   ├── src/main/java/
│   │   └── com/burgerking/
│   │       ├── BurgerKingApplication.java
│   │       ├── config/         # Configuration classes
│   │       ├── controller/     # REST Controllers
│   │       ├── dto/           # Data Transfer Objects
│   │       ├── entity/        # JPA Entities
│   │       ├── repository/    # Data Repositories
│   │       ├── security/      # Security Configuration
│   │       └── service/       # Business Logic
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/                # React Frontend
│   ├── src/
│   │   ├── components/       # React Components
│   │   ├── context/         # Context Providers
│   │   ├── pages/           # Page Components
│   │   ├── services/        # API Services
│   │   └── App.js
│   └── package.json
└── database/
    └── schema.sql           # Database Schema
```

## Prerequisites

- **Java 17** or higher
- **Node.js 16** or higher
- **Maven 3.6** or higher
- **MySQL 8.0** or **PostgreSQL** (for production)
- **Git**

## Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd burgerking-app
```

### 2. Backend Setup

#### Option A: Using H2 Database (Development)
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The application will start on `http://localhost:8080` with H2 in-memory database.

#### Option B: Using MySQL Database
1. Create a MySQL database:
```sql
CREATE DATABASE burgerking_db;
```

2. Update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/burgerking_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

3. Import the database schema:
```bash
mysql -u root -p burgerking_db < database/schema.sql
```

4. Start the backend:
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The React application will start on `http://localhost:3000`

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **Admin Panel**: http://localhost:3000/admin
- **H2 Console**: http://localhost:8080/h2-console (if using H2)

### 5. Default Login Credentials

#### Admin Account
- **Username**: `admin`
- **Password**: `admin123`

#### Sample Customer Account
- **Username**: `customer1`
- **Password**: `customer123`

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/user` | Get current user |

### Product Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/available` | Get available products |
| GET | `/api/products/featured` | Get featured products |
| GET | `/api/products/category/{id}` | Get products by category |
| GET | `/api/products/search?query={query}` | Search products |
| GET | `/api/products/{id}` | Get product by ID |

### Category Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| GET | `/api/categories/active` | Get active categories |
| GET | `/api/categories/with-products` | Get categories with products |

### Order Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create new order |
| GET | `/api/orders/user` | Get user orders |
| GET | `/api/orders/{id}` | Get order by ID |

## Sample Products

The application comes pre-loaded with sample data including:

### Categories
- **Premium Burgers** - Iconic Burger King burgers
- **BK Cafe** - Coffee and beverages
- **Chicken Wings & Nuggets** - Chicken items
- **Desserts** - Sweet treats
- **Sides & Beverages** - Sides and drinks

### Popular Items
- **Whopper** - ₹299 (Featured)
- **Chicken Whopper** - ₹279
- **Paneer King Melt** - ₹189 (₹169 discounted)
- **Americano Coffee** - ₹120
- **French Fries** - ₹99
- **Coca Cola** - ₹60

## Development

### Backend Development

The Spring Boot backend follows a layered architecture:

1. **Controller Layer** - REST API endpoints
2. **Service Layer** - Business logic
3. **Repository Layer** - Database operations
4. **Entity Layer** - JPA entities

Key security features:
- JWT-based authentication
- Role-based access control
- CORS configuration
- Password encryption using BCrypt

### Frontend Development

The React frontend uses:
- **Context API** for state management
- **Material-UI** for consistent UI components
- **React Router** for navigation
- **Axios** for API communication

## Deployment

### Production Build

#### Backend
```bash
cd backend
mvn clean package -Dmaven.test.skip=true
java -jar target/burgerking-backend-1.0.0.jar
```

#### Frontend
```bash
cd frontend
npm run build
```

Serve the `build` directory using a web server like Nginx or Apache.

### Environment Variables

#### Backend
```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/burgerking_db
spring.datasource.username=your_db_username
spring.datasource.password=your_db_password

# JWT
jwt.secret=your_jwt_secret_key
jwt.expiration=86400000

# Mail (for future email functionality)
spring.mail.host=smtp.gmail.com
spring.mail.username=your_email@gmail.com
spring.mail.password=your_app_password
```

#### Frontend
Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:8080/api
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Change ports in `application.properties` (backend) and `package.json` (frontend)

2. **Database Connection Issues**
   - Verify database credentials in `application.properties`
   - Ensure database server is running
   - Check network connectivity

3. **JWT Token Issues**
   - Clear browser localStorage
   - Check JWT secret configuration
   - Verify token expiration time

4. **Build Failures**
   - Clear Maven cache: `mvn dependency:purge-local-repository`
   - Clear Node.js cache: `npm cache clean --force`

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact:
- Email: support@burgerking-app.com
- Documentation: [Project Wiki]
- Issues: [GitHub Issues]

---

**Built with ❤️ by RAJEEV NAYAN**

**Note**: This is a demonstration application. All brand names, logos, and trademarks belong to their respective owners.