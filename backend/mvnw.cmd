@echo off
set "SYSTEM_MVN=C:\Users\HP\.vscode\extensions\oracle.oracle-java-26.0.0\nbcode\java\maven\bin\mvn.cmd"
if exist "%SYSTEM_MVN%" (
    call "%SYSTEM_MVN%" %*
) else (
    call mvn %*
)
