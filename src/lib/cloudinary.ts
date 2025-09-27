import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadOptions {
  folder?: string;
  public_id?: string;
  transformation?: Record<string, unknown>;
  resource_type?: 'image' | 'video' | 'raw' | 'auto';
  format?: string;
  quality?: string | number;
  width?: number;
  height?: number;
  crop?: string;
}

export const uploadToCloudinary = async (
  file: string | Buffer,
  options: UploadOptions = {}
): Promise<Record<string, unknown>> => {
  try {
    const result = await cloudinary.uploader.upload(file, {
      folder: options.folder || 'shopify-clone',
      resource_type: options.resource_type || 'auto',
      format: options.format,
      quality: options.quality || 'auto',
      width: options.width,
      height: options.height,
      crop: options.crop || 'fill',
      ...options
    });
    
    return result;
  } catch (error) {
    console.error('Error uploading to Cloudinary:', error);
    throw error;
  }
};

export const deleteFromCloudinary = async (publicId: string): Promise<Record<string, unknown>> => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
    throw error;
  }
};

export const generateImageUrl = (
  publicId: string,
  transformations: Record<string, unknown> = {}
): string => {
  return cloudinary.url(publicId, {
    secure: true,
    ...transformations
  });
};

// Predefined transformations for different use cases
export const imageTransformations = {
  thumbnail: {
    width: 150,
    height: 150,
    crop: 'fill',
    quality: 'auto',
    format: 'auto'
  },
  medium: {
    width: 400,
    height: 400,
    crop: 'fill',
    quality: 'auto',
    format: 'auto'
  },
  large: {
    width: 800,
    height: 800,
    crop: 'fill',
    quality: 'auto',
    format: 'auto'
  },
  hero: {
    width: 1200,
    height: 600,
    crop: 'fill',
    quality: 'auto',
    format: 'auto'
  },
  avatar: {
    width: 100,
    height: 100,
    crop: 'fill',
    gravity: 'face',
    quality: 'auto',
    format: 'auto'
  }
};

export default cloudinary;
