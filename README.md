![SyncCinema Logo](/assets/logo.png)

# SyncCinema - Self-Hosted Real-Time Movie Watch Party Platform

> **Watch movies together in real-time, from anywhere, without cloud storage or accounts**

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org/)

## 🌟 Project Overview

SyncCinema is a complete, self-hosted collaborative movie streaming platform that allows multiple users across different networks to watch movies together in real-time. The host streams directly from their local device without uploading files to any external service.

**Key Highlights:**
- 🎬 Zero cloud storage - movies stay on your device
- 🌐 Real-time synchronization across all viewers
- 🔒 Private rooms with optional password protection
- 💬 Live chat and participant management
- 🌍 Cross-network access via Cloudflare Tunnel
- 📱 Responsive design for all devices
- 🔒 Built-in security with input validation

---

## 📋 Table of Contents
- [Prerequisites](#prerequisites)
- [Installation](#installation)
  - [Windows](#windows-installation)
  - [macOS](#macos-installation)
  - [Linux](#linux-installation)
- [Setup Guide](#setup-guide)
- [Running the Application](#running-the-application)
- [Configuration](#configuration)
- [Usage](#usage)
  - [Creating a Watch Party](#creating-a-watch-party)
  - [Joining a Watch Party](#joining-a-watch-party)
  - [Using Cloudflare Tunnel](#using-cloudflare-tunnel)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## 🔧 Prerequisites

Before installing, ensure you have:

- **Node.js v18+ LTS** (recommended v18.17.0 or newer)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)
- **A modern web browser** (Chrome, Firefox, Edge, Safari)
- **Optional:** FFmpeg for video format conversion

> **Note:** This application uses approximately 150MB of disk space.

---

# 🏗️ Installation

Choose your operating system for detailed installation instructions.

## 🪟 Windows Installation

### Step 1: Install Node.js
```powershell
# Download and install Node.js from https://nodejs.org/
# Choose the "LTS" version (18.x series recommended)
# During installation, ensure "npm package manager" is checked
# Run these commands in Command Prompt (Admin) or PowerShell:
npm --version
node --version
```

### Step 2: Clone the Repository
```powershell
# Open Command Prompt or PowerShell
# Navigate to your desired location (e.g., Desktop)
cd %USERPROFILE%
# Clone the repository
git clone https://github.com/omkar31official-stack/sync-cinema.git
# Navigate into the project folder
cd sync-cinema
```

### Step 3: Install Dependencies
```powershell
# Install all required packages
npm install

# If you see warnings about vulnerabilities, you can fix them:
npm audit fix
```

### Step 4: Add Your Movies
```powershell
# Create the media directory if it doesn't exist
mkdir media

# Copy your MP4, WebM, or OGG files to the media folder
copy "C:\Path\To\Your\Movie.mp4" media\
```

### Step 5: Configure Environment (Optional)
```powershell
# Copy the example environment file
copy .env.example .env

# Edit .env if you want to change the default port or media directory
notepad .env
```

---

## 🍎 macOS Installation

### Step 1: Install Node.js
```bash
# Using Homebrew (recommended)
brew install node@18

# Or download from https://nodejs.org/
# Choose the macOS installer for version 18.x

# Verify installation
node --version
npm --version
```

### Step 2: Clone the Repository
```bash
# Open Terminal
# Navigate to your desired location (e.g., ~/Documents)
cd ~/Documents
# Clone the repository
git clone https://github.com/omkar31official-stack/sync-cinema.git
# Navigate into the project folder
cd sync-cinema
```

### Step 3: Install Dependencies
```bash
# Install all required packages
npm install

# Fix any vulnerabilities if reported
npm audit fix
```

### Step 4: Add Your Movies
```bash
# Create the media directory if it doesn't exist
mkdir -p media

# Copy your movies to the media folder
cp ~/Movies/YourMovie.mp4 media/
# Or use drag-and-drop to media folder
```

### Step 5: Configure Environment (Optional)
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env if needed
nano .env
```

---

## 🐧 Linux Installation

### Step 1: Install Node.js
```bash
# Ubuntu/Debian:
sudo apt update
sudo apt install nodejs npm
# Or for newer versions:
sudo apt install nodejs npm

# CentOS/RHEL/Fedora:
sudo yum install nodejs npm
# Or for newer versions:
sudo dnf install nodejs npm

# Arch Linux:
sudo pacman -S nodejs npm

# Verify installation
node --version
npm --version
```

### Step 2: Clone the Repository
```bash
# Open Terminal
# Navigate to your desired location (e.g., ~/projects)
cd ~/projects
# Clone the repository
git clone https://github.com/omkar31official-stack/sync-cinema.git
# Navigate into the project folder
cd sync-cinema
```

### Step 3: Install Dependencies
```bash
# Install all required packages
npm install

# Fix vulnerabilities if any
npm audit fix
```

### Step 4: Add Your Movies
```bash
# Create the media directory if it doesn't exist
mkdir -p media

# Copy your movies to the media folder
cp ~/Videos/Movie.mp4 media/
# Or use scp/sftp if transferring from another computer
```

### Step 5: Configure Environment (Optional)
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env if needed
nano .env
```

---

# 🚀 Setup Guide

After installation, follow these steps to prepare your watch party:

## 1. Verify Installation
```bash
# Test that everything is working
npm test
```

## 2. Add Movies to Media Directory
- Supported formats: MP4 (H.264), WebM, OGG
- Place files directly in `media/` folder
- No file name restrictions
- No need to convert existing files if they're browser-compatible

## 3. Test Video Files
```bash
# Test streaming endpoint (replace test.mp4 with your file)
curl -I http://localhost:3000/api/stream/dGVzdC5tcDQ=
```

---

# 🎯 Running the Application

## Local Development
```bash
# Start the server
npm start

# The server will start on http://localhost:3000
# Open this URL in your web browser
```

## Production with PM2 (Recommended for 24/7)
```bash
# Install PM2 globally (if not already installed)
sudo npm install -g pm2

# Start server with PM2
pm2 start server.js --name sync-cinema --max-restarts 10

# View logs
pm2 logs sync-cinema

# Stop server
pm2 stop sync-cinema
```

## Using Docker (Optional)
```bash
# Create a Dockerfile if needed (not included by default)
# This requires additional setup for production use
```

---

# ⚙️ Configuration

The application uses environment variables. Copy `.env.example` to `.env` and modify as needed:

```env
# PORT=3000  (Default: 3000)
PORT=3000

# NODE_ENV=production  (Set to "production" for production)
NODE_ENV=development

# MEDIA_DIR=./media  (Path to your movie directory)
MEDIA_DIR=./media
```

---

# 🎬 Usage Guide

## Creating a Watch Party
1. **Open the application:** Visit `http://localhost:3000`
2. **Click "Create Watch Party"** on the landing page
3. **Enter your display name**
4. **Optional:** Set room name, password, max participants
5. **Select a movie** from your media directory
6. **Click "Create Room"**
7. **Copy the invitation link** or room code to share with friends

## Joining a Watch Party
1. **Open the invitation link** in a browser
2. **Enter your display name**
3. **Enter room code** (if not using link)
4. **Enter password** (if room is password-protected)
5. **Click "Join Room"**
6. **Wait for synchronization** - you'll join the current playback position

## Using Cloudflare Tunnel (For Cross-Network Access)
```bash
# Install cloudflared if not already installed
# macOS: brew install cloudflare/cloudflare/cloudflared
# Ubuntu/Debian: curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb -o cloudflared.deb && sudo dpkg -i cloudflared.deb
# Other Linux: Download from https://github.com/cloudflare/cloudflared/releases

# Start tunnel in separate terminal
cloudflared tunnel --url http://localhost:3000

# Share the generated HTTPS URL with your friends
```

---

# 🚨 Troubleshooting

## Common Issues

### "Room not found or expired"
- Ensure the room hasn't been ended by the host
- Check your internet connection
- Try refreshing the page

### "Incorrect room password"
- Verify the password matches exactly (case-sensitive)
- Check for extra spaces

### "Video not loading"
- Ensure the movie file exists in the media directory
- Check file permissions
- Try a different browser

### "Synchronization lag"
- Ensure all viewers have stable internet connections
- Close other bandwidth-intensive applications
- Try reducing video quality if available

### "Port already in use"
- Change PORT in `.env` file
- Kill other processes using port 3000:
  ```bash
  # Linux/macOS
sudo lsof -i :3000 | grep LISTEN
  # Windows
netstat -a -n -o | findstr :3000
  ```

### "Movie format not supported"
- Convert to MP4 using FFmpeg:
  ```bash
  ffmpeg -i input.mkv -c:v libx264 -c:a aac output.mp4
  ```

## Browser Issues

### "Video autoplay blocked"
- Click the video once to start playback
- The app shows a "Click to watch" overlay when needed

### "Page not loading"
- Clear browser cache
- Try incognito/private mode
- Check browser console for errors (F12)

---

# 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Test thoroughly (`npm test`)
5. Commit your changes (`git commit -m 'Add some feature'`)
6. Push to the branch (`git push origin feature/your-feature`)
7. Open a Pull Request

### Development Setup
```bash
# Install development dependencies
npm install --include=dev

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Code Standards
- Follow existing code style
- Add comments for complex logic
- Update documentation when adding features
- Keep dependencies minimal

---

# 📄 License

This project is licensed under the MIT License.

```text
MIT License

Copyright (c) 2026 SyncCinema Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including the right to use, copy, modify,
merge, publish, distribute, sublicense, and/or sell copies of the Software,
and to permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE
OR OTHER DEALINGS IN THE SOFTWARE.
```

---

# 📞 Contact & Support

- **GitHub:** [github.com/omkar31official-stack/sync-cinema](https://github.com/omkar31official-stack/sync-cinema)
- **Documentation:** [ReadTheDocs](https://sync-cinema.readthedocs.io)
- **Issues:** [GitHub Issues](https://github.com/omkar31official-stack/sync-cinema/issues)
- **Discord:** Join our community for help and discussions

> **Happy watching!** 🎬

---

*Last updated: December 25, 2026*
*Version: 1.0.0*