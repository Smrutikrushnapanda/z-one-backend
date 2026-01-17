import { v2 as cloudinary } from 'cloudinary';

const configureCloudinary = () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  // Verify configuration
  const config = cloudinary.config();
  console.log('Cloudinary Config:', {
    cloud_name: config.cloud_name,
    api_key: config.api_key,
    has_secret: !!config.api_secret,
  });

  return cloudinary;
};

export default configureCloudinary();