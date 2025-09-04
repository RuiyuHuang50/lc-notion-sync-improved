#!/bin/bash

# LeetCode to Notion Extension Setup Script
# This script helps you set up the enhanced extension

echo "🚀 Setting up LeetCode to Notion Extension (Enhanced Version)"
echo "============================================================"

# Check if we're in the right directory
if [ ! -d "lc_to_notion" ] || [ ! -d "notion-proxy" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

echo ""
echo "📋 Setup Steps:"
echo "1. Set up Notion API credentials"
echo "2. Install proxy server dependencies"
echo "3. Configure Chrome extension"
echo ""

# Step 1: Notion setup reminder
echo "🔧 Step 1: Notion API Setup"
echo "Before continuing, make sure you have:"
echo "  ✓ Created a Notion integration at: https://www.notion.so/profile/integrations"
echo "  ✓ Copied your API token"
echo "  ✓ Duplicated the template database"
echo "  ✓ Connected your database to the integration"
echo ""

read -p "Press Enter when you have your Notion API token and database ID ready..."

# Step 2: Install dependencies
echo ""
echo "🔧 Step 2: Installing proxy server dependencies..."
cd notion-proxy
if command -v npm &> /dev/null; then
    npm install
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Error: npm not found. Please install Node.js first."
    exit 1
fi
cd ..

# Step 3: Configuration reminder
echo ""
echo "🔧 Step 3: Configuration Required"
echo "Please update these files with your actual credentials:"
echo "  📝 lc_to_notion/background.js - Add your NOTION_TOKEN and DATABASE_ID"
echo "  📝 notion-proxy/API.env - Add your NOTION_TOKEN"
echo ""
echo "🎯 Next Steps:"
echo "  1. Update the configuration files mentioned above"
echo "  2. Start the proxy server: cd notion-proxy && npm start"
echo "  3. Load the extension in Chrome from the lc_to_notion folder"
echo ""
echo "✅ Setup script completed! Enjoy your enhanced LeetCode to Notion extension!"
