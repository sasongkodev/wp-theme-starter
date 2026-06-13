import Header from './components/Header'
import Hero from './components/Hero'
import PostCard from './components/PostCard'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

const posts = [
  { title: 'Getting Started with WP Themes', excerpt: 'Learn how to build modern WordPress themes using Vite and React for a seamless development experience.', date: 'June 13, 2026', author: 'Admin', slug: 'getting-started' },
  { title: 'Why React + WordPress?', excerpt: 'Discover the benefits of using React to build dynamic, interactive frontends for your WordPress site.', date: 'June 10, 2026', author: 'Admin', slug: 'why-react-wordpress' },
  { title: 'Tailwind CSS Tips & Tricks', excerpt: 'Level up your styling workflow with these essential Tailwind CSS patterns and best practices.', date: 'June 5, 2026', author: 'Admin', slug: 'tailwind-tips' },
  { title: 'Vite for WordPress Development', excerpt: 'Supercharge your build process with Vite — fast HMR, optimized bundling, and zero-config setup.', date: 'May 28, 2026', author: 'Admin', slug: 'vite-wordpress' },
  { title: 'Building a Custom Block', excerpt: 'Step-by-step guide to creating your first custom Gutenberg block with modern tooling.', date: 'May 20, 2026', author: 'Admin', slug: 'custom-block' },
  { title: 'Performance Optimization', excerpt: 'Best practices for optimizing your WordPress theme for speed, SEO, and Core Web Vitals.', date: 'May 15, 2026', author: 'Admin', slug: 'performance' },
]

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Hero />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row">
        <div className="flex-1">
          <h2 className="mb-6 text-2xl font-bold text-heading">Latest Posts</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
        <div className="w-full md:w-80">
          <Sidebar />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
