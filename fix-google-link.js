#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Klok Bot - Google Link Fix Tool');
console.log('=====================================');

const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

// Check if .env exists
if (!fs.existsSync(envPath)) {
    if (fs.existsSync(envExamplePath)) {
        // Copy .env.example to .env
        fs.copyFileSync(envExamplePath, envPath);
        console.log('✅ Created .env file from .env.example');
        console.log('✅ Google linking is already disabled in the new .env file');
    } else {
        // Create minimal .env file
        const envContent = `# Klok Bot Configuration
# Disable Google linking due to current API issues
AUTO_CONNECT_GOOGLE=false

# Basic configuration
USE_PROXY=false
MAX_THEADS=10
AUTO_TASK=true
TIME_SLEEP=8
`;
        fs.writeFileSync(envPath, envContent);
        console.log('✅ Created .env file with Google linking disabled');
    }
} else {
    // Read existing .env and update it
    let envContent = fs.readFileSync(envPath, 'utf8');
    
    if (envContent.includes('AUTO_CONNECT_GOOGLE')) {
        // Update existing setting
        envContent = envContent.replace(/AUTO_CONNECT_GOOGLE=true/gi, 'AUTO_CONNECT_GOOGLE=false');
        if (!envContent.includes('AUTO_CONNECT_GOOGLE=false')) {
            envContent = envContent.replace(/AUTO_CONNECT_GOOGLE=.*/gi, 'AUTO_CONNECT_GOOGLE=false');
        }
        console.log('✅ Updated existing AUTO_CONNECT_GOOGLE setting to false');
    } else {
        // Add the setting
        envContent = `# Disable Google linking due to current API issues\nAUTO_CONNECT_GOOGLE=false\n\n` + envContent;
        console.log('✅ Added AUTO_CONNECT_GOOGLE=false to .env file');
    }
    
    fs.writeFileSync(envPath, envContent);
}

console.log('\n🎉 Fix applied successfully!');
console.log('\nWhat this fix does:');
console.log('- Sets AUTO_CONNECT_GOOGLE=false to prevent 404 errors');
console.log('- The bot will skip Google account linking entirely');
console.log('- All other features continue to work normally');
console.log('\nYou can now run your bot with: node main.js');
console.log('\nNote: When the API endpoint is restored, you can set AUTO_CONNECT_GOOGLE=true again.');