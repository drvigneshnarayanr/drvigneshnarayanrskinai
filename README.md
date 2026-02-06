# Dr. Vignesh AI Assistant

A dermatology assistant powered by Algolia Agent Studio and Gemini AI.

## How to Run (Step-by-Step for Beginners)

### Step 1: Install Node.js
1. Go to https://nodejs.org/
2. Download the LTS version (the one that says "Recommended")
3. Install it by double-clicking and following the wizard
4. Restart your computer

### Step 2: Open Terminal/Command Prompt
- **Windows**: Press `Windows Key + R`, type `cmd`, press Enter
- **Mac**: Press `Command + Space`, type `terminal`, press Enter

### Step 3: Go to the Project Folder
Type this command (replace the path with where you saved the folder):
```
cd C:\Users\Dr.Vignesh%20Narayan%20R\Downloads\dr-vignesh-assistant
```

### Step 4: Install Everything
Type this command and press Enter:
```
npm install
```
Wait for it to finish (it might take 2-3 minutes)

### Step 5: Start the App
Type this command and press Enter:
```
npm run dev
```

### Step 6: Open in Browser
You'll see something like:
```
Local: http://localhost:5173
```
Open your browser and go to that address!

## To Stop the App
Press `Ctrl + C` in the terminal

## Troubleshooting

**Problem**: "npm is not recognized"
**Solution**: Node.js isn't installed properly. Go back to Step 1.

**Problem**: Port is already in use
**Solution**: Close any other apps using port 5173, or the terminal will show you a different port to use.

**Problem**: Chat doesn't work
**Solution**: Check your internet connection. The app needs to connect to Algolia's servers.
