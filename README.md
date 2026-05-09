# Fillcal AI Website

Production-ready website for Fillcal AI Voice Agents.

## Development

### Prerequisites
- Node.js 18+
- npm

### Setup
```bash
npm install
```

### Development Commands
```bash
# Build for production
npm run build

# Watch CSS changes during development
npm run dev

# Start local server
npm run serve
```

## Deployment

### Vercel Deployment
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect and build the project

### Manual Build
```bash
npm run build
```

The build process:
- Minifies CSS using Tailwind CSS
- Minifies JavaScript using Terser
- Optimizes assets for production

## Project Structure
```
/
  index.html          # Main HTML file
  style.css           # Compiled/minified CSS
  main.min.js         # Minified JavaScript
  assets/             # Static assets (logo, images)
  input.css           # Tailwind CSS source
  main.js             # JavaScript source
  tailwind.config.js  # Tailwind configuration
  vercel.json         # Vercel deployment config
```

## Features
- Production-ready build pipeline
- SEO optimized meta tags
- Responsive design
- Smooth animations with GSAP
- Modern Tailwind CSS styling
- Security headers
- Asset optimization
