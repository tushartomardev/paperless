# NoteManager / Paperless

A simple Spring Boot application for managing notes with user authentication.

## Features
- User registration and login
- Create, view, edit, and delete notes
- Secure endpoints with Spring Security

## Project Structure
- `src/main/java/com/example/notemanager/`
  - `config/`: Security configuration
  - `controllers/`: REST controllers for authentication and notes
  - `models/`: Entity classes for User and Note
  - `repository/`: Spring Data JPA repositories
  - `service/`: Business logic for users and notes
- `src/main/resources/templates/`: HTML templates for UI
- `src/main/resources/static/`: Static resources (CSS, images)

## Getting Started
1. **Clone the repository**
2. **Build the project**
   ```bash
   ./mvnw clean install
   ```
3. **Run the application**
   ```bash
   ./mvnw spring-boot:run
   ```
4. **Access the app**
   - Open [http://localhost:8080](http://localhost:8080) in your browser

## Configuration
- Edit `src/main/resources/application.properties` for database and other settings.

## License
MIT
