# ===========================
# Stage 1: Build the JAR
# ===========================
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app

# Copy pom.xml and download dependencies first (better build caching)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy the source code
COPY src ./src

# Build the Spring Boot JAR (skip tests to save time)
RUN mvn clean package -DskipTests

# ===========================
# Stage 2: Run the application
# ===========================
FROM openjdk:17-jdk-slim
WORKDIR /app

# Copy the JAR built in stage 1 (auto-detects name, no hardcoding)
COPY --from=build /app/target/*.jar app.jar

# Expose the port your app listens on
EXPOSE 8080

# Start the application
ENTRYPOINT ["java", "-jar", "app.jar"]
