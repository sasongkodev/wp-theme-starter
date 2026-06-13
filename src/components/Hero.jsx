export default function Hero({ title = 'Welcome to WP Theme', subtitle = 'A modern WordPress starter built with Vite, React & Tailwind CSS' }) {
  return (
    <section className="bg-gradient-to-br from-accent/5 to-accent/10 px-4 py-20 text-center md:py-32">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-heading md:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mb-8 max-w-xl text-lg text-text-muted">
          {subtitle}
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="/blog"
            className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            View Blog
          </a>
          <a
            href="/about"
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-text-muted transition-colors hover:border-text-muted hover:text-heading"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
