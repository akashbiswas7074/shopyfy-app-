import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export interface ContentGenerationOptions {
  productName?: string;
  category?: string;
  features?: string[];
  targetAudience?: string;
  tone?: 'professional' | 'casual' | 'friendly' | 'technical';
}

export const generateProductDescription = async (options: ContentGenerationOptions): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `
      Generate a compelling product description for an e-commerce website.
      
      Product Name: ${options.productName || 'Product'}
      Category: ${options.category || 'General'}
      Features: ${options.features?.join(', ') || 'Not specified'}
      Target Audience: ${options.targetAudience || 'General consumers'}
      Tone: ${options.tone || 'professional'}
      
      Requirements:
      - 150-300 words
      - SEO optimized
      - Include key benefits
      - Use persuasive language
      - Include call-to-action
      - Highlight unique selling points
      
      Format the response as a single paragraph without any additional text or explanations.
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating product description:', error);
    throw error;
  }
};

export const generateProductTitle = async (options: ContentGenerationOptions): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `
      Generate a compelling product title for an e-commerce website.
      
      Product Name: ${options.productName || 'Product'}
      Category: ${options.category || 'General'}
      Features: ${options.features?.join(', ') || 'Not specified'}
      
      Requirements:
      - 5-10 words maximum
      - SEO optimized
      - Include key features
      - Use power words
      - Be descriptive but concise
      
      Return only the title without any additional text.
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Error generating product title:', error);
    throw error;
  }
};

export const generateSEOContent = async (options: ContentGenerationOptions): Promise<{title: string, description: string}> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `
      Generate SEO optimized meta title and description for an e-commerce product page.
      
      Product Name: ${options.productName || 'Product'}
      Category: ${options.category || 'General'}
      Features: ${options.features?.join(', ') || 'Not specified'}
      
      Requirements:
      - Title: 50-60 characters maximum
      - Description: 150-160 characters maximum
      - Include primary keywords
      - Be compelling and click-worthy
      - Include call-to-action in description
      
      Format the response as:
      TITLE: [title here]
      DESCRIPTION: [description here]
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    const titleMatch = text.match(/TITLE:\s*(.+)/);
    const descriptionMatch = text.match(/DESCRIPTION:\s*(.+)/);
    
    return {
      title: titleMatch?.[1]?.trim() || options.productName || 'Product',
      description: descriptionMatch?.[1]?.trim() || 'Product description'
    };
  } catch (error) {
    console.error('Error generating SEO content:', error);
    throw error;
  }
};

export const generateMarketingCopy = async (options: ContentGenerationOptions): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `
      Generate marketing copy for an e-commerce product.
      
      Product Name: ${options.productName || 'Product'}
      Category: ${options.category || 'General'}
      Features: ${options.features?.join(', ') || 'Not specified'}
      Target Audience: ${options.targetAudience || 'General consumers'}
      Tone: ${options.tone || 'professional'}
      
      Requirements:
      - 200-400 words
      - Focus on benefits, not just features
      - Use emotional triggers
      - Include social proof elements
      - Create urgency
      - Include multiple call-to-actions
      - Use power words and sensory language
      
      Format as a single marketing copy without additional text.
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating marketing copy:', error);
    throw error;
  }
};

export const generateProductTags = async (options: ContentGenerationOptions): Promise<string[]> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `
      Generate relevant tags/keywords for an e-commerce product.
      
      Product Name: ${options.productName || 'Product'}
      Category: ${options.category || 'General'}
      Features: ${options.features?.join(', ') || 'Not specified'}
      
      Requirements:
      - 10-15 tags maximum
      - Include category tags
      - Include feature tags
      - Include style/type tags
      - Include target audience tags
      - Use common e-commerce terms
      
      Return only the tags separated by commas, no additional text.
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const tags = response.text().split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    
    return tags.slice(0, 15); // Limit to 15 tags
  } catch (error) {
    console.error('Error generating product tags:', error);
    throw error;
  }
};

export default genAI;
