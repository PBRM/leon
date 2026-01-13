# Leon — Artist Portfolio Website

A sophisticated, gallery-inspired portfolio website designed for contemporary painter Leon. This website features a refined aesthetic with elegant typography, subtle animations, and a focus on showcasing artwork in a professional, museum-quality presentation.

## ✨ Design Features

### Visual Identity
- **Sophisticated Color Palette**: Warm earth tones (cream, sand, stone, charcoal) inspired by fine art galleries
- **Refined Typography**: Cormorant Garamond for display text paired with Darker Grotesque for body copy
- **Custom Cursor**: Interactive cursor that responds to hover states for a distinctive user experience
- **Gallery-Like Atmosphere**: Generous whitespace and thoughtful spacing that puts artwork first

### Interactions & Animations
- **Smooth Reveal Animations**: Content elegantly fades in as you scroll
- **3D Artwork Tilt**: Featured artwork responds to mouse movement with subtle 3D perspective
- **Parallax Effects**: Sections move at different speeds for depth
- **Micro-interactions**: Navigation underlines, hover states, and transitions throughout
- **Scroll Indicators**: Animated scroll prompt guides visitors to explore

### Professional Touches
- **Full-Screen Hero**: Dramatic entrance with animated title
- **Featured Artwork Display**: Museum-style presentation with white frame and shadow
- **Detailed Artwork Metadata**: Title, medium, dimensions professionally displayed
- **Section Numbers**: Gallery exhibition-style numbering (01, 02, 03)
- **Responsive Design**: Beautiful on all devices from mobile to desktop

## 📁 File Structure

```
leon-portfolio/
├── index.html          # Main website structure
├── styles.css          # Sophisticated styling with custom properties
├── script.js           # Interactive features and animations
└── README.md          # Documentation
```

## 🚀 Deployment Options

### Option 1: Netlify Drop (Easiest - Recommended)
1. Visit https://app.netlify.com/drop
2. Drag and drop the entire `leon-portfolio` folder
3. Your site goes live instantly with a free URL
4. Optional: Customize your domain in settings

### Option 2: Vercel
1. Go to https://vercel.com
2. Sign up or log in
3. Click "Add New Project"
4. Upload the folder or connect GitHub
5. Deploy automatically

### Option 3: GitHub Pages (Free)
1. Create a GitHub account
2. Create a new repository
3. Upload all files
4. Settings > Pages > Select main branch
5. Live at `username.github.io/repository-name`

### Option 4: Traditional Hosting
1. Use FTP to upload files to your web host
2. Ensure `index.html` is in the root directory
3. Access via your domain

## 🎨 Customization Guide

### Adding More Artworks

When Leon creates more pieces, add them to the gallery:

1. Open `index.html`
2. Find the `.featured-container` section
3. Duplicate the artwork block:

```html
<div class="featured-artwork">
    <div class="artwork-frame">
        <img src="artwork-2.jpg" alt="Artwork by Leon" class="artwork-image">
    </div>
    <div class="artwork-meta">
        <div class="artwork-info-left">
            <h2 class="artwork-title">Artwork Title, 2024</h2>
            <p class="artwork-medium">Oil on canvas</p>
        </div>
        <div class="artwork-info-right">
            <p class="artwork-dimensions">120 × 90 cm</p>
        </div>
    </div>
</div>
```

### Updating Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --color-cream: #faf8f5;
    --color-sand: #e8ddd3;
    --color-stone: #a69885;
    --color-charcoal: #2a2520;
    --color-black: #1a1614;
}
```

### Changing Typography

Replace the Google Fonts link in `index.html` with your preferred fonts, then update:

```css
:root {
    --font-display: 'Your Display Font', serif;
    --font-body: 'Your Body Font', sans-serif;
}
```

### Updating Contact Information

1. Edit email in the contact section:
```html
<a href="mailto:your.email@example.com" class="contact-email">your.email@example.com</a>
```

2. Add social media links:
```html
<a href="https://instagram.com/yourhandle" class="social-link">Instagram</a>
```

### Modifying About Text

Edit the about section in `index.html` to tell Leon's story, artistic philosophy, and background.

### Adding Artist Photo

Replace the `.artist-photo-placeholder` div with:
```html
<img src="artist-photo.jpg" alt="Leon">
```

## 💡 Tips for Best Results

### Image Guidelines
- **Artwork Images**: High resolution (minimum 2000px on longest side)
- **File Format**: JPG for photographs, PNG for graphics with transparency
- **File Size**: Optimize images to 200-500KB for fast loading
- **Aspect Ratio**: 4:5 works best (portrait orientation)

### Content Recommendations
- Keep artwork titles consistent in format
- Use professional photography of artwork when possible
- Update the "About" section as Leon's career develops
- Consider adding exhibition history as it grows

### SEO & Discovery
- Update the `<title>` tag with Leon's full name
- Add meta descriptions in the `<head>`
- Consider adding an art blog for better search visibility
- Submit the sitemap to Google Search Console

## 🔧 Technical Features

- **Fully Responsive**: Mobile-first design approach
- **Fast Loading**: Optimized CSS and minimal JavaScript
- **Cross-Browser**: Works on Chrome, Firefox, Safari, Edge
- **Accessible**: Semantic HTML and proper alt text support
- **No Dependencies**: Pure vanilla JavaScript (no jQuery or frameworks)
- **Modern CSS**: CSS Grid, Flexbox, Custom Properties, Animations

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎭 Design Philosophy

This website is inspired by contemporary art gallery websites and high-end artist portfolios. The design prioritizes:

1. **Artwork First**: Every design decision serves to showcase the art
2. **Sophistication**: Refined aesthetics that match Leon's artistic vision
3. **Breathing Room**: Generous whitespace for a calm, focused experience
4. **Professional Presence**: Gallery-quality presentation builds credibility
5. **Memorable Experience**: Distinctive interactions create lasting impressions

## 📄 License

© 2024 Leon. All rights reserved.
Website code can be modified for personal use.
All artwork and content remain property of the artist.

---

*Built with attention to detail and respect for the artistic process.*
