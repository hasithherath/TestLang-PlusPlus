#!/bin/bash
CLASSPATH="/app/extracted/BOOT-INF/classes"
for jar in /app/extracted/BOOT-INF/lib/*.jar; do
  CLASSPATH="$CLASSPATH:$jar"
done
export CLASSPATH
exec java --add-opens java.base/java.lang=ALL-UNNAMED -Djava.class.path="$CLASSPATH" -cp "$CLASSPATH" com.testlang.TestForgeApplication
