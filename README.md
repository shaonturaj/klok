# Klok Bot

A bot for interacting with the Klok app API.

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Edit the `.env` file to configure your settings:
- `AUTO_CONNECT_GOOGLE=false` - Disabled to avoid 404 errors
- `USE_PROXY=true/false` - Enable/disable proxy usage
- `USE_CAPTCHA=true/false` - Enable/disable captcha solving

### 3. Add Your Private Keys
Edit `privateKeys.txt` and add your wallet private keys (one per line):
```
0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
```

### 4. Configure Proxies (Optional)
If using proxies, edit `proxy.txt` and add your proxy settings:
```
http://user:pass@proxy.example.com:8080
```

### 5. Configure Captcha API Keys (Optional)
If using captcha solving, add your API keys to `.env`:
- `API_KEY_CAPMONSTER` - For MonsterCaptcha
- `API_KEY_2CAPTCHA` - For 2Captcha
- `API_KEY_ANTI_CAPTCHA` - For AntiCaptcha

### 6. Run the Bot
```bash
node main.js
```

## Recent Fixes

- Fixed 404 error with Google linking endpoint
- Updated API endpoint from `/link-google-account` to `/points/action/wallet-google-link`
- Added better error handling for missing endpoints
- Disabled Google linking by default to avoid API issues

## Troubleshooting

If you encounter 404 errors:
1. Check if the API endpoints have changed
2. Disable Google linking by setting `AUTO_CONNECT_GOOGLE=false` in `.env`
3. Contact the development team for API updates
