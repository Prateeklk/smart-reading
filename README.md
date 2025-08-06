# 📖✨ Smart Reading Assistant - Chrome Extension

> An AI-powered Chrome extension that enhances online reading with instant explanations, definitions, and translations for any selected text.

![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-blue?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-green?style=for-the-badge)

## 🎯 Overview

Smart Reading Assistant transforms your web browsing experience by providing instant, context-aware explanations for any text you encounter online. Simply select any word or sentence on any webpage, and get AI-powered definitions, explanations, simplifications, and translations in a beautiful, non-intrusive tooltip.

## ✨ Features

- **🔍 Smart Text Analysis**: Automatically detects whether you've selected a word or sentence
- **🤖 AI-Powered Explanations**: Uses OpenAI GPT-4o for intelligent responses
- **🌍 Translation Support**: Translates foreign words and sentences into your preferred language
- **📚 Word Definitions**: Comprehensive definitions with part of speech and example sentences
- **✍️ Sentence Simplification**: Complex sentences rephrased for better understanding
- **🎨 Beautiful UI**: Modern, responsive tooltip design with smooth animations
- **⚡ Real-time Processing**: Instant results without page reloads
- **🔒 Privacy-Focused**: Only processes text when you select it
- **🌐 Universal Compatibility**: Works on any website

## 🚀 Demo

1. **Select any text** on a webpage
2. **Watch the magic happen** - instant explanations appear in a tooltip
3. **Learn while you browse** - no more switching tabs to look things up!

## 🛠️ Installation

### Prerequisites
- Google Chrome browser (version 88 or later)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Steps

1. **Clone or Download the repository**
   ```bash
   git clone https://github.com/yourusername/smart-reading-assistant.git
   cd smart-reading-assistant
   ```

2. **Load the extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the project folder

3. **Configure your API key**
   - Click the extension icon in Chrome's toolbar
   - Enter your OpenAI API key
   - Click "Save API Key"

4. **Start using!**
   - Go to any webpage
   - Select text with your mouse
   - Enjoy instant explanations!

## 📁 Project Structure

```
smart-reading-assistant/
├── 📄 manifest.json          # Extension configuration
├── 🎯 content.js            # Text selection & UI logic
├── 🎨 content.css           # Tooltip styling
├── ⚙️ background.js         # API integration
├── 🖼️ popup.html            # Settings interface
├── 🔧 popup.js              # Settings management
└── 📂 icons/                # Extension icons
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## 🔧 Technical Details

### Technologies Used
- **JavaScript ES6+**: Modern JavaScript with async/await
- **Chrome Extension Manifest V3**: Latest extension standard
- **OpenAI API**: GPT-3.5-turbo for text analysis
- **CSS3**: Modern styling with animations and flexbox
- **Chrome Storage API**: Secure local storage for settings

### Key Components

#### Content Script (`content.js`)
- Handles text selection detection
- Creates and positions tooltips
- Manages user interactions and UI state

#### Background Script (`background.js`)
- Processes API calls to OpenAI
- Handles authentication and error management
- Provides different prompts for words vs. sentences

#### Popup Interface (`popup.html/js`)
- User-friendly settings management
- API key configuration
- Usage instructions

## 🎨 Features in Detail

### Smart Context Detection
The extension intelligently determines whether you've selected:
- **Single word**: Provides definition, part of speech, and example
- **Sentence/phrase**: Offers explanation, simplification, and context
- **Foreign text**: Includes translation alongside explanation

### AI Prompting Strategy
- **Word definitions**: Focused on meaning, usage, and examples
- **Sentence explanations**: Emphasis on simplification and context
- **Translation requests**: Maintains meaning while providing cultural context

### User Experience
- **Non-intrusive design**: Tooltips don't interfere with reading
- **Smart positioning**: Automatically adjusts to stay on screen
- **Loading states**: Visual feedback during API processing
- **Error handling**: Graceful degradation with helpful messages

## 🔐 Privacy & Security

- **Local storage only**: API keys stored securely in Chrome's encrypted storage
- **On-demand processing**: Only selected text is sent to OpenAI
- **No tracking**: No user data collection or analytics
- **Secure API calls**: All communication uses HTTPS

## 💰 Usage Costs

- Uses OpenAI's GPT-3.5-turbo model
- Approximate cost: $0.001-0.002 per explanation
- Typical monthly usage: $1-5 for regular users
- Set spending limits in your OpenAI dashboard

## 🎯 Use Cases

### Students
- Understand complex academic papers
- Learn new vocabulary in context
- Translate foreign language materials

### Professionals
- Navigate technical documentation
- Understand industry jargon
- Read international business content

### Language Learners
- Translate unfamiliar words instantly
- Understand context and usage
- Learn while browsing naturally

### General Users
- Enjoy news articles with difficult vocabulary
- Understand technical blog posts
- Learn something new every day

## 🚀 Future Enhancements

- [ ] **Multiple LLM Support**: Anthropic Claude, Google PaLM
- [ ] **Offline Dictionary**: Fallback for basic definitions
- [ ] **Reading Statistics**: Track vocabulary improvements
- [ ] **Custom Vocabularies**: Personal word lists and notes
- [ ] **Voice Synthesis**: Audio pronunciations
- [ ] **Mobile Support**: Extension for mobile browsers
- [ ] **Team Features**: Shared vocabularies for organizations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Reporting Issues
- Use GitHub Issues for bug reports
- Include browser version and steps to reproduce
- Attach screenshots if applicable

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for providing the GPT-3.5-turbo API
- **Chrome Extensions team** for excellent documentation
- **The open-source community** for inspiration and best practices

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/smart-reading-assistant/issues)
- **Email**: your.email@example.com
- **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)

---

<div align="center">

**Made with ❤️ and ☕ to enhance learning for everyone**

⭐ **Star this repo if you find it helpful!** ⭐

</div>
