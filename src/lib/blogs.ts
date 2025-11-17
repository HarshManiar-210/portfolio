export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  author: string;
  published: boolean;
}

// Scalable blogs configuration - just add new entries here and place markdown files in public/blogs/
export const blogsConfig: BlogPost[] = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 15",
    description:
      "Learn the fundamentals of Next.js 15 and build modern web applications with React.",
    date: "2024-01-15",
    readTime: "5 min read",
    tags: ["Next.js", "React", "Web Development"],
    author: "Harsh Maniar",
    published: true,
  },
  {
    slug: "building-responsive-ui",
    title: "Building Responsive UI with Tailwind CSS",
    description:
      "Master the art of creating beautiful, responsive user interfaces using Tailwind CSS.",
    date: "2024-01-10",
    readTime: "7 min read",
    tags: ["Tailwind CSS", "UI/UX", "Frontend"],
    author: "Harsh Maniar",
    published: true,
  },
  // Add more blog posts here - just make sure to create corresponding markdown files in public/blogs/
];

// Helper functions
export const getPublishedBlogs = (): BlogPost[] => {
  return blogsConfig
    .filter((blog) => blog.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getBlogBySlug = (slug: string): BlogPost | undefined => {
  return blogsConfig.find((blog) => blog.slug === slug && blog.published);
};

export const getAllBlogSlugs = (): string[] => {
  return blogsConfig.filter((blog) => blog.published).map((blog) => blog.slug);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
