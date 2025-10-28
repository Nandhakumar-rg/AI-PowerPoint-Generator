# AI PowerPoint Chat Generator

A modern, AI-powered chat application that generates and edits PowerPoint presentations using natural language. Built with React and integrated with Google's Gemini AI.

## 🌟 Features

### Core Features
- **Chat-Based Interface**: Intuitive chat UI similar to MagicSlides AI
- **AI-Powered Generation**: Uses Gemini 2.0 Flash for intelligent content creation
- **Real-Time Preview**: Live preview of generated presentation slides
- **Dynamic Editing**: Update presentations through conversational prompts
- **Download Support**: Export presentations as JSON (ready for PPTX conversion)

### Additional Features
- **Chat History**: All conversations are preserved during the session
- **Clear Chat**: Reset and start fresh anytime
- **Responsive Design**: Works seamlessly on desktop and tablet devices
- **Error Handling**: Graceful error messages and API validation
- **Example Prompts**: Quick-start examples for new users

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ai-ppt-generator.git
cd ai-ppt-generator
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npm start
# or
yarn start
```

4. **Open your browser**
Navigate to `http://localhost:3000`

## 📖 Usage Instructions

### Getting Started

1. **Enter API Key**: On first launch, enter your Gemini API key
2. **Create Presentation**: Type what you want in the chat (e.g., "Create a presentation about climate change")
3. **View Preview**: See your presentation in the right panel
4. **Edit Content**: Ask for changes (e.g., "Add a slide about renewable energy")
5. **Download**: Click the Download button to save your presentation

### Example Prompts

**Creating Presentations:**
- "Create a 5-slide presentation about machine learning"
- "Make a sales pitch for a project management tool"
- "Generate a marketing strategy for a startup"

**Editing Presentations:**
- "Add a slide about pricing"
- "Make the introduction more engaging"
- "Change slide 3 to focus on benefits instead of features"
- "Add more details to the conclusion"

## 🛠️ Tech Stack

- **Frontend**: React 18 with Hooks
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI Model**: Google Gemini 2.0 Flash
- **API**: Gemini REST API

## 📁 Project Structure

```
ai-ppt-generator/
├── public/
│   └── index.html
├── src/
│   ├── App.js              # Main application component
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json
└── README.md
```

## 🔧 Configuration

### API Key Setup

The application requires a Gemini API key. You can obtain one from:
- [Google AI Studio](https://makersuite.google.com/app/apikey)

The key is stored in memory during the session and is not persisted.

### Environment Variables (Optional)

For production deployment, you can use environment variables:

```bash
REACT_APP_GEMINI_API_KEY=your_api_key_here
```


## 🎨 Customization

### Changing AI Model

To use a different Gemini model, update the API endpoint in `App.js`:

```javascript
const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
  // Change model name here ^^
);
```

## 📄 License

MIT License - feel free to use this project for your assessment or personal use.

## 👤 Author

[Nandhakumar]
- GitHub: [@Nandhakumar-rg](https://github.com/Nandhakumar-rg)

## 🙏 Acknowledgments

- Google Gemini AI for the powerful language model
- MagicSlides AI for UI inspiration
- Lucide React for beautiful icons

---

**Note**: This is an assessment project demonstrating AI integration, React development, and modern UI/UX practices.