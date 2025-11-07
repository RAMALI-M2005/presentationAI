import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true
});

export const askOpenRouter = async (prompt: string,content:string,temperature:number,max_tokens:number
) => {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-oss-20b:free", // free model on OpenRouter
      messages: [
        { role: "system", content: content },
        { role: "user", content: prompt },
      ],
      temperature: temperature,
      max_tokens: max_tokens,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("OpenRouter error:", error);
    return "Error: failed to fetch response from OpenRouter.";
  }
};


// 👇 define the exact union type OpenAI expects
type ImageSize =
  | "256x256"
  | "512x512"
  | "1024x1024"
  | "1024x1536"
  | "1536x1024"
  | "1792x1024"
  | "1024x1792"
  | "auto";


// 🎨 Image generation function
export const createImagesOpenRouter = async (
  prompt: string,
  model: string = "stabilityai/sdxl", // or "black-forest-labs/flux-schnell" etc.
  size: ImageSize = "1024x1024"
): Promise<string | null> => {
  try {
    const response = await client.images.generate({
      model,
      prompt,
      n:1,
      size,
    });

    // Most models return a Base64 image or a URL
    const image = response.data?.[0];
    if (image?.url) return image.url;
    if (image?.b64_json) return `data:image/png;base64,${image.b64_json}`;

    return null;
  } catch (error) {
    console.error("OpenRouter (image) error:", error);
    return null;
  }
};