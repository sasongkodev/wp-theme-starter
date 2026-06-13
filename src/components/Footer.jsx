export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface-alt">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-heading">
              WP Theme
            </h4>
            <p className="text-sm text-text-muted leading-relaxed">
              A modern WordPress starter template powered by Vite, React, and Tailwind CSS.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-heading">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li><a href="/" className="hover:text-accent">Home</a></li>
              <li><a href="/blog" className="hover:text-accent">Blog</a></li>
              <li><a href="/about" className="hover:text-accent">About</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-heading">
              Follow
            </h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li><a href="#" className="hover:text-accent">GitHub</a></li>
              <li><a href="#" className="hover:text-accent">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-text-muted">
          &copy; {year} WP Theme. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
