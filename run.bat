@echo off
echo Starting SnapCute Photo Booth server...
echo The website will open in your default browser shortly.
echo Press Ctrl+C in this window to stop the server when you are done.

:: Wait a moment to ensure the server starts, then open the browser
start "" http://localhost:8080

:: Start the python HTTP server
python -m http.server 8080
if %ERRORLEVEL% neq 0 (
    echo.
    echo Failed to start with python. Trying python3...
    python3 -m http.server 8080
    if %ERRORLEVEL% neq 0 (
        echo.
        echo Failed to start with python3. Trying npx http-server...
        npx http-server -p 8080
    )
)
pause
