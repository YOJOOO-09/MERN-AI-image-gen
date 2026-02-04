import express from 'express';
import * as dotenv from 'dotenv';
import { Configuration, OpenAIApi } from 'openai';

dotenv.config();

const router = express.Router();

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

router.route('/').get((req, res) => {
  res.status(200).json({ message: 'Hello from AI ImageCraft!' });
});

router.route('/').post(async (req, res) => {
  try {
    const { prompt, size = '1024x1024', style = 'default' } = req.body;

    // Enhance prompt based on style
    let enhancedPrompt = prompt;
    
    if (style === 'artistic') {
      enhancedPrompt = `${prompt}, artistic style, oil painting, masterpiece`;
    } else if (style === 'realistic') {
      enhancedPrompt = `${prompt}, photorealistic, highly detailed, 8k quality`;
    } else if (style === 'digital') {
      enhancedPrompt = `${prompt}, digital art, concept art, trending on artstation`;
    } else if (style === 'anime') {
      enhancedPrompt = `${prompt}, anime style, manga art, vibrant colors`;
    } else if (style === 'cyberpunk') {
      enhancedPrompt = `${prompt}, cyberpunk style, neon lights, futuristic`;
    }

    const aiResponse = await openai.createImage({
      prompt: enhancedPrompt,
      n: 1,
      size: size,
      response_format: 'b64_json',
    });

    const image = aiResponse.data.data[0].b64_json;
    res.status(200).json({ photo: image });
  } catch (error) {
    console.error(error);
    res.status(500).send(error?.response?.data?.error?.message || 'Something went wrong');
  }
});

export default router;
