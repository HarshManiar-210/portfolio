# Harsh Maniar - Portfolio Website

A modern, minimalist portfolio website built with Next.js, showcasing projects, experience, and technical skills with beautiful animations and a clean, responsive design.

## 🚀 Live Website

Visit the live portfolio at: [harshmaniar.vercel.app](https://harshmaniar.vercel.app/)

## 📋 Portfolio Features

### ✨ Design & User Experience

- **Minimalist Design**: Clean, modern interface with excellent typography using Geist fonts
- **Dark/Light Theme**: Toggle between themes with system preference detection
- **Responsive Layout**: Optimized for all devices with mobile-first approach
- **Smooth Animations**: Custom animation components with staggered reveals and hover effects
- **Interactive Elements**: Hover animations, smooth transitions, and micro-interactions

### 🏗️ Technical Architecture

- **Next.js 15**: Latest version with App Router and React 19
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first styling with custom configurations
- **Motion Library**: Advanced animations and transitions
- **Vercel Analytics**: Performance and user behavior tracking
- **Google Analytics**: Comprehensive website analytics

### 📱 Key Sections

1. **Hero Section**: Personal introduction with social media links
2. **Projects Tab**: Showcases key development projects with:
   - Live demo links and GitHub repositories
   - Technology stack used
   - Project descriptions and features
   - Expandable view for more projects
3. **Experience Tab**: Professional work history with:
   - Company positions and duration
   - Key achievements and responsibilities
   - Technologies used in each role
   - Expandable timeline view
4. **Tools & Stack Tab**: Visual grid of technical skills and tools
5. **Blog Tab**: Latest blog posts with:
   - Frontend-only markdown rendering
   - Scalable configuration system
   - Full blog listing page
   - Individual post pages with syntax highlighting
6. **Links Page**: Curated collection of important project and social links

### 🛠️ Technical Stack

- **Frontend**: Next.js, React, TypeScript
- **Styling**: Tailwind CSS, Custom CSS
- **Animations**: Motion library, Custom CSS transitions
- **Icons**: Lucide React, Custom SVG icons
- **Analytics**: Vercel Analytics, Google Analytics
- **Deployment**: Vercel with automatic deployments
- **SEO**: Optimized metadata, sitemap, robots.txt

### 🎯 Performance Features

- **Optimized Images**: Next.js Image component with lazy loading
- **Font Optimization**: Preloaded Google Fonts (Geist family)
- **Code Splitting**: Automatic code splitting with Next.js
- **SEO Optimized**: Meta tags, Open Graph, Twitter cards
- **Fast Loading**: Minimal bundle size and efficient rendering

---

## 👨‍💻 About Harsh Maniar

### 🎯 Professional Summary

Software Engineer from Ahmedabad, Gujarat, with expertise in full-stack web development, specializing in React, TypeScript, and modern web technologies. Passionate about creating efficient, user-friendly applications with clean code and excellent user experiences.

### 💼 Current Role

**Software Developer Engineer I** at Ajmera Infotech (May 2025 - Present)

- Engineering key frontend features for Assetron platform
- Improving modularity and reusability with React and TypeScript
- Implementing efficient state management with React Query
- Working with technologies: React.js, TypeScript, Redux, React-query, Material UI, PostgreSQL, Cypress, Cucumber, Gherkin

### 🚀 Professional Experience

- **Freelance Developer** at Indasu Systems (Jan 2025 - May 2025)

  - Delivering custom web solutions for diverse clients
  - Specializing in GIS-based platforms and full-stack development
  - Technologies: React.js, TypeScript, Tailwind CSS, PostgreSQL, MongoDB, Node.js, Express.js, Leaflet.js

- **Software Developer** at Crest Data (Nov 2023 - Dec 2024)
  - Migrated legacy Splunk dashboards from Vanilla JS to React
  - Improved load times by 60% and enhanced user engagement
  - Built responsive UIs for ML-based tools
  - Technologies: JavaScript(ES6+), HTML5, CSS3, React.js, Redux, Node.js, Python, PostgreSQL

### 🛠️ Technical Expertise

**Frontend Technologies:**

- React.js, Next.js, TypeScript, JavaScript (ES6+)
- HTML5, CSS3, Tailwind CSS, Material UI, Shadcn UI
- Redux, React Query, React Router

**Backend Technologies:**

- Node.js, Express.js, Python
- PostgreSQL, MongoDB
- RESTful APIs, Database Design

**Tools & Technologies:**

- Git, GitHub, Vercel, Leaflet.js
- Testing: Cypress, Cucumber, Gherkin
- Analytics: Google Analytics, Vercel Analytics

### 🏆 Notable Projects

1. **Nddb Digital Biodiversity Map** - Full-stack biodiversity mapping application
2. **MoneyMap** - AI-powered personal finance dashboard with automated receipt scanning
3. **Store Management System** - Complete store management with analytics dashboard
4. **Portfolio Website** - This minimalist portfolio showcasing projects and skills

### 📞 Contact Information

- **Email**: harshmaniarofficial@gmail.com
- **Location**: Ahmedabad, Gujarat, India
- **LinkedIn**: [linkedin.com/in/harshmaniar210](https://www.linkedin.com/in/harshmaniar210/)
- **GitHub**: [github.com/HarshManiar-210](https://github.com/HarshManiar-210)
- **YouTube**: [youtube.com/@HarshManiar-h9x](https://www.youtube.com/@HarshManiar-h9x)
- **Website**: [harshmaniar.vercel.app](https://harshmaniar.vercel.app/)

### 🎯 Professional Focus

- Building scalable web applications with modern technologies
- Creating intuitive user interfaces and experiences
- Full-stack development with emphasis on frontend excellence
- GIS and mapping applications development
- Performance optimization and code quality

---

## 🚀 Getting Started with the Portfolio

### Prerequisites

- Node.js 18+
- npm, yarn, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/HarshManiar-210/portfolio-new-new-new-new.git

# Install dependencies
npm install
# or
yarn install
# or
bun install

# Run development server
npm run dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Blog System

The portfolio includes a scalable, frontend-only blog system:

### Adding Blog Posts

1. **Add blog configuration** in `src/lib/blogs.ts`:

   ```typescript
   {
     slug: "my-new-post",
     title: "My New Blog Post",
     description: "Description of the post",
     date: "2024-01-20",
     readTime: "5 min read",
     tags: ["React", "Next.js"],
     author: "Harsh Maniar",
     published: true,
   }
   ```

2. **Create markdown file** in `public/blogs/my-new-post.md` with your content

3. **The post will automatically appear** in the blog section and be accessible at `/blogs/my-new-post`

### Features

- ✅ Frontend-only (no backend required)
- ✅ Markdown support with syntax highlighting
- ✅ Responsive design
- ✅ SEO-friendly
- ✅ Easy to add new posts
- ✅ Tags and categories
- ✅ Reading time estimation

## 🐳 Docker Support

The portfolio includes full Docker support for easy deployment:

### Quick Start with Docker

```bash
# Build and run production container
docker-compose up --build

# Run in development mode
docker-compose --profile dev up --build

# Run specific service
docker-compose up portfolio
```

### Docker Commands

```bash
# Build production image
docker build -t harsh-portfolio .

# Run production container
docker run -p 3000:3000 harsh-portfolio

# Build development image
docker build -f Dockerfile.dev -t harsh-portfolio-dev .

# Run development container with hot reload
docker run -p 3000:3000 -v $(pwd):/app harsh-portfolio-dev
```

### Environment Support

- **Production**: Optimized build with standalone output
- **Development**: Hot reload with volume mounting
- **Multi-stage builds**: Efficient image sizes
- **Security**: Non-root user execution

---

## 📄 License

This project is open source and available under the MIT License.

---

_Built with ❤️ by Harsh Maniar using Next.js and modern web technologies._
