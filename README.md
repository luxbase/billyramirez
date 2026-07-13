# Guillermo "Billy" Ramirez - Executive Portfolio

A premium, static executive portfolio website showcasing 30+ years of operations leadership experience in elevator inspection, modernization, and facilities management.

## 🚀 Live Site

Visit: [https://billyramirez.github.io](https://billyramirez.github.io) (replace with your actual GitHub Pages URL)

## ✨ Features

- **Premium Design**: Apple/Stripe-inspired minimalist aesthetic
- **Fully Static**: Pure HTML, CSS, and JavaScript — no build tools required
- **SEO Optimized**: Structured data (JSON-LD), Open Graph, Twitter Cards
- **Accessible**: WCAG AA compliant with keyboard navigation support
- **Responsive**: Mobile-first design that scales beautifully to desktop
- **Performance**: Optimized for fast loading with smooth scroll animations
- **Motion-Safe**: Respects `prefers-reduced-motion` accessibility preference

## 📁 Project Structure

```
billyramirez/
├── index.html          # Main HTML file with semantic markup
├── styles.css          # Premium CSS design system
├── script.js           # Scroll animations and interactions
├── assets/
│   ├── favicon.svg     # Professional BR monogram favicon
│   └── images/         # Placeholder for professional photos
├── robots.txt          # Search engine crawler instructions
├── sitemap.xml         # SEO sitemap
├── .nojekyll           # GitHub Pages optimization
└── README.md           # This file
```

## 🌐 Deploy to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **+** icon in the top right, select **New repository**
3. Name your repository (e.g., `billyramirez` or `portfolio`)
4. Choose **Public**
5. Click **Create repository**

### Step 2: Upload Your Files

**Option A: Using Git (Recommended)**

```bash
# Navigate to your project directory
cd /path/to/billyramirez

# Initialize git repository
git init

# Add all files
git add .

# Create your first commit
git commit -m "Initial commit: Premium executive portfolio"

# Add your GitHub repository as remote (replace USERNAME and REPO)
git remote add origin https://github.com/USERNAME/REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Option B: Using GitHub Web Interface**

1. In your new repository, click **uploading an existing file**
2. Drag and drop all files from your project folder
3. Click **Commit changes**

### Step 3: Enable GitHub Pages

1. In your repository, go to **Settings**
2. Scroll down to **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Under **Branch**, select **main** and **/ (root)**
5. Click **Save**
6. Wait 1-2 minutes for deployment
7. Your site will be live at `https://USERNAME.github.io/REPO/`

### Step 4: Use Custom Domain (Optional)

To use a custom domain like `billyramirez.com`:

1. Purchase a domain from a registrar (Namecheap, Google Domains, etc.)
2. In your GitHub repository **Settings** → **Pages**, enter your custom domain
3. In your domain registrar's DNS settings, add these records:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   
   Type: A
   Name: @
   Value: 185.199.109.153
   
   Type: A
   Name: @
   Value: 185.199.110.153
   
   Type: A
   Name: @
   Value: 185.199.111.153
   
   Type: CNAME
   Name: www
   Value: USERNAME.github.io
   ```
4. Wait 24-48 hours for DNS propagation
5. Enable **Enforce HTTPS** in GitHub Pages settings

## ✏️ Customization

### Update Contact Information

Edit `index.html` and replace placeholder links:

```html
<!-- Find and update these lines -->
<a href="tel:+1234567890">Phone</a>
<a href="mailto:billy.ramirez@example.com">Email</a>
<a href="https://linkedin.com/in/billyramirez">LinkedIn</a>
```

### Add Professional Photo

1. Save your professional headshot as `assets/images/profile.jpg` (or `.png`)
2. In `index.html`, replace the photo placeholder:

```html
<!-- Replace the photo-placeholder div with -->
<div class="hero-image fade-in">
    <img src="assets/images/profile.jpg" alt="Guillermo Billy Ramirez" />
</div>
```

3. Add this CSS to `styles.css`:

```css
.hero-image img {
    width: 280px;
    height: 280px;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: 0 8px 24px var(--color-shadow);
}
```

### Update SEO Metadata

In `index.html`, update:
- Page title
- Meta description
- Open Graph URLs and images
- Structured data (JSON-LD)

In `sitemap.xml`, update the URL to your actual domain.

### Customize Colors

Edit CSS custom properties in `styles.css`:

```css
:root {
    --color-background: #FAFAFA;
    --color-surface: #FFFFFF;
    --color-text-primary: #1A1A1A;
    --color-accent: #0F4C81;  /* Change this for different brand color */
}
```

## 🧪 Testing Locally

Simply open `index.html` in your browser:

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

Or use a local server:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Then visit http://localhost:8000
```

## 🔍 SEO Checklist

- ✅ Semantic HTML5 structure
- ✅ Structured data (JSON-LD Person schema)
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card metadata
- ✅ Descriptive page title and meta description
- ✅ Alt text on images
- ✅ robots.txt for crawler instructions
- ✅ sitemap.xml for search engines
- ✅ Mobile-responsive design
- ✅ Fast loading performance

## ♿ Accessibility Features

- WCAG AA compliant color contrast
- Keyboard navigation support
- Focus visible styles
- Skip to main content link
- Semantic HTML landmarks
- ARIA labels on interactive elements
- Respects `prefers-reduced-motion`
- Alt text on all images

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This portfolio website is personal property. All rights reserved.

## 🤝 Support

For questions or customization help, contact Billy Ramirez via the website contact form.

---

**Built with precision and care** — No frameworks, no dependencies, just clean code.
