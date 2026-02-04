# 🚀 Quick Start Guide - AI ImageCraft

Get your AI ImageCraft project up and running in minutes!

## ⚡ Prerequisites

Before you begin, make sure you have:
- ✅ Node.js (v14 or higher) installed
- ✅ MongoDB account (free at mongodb.com/atlas)
- ✅ OpenAI API key (platform.openai.com)
- ✅ Cloudinary account (cloudinary.com)
- ✅ Git installed

## 📦 Step 1: Clone & Install

```bash
# Clone the repository
git clone https://github.com/YOJOOO-09/MERN-AI-image-gen.git
cd MERN-AI-image-gen

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

## 🔑 Step 2: Set Up Environment Variables

Create a `.env` file in the `server` folder:

```bash
cd server
touch .env
```

Add these variables (replace with your actual values):

```env
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/ai-imagecraft
OPENAI_API_KEY=sk-your-openai-api-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### How to Get API Keys:

**MongoDB Atlas:**
1. Go to mongodb.com/atlas
2. Create free account
3. Create cluster
4. Click "Connect" → "Connect your application"
5. Copy connection string

**OpenAI:**
1. Go to platform.openai.com
2. Sign up/Login
3. Go to API Keys section
4. Create new secret key
5. Copy the key (starts with sk-)

**Cloudinary:**
1. Go to cloudinary.com
2. Sign up for free
3. Dashboard shows: Cloud Name, API Key, API Secret
4. Copy all three values

## 🏃 Step 3: Run the Application

Open TWO terminal windows:

### Terminal 1 - Backend
```bash
cd server
npm start
```
You should see: "AI ImageCraft Server started on port 8080"

### Terminal 2 - Frontend
```bash
cd client
npm run dev
```
You should see: "Local: http://localhost:5173"

## 🎉 Step 4: Test It Out

1. Open browser to `http://localhost:5173`
2. Click "Create Artwork"
3. Fill in:
   - Your Name
   - Prompt (e.g., "a sunset over mountains")
   - Select category, style, and size
4. Click "Generate"
5. Wait for AI to create image
6. Click "Share with the Community"
7. Go back to home page to see your creation!

## 🐛 Common Issues & Solutions

### Issue: "Server started but can't connect"
**Solution:** 
- Check if port 8080 is free: `lsof -i :8080`
- Kill process if needed: `kill -9 <PID>`

### Issue: "MongoDB connection error"
**Solution:**
- Verify connection string format
- Check network access in MongoDB Atlas (allow IP)
- Ensure username/password are correct

### Issue: "OpenAI API error"
**Solution:**
- Verify API key is correct
- Check OpenAI account has credits
- Ensure no spaces in .env file

### Issue: "Cloudinary upload failed"
**Solution:**
- Double-check all three values (cloud name, key, secret)
- Verify account is active
- Check upload quota

### Issue: "Frontend can't reach backend"
**Solution:**
- Ensure backend is running on port 8080
- Check CORS is enabled (already done)
- Verify API URLs in frontend code

## 📝 Checklist

Before showing to employers:

- [ ] All dependencies installed
- [ ] Environment variables set correctly
- [ ] Backend runs without errors
- [ ] Frontend runs without errors
- [ ] Can generate at least one image
- [ ] Can view images in gallery
- [ ] Like button works
- [ ] Search and filters work
- [ ] Download button works
- [ ] No console errors

## 🎨 Customization (Optional)

### Change Brand Name
1. Edit `client/src/App.jsx` - change "AI ImageCraft"
2. Edit `README.md` - update project name
3. Edit `client/package.json` - update name field
4. Edit `server/package.json` - update name field

### Add More Categories
1. Edit `client/src/page/CreatePost.jsx` - add to `categories` array
2. Edit `client/src/page/Home.jsx` - add to `categories` array
3. No backend changes needed!

### Add More Styles
1. Edit `client/src/page/CreatePost.jsx` - add to `styles` array
2. Edit `server/routes/dalleRoutes.js` - add style enhancement logic

## 🚀 Next Steps

1. **Test Everything**: Try all features
2. **Add Your Info**: Update LICENSE and package.json
3. **Create Screenshots**: For documentation
4. **Prepare for Deployment**: See INSTALLATION.md
5. **Update Resume**: Add this project!

## 📚 Need More Help?

Check these files:
- `INSTALLATION.md` - Detailed installation guide
- `FEATURES.md` - All features explained
- `ARCHITECTURE.md` - System design
- `PROJECT_SHOWCASE.md` - Resume tips
- `CHANGES_SUMMARY.md` - What was changed

## 💡 Pro Tips

1. **Development**: Keep both terminals open to see errors
2. **Testing**: Try different prompts and styles
3. **Debugging**: Check browser console (F12) for frontend errors
4. **Learning**: Read through the code to understand how it works
5. **Customizing**: Start small - change colors, add a category

## ⏱️ Expected Time

- Setup: 15-20 minutes
- First test: 5 minutes
- Learning codebase: 1-2 hours
- Customization: Varies

## 🎯 Success Criteria

You'll know it's working when:
- ✅ Home page loads with "AI ImageCraft Gallery"
- ✅ Stats show (even if zeros)
- ✅ Create page has all form fields
- ✅ Can generate an image (takes 10-30 seconds)
- ✅ Generated image appears in preview
- ✅ Can share image to gallery
- ✅ Image appears in home page grid
- ✅ Can like the image (heart turns red)
- ✅ Can search for images
- ✅ Can filter by category
- ✅ Can download images

## 🆘 Still Stuck?

1. Check all environment variables are set correctly
2. Ensure MongoDB cluster is running
3. Verify OpenAI API key has credits
4. Clear browser cache and try again
5. Restart both servers
6. Check firewall isn't blocking ports

---

**Ready to build?** Start with Step 1 and follow along! 🚀

Good luck with your AI ImageCraft project!
