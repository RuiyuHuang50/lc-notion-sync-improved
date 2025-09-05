# LeetCode to Notion Chrome Extension (Enhanced Version)

A Chrome extension that automatically saves LeetCode problems and solutions to your Notion database with improved error handling and robustness.

* **Add to Notion:**

<img width="907" height="358" alt="image" src="https://github.com/user-attachments/assets/c915fe9f-953a-42d0-babe-6bbafab47bc5" />

* **Page on Notion:**

<img width="1044" height="306" alt="image" src="https://github.com/user-attachments/assets/f2476e1c-b1df-470a-93b1-7e3f555653ef" />

* **What show on the page:**

<div align="center">
  <img width="30%" alt="image1" src="https://github.com/user-attachments/assets/8b4305b3-7fa9-4db1-baa4-008be1944f8f" />
  <img width="30%" alt="image2" src="https://github.com/user-attachments/assets/741748f9-5bc1-4d15-9396-f025846c0d82" />
  <img width="30%" alt="image3" src="https://github.com/user-attachments/assets/6c553c27-8e07-4154-ac6e-877e4fc2e6ff" />
</div>



## 🙏 Credits

This project is forked from [xiangxichen26/lc_notion_sync_chorme_extension](https://github.com/xiangxichen26/lc_notion_sync_chorme_extension) with significant improvements and enhancements.

## 🚀 What's New in This Version

### 🐛 Critical Bug Fixes
- **Fixed Empty Notion Pages**: Resolved issue where original extension created blank pages when data extraction failed
- **Problem Number Extraction**: Enhanced parsing logic to reliably capture LeetCode problem numbers
- **Content Validation**: Added checks to ensure content exists before creating Notion blocks
- **Graceful Degradation**: Extension now saves partial data instead of failing completely

### Enhanced Features
- **Improved Error Handling**: Better debugging with detailed error messages and status codes  
- **Robust Content Processing**: Smart handling of missing content with graceful fallbacks
- **Enhanced Data Scraping**: More reliable extraction of LeetCode page data with multiple fallback strategies
- **Better Logging**: Comprehensive console logging for easier troubleshooting
- **Code Quality**: Updated to modern JavaScript practices

### Technical Improvements
- **Conditional Content Blocks**: Only creates sections when content is available (prevents empty pages)
- **Defensive Programming**: Null checks and fallback handling throughout
- **Enhanced Debugging**: Request body logging for failed API calls
- **Smart Title Fallbacks**: Generates meaningful titles even when extraction partially fails
- **Improved Manifest**: Updated to version 2.0 with cleaner structure

## ⚠️ Important: Security Notice

Unlike the original repository, this version requires you to configure your own Notion API credentials for security reasons. **Never commit real API tokens to version control.**

## ✨ Features

### Core Functionality
- **Automatic Data Extraction**: Fetch LeetCode problem details, difficulty, topics, and your code
- **Notion Integration**: Save problems directly to your Notion database with structured formatting
- **CORS Handling**: Proxy server to handle cross-origin requests securely

### Enhanced in This Version
- **Smart Content Processing**: Only creates content blocks when data is available
- **Improved Error Recovery**: Continues saving even if some data elements are missing
- **Better Code Handling**: Conditional code block creation with language detection
- **Enhanced Debugging**: Comprehensive logging for troubleshooting scraping issues
- **Robust Selectors**: More reliable element detection on LeetCode pages

## 📁 Project Structure

- **`lc_to_notion/`**: Enhanced Chrome extension with improved error handling and bug fixes
- **`notion-proxy/`**: Proxy server for handling Notion API requests securely

## Installation

### Step 1: Clone the repository

```
git clone https://github.com/xiangxichen26/lc_notion_sync_chorme_extension.git
cd lc_notion_sync_chorme_extension
```
### Step 2: Create the Notion Api and get the token & Database Id
1. Go to https://www.notion.so/profile/integrations
2. Create an api
![image](https://github.com/user-attachments/assets/e3008ae2-1475-45b2-8006-9646206b75e9)
3. Get the api token
![image](https://github.com/user-attachments/assets/f12ccde9-fdfb-407a-a8fc-d124c9cb85d8)
4. Duplicate my notion template
https://www.notion.so/0619986c00ba45c9bea6db875920ab30?v=73a2ebfcd91744e2a08154fdffe8333f&pvs=4
5. Get your database id:
![image](https://github.com/user-attachments/assets/1cff2ebb-8464-4958-a471-0ab5767a50d6)
6. Connect your database with your api
![image](https://github.com/user-attachments/assets/17810d8b-cf5c-46eb-872a-af3ddbb16c72)
7. Navigate to the **lc_to_notion** directory and open **background.js**:
```bash
cd lc_to_notion
```
8. Replace the placeholder values in **background.js** with your actual credentials:
```javascript
const NOTION_TOKEN = 'your_actual_api_token_here';
const DATABASE_ID = 'your_actual_database_id_here';
const PROXY_URL = 'http://localhost:3000/notion'; // or your deployed proxy URL
```

### Step 3: Set up the Notion Proxy
1. Navigate to the **notion-proxy** directory:
```bash
cd ../notion-proxy
```
2. Install dependencies:
```bash
npm install
```
3. Update the **API.env** file with your Notion API token:
```bash
NOTION_TOKEN=your_actual_notion_token_here
PORT=3000
```
4. Start the proxy server:
```bash
npm start
```

### Step 4: Install the Chrome Extension
1. Open Chrome and go to **chrome://extensions/**
2. Enable "**Developer mode**" (toggle on the top right)
3. Click "**Load unpacked**" and select the **lc_to_notion** directory
4. The extension icon should appear in your browser toolbar

## 🎯 Usage
1. **Start the proxy server** (if not already running):
   ```bash
   cd notion-proxy && npm start
   ```
2. **Navigate to any LeetCode problem page**
3. **Click the extension icon** in your browser toolbar
4. **Click "Save to Notion"** - the problem will be automatically saved to your database

> **Note**: This enhanced version provides better error messages and handles edge cases that caused empty pages in the original extension.
## Usage
1. Navigate to a LeetCode problem page.
2. Click on the Chrome extension icon.
3. The problem details and code will be automatically saved to your Notion database.

## 📋 Changelog - Improvements Made

### 🐛 Critical Fixes
- **Empty Notion pages bug** - Fixed issue where original extension created blank pages when LeetCode data extraction failed
- **Problem number parsing** - Enhanced logic to reliably extract problem numbers from various LeetCode URL formats
- **Content validation** - Added checks to prevent creating empty content blocks
- **Data extraction reliability** - Multiple fallback strategies when page elements are missing

### Added
- **Enhanced error handling** with detailed status codes and request body logging
- **Conditional content processing** - only creates sections when content exists
- **Improved data validation** with graceful fallbacks for missing elements
- **Better debugging tools** with comprehensive console logging
- **Robust selector handling** for LeetCode page changes
- **Smart title generation** - creates meaningful fallback titles when extraction fails

### Changed
- **Content script logic** - more defensive programming with null checks
- **Error messages** - include request details for easier debugging  
- **Code formatting** - updated to modern JavaScript standards
- **Manifest version** - bumped to 2.0 with cleaner structure
- **API request handling** - better error context and debugging information

### Fixed
- **Empty content handling** - prevents errors when some page elements are missing
- **Code block creation** - only adds code when actually present
- **Quote consistency** - standardized to double quotes throughout
- **Problem number extraction** - more robust parsing with fallbacks
- **Partial data handling** - saves what's available instead of failing completely

### Security
- **Token placeholders** - removed hardcoded credentials (users must configure their own)
- **Environment variable support** - better credential management

## 🔧 Troubleshooting

### Common Issues
1. **Extension not saving data**: Check console logs for specific error messages
2. **Missing problem details**: LeetCode may have updated their page structure
3. **Proxy connection errors**: Ensure the proxy server is running on the correct port

### Debug Mode
The enhanced version includes detailed logging. Open Chrome DevTools (F12) to see:
- Data extraction results
- API request/response details  
- Specific errors with context

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Ensure no sensitive data is committed
5. Test thoroughly with placeholder credentials
6. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

This project maintains the same license as the original repository by [xiangxichen26](https://github.com/xiangxichen26).

