# PhotoVault

A modern, feature-rich photo gallery platform built with React, TypeScript, and Tailwind CSS. Share your photography, discover inspiring work, and build your creative community.

![PhotoVault](public/placeholder.svg)

## ✨ Features

- 🔐 **Full Authentication System** - Sign up, sign in, and secure session management
- 👤 **User Profiles** - Customizable profiles with avatars, bio, and stats
- 📸 **Photo Gallery** - Beautiful masonry grid layout for photo browsing
- 🔒 **Protected Routes** - Secure access control for authenticated pages
- 💾 **Session Persistence** - Stay logged in across browser sessions
- 🎨 **Modern UI** - Built with shadcn/ui components and Tailwind CSS
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🌙 **Dark Mode Ready** - Theme support built-in

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher) - [Download](https://nodejs.org/)
- npm or bun package manager

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd gallery-geist-main
```

2. **Install dependencies**
```bash
npm install
# or
bun install
```

3. **Start the development server**
```bash
npm run dev
# or
bun run dev
```

4. **Open your browser**
Navigate to `http://localhost:5173`

## 🧪 Testing the Authentication

1. Click **"Sign In"** in the navigation
2. Click **"Sign up"** to create a new account
3. Fill in your details (name, email, password)
4. Explore the app as an authenticated user!

See [AUTHENTICATION.md](AUTHENTICATION.md) for detailed testing instructions.

## 📁 Project Structure

```
gallery-geist-main/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and media files
│   ├── components/      # React components
│   │   ├── ui/         # shadcn/ui components
│   │   ├── Navigation.tsx
│   │   ├── PhotoCard.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/        # React contexts
│   │   └── AuthContext.tsx
│   ├── hooks/           # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── pages/          # Page components
│   │   ├── Auth.tsx
│   │   ├── Index.tsx
│   │   ├── Profile.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # App entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
└── vite.config.ts
```

## 🔐 Authentication System

PhotoVault includes a complete authentication system:

- **Sign Up** - Create new accounts with email and password
- **Sign In** - Secure login with validation
- **Session Management** - Persistent sessions using localStorage
- **Protected Routes** - Automatic redirects for unauthenticated users
- **User Profiles** - Display and manage user information

**Note:** Currently uses local simulation. See [AUTHENTICATION.md](AUTHENTICATION.md) for production integration guide.

## 🛠️ Built With

- **[React 18](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Vite](https://vitejs.dev/)** - Build tool and dev server
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS
- **[shadcn/ui](https://ui.shadcn.com/)** - Component library
- **[React Router](https://reactrouter.com/)** - Client-side routing
- **[Lucide React](https://lucide.dev/)** - Icon library
- **[Sonner](https://sonner.emilkowal.ski/)** - Toast notifications
- **[TanStack Query](https://tanstack.com/query)** - Data fetching

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run build:dev    # Build in development mode
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload the dist/ folder to Netlify
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=your_api_url_here
VITE_APP_NAME=PhotoVault
```

### Tailwind Configuration

Customize your design system in `tailwind.config.ts`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

- Your Name - [Your Website](https://yourwebsite.com)

## 🙏 Acknowledgments

- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Built with [React](https://react.dev/) and [Vite](https://vitejs.dev/)

## 📞 Support

For support, email support@yourwebsite.com or open an issue on GitHub.

---

**Made with ❤️ using React and TypeScript**
