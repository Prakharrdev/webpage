# PLACE YOUR IMAGES HERE

## Instructions:

1. **Save your 3 images** (the ones you provided) in this folder with these exact names:
   - `Home-img-1.jpg` (Gigabyte Aorus - Gaming Partner)
   - `Home-img-2.jpg` (Skullcandy - Associate Partner)  
   - `Home-img-3.jpg` (AMD Build Masters - Gaming Partner)

2. **To add more images in the future:**
   - Add new images: `Home-img-4.jpg`, `Home-img-5.jpg`, etc.
   - Update `/components/galleryConfig.js` file
   - Add the new image entry following the existing pattern

## Current Configuration:

The gallery is configured in: `/components/galleryConfig.js`

```javascript
export const homeGalleryImages = [
  {
    image: '/images/home/Home-img-1.jpg',
    text: 'Gigabyte Aorus'
  },
  {
    image: '/images/home/Home-img-2.jpg',
    text: 'Skullcandy'
  },
  {
    image: '/images/home/Home-img-3.jpg',
    text: 'AMD Build Masters'
  },
];
```

## How It Works:

- The CircularGallery component automatically displays all images from the config
- Images are displayed in a beautiful 3D circular carousel
- Users can drag or scroll to navigate through images
- The gallery updates automatically when you add images and update the config
- Purple theme matches your website's color scheme

## File Formats Supported:
- .jpg / .jpeg
- .png
- .webp
- .gif

Recommended size: 800x600 or similar aspect ratio for best results.
