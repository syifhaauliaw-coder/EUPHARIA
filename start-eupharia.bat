@echo off
title EUPHARIA - Educational Fantasy Pharmacy RPG
echo ======================================================
echo   EUPHARIA: Unveiling the Adventure Behind Pharmacy
echo   Starting local web server at http://localhost:8080
echo ======================================================
start "" "http://localhost:8080"
python -m http.server 8080
pause
