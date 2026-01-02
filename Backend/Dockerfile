# Build stage
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Runtime stage - Using JDK for runtime compilation
FROM eclipse-temurin:17-jdk
WORKDIR /app

# Ensure JAVA_HOME is set correctly
ENV JAVA_HOME=/opt/java/openjdk
ENV PATH="${JAVA_HOME}/bin:${PATH}"

# Copy and extract the JAR
COPY --from=build /app/target/*.jar app.jar
RUN mkdir -p /app/extracted && cd /app/extracted && jar -xf /app/app.jar

# Copy startup script
COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh && sed -i 's/\r$//' /app/start.sh

EXPOSE 8080

ENTRYPOINT ["/app/start.sh"]
