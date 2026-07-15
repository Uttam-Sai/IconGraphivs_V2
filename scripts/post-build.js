import fs from 'fs';
import path from 'path';

const distDir = './dist';
const htmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(htmlPath)) {
  console.error('Error: dist/index.html not found! Run npm run build first.');
  process.exit(1);
}

let htmlContent = fs.readFileSync(htmlPath, 'utf8');

// Find all CSS links in dist/index.html in a robust way
const cssLinkRegex = /<link\s+[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/gi;
let match;
const cssFilesToInline = [];

while ((match = cssLinkRegex.exec(htmlContent)) !== null) {
  const cssHref = match[1];
  // Ensure we are only inlining our compiled application CSS assets
  if (cssHref.includes('/assets/')) {
    const relativePath = cssHref.startsWith('/') ? cssHref.slice(1) : cssHref;
    const fullPath = path.join(distDir, relativePath);
    cssFilesToInline.push({ tag: match[0], fullPath });
  }
}

if (cssFilesToInline.length === 0) {
  console.log('No CSS assets found to inline.');
} else {
  for (const { tag, fullPath } of cssFilesToInline) {
    if (fs.existsSync(fullPath)) {
      console.log(`Inlining CSS file: ${fullPath}`);
      const cssContent = fs.readFileSync(fullPath, 'utf8');
      const styleTag = `<style>${cssContent}</style>`;
      htmlContent = htmlContent.replace(tag, styleTag);
      
      // Delete the CSS file from dist to prevent deploying duplicate assets
      try {
        fs.unlinkSync(fullPath);
        console.log(`Deleted original CSS asset file: ${fullPath}`);
      } catch (err) {
        console.warn(`Could not delete CSS file: ${fullPath}`, err);
      }
    } else {
      console.warn(`CSS file referenced in HTML but not found on disk: ${fullPath}`);
    }
  }
  
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');
  console.log('Successfully inlined all CSS files into dist/index.html!');
}
