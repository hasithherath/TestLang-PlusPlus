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

# Extract the JAR so Java compiler is accessible
COPY --from=build /app/target/*.jar app.jar
RUN mkdir -p /app/extracted && cd /app/extracted && jar -xf /app/app.jar

EXPOSE 8080

# Run using exploded JAR format so ToolProvider.getSystemJavaCompiler() works
ENTRYPOINT ["java", "--add-opens", "java.base/java.lang=ALL-UNNAMED", "-cp", "/app/extracted/BOOT-INF/classes:/app/extracted/BOOT-INF/lib/*", "com.testlang.TestForgeApplication"]
