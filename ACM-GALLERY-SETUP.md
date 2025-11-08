# ACM Gallery Setup - Quick Guide

## ✅ What Has Been Set Up:

### 1. **Folder Structure Created:**
```
/public/images/home/
├── INSTRUCTIONS.md
└── (Place your images here)
```

### 2. **CircularGallery Component Added:**
- Beautiful 3D circular carousel for images
- Purple theme matching your website
- Drag/scroll navigation
- Smooth animations

### 3. **Gallery Configuration File:**
`/components/galleryConfig.js` - Centralized image management

### 4. **Home Page Updated:**
- CircularGallery integrated
- Replaces the old placeholder gallery
- Auto-updates when you add images

## 🚀 How to Add Your Images:

### Step 1: Save Your Images
Place your 3 images in: `/public/images/home/`

Name them **exactly** as:
- `Home-img-1.jpg` - Gigabyte Aorus (Gaming Partner)
- `Home-img-2.jpg` - Skullcandy (Associate Partner)
- `Home-img-3.jpg` - AMD Build Masters (Gaming Partner)

### Step 2: That's It! 
The gallery is already configured to use these images. Just save the files and refresh the page!

## 📝 To Add More Images Later:

### Step 1: Add the Image File
Save it as: `Home-img-4.jpg` (or .png, .webp)

### Step 2: Update the Config
Edit `/components/galleryConfig.js`:

```javascript
export const homeGalleryImages = [
  {
    image: '/images/home/Home-img-1.jpg',
    text: 'Gigabyte Aorus - Gaming Partner'
  },
  {
    image: '/images/home/Home-img-2.jpg',
    text: 'Skullcandy - Associate Partner'
  },
  {
    image: '/images/home/Home-img-3.jpg',
    text: 'AMD Build Masters - Gaming Partner'
  },
  {
    image: '/images/home/Home-img-4.jpg',  // ← Add new image
    text: 'Your New Partner Name'           // ← Add description
  },
];
```

### Step 3: Save & Refresh
The gallery automatically updates!

## 🎨 Gallery Features:

- **Interactive:** Drag or scroll to navigate
- **3D Effect:** Images curve in circular layout
- **Purple Theme:** Matches website color scheme
- **Smooth Animations:** Professional look
- **Responsive:** Works on all devices
- **Auto-Update:** Just add images to config

## 🎯 Current Configuration:

- **Location:** Home page, after "About SIGBED" section
- **Height:** 500px
- **Bend:** 3 (circular curvature)
- **Color:** Purple (#a855f7) matching site theme
- **Border Radius:** Smooth rounded corners
- **Scroll Speed:** Optimized for smooth navigation

## 📂 File Locations:

- Images: `/public/images/home/`
- Config: `/components/galleryConfig.js`
- Component: `/components/CircularGallery.jsx`
- Home Page: `/app/home/page.tsx`

## ⚠️ Important Notes:

1. **File Names Must Match:** Use exact names (Home-img-1.jpg, etc.)
2. **Update Config:** Always update galleryConfig.js when adding images
3. **Supported Formats:** .jpg, .jpeg, .png, .webp, .gif
4. **Recommended Size:** 800x600px or similar aspect ratio
5. **Fallback Images:** Temporary Unsplash images show if your images aren't found

## 🔄 The gallery will NOT look empty because:
- Fallback images from Unsplash are configured
- Once you add your actual images, they replace the fallbacks
- The circular layout always maintains visual interest

Enjoy your new ACM Gallery! 🎉
