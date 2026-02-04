# AI ImageCraft - Installation Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- OpenAI API Key
- Cloudinary Account

## Environment Setup

### Backend (.env in server folder)
```
MONGODB_URL=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## Installation Steps

### 1. Clone the repository
```bash
git clone https://github.com/YOJOOO-09/MERN-AI-image-gen.git
cd MERN-AI-image-gen
```

### 2. Install Server Dependencies
```bash
cd server
npm install
```

### 3. Install Client Dependencies
```bash
cd ../client
npm install
```

### 4. Configure Environment Variables
Create a `.env` file in the server directory with your credentials

### 5. Run the Application

#### Start the Backend
```bash
cd server
npm start
```

#### Start the Frontend (in a new terminal)
```bash
cd client
npm run dev
```

The application should now be running at:
- Frontend: http://localhost:5173
- Backend: http://localhost:8080

## Features Implemented

### Core Features
- ✅ AI Image Generation with DALL-E
- ✅ Community Image Gallery
- ✅ Image Download Functionality

### Advanced Features
- ✅ Multiple Image Sizes (256x256, 512x512, 1024x1024)
- ✅ Art Style Presets (Artistic, Realistic, Digital, Anime, Cyberpunk)
- ✅ Category System (8 categories)
- ✅ Tag-based Organization
- ✅ Like/Unlike System
- ✅ Advanced Search & Filtering
- ✅ Sort by Recent/Popular
- ✅ Statistics Dashboard
- ✅ Enhanced UI/UX

## Project Structure
```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── page/          # Page components
│   │   ├── assets/        # Images and icons
│   │   ├── context/       # React context
│   │   └── utils/         # Utility functions
│   └── package.json
│
├── server/                # Node.js backend
│   ├── mongodb/
│   │   ├── models/       # Database models
│   │   └── connect.js    # DB connection
│   ├── routes/           # API routes
│   └── index.js          # Server entry point
│
└── README.md
```

## Technologies Used

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- File Saver
- Vite

### Backend
- Node.js & Express
- MongoDB & Mongoose
- OpenAI API
- Cloudinary
- CORS

## API Endpoints

### Posts
- `GET /api/v1/post` - Get all posts (with filters)
- `POST /api/v1/post` - Create new post
- `POST /api/v1/post/:id/like` - Like/unlike post
- `POST /api/v1/post/:id/comment` - Add comment
- `GET /api/v1/post/user/:username` - Get user posts

### AI Generation
- `POST /api/v1/dalle` - Generate AI image

## Customization Tips

1. **Add Your Branding**: Update logo and colors in the client
2. **Extend Categories**: Add more categories in both frontend and backend
3. **Add Authentication**: Implement JWT-based auth for user management
4. **Image Moderation**: Add content filtering before posting
5. **Analytics**: Track user engagement and popular styles

## Troubleshooting

### Common Issues
1. **CORS Error**: Ensure backend URL is correct in frontend
2. **MongoDB Connection**: Check your connection string
3. **OpenAI API**: Verify API key and quota
4. **Cloudinary Upload**: Check credentials and limits

## Contributing
This is a portfolio project. Feel free to fork and customize for your own use.

## License
MIT License - Free to use for educational and portfolio purposes.
