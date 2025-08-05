# Klok Bot

Automated bot for interacting with the Klok application.

## ⚠️ Current Issue & Quick Fix

### Google Account Linking Error (404)
The Google account linking feature is currently experiencing issues due to API endpoint changes. You may see errors like:
```
Request failed: https://api1-pp.klokapp.ai/v1/link-google-account | Status: 404
```

### 🛠️ Quick Fix (Recommended)
Run this command to automatically fix the issue:
```bash
node fix-google-link.js
```

This will automatically disable Google linking to prevent the 404 errors while keeping all other features working.

### Manual Fix
Alternatively, you can manually create a `.env` file with:
```bash
AUTO_CONNECT_GOOGLE=false
```

## Configuration

Create a `.env` file or set environment variables:

```bash
AUTO_CONNECT_GOOGLE=false  # Disable Google linking to avoid 404 errors
USE_PROXY=true             # Enable proxy usage
MAX_THEADS=10             # Maximum concurrent threads
# ... other configuration options
```

You can copy `.env.example` to `.env` and modify as needed.

## Usage

1. **Fix the Google linking issue first** (see Quick Fix above)
2. Configure your private keys in `privateKeys.txt`
3. Configure your proxies in `proxy.txt` (if using proxies)
4. Run the bot: `node main.js`

## Features

- ✅ Automated chat interactions
- ✅ Task completion
- ✅ Points claiming
- ✅ Proxy support
- ✅ Multi-threading
- ⚠️ Google account linking (temporarily disabled due to API changes)

## Support

For API updates and support, contact: https://t.me/airdrophuntersieutoc
