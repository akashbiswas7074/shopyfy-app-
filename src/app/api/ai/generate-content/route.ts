import { NextRequest, NextResponse } from 'next/server';
import { 
  generateProductDescription, 
  generateProductTitle, 
  generateSEOContent, 
  generateMarketingCopy, 
  generateProductTags 
} from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    const { 
      type, 
      productName, 
      category, 
      features, 
      targetAudience, 
      tone 
    } = await request.json();

    if (!type) {
      return NextResponse.json(
        { error: 'Content type is required' },
        { status: 400 }
      );
    }

    const options = {
      productName,
      category,
      features,
      targetAudience,
      tone,
    };

    let content;

    switch (type) {
      case 'description':
        content = await generateProductDescription(options);
        break;
      
      case 'title':
        content = await generateProductTitle(options);
        break;
      
      case 'seo':
        content = await generateSEOContent(options);
        break;
      
      case 'marketing':
        content = await generateMarketingCopy(options);
        break;
      
      case 'tags':
        content = await generateProductTags(options);
        break;
      
      default:
        return NextResponse.json(
          { error: 'Invalid content type' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      content,
      type,
    });
  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}
