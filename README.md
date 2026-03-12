# DSAR Portal

This project is a Minimum Viable Product (MVP) of an automated Data Subject Access Request (DSAR) Portal.

The portal allows customers to submit privacy-related requests such as Access, Delete, or Correct their personal data, while administrators review and process those requests. All actions are recorded in an audit trail to support compliance requirements.

The application is built using Spring Boot (Java 17) for the backend and Angular for the frontend.

--------------------------------------------

TECH STACK

Backend
Java 17
Spring Boot
Spring Security (Basic Authentication)
Spring Data JPA
Maven

Frontend
Angular
TypeScript
Angular CLI

Database
H2 In-Memory Database

--------------------------------------------

FEATURES

Customer
- Submit DSAR requests
- Request types: Access, Delete, Correct personal data
- View request status

Admin
- View all requests
- Update request status
- Process requests

Audit Logging
- Tracks request creation
- Tracks request updates
- Logs administrative actions

Authentication
- Basic Authentication using Spring Security
- Role-based access control (ADMIN / CUSTOMER)

--------------------------------------------

PROJECT STRUCTURE

DSAR-portal
  dsar-portal
    backend
      Spring Boot APIs
      Security configuration
      Request management services
    frontend
      Angular application
      UI components for DSAR requests

--------------------------------------------

RUNNING THE APPLICATION

Run Backend

cd backend
mvn clean install
mvn spring-boot:run

Backend runs at
http://localhost:8080

--------------------------------------------

Run Frontend

cd frontend
npm install
ng serve

Frontend runs at
http://localhost:4200

--------------------------------------------

EXAMPLE API ENDPOINTS

POST /requests
Create DSAR request

GET /requests
Retrieve requests

PUT /requests/{id}
Update request status

GET /audit
Retrieve audit logs

--------------------------------------------

DATABASE

The application uses an H2 in-memory database so no external database setup is required.

--------------------------------------------

AUTHOR

Abhinav Bachu
GitHub: https://github.com/abhinavkumar1509
