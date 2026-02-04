import express from 'express';
import * as dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';

import Post from '../mongodb/models/post.js';

dotenv.config();

const router = express.Router();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Get all posts with optional filters
router.route('/').get(async (req, res) => {
  try {
    const { category, sortBy } = req.query;
    let query = {};
    
    if (category && category !== 'all') {
      query.category = category;
    }

    let posts = await Post.find(query);
    
    // Sort posts
    if (sortBy === 'popular') {
      posts = posts.sort((a, b) => b.likes - a.likes);
    } else if (sortBy === 'recent') {
      posts = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    
    res.status(200).json({ success: true, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Fetching posts failed, please try again' });
  }
});

// Create a new post
router.route('/').post(async (req, res) => {
  try {
    const { name, prompt, photo, category, tags, imageSize, style } = req.body;
    const photoUrl = await cloudinary.uploader.upload(photo);

    const newPost = await Post.create({
      name,
      prompt,
      photo: photoUrl.url,
      category: category || 'general',
      tags: tags || [],
      imageSize: imageSize || '1024x1024',
      style: style || 'default'
    });

    res.status(200).json({ success: true, data: newPost });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Unable to create a post, please try again' });
  }
});

// Like a post
router.route('/:id/like').post(async (req, res) => {
  try {
    const { id } = req.params;
    const { username } = req.body;

    const post = await Post.findById(id);
    
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Check if user already liked
    const alreadyLiked = post.likedBy.includes(username);
    
    if (alreadyLiked) {
      // Unlike
      post.likes -= 1;
      post.likedBy = post.likedBy.filter(user => user !== username);
    } else {
      // Like
      post.likes += 1;
      post.likedBy.push(username);
    }

    await post.save();
    res.status(200).json({ success: true, data: post });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Unable to like post' });
  }
});

// Add comment to post
router.route('/:id/comment').post(async (req, res) => {
  try {
    const { id } = req.params;
    const { author, text } = req.body;

    const post = await Post.findById(id);
    
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    post.comments.push({ author, text });
    await post.save();

    res.status(200).json({ success: true, data: post });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Unable to add comment' });
  }
});

// Get posts by user
router.route('/user/:username').get(async (req, res) => {
  try {
    const { username } = req.params;
    const posts = await Post.find({ name: username }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Unable to fetch user posts' });
  }
});

export default router;
