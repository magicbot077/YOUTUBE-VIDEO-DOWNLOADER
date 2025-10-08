# YouTube Video Downloader

A modern, premium YouTube video downloader with extraordinary UI/UX design. Download YouTube videos in MP4 and MP3 formats with high quality options up to 1080p.

## 🌟 Features

### Frontend
- **Premium UI/UX Design**: Glassmorphism cards, animated gradients, particle effects
- **Dark/Light Mode**: Smooth theme toggle with neon accent colors
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Download Options**: MP4 (360p, 720p, 1080p) and MP3 audio formats
- **Download History**: Local storage with management features
- **Playlist Support**: Preview and individual video downloads
- **Real-time Progress**: Live download progress tracking
- **Error Handling**: Elegant error states and toast notifications

### Backend
- **yt-dlp Integration**: Latest YouTube download capabilities
- **Multiple Formats**: Video and audio extraction
- **Concurrent Downloads**: Managed download queue
- **File Management**: Automatic cleanup and secure serving
- **CORS Support**: Frontend integration ready
- **Health Monitoring**: API health checks and metrics

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and pnpm
- Python 3.11+
- FFmpeg (for video processing)

### Frontend Setup

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build
```

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env

# Start development server
python app.py
```

## 📦 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for utility-first styling
- **Framer Motion** for smooth animations
- **shadcn/ui** for premium UI components
- **Lucide React** for beautiful icons

### Backend
- **Flask** with Python 3.11
- **yt-dlp** for YouTube video processing
- **Flask-CORS** for cross-origin requests
- **FFmpeg** for video/audio conversion
- **Gunicorn** for production serving

## 🎨 Design Features

### Visual Elements
- **Animated Gradient Backgrounds**: Dynamic color transitions
- **Particle Effects**: Interactive floating particles with connections
- **Glassmorphism Cards**: Modern frosted glass effect
- **Glowing Input Fields**: Interactive focus states with neon effects
- **Smooth Hover Effects**: Scale and shadow transitions
- **Loading Animations**: Custom spinners and progress indicators

### User Experience
- **Intuitive Navigation**: Clear user flow and feedback
- **Responsive Layout**: Seamless across all device sizes
- **Accessibility**: Proper contrast ratios and keyboard navigation
- **Performance**: Optimized animations and lazy loading
- **Error Recovery**: Helpful error messages and retry options

## 🌐 Deployment

### Frontend (Vercel)

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel --prod
   ```

2. **Environment Variables**
   - `VITE_API_BASE_URL`: Your backend API URL

### Backend (Railway)

1. **Deploy to Railway**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login and deploy
   railway login
   railway link
   railway up
   ```

2. **Environment Variables**
   - `FLASK_ENV`: production
   - `SECRET_KEY`: Your secret key
   - `CORS_ORIGINS`: Your frontend URL

### Backend (Render Alternative)

1. **Create Render Service**
   - Connect your GitHub repository
   - Set build command: `pip install -r requirements.txt`
   - Set start command: `gunicorn app:app`

2. **Environment Variables**
   - Same as Railway setup

### Docker Deployment

```bash
# Build and run backend
cd backend
docker build -t youtube-downloader-api .
docker run -p 5000:5000 youtube-downloader-api

# Frontend can be served statically after build
pnpm run build
# Serve dist/ folder with any static server
```

## 📁 Project Structure

```
youtube-downloader/
├── src/                          # Frontend source
│   ├── components/              # React components
│   │   ├── HeroSection.tsx     # Landing hero with particles
│   │   ├── VideoPreview.tsx    # Glassmorphism video card
│   │   ├── DownloadOptions.tsx # Format selection UI
│   │   └── ThemeToggle.tsx     # Dark/light mode toggle
│   ├── hooks/                  # Custom React hooks
│   │   └── useVideoDownloader.ts # Main download logic
│   ├── types/                  # TypeScript definitions
│   ├── utils/                  # Utility functions
│   └── pages/                  # Page components
├── backend/                    # Flask API server
│   ├── app.py                 # Main Flask application
│   ├── requirements.txt       # Python dependencies
│   ├── Dockerfile            # Container configuration
│   └── railway.toml          # Railway deployment config
├── public/                    # Static assets
└── docs/                     # Documentation
```

## 🔧 Configuration

### Frontend Environment Variables
```env
VITE_API_BASE_URL=http://localhost:5000/api  # Development
VITE_API_BASE_URL=https://your-api.railway.app/api  # Production
```

### Backend Environment Variables
```env
FLASK_ENV=development
SECRET_KEY=your-secret-key
PORT=5000
CORS_ORIGINS=http://localhost:5173,https://your-frontend.vercel.app
MAX_CONCURRENT_DOWNLOADS=5
CLEANUP_INTERVAL=1800
```

## 🎯 API Endpoints

### Video Information
```http
POST /api/video-info
Content-Type: application/json

{
  "url": "https://youtube.com/watch?v=VIDEO_ID"
}
```

### Download Video
```http
POST /api/download
Content-Type: application/json

{
  "url": "https://youtube.com/watch?v=VIDEO_ID",
  "format": "mp4",
  "quality": "720p"
}
```

### Download Progress
```http
GET /api/download/{task_id}/progress
```

### Health Check
```http
GET /api/health
```

## 🔒 Security Features

- **Input Validation**: URL validation and sanitization
- **Rate Limiting**: Prevents abuse and overload
- **CORS Configuration**: Secure cross-origin requests
- **File Security**: Safe file handling and serving
- **Error Handling**: No sensitive information exposure

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.ts` to customize the color palette:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',
        900: '#1e3a8a',
      }
    }
  }
}
```

### Animation Settings
Modify `src/utils/animations.ts` for custom motion settings:

```typescript
export const animations = {
  fadeIn: { duration: 0.6, ease: "easeOut" },
  slideUp: { duration: 0.4, ease: "easeOut" },
  // Add your custom animations
}
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Legal Notice

This tool is for personal use only. Please respect YouTube's Terms of Service and copyright laws. Users are responsible for ensuring they have the right to download content.

## 🙏 Acknowledgments

- [yt-dlp](https://github.com/yt-dlp/yt-dlp) for YouTube downloading capabilities
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [TailwindCSS](https://tailwindcss.com/) for utility-first styling

---

Built with ❤️ using modern web technologies for an extraordinary user experience.