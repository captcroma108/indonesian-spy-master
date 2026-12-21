@echo off
title Push Indonesian Spy Master to GitHub
cd /d "C:\Users\captc\Indonesian_Learning_Vault"

echo =========================================================
echo   Pushing Indonesian Spy Master to GitHub Repository
echo   Repo: https://github.com/captcroma108/indonesian-spy-master.git
echo =========================================================
echo.

git add -A
git diff --cached --quiet
if %ERRORLEVEL% NEQ 0 (
    echo Staging and committing local updates...
    git commit -m "Update Indonesian Spy Master"
) else (
    echo No new local changes to commit.
)

git push -u origin main

echo.
echo =========================================================
if %ERRORLEVEL% EQU 0 (
    echo   SUCCESS! All files pushed to GitHub.
    echo   GitHub URL: https://github.com/captcroma108/indonesian-spy-master
) else (
    echo   Push encountered an authentication or network check.
    echo   Please verify your GitHub credentials / token.
)
echo =========================================================
pause
