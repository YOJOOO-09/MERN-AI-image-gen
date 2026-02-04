# AI ImageCraft - Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (React)                           │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────┐    │
│  │     Home     │  │  CreatePost  │  │   Components       │    │
│  │   (Gallery)  │  │  (Generate)  │  │  - Card            │    │
│  │              │  │              │  │  - FormField       │    │
│  │  - Search    │  │  - Prompt    │  │  - Loader          │    │
│  │  - Filter    │  │  - Category  │  │  - Stats           │    │
│  │  - Sort      │  │  - Style     │  │                    │    │
│  │  - Stats     │  │  - Size      │  │  Context:          │    │
│  │              │  │  - Tags      │  │  - ThemeContext    │    │
│  └──────┬───────┘  └──────┬───────┘  └────────────────────┘    │
│         │                 │                                       │
│         └─────────┬───────┘                                      │
│                   │ HTTP/HTTPS                                   │
└───────────────────┼──────────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SERVER (Express.js)                         │
│                                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                    API Routes                           │    │
│  │                                                         │    │
│  │  /api/v1/post                                          │    │
│  │  ├─ GET /              (Get all posts with filters)    │    │
│  │  ├─ POST /             (Create new post)               │    │
│  │  ├─ POST /:id/like     (Like/unlike post)             │    │
│  │  ├─ POST /:id/comment  (Add comment)                  │    │
│  │  └─ GET /user/:name    (Get user posts)               │    │
│  │                                                         │    │
│  │  /api/v1/dalle                                         │    │
│  │  └─ POST /             (Generate AI image)             │    │
│  │                                                         │    │
│  └────────────┬───────────────────────┬───────────────────┘    │
│               │                       │                          │
└───────────────┼───────────────────────┼──────────────────────────┘
                │                       │
                │                       │
                ▼                       ▼
    ┌───────────────────┐   ┌──────────────────┐
    │   OpenAI API      │   │   Cloudinary     │
    │   (DALL-E)        │   │   (Image CDN)    │
    │                   │   │                  │
    │  - Generate       │   │  - Upload        │
    │  - 3 sizes        │   │  - Store         │
    │  - Style enhance  │   │  - Serve         │
    └───────────────────┘   └──────────────────┘
                │
                ▼
    ┌───────────────────────────────────────┐
    │        MongoDB Atlas                  │
    │                                       │
    │  Collections:                        │
    │  ┌────────────────────────────────┐  │
    │  │ posts                          │  │
    │  │ - name, prompt, photo          │  │
    │  │ - category, tags               │  │
    │  │ - likes, likedBy               │  │
    │  │ - imageSize, style             │  │
    │  │ - comments[]                   │  │
    │  │ - createdAt                    │  │
    │  └────────────────────────────────┘  │
    │                                       │
    │  ┌────────────────────────────────┐  │
    │  │ users (ready for auth)         │  │
    │  │ - username, email, password    │  │
    │  │ - avatar                       │  │
    │  │ - favorites[]                  │  │
    │  │ - createdAt                    │  │
    │  └────────────────────────────────┘  │
    └───────────────────────────────────────┘
```

## Data Flow

### 1. Image Generation Flow
```
User enters prompt
     ↓
Selects: Category, Style, Size, Tags
     ↓
Frontend → POST /api/v1/dalle
     ↓
Backend enhances prompt based on style
     ↓
OpenAI generates image (base64)
     ↓
Frontend displays preview
     ↓
User clicks "Share"
     ↓
Frontend → POST /api/v1/post
     ↓
Backend uploads to Cloudinary
     ↓
Backend saves to MongoDB
     ↓
Redirect to Gallery
```

### 2. Gallery Viewing Flow
```
User visits Home
     ↓
Frontend → GET /api/v1/post?category=X&sortBy=Y
     ↓
Backend queries MongoDB with filters
     ↓
Backend returns sorted posts
     ↓
Frontend displays in grid with Stats
     ↓
User can:
  - Search (client-side filtering)
  - Filter by category
  - Sort by recent/popular
  - Like posts → POST /:id/like
  - Download images
```

### 3. Like System Flow
```
User clicks heart icon
     ↓
Frontend → POST /api/v1/post/:id/like
     ↓
Backend checks if user already liked
     ↓
If yes: Remove like, decrease count
If no: Add like, increase count
     ↓
Backend updates MongoDB
     ↓
Backend returns updated post
     ↓
Frontend updates UI (counter + icon color)
```

## Component Hierarchy

```
App
├── BrowserRouter
│   ├── Header
│   │   ├── Logo + Brand Name
│   │   └── Create Button
│   │
│   └── Routes
│       ├── Home
│       │   ├── Stats Component
│       │   │   ├── Total Posts Card
│       │   │   ├── Total Likes Card
│       │   │   └── Categories Card
│       │   │
│       │   ├── Search Field
│       │   │
│       │   ├── Filters
│       │   │   ├── Category Dropdown
│       │   │   └── Sort Dropdown
│       │   │
│       │   └── Gallery Grid
│       │       └── Card (for each post)
│       │           ├── Image
│       │           ├── Hover Overlay
│       │           │   ├── Prompt
│       │           │   ├── Category Badge
│       │           │   ├── Tags
│       │           │   ├── User Info
│       │           │   ├── Like Button
│       │           │   └── Download Button
│       │
│       └── CreatePost
│           ├── Form
│           │   ├── Name Field
│           │   ├── Prompt Field
│           │   ├── Category Dropdown
│           │   ├── Style Dropdown
│           │   ├── Size Dropdown
│           │   ├── Tags Field
│           │   ├── Preview Area
│           │   ├── Generate Button
│           │   └── Share Button
```

## Database Relationships

```
┌─────────────────────────────────────────┐
│              Post Document              │
├─────────────────────────────────────────┤
│ _id: ObjectId                           │
│ name: String                            │
│ prompt: String                          │
│ photo: String (Cloudinary URL)          │
│ category: String                        │
│ tags: [String]                          │
│ likes: Number                           │
│ likedBy: [String]   ← username array    │
│ imageSize: String                       │
│ style: String                           │
│ comments: [{                            │
│   author: String,                       │
│   text: String,                         │
│   createdAt: Date                       │
│ }]                                      │
│ createdAt: Date                         │
└─────────────────────────────────────────┘
         ↑
         │ (future: reference)
         │
┌─────────────────────────────────────────┐
│             User Document               │
│           (Auth System Ready)           │
├─────────────────────────────────────────┤
│ _id: ObjectId                           │
│ username: String (unique)               │
│ email: String (unique)                  │
│ password: String (hashed)               │
│ avatar: String                          │
│ favorites: [ObjectId] → ref: Post       │
│ createdAt: Date                         │
└─────────────────────────────────────────┘
```

## API Endpoints Summary

| Method | Endpoint | Purpose | Request Body | Query Params |
|--------|----------|---------|--------------|--------------|
| GET | /api/v1/post | Get all posts | - | category, sortBy |
| POST | /api/v1/post | Create post | name, prompt, photo, category, tags, size, style | - |
| POST | /api/v1/post/:id/like | Like/unlike | username | - |
| POST | /api/v1/post/:id/comment | Add comment | author, text | - |
| GET | /api/v1/post/user/:username | User's posts | - | - |
| POST | /api/v1/dalle | Generate image | prompt, size, style | - |

## Technology Stack Details

```
Frontend Stack:
├── React 18 (Core framework)
├── React Router DOM (Navigation)
├── Tailwind CSS (Styling)
├── Vite (Build tool)
└── File Saver (Download utility)

Backend Stack:
├── Node.js (Runtime)
├── Express.js (Web framework)
├── Mongoose (MongoDB ODM)
├── CORS (Cross-origin)
└── Dotenv (Environment vars)

Third-Party Services:
├── OpenAI API (AI generation)
├── Cloudinary (Image hosting)
└── MongoDB Atlas (Database)

Development Tools:
├── ESLint (Code quality)
├── Nodemon (Auto-restart)
└── PostCSS (CSS processing)
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Production                        │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Frontend (Vercel/Netlify)                         │
│  https://your-app.vercel.app                        │
│         │                                            │
│         ↓ HTTPS                                      │
│  Backend (Render/Railway)                           │
│  https://your-api.onrender.com                      │
│         │                                            │
│         ├─→ MongoDB Atlas (Cloud)                   │
│         ├─→ OpenAI API                              │
│         └─→ Cloudinary                              │
│                                                      │
└─────────────────────────────────────────────────────┘
```

This architecture demonstrates:
- ✅ Clean separation of concerns
- ✅ Scalable design patterns
- ✅ Modern web development practices
- ✅ Cloud-first approach
- ✅ RESTful API design
- ✅ Component-based frontend
- ✅ Document database modeling
