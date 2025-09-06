# Overview

This is a comprehensive cloud-native Forex Card Management System (CMS) built using a microservices architecture with the MERN stack. The system provides multi-currency forex card management, real-time exchange rates, transaction processing, fraud detection, reporting, and alert capabilities. It's designed to handle international payments and currency management for travelers and businesses.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 19.1.1 with Create React App
- **State Management**: Redux Toolkit for centralized state management
- **UI Components**: React Bootstrap 2.10.10 for responsive design
- **Routing**: React Router DOM 7.8.2 for client-side navigation
- **Charts**: Chart.js 4.5.0 with react-chartjs-2 for data visualization
- **Icons**: React Icons 5.5.0 and Lucide React 0.542.0
- **HTTP Client**: Axios 1.11.0 for API communication

## Backend Architecture
- **Microservices Pattern**: Six independent services running on different ports
- **Shared Libraries**: Common utilities for database, authentication, validation, logging, and middleware
- **API Gateway**: Centralized routing through port 8080
- **Authentication**: JWT-based authentication with refresh tokens
- **Security**: Helmet, CORS, rate limiting, and bcrypt password hashing

### Microservices:
1. **Auth Service** (Port 3001): User authentication and profile management
2. **Transaction Service** (Port 3002): Transaction processing and forex card management
3. **Exchange Rate Service** (Port 3003): Real-time currency exchange rates with scheduled updates
4. **Report Service** (Port 3004): PDF/CSV report generation using PDFKit
5. **Alert Service** (Port 3005): Real-time notifications via WebSocket and email/SMS alerts
6. **Reconciliation Service** (Port 3006): Bank reconciliation and settlement processing

## Database Design
- **Primary Database**: PostgreSQL with cloud deployment on Neon
- **Connection Pooling**: pg library with connection pooling for performance
- **Schema**: Comprehensive tables for users, forex cards, transactions, currencies, exchange rates, alerts, and reconciliation
- **SSL Support**: Configured for cloud database connections

## Authentication & Security
- **JWT Tokens**: Access tokens (24h) and refresh tokens (7d)
- **Password Security**: bcrypt with 12 salt rounds
- **Rate Limiting**: Different limits for auth endpoints (5/15min) vs API endpoints (100/15min)
- **CORS**: Configurable origins with credential support
- **Input Validation**: Joi schemas for request validation
- **Security Headers**: Helmet.js for security headers

## Real-time Features
- **WebSocket**: Socket.io for real-time alerts and notifications
- **Scheduled Tasks**: Node-cron for exchange rate updates and reconciliation
- **Event-driven**: Microservices communicate via HTTP and events

## External Integrations
- **Exchange Rate API**: v6.exchangerate-api.com for live currency rates
- **Email Service**: Nodemailer for transactional emails
- **SMS Service**: Twilio for critical alerts
- **File Processing**: Multer for file uploads and CSV parsing

# External Dependencies

## Cloud Infrastructure
- **Neon PostgreSQL**: Cloud-native PostgreSQL database with SSL
- **Azure Redis**: Caching layer for session management and rate limiting
- **Exchange Rate API**: Real-time currency conversion rates

## Core Technologies
- **Node.js**: Runtime environment for all backend services
- **Express.js**: Web framework for REST APIs
- **PostgreSQL**: Primary database with pg driver
- **Redis**: Caching and session storage
- **Socket.io**: WebSocket communication for real-time features

## Authentication & Security
- **jsonwebtoken**: JWT token generation and verification
- **bcryptjs**: Password hashing and verification
- **helmet**: Security headers middleware
- **cors**: Cross-origin resource sharing configuration
- **express-rate-limit**: API rate limiting protection

## Validation & Logging
- **joi**: Schema validation for API requests
- **winston**: Structured logging across all services
- **express-validator**: Request validation middleware

## External Services
- **nodemailer**: Email notification service
- **twilio**: SMS alert service
- **axios**: HTTP client for inter-service communication
- **pdfkit**: PDF report generation

## Development & Testing
- **nodemon**: Development server with hot reload
- **jest**: Testing framework
- **supertest**: HTTP assertion testing
- **dotenv**: Environment variable management

## Frontend Libraries
- **react**: UI framework
- **react-redux**: Redux integration
- **react-router-dom**: Client-side routing
- **bootstrap**: CSS framework
- **chart.js**: Data visualization
- **date-fns**: Date manipulation utilities