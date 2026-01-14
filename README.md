# Customer Care Dashboard Application

## Overview

The **Customer Care Dashboard** is a full-stack application designed to help customer support teams monitor, analyze, and resolve payment gateway transaction issues.
It provides transaction visibility, analytics, audit logging, and reporting through a secured, API-driven backend and a React-based frontend.

The project demonstrates real-world backend engineering concepts such as **reactive APIs, analytics, reporting, and role-based user experience**, implemented end-to-end.

---

## Core Objectives

- Provide centralized visibility into payment transactions
- Enable quick investigation using search and filters
- Offer analytics for transaction performance and failures
- Support CSV-based reporting
- Maintain a complete audit trail of user actions
- Demonstrate role-based UI behavior

---

## Technology Stack

### Backend
- Java 21
- Spring Boot (WebFlux)
- Spring Security (JWT-based authentication)
- MongoDB Atlas (Reactive)
- Maven

### Frontend
- React
- Axios for API calls
- Recharts for analytics visualizations

---

## High-Level Architecture

- **Frontend (React)**  
  Provides UI pages for transactions, analytics, audit logs, and reports.
  Communicates with the backend via REST APIs.

- **Backend (Spring Boot WebFlux)**  
  Exposes reactive APIs for transaction management, analytics, reporting,
  audit logging, and authentication.

- **Database (MongoDB Atlas)**  
  Stores transactions, audit logs, and user credentials.

---

## Security Model

Authentication is implemented using **JWT tokens**.

- Users authenticate using `/auth/login`
- A JWT token is returned on successful login
- The frontend stores the token and manages the session
- Role-based access control is applied at the **UI level**

### Supported Roles
- AGENT
- SUPERVISOR
- ADMIN

---

## Role-Based UI Behavior (Assumption)

| Role | Transactions Page | Analytics Button | Audit Logs Button |
|----|------------------|------------------|------------------|
| AGENT |  Visible |  Disabled |  Disabled |
| SUPERVISOR |  Visible |  Enabled |  Disabled |
| ADMIN |  Visible |  Enabled |  Enabled |

---

## Backend API Documentation

Base URL:
http://localhost:8080

### Authentication API

POST /auth/login  
Authenticates a user using username and password and returns a JWT token with role information.

Here:
username: agent1
password: password123

username: supervisor1
password: password123

username: admin1
password: password123

### Transactions API

GET /transactions  
Fetches all transactions sorted by creation date.
(Assumption: The transaction foor now are hardcoded)

GET /transactions/search?query=value  
Searches transactions by transaction ID or customer email.

GET /transactions/merchants  
Returns distinct merchant names for dropdown population.

### Analytics APIs

GET /analytics/status-summary  
Returns aggregated transaction counts by status.

GET /analytics/failure-trend  
Returns time-based failed transaction data. (For now not added in the UI)

GET /analytics/refund-chargeback-summary  
Returns refund and chargeback statistics. (For now not added in the UI)

### Reports APIs

GET /reports/daily?date=YYYY-MM-DD  
Downloads a daily CSV report.

GET /reports/range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
Downloads a monthly/yearly CSV report. (We need to give end date and it will automatically take the start date and will download the report of last month or year)


---

## Audit Logs

GET /audit-logs  
Returns system audit logs capturing key user actions. (Hardcoded in frontend for now)

---

## How to Run

1. Configure MongoDB Atlas connection
2. Run backend JAR ( in terminal run mvn clean -> mvn install -> run CustomerCareDashboardApplication)
3. Start frontend using npm (in terminal run npm install (if startinging for the first time) -> npm start: The forntend on http://localhost:3000 will start here)
4. Access UI on http://localhost:3000

---

## Conclusion

This project demonstrates a secure, scalable, and production-ready customer care dashboard
with analytics, reporting, auditability, and role-based UI behavior.
