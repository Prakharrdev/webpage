# Open Graph Image Instructions

## Current Status
You need to add an Open Graph image for social media previews (WhatsApp, Facebook, Twitter, etc.)

## Required File
**Location**: `/public/og-image.png`
**Size**: 1200 x 630 pixels
**Format**: PNG or JPG

## Design Recommendations

### Content to Include:
- **SIGBED** logo/text (large and prominent)
- **ACM Special Interest Group** subtitle
- **Embedded Systems** tagline
- **Manipal University Jaipur** branding
- Your color scheme (purple/pink gradient)
- Clean, readable design

### Design Tools:
- **Canva**: https://www.canva.com (use "Facebook Post" template, resize to 1200x630)
- **Figma**: https://www.figma.com
- **Photoshop** or any image editor

### Quick Template Ideas:
1. Dark background with gradient overlay
2. Large "SIGBED" text in your brand colors
3. Subtitle: "ACM Special Interest Group on Embedded Systems"
4. University name at bottom
5. Grid/tech-inspired background pattern

### Color Palette (from your site):
- Purple: #a78bfa, #c084fc
- Pink: #f0abfc
- Cyan: #22d3ee
- Background: Black (#000000)

## Testing
After adding the image, test the preview at:
- WhatsApp: Send the link and check preview
- Facebook Debugger: https://developers.facebook.com/tools/debug/
- Twitter Card Validator: https://cards-dev.twitter.com/validator
- LinkedIn Post Inspector: https://www.linkedin.com/post-inspector/

## Alternative: Generate with Code
You can also generate this image dynamically using Next.js OG Image Generation.
See: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image
