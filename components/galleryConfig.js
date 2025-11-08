// This file contains the ACM gallery images
// To add new images:
// 1. Place images in /public/images/home/ folder
// 2. Name them as: Home-img-1.jpg, Home-img-2.png, etc.
// 3. Add the entry below following the same pattern

export const homeGalleryImages = [
  {
    image: '/images/home/Home-img-1.png',
    text: 'Gigabyte Aorus - Gaming Partner'
  },
  {
    image: '/images/home/Home-img-2.png',
    text: 'Skullcandy - Associate Partner'
  },
  {
    image: '/images/home/Home-img-3.png',
    text: 'AMD Build Masters - Gaming Partner'
  },
  // Add more images here following the pattern:
  // {
  //   image: '/images/home/Home-img-4.png',
  //   text: 'Your Partner Name'
  // },
];

// Fallback images in case the above images aren't found
// These will be used until you add your actual images
export const fallbackImages = [
  {
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&h=600&fit=crop',
    text: 'Gaming Partner 1'
  },
  {
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
    text: 'Associate Partner 2'
  },
  {
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&h=600&fit=crop',
    text: 'Gaming Partner 3'
  },
];
