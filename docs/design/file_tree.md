# YouTube Video Downloader - Project File Structure

## Complete Project Structure

```
youtube-video-downloader/
├── README.md
├── .gitignore
├── .env.example
├── docker-compose.yml
├── 
├── frontend/                           # React Frontend Application
│   ├── public/
│   │   ├── index.html                  # Main HTML template
│   │   ├── manifest.json               # PWA manifest
│   │   ├── favicon.ico                 # App favicon
│   │   ├── robots.txt                  # SEO robots file
│   │   └── icons/                      # App icons for PWA
│   │       ├── icon-192x192.png
│   │       └── icon-512x512.png
│   │
│   ├── src/
│   │   ├── components/                 # Reusable UI Components
│   │   │   ├── ui/                     # Basic UI primitives
│   │   │   │   ├── Button.tsx          # Custom button component
│   │   │   │   ├── Input.tsx           # Input field component
│   │   │   │   ├── Card.tsx            # Card container component
│   │   │   │   ├── Modal.tsx           # Modal dialog component
│   │   │   │   ├── Dropdown.tsx        # Dropdown menu component
│   │   │   │   ├── Progress.tsx        # Progress bar component
│   │   │   │   ├── Toast.tsx           # Toast notification component
│   │   │   │   ├── Skeleton.tsx        # Loading skeleton component
│   │   │   │   └── index.ts            # UI components barrel export
│   │   │   │
│   │   │   ├── layout/                 # Layout components
│   │   │   │   ├── Header.tsx          # App header with navigation
│   │   │   │   ├── Footer.tsx          # App footer
│   │   │   │   ├── Layout.tsx          # Main layout wrapper
│   │   │   │   ├── Sidebar.tsx         # Sidebar navigation
│   │   │   │   └── index.ts            # Layout components export
│   │   │   │
│   │   │   ├── features/               # Feature-specific components
│   │   │   │   ├── hero/
│   │   │   │   │   ├── HeroSection.tsx         # Main hero section
│   │   │   │   │   ├── UrlInput.tsx            # URL input field
│   │   │   │   │   ├── ParticleBackground.tsx  # Animated background
│   │   │   │   │   └── index.ts
│   │   │   │   │
│   │   │   │   ├── video/
│   │   │   │   │   ├── VideoPreviewCard.tsx    # Video info display
│   │   │   │   │   ├── VideoThumbnail.tsx      # Thumbnail component
│   │   │   │   │   ├── VideoMetadata.tsx       # Video details
│   │   │   │   │   └── index.ts
│   │   │   │   │
│   │   │   │   ├── download/
│   │   │   │   │   ├── DownloadOptions.tsx     # Format/quality selection
│   │   │   │   │   ├── FormatSelector.tsx      # Format dropdown
│   │   │   │   │   ├── QualitySelector.tsx     # Quality dropdown
│   │   │   │   │   ├── ProgressTracker.tsx     # Download progress
│   │   │   │   │   ├── DownloadButton.tsx      # Main download CTA
│   │   │   │   │   └── index.ts
│   │   │   │   │
│   │   │   │   ├── playlist/
│   │   │   │   │   ├── PlaylistManager.tsx     # Playlist interface
│   │   │   │   │   ├── PlaylistPreview.tsx     # Playlist overview
│   │   │   │   │   ├── VideoGrid.tsx           # Video grid layout
│   │   │   │   │   ├── VideoCard.tsx           # Individual video card
│   │   │   │   │   ├── BatchDownload.tsx       # Batch operations
│   │   │   │   │   └── index.ts
│   │   │   │   │
│   │   │   │   ├── history/
│   │   │   │   │   ├── DownloadHistory.tsx     # History management
│   │   │   │   │   ├── HistoryItem.tsx         # Individual history entry
│   │   │   │   │   ├── HistoryFilters.tsx      # Search/filter controls
│   │   │   │   │   ├── HistoryStats.tsx        # Usage statistics
│   │   │   │   │   └── index.ts
│   │   │   │   │
│   │   │   │   └── settings/
│   │   │   │       ├── SettingsPanel.tsx       # Settings interface
│   │   │   │       ├── ThemeToggle.tsx         # Theme switcher
│   │   │   │       ├── PreferencesForm.tsx     # User preferences
│   │   │   │       ├── HelpModal.tsx           # Help/FAQ modal
│   │   │   │       └── index.ts
│   │   │   │
│   │   │   └── animations/             # Animation components
│   │   │       ├── FadeIn.tsx          # Fade in animation
│   │   │       ├── SlideIn.tsx         # Slide in animation
│   │   │       ├── ScaleIn.tsx         # Scale in animation
│   │   │       ├── Stagger.tsx         # Staggered animations
│   │   │       ├── LoadingSpinner.tsx  # Loading animations
│   │   │       └── index.ts
│   │   │
│   │   ├── hooks/                      # Custom React hooks
│   │   │   ├── useDownload.ts          # Download management hook
│   │   │   ├── useVideoInfo.ts         # Video information hook
│   │   │   ├── usePlaylist.ts          # Playlist processing hook
│   │   │   ├── useTheme.ts             # Theme management hook
│   │   │   ├── useLocalStorage.ts      # LocalStorage hook
│   │   │   ├── useApi.ts               # API communication hook
│   │   │   ├── useProgress.ts          # Progress tracking hook
│   │   │   ├── useDebounce.ts          # Debounce utility hook
│   │   │   ├── useMediaQuery.ts        # Responsive design hook
│   │   │   └── index.ts                # Hooks barrel export
│   │   │
│   │   ├── services/                   # External service integrations
│   │   │   ├── api/
│   │   │   │   ├── client.ts           # HTTP client configuration
│   │   │   │   ├── endpoints.ts        # API endpoint definitions
│   │   │   │   ├── video.ts            # Video-related API calls
│   │   │   │   ├── download.ts         # Download API calls
│   │   │   │   ├── playlist.ts         # Playlist API calls
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── storage/
│   │   │   │   ├── localStorage.ts     # LocalStorage utilities
│   │   │   │   ├── sessionStorage.ts   # SessionStorage utilities
│   │   │   │   ├── indexedDB.ts        # IndexedDB for large data
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   └── validation/
│   │   │       ├── urlValidator.ts     # URL validation logic
│   │   │       ├── formValidator.ts    # Form validation schemas
│   │   │       ├── fileValidator.ts    # File validation utilities
│   │   │       └── index.ts
│   │   │
│   │   ├── store/                      # State management
│   │   │   ├── slices/
│   │   │   │   ├── downloadSlice.ts    # Download state slice
│   │   │   │   ├── videoSlice.ts       # Video info state slice
│   │   │   │   ├── playlistSlice.ts    # Playlist state slice
│   │   │   │   ├── historySlice.ts     # History state slice
│   │   │   │   ├── themeSlice.ts       # Theme state slice
│   │   │   │   └── uiSlice.ts          # UI state slice
│   │   │   │
│   │   │   ├── store.ts                # Main store configuration
│   │   │   ├── middleware.ts           # Store middleware
│   │   │   ├── persistConfig.ts        # Persistence configuration
│   │   │   └── index.ts
│   │   │
│   │   ├── types/                      # TypeScript type definitions
│   │   │   ├── api.ts                  # API response types
│   │   │   ├── video.ts                # Video-related types
│   │   │   ├── download.ts             # Download-related types
│   │   │   ├── playlist.ts             # Playlist types
│   │   │   ├── history.ts              # History types
│   │   │   ├── theme.ts                # Theme types
│   │   │   ├── ui.ts                   # UI component types
│   │   │   └── index.ts                # Types barrel export
│   │   │
│   │   ├── utils/                      # Utility functions
│   │   │   ├── constants.ts            # App constants
│   │   │   ├── helpers.ts              # General helper functions
│   │   │   ├── formatters.ts           # Data formatting utilities
│   │   │   ├── validators.ts           # Validation utilities
│   │   │   ├── animations.ts           # Animation utilities
│   │   │   ├── storage.ts              # Storage utilities
│   │   │   ├── error.ts                # Error handling utilities
│   │   │   └── index.ts
│   │   │
│   │   ├── styles/                     # Global styles
│   │   │   ├── globals.css             # Global CSS styles
│   │   │   ├── animations.css          # Animation keyframes
│   │   │   ├── components.css          # Component-specific styles
│   │   │   └── themes.css              # Theme variables
│   │   │
│   │   ├── assets/                     # Static assets
│   │   │   ├── images/
│   │   │   │   ├── logo.svg            # App logo
│   │   │   │   ├── hero-bg.jpg         # Hero background
│   │   │   │   └── placeholders/       # Placeholder images
│   │   │   │
│   │   │   ├── icons/
│   │   │   │   ├── download.svg        # Download icon
│   │   │   │   ├── play.svg            # Play icon
│   │   │   │   └── theme.svg           # Theme toggle icon
│   │   │   │
│   │   │   └── fonts/                  # Custom fonts (if any)
│   │   │
│   │   ├── pages/                      # Page components (if using routing)
│   │   │   ├── Home.tsx                # Home page
│   │   │   ├── Download.tsx            # Download page
│   │   │   ├── History.tsx             # History page
│   │   │   ├── Settings.tsx            # Settings page
│   │   │   └── NotFound.tsx            # 404 page
│   │   │
│   │   ├── App.tsx                     # Main App component
│   │   ├── main.tsx                    # App entry point
│   │   ├── vite-env.d.ts              # Vite environment types
│   │   └── setupTests.ts               # Test setup configuration
│   │
│   ├── tests/                          # Frontend tests
│   │   ├── components/
│   │   │   ├── HeroSection.test.tsx
│   │   │   ├── VideoPreviewCard.test.tsx
│   │   │   └── DownloadOptions.test.tsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useDownload.test.ts
│   │   │   └── useTheme.test.ts
│   │   │
│   │   ├── services/
│   │   │   ├── api.test.ts
│   │   │   └── validation.test.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── helpers.test.ts
│   │   │   └── formatters.test.ts
│   │   │
│   │   └── __mocks__/                  # Test mocks
│   │       ├── api.ts
│   │       └── localStorage.ts
│   │
│   ├── package.json                    # Frontend dependencies
│   ├── package-lock.json
│   ├── tsconfig.json                   # TypeScript configuration
│   ├── tsconfig.node.json
│   ├── vite.config.ts                  # Vite build configuration
│   ├── tailwind.config.js              # TailwindCSS configuration
│   ├── postcss.config.js               # PostCSS configuration
│   ├── .eslintrc.json                  # ESLint configuration
│   ├── .prettierrc                     # Prettier configuration
│   ├── vitest.config.ts                # Vitest test configuration
│   └── vercel.json                     # Vercel deployment config
│
├── backend/                            # FastAPI Backend Application
│   ├── app/
│   │   ├── api/                        # API routes
│   │   │   ├── endpoints/
│   │   │   │   ├── video.py            # Video information endpoints
│   │   │   │   ├── download.py         # Download endpoints
│   │   │   │   ├── playlist.py         # Playlist endpoints
│   │   │   │   ├── health.py           # Health check endpoints
│   │   │   │   └── __init__.py
│   │   │   │
│   │   │   ├── deps.py                 # API dependencies
│   │   │   ├── router.py               # Main API router
│   │   │   └── __init__.py
│   │   │
│   │   ├── core/                       # Core application logic
│   │   │   ├── config.py               # App configuration
│   │   │   ├── security.py             # Security utilities
│   │   │   ├── logging.py              # Logging configuration
│   │   │   ├── middleware.py           # Custom middleware
│   │   │   ├── exceptions.py           # Custom exceptions
│   │   │   └── __init__.py
│   │   │
│   │   ├── models/                     # Pydantic models
│   │   │   ├── video.py                # Video data models
│   │   │   ├── download.py             # Download request/response models
│   │   │   ├── playlist.py             # Playlist models
│   │   │   ├── response.py             # API response models
│   │   │   ├── error.py                # Error response models
│   │   │   └── __init__.py
│   │   │
│   │   ├── services/                   # Business logic services
│   │   │   ├── video_processor.py      # Video processing service
│   │   │   ├── file_manager.py         # File management service
│   │   │   ├── playlist_processor.py   # Playlist processing service
│   │   │   ├── download_manager.py     # Download management service
│   │   │   ├── cache_service.py        # Caching service
│   │   │   └── __init__.py
│   │   │
│   │   ├── utils/                      # Utility functions
│   │   │   ├── validators.py           # Input validation utilities
│   │   │   ├── helpers.py              # General helper functions
│   │   │   ├── formatters.py           # Data formatting utilities
│   │   │   ├── file_utils.py           # File operation utilities
│   │   │   ├── url_utils.py            # URL processing utilities
│   │   │   └── __init__.py
│   │   │
│   │   ├── workers/                    # Background task workers
│   │   │   ├── download_worker.py      # Download processing worker
│   │   │   ├── cleanup_worker.py       # File cleanup worker
│   │   │   ├── scheduler.py            # Task scheduling
│   │   │   └── __init__.py
│   │   │
│   │   ├── main.py                     # FastAPI application entry
│   │   └── __init__.py
│   │
│   ├── tests/                          # Backend tests
│   │   ├── api/
│   │   │   ├── test_video.py           # Video API tests
│   │   │   ├── test_download.py        # Download API tests
│   │   │   └── test_playlist.py        # Playlist API tests
│   │   │
│   │   ├── services/
│   │   │   ├── test_video_processor.py
│   │   │   ├── test_file_manager.py
│   │   │   └── test_download_manager.py
│   │   │
│   │   ├── utils/
│   │   │   ├── test_validators.py
│   │   │   └── test_helpers.py
│   │   │
│   │   ├── conftest.py                 # Pytest configuration
│   │   └── __init__.py
│   │
│   ├── alembic/                        # Database migrations (if needed)
│   │   ├── versions/
│   │   ├── env.py
│   │   ├── script.py.mako
│   │   └── alembic.ini
│   │
│   ├── scripts/                        # Utility scripts
│   │   ├── start.sh                    # Development start script
│   │   ├── deploy.sh                   # Deployment script
│   │   ├── cleanup.py                  # Manual cleanup script
│   │   └── health_check.py             # Health check script
│   │
│   ├── requirements/                   # Python dependencies
│   │   ├── base.txt                    # Base requirements
│   │   ├── dev.txt                     # Development requirements
│   │   ├── prod.txt                    # Production requirements
│   │   └── test.txt                    # Testing requirements
│   │
│   ├── requirements.txt                # Main requirements file
│   ├── Dockerfile                      # Docker container config
│   ├── .dockerignore                   # Docker ignore file
│   ├── pyproject.toml                  # Python project configuration
│   ├── pytest.ini                     # Pytest configuration
│   ├── .env.example                    # Environment variables example
│   └── railway.toml                    # Railway deployment config
│
├── docs/                               # Project documentation
│   ├── api/
│   │   ├── endpoints.md                # API endpoint documentation
│   │   ├── authentication.md           # Authentication guide
│   │   └── examples.md                 # API usage examples
│   │
│   ├── deployment/
│   │   ├── vercel.md                   # Vercel deployment guide
│   │   ├── railway.md                  # Railway deployment guide
│   │   ├── render.md                   # Render deployment guide
│   │   └── docker.md                   # Docker deployment guide
│   │
│   ├── development/
│   │   ├── setup.md                    # Development setup guide
│   │   ├── contributing.md             # Contribution guidelines
│   │   ├── testing.md                  # Testing guidelines
│   │   └── architecture.md             # Architecture overview
│   │
│   ├── prd/
│   │   └── youtube_downloader_prd.md   # Product Requirements Document
│   │
│   ├── design/
│   │   ├── system_architecture.md      # System architecture design
│   │   ├── architect.plantuml          # Architecture diagram
│   │   ├── class_diagram.plantuml      # Class diagram
│   │   ├── sequence_diagram.plantuml   # Sequence diagram
│   │   ├── ui_navigation.plantuml      # UI navigation flow
│   │   └── file_tree.md                # Project structure
│   │
│   └── user/
│       ├── user_guide.md               # User guide
│       ├── faq.md                      # Frequently asked questions
│       └── troubleshooting.md          # Troubleshooting guide
│
├── .github/                            # GitHub configuration
│   ├── workflows/
│   │   ├── ci.yml                      # Continuous integration
│   │   ├── deploy-frontend.yml         # Frontend deployment
│   │   ├── deploy-backend.yml          # Backend deployment
│   │   └── test.yml                    # Automated testing
│   │
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md               # Bug report template
│   │   └── feature_request.md          # Feature request template
│   │
│   ├── PULL_REQUEST_TEMPLATE.md        # PR template
│   └── CODEOWNERS                      # Code ownership
│
├── scripts/                            # Project-wide scripts
│   ├── setup.sh                        # Initial project setup
│   ├── dev.sh                          # Development environment
│   ├── build.sh                        # Build script
│   ├── deploy.sh                       # Deployment script
│   └── cleanup.sh                      # Cleanup script
│
├── .gitignore                          # Git ignore rules
├── .env.example                        # Environment variables template
├── docker-compose.yml                  # Docker Compose configuration
├── docker-compose.dev.yml              # Development Docker Compose
├── LICENSE                             # Project license
└── README.md                           # Project overview and setup
```

## Key File Descriptions

### Frontend Key Files

- **`src/App.tsx`**: Main application component with routing and global providers
- **`src/components/features/hero/HeroSection.tsx`**: Primary landing section with URL input
- **`src/components/features/video/VideoPreviewCard.tsx`**: Video information display with glassmorphism design
- **`src/components/features/download/DownloadOptions.tsx`**: Format and quality selection interface
- **`src/hooks/useDownload.ts`**: Custom hook managing download state and progress
- **`src/services/api/client.ts`**: Axios-based HTTP client with interceptors
- **`src/store/store.ts`**: Zustand store configuration for global state
- **`tailwind.config.js`**: TailwindCSS configuration with custom themes and animations

### Backend Key Files

- **`app/main.py`**: FastAPI application initialization and configuration
- **`app/api/endpoints/video.py`**: Video information extraction endpoints
- **`app/api/endpoints/download.py`**: Video download processing endpoints
- **`app/services/video_processor.py`**: Core yt-dlp integration service
- **`app/services/file_manager.py`**: File storage and cleanup management
- **`app/core/config.py`**: Application configuration and environment variables
- **`requirements.txt`**: Python dependencies for production deployment

### Configuration Files

- **`vercel.json`**: Vercel deployment configuration with headers and redirects
- **`railway.toml`**: Railway deployment configuration for backend
- **`docker-compose.yml`**: Local development environment setup
- **`vite.config.ts`**: Vite build tool configuration with plugins
- **`tsconfig.json`**: TypeScript compiler configuration

### Documentation Files

- **`docs/design/system_architecture.md`**: Complete system architecture documentation
- **`docs/prd/youtube_downloader_prd.md`**: Product requirements document
- **`docs/api/endpoints.md`**: API documentation with examples
- **`README.md`**: Project setup and development instructions

## Development Workflow

1. **Setup**: Run `scripts/setup.sh` to initialize the development environment
2. **Development**: Use `scripts/dev.sh` to start both frontend and backend in development mode
3. **Testing**: Execute tests with `npm test` (frontend) and `pytest` (backend)
4. **Building**: Run `scripts/build.sh` to create production builds
5. **Deployment**: Use `scripts/deploy.sh` for automated deployment to Vercel and Railway

This file structure provides a scalable, maintainable foundation for the YouTube Video Downloader project with clear separation of concerns and comprehensive organization.