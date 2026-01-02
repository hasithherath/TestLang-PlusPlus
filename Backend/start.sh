#!/bin/bash
CLASSPATH="/app/extracted/BOOT-INF/classes"
for jar in /app/extracted/BOOT-INF/lib/*.jar; do
  CLASSPATH="$CLASSPATH:$jar"
done
exec java --add-opens java.base/java.lang=ALL-UNNAMED -cp "$CLASSPATH" com.testlang.TestForgeApplication
