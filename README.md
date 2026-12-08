# Professional Portfolio (React + Vite)

A responsive dark personal portfolio inspired by the supplied reference image.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP file.
2. Open the extracted `portfolio-react` folder in VS Code.
3. Open the VS Code terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Customize your portfolio
- `src/data.js`: name, role, location, email, social links, projects, education, experience, and skills.
- `src/App.jsx`: page/section content and layout.
- `src/styles.css`: colors, spacing, typography, responsive design.
- `index.html`: browser tab title and SEO description.

## Add your profile photo
The current avatar is an initials-based placeholder. To use your photo:
1. Copy your image into `public/` (for example, `profile.jpg`).
2. In `src/App.jsx`, replace the `<div className="avatar">...</div>` inside `Sidebar` with:

```jsx
<img className="avatar photo-avatar" src="/profile.jpg" alt="Your Name" />
```

3. Add this CSS to `src/styles.css`:

```css
.photo-avatar {
  display: block;
  object-fit: cover;
  padding: 0;
}
```

## Create a production build

```bash
npm run build
```

The optimized website will be generated in the `dist/` folder.
