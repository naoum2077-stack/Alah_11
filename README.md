# Antigravity AI Forex Trading 🚀

Professional AI-powered forex trading analysis with real-time technical indicators and live charts.

## 🌐 Live Demo
[Your deployed URL here]

---

## ✨ Features

- 📊 **6 Technical Indicators**: MFI, RSI, EMA, Stochastic, ATR, ADX
- 🤖 **AI Trading Signals**: Intelligent Buy/Sell/Wait recommendations
- 📈 **Live TradingView Charts**: Real-time market visualization
- 💱 **30 Forex Pairs**: Major and cross currency pairs
- ⏰ **12 Timeframes**: From 1 minute to 1 week
- 📱 **Fully Responsive**: Works on desktop, tablet, and mobile
- ⚡ **Fast & Secure**: Optimized performance with HTTPS

---

## 🚀 Quick Deploy

### Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop this folder
3. Done! ✅

### Vercel
```bash
npm install -g vercel
cd [project-folder]
vercel
```

### GitHub Pages
```bash
git init
git add .
git commit -m "Deploy"
git push
# Enable in repo settings → Pages
```

See `DEPLOYMENT.md` for detailed instructions.

---

## 📁 Project Structure

```
├── index.html          # Main application
├── styles.css          # Styling and responsive design
├── app.js              # Core logic and AI engine
├── manifest.json       # PWA configuration
├── robots.txt          # SEO configuration
├── netlify.toml        # Netlify deployment config
├── vercel.json         # Vercel deployment config
├── .gitignore          # Git ignore rules
├── DEPLOYMENT.md       # Deployment guide
└── local-tools/        # Local development only
    ├── run_app.bat     # Windows launcher
    └── run_app.ps1     # PowerShell launcher
```

---

## 🔧 Local Development

Run locally using files in `local-tools/`:

**Windows:**
```bash
local-tools\run_app.bat
```

**PowerShell:**
```bash
local-tools\run_app.ps1
```

Or use Python:
```bash
python -m http.server 9000
```

Then open: `http://localhost:9000`

---

## 🔑 API Configuration

Users need their own Twelve Data API key:

1. Get free API key from [twelvedata.com](https://twelvedata.com)
2. Enter key in the app's settings panel
3. Key is saved locally in browser

**Free tier limits**: 8 calls/minute, 800/day

---

## 🛠️ Tech Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **API**: Twelve Data (Forex market data)
- **Charts**: TradingView Widget
- **Hosting**: Static hosting (Netlify/Vercel/GitHub Pages)
- **Design**: Mobile-first responsive design

---

## 📱 Browser Support

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS/Android)

---

## 📄 License

Free to use for personal and commercial projects.

---

## 🙏 Credits

Built with Antigravity AI assistance.

---

**Ready to deploy? See `DEPLOYMENT.md` for step-by-step instructions!** 🚀
