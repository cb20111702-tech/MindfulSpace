# MindfulSpace - Export & Setup Instructions

## 📦 Complete Project Structure

This document contains all the information needed to export and run the MindfulSpace React application.

## 🗂️ Project File Structure

```
mindfulspace/
├── package.json
├── vite.config.ts
├── postcss.config.mjs
├── tsconfig.json (needs to be created)
├── index.html (needs to be created)
├── src/
│   ├── main.tsx (needs to be created)
│   ├── vite-env.d.ts (needs to be created)
│   ├── app/
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── AuthScreen.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── HomeView.tsx
│   │   │   ├── ChatView.tsx
│   │   │   ├── JournalView.tsx
│   │   │   ├── ExploreView.tsx
│   │   │   ├── PremiumView.tsx
│   │   │   ├── ProfileView.tsx
│   │   │   ├── PaymentGateway.tsx
│   │   │   ├── LanguageSelector.tsx
│   │   │   ├── figma/
│   │   │   │   └── ImageWithFallback.tsx
│   │   │   └── ui/
│   │   │       └── (all UI components - already exist)
│   │   └── lib/
│   │       ├── auth.ts
│   │       ├── encryption.ts
│   │       └── language.ts
│   └── styles/
│       ├── index.css
│       ├── tailwind.css
│       ├── theme.css
│       └── fonts.css
└── public/ (needs to be created)
```

## 🚀 How to Export and Run

### Step 1: Create Project Folder

```bash
mkdir mindfulspace
cd mindfulspace
```

### Step 2: Copy All Files

You need to copy all the files from the Figma Make environment. Here are the key files:

#### Root Files

**package.json** - Already exists in your project
**vite.config.ts** - Already exists in your project
**postcss.config.mjs** - Already exists in your project

#### Missing Root Files (Create These):

**tsconfig.json**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

**tsconfig.node.json**
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

**index.html**
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MindfulSpace - Your Wellness Companion</title>
    <meta name="description" content="MindfulSpace combines AI and psychology to support emotional well-being in a safe digital space." />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

**src/main.tsx**
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App.tsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**src/vite-env.d.ts**
```typescript
/// <reference types="vite/client" />
```

### Step 3: Copy All Source Files

All the following files already exist in your Figma Make project:

- `/src/app/App.tsx`
- `/src/app/components/*.tsx` (all component files)
- `/src/app/lib/*.ts` (all library files)
- `/src/styles/*.css` (all style files)

### Step 4: Install Dependencies

```bash
npm install
```

or if you prefer pnpm:

```bash
pnpm install
```

### Step 5: Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Step 6: Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized production files.

## 🌐 Deployment Options

### Option 1: Netlify
1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Option 2: Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`

### Option 3: GitHub Pages
```bash
npm run build
# Then deploy the dist/ folder to gh-pages branch
```

## 📋 Key Features Implemented

✅ Complete authentication system (signup/login/logout)
✅ Daily mood tracking with visual feedback
✅ AI-powered emotional support chat with crisis detection
✅ Private encrypted journaling with prompts
✅ 33+ wellness videos across 4 categories
✅ Payment gateway with multiple payment options
✅ Multi-language support (9 languages)
✅ End-to-end encryption for chats and journal entries
✅ Premium membership system
✅ Responsive design

## 🔑 Demo Account

- Email: demo@mindfulspace.com
- Password: demo123

## 📱 Supported Languages

- 🇺🇸 English
- 🇪🇸 Spanish (Español)
- 🇫🇷 French (Français)
- 🇩🇪 German (Deutsch)
- 🇮🇳 Hindi (हिन्दी)
- 🇨🇳 Chinese (中文)
- 🇯🇵 Japanese (日本語)
- 🇧🇷 Portuguese (Português)
- 🇸🇦 Arabic (العربية)

## 🎨 Tech Stack

- **Framework**: React 18.3.1
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.12
- **UI Components**: Radix UI + Custom Components
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Forms**: React Hook Form
- **Notifications**: Sonner
- **Charts**: Recharts
- **Encryption**: CryptoJS

## 📝 Environment Variables (Optional)

Create a `.env` file for any API keys:

```env
# Add any API keys here if needed in the future
VITE_API_URL=your_api_url_here
```

## 🔒 Security Features

- All passwords are hashed before storage
- Chat messages are end-to-end encrypted
- Journal entries are encrypted with AES-256
- Session management with secure tokens
- Crisis detection in AI chat responses

## 📧 Support

For issues or questions, please refer to the documentation files:
- FEATURES.md - Complete feature list
- TESTING_GUIDE.md - How to test all features
- REQUIREMENTS_CHECKLIST.md - Project requirements

## 📜 License

This project is for educational and demonstration purposes.

---

**Note**: All data is stored in localStorage for this demo. For production use, you would want to integrate with a real backend database like Supabase, Firebase, or your own API.

## 🎯 Next Steps After Export

1. Set up a GitHub repository
2. Push all code to the repository
3. Set up continuous deployment (Netlify/Vercel)
4. Configure custom domain (optional)
5. Set up analytics (optional)
6. Add real backend API (optional)

---

Made with ❤️ using React, Vite, and Tailwind CSS
