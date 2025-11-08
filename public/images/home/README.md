# ACM Gallery Images

## How to Add Images:

1. Place your images in this folder: `/public/images/home/`
2. Name them following this pattern:
   - `Home-img-1.jpg` or `Home-img-1.png`
   - `Home-img-2.jpg` or `Home-img-2.png`
   - `Home-img-3.jpg` or `Home-img-3.png`
   - And so on...

3. Update the gallery configuration file at:
   `/components/galleryConfig.js`
   
4. Add your image entry:
   ```javascript
   {
     image: '/images/home/Home-img-4.jpg',
     text: 'Your Image Title'
   }
   ```

## Current Images:
- Home-img-1.jpg - Gigabyte Aorus (Gaming Partner)
- Home-img-2.jpg - Skullcandy (Associate Partner)
- Home-img-3.jpg - AMD Build Masters (Gaming Partner)

The gallery will automatically update when you add images and update the config!
