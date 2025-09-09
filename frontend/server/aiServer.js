import express from 'express';
import { GoogleGenAI } from '@google/genai';
import cors from 'cors';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a 
recipe they could make with some or all of those ingredients. You don't need to use every 
ingredient they mention in your recipe. The recipe can include additional ingredients they
 didn't mention, but try not to include too many extra ingredients. Format your response 
 in markdown to make it easier to render to a web page. Also, no need to have subcategories
 under the ingredients and procedure. Just list the ingredients and steps. I want the title
 of the recipe to be ### while the ingredients and procedure heading has no #, just a normal paragraph.
 The ingredients should be a markup for <ul> while procedure should be markup for <ol>. Lastly, separate the 
`

console.log(process.env.GOOGLE_API_KEY)

const gemini = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY
});


app.post('/recipe', async (req, res) => {
  const { ingredients, procedure } = req.body;
  const ingredientsString = ingredients.join(", ");
  const procedureString = procedure.join(", ")
  const prompt = `SYSTEM: ${SYSTEM_PROMPT}\nUSER: I have ${ingredientsString} and I want these/this process ${procedureString}. Please give me a recipe you'd recommend I make!`;

  try {
    const msg = await gemini.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      maxOutputTokens: 1024,
    });

    const candidate = msg.candidates?.[0];
    const recipeText = candidate?.content?.parts
      ?.map(part => part.text)
      .join('\n')
      .trim();

    if (!recipeText) {
      console.error('No recipe text found in candidate:', candidate);
      return res.status(500).json({ error: 'No recipe text found' });
    }

    res.json({ recipe: recipeText });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => console.log('Server running on port 3001'));
