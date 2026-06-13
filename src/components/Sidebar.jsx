const categories = ['Design', 'Development', 'WordPress', 'React', 'Tailwind CSS']
const recentPosts = [
  'Getting Started with WP Themes',
  'Why React + WordPress?',
  'Tailwind CSS Tips & Tricks',
]

export default function Sidebar() {
  return (
    <aside className="space-y-8">
      <div className="rounded-xl border border-border bg-surface p-6">
        <h3 className="mb-4 text-lg font-semibold text-heading">Categories</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <a
                href={`/category/${cat.toLowerCase()}`}
                className="text-text-muted transition-colors hover:text-accent"
              >
                {cat}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6">
        <h3 className="mb-4 text-lg font-semibold text-heading">Recent Posts</h3>
        <ul className="space-y-3">
          {recentPosts.map((post) => (
            <li key={post}>
              <a
                href="#"
                className="text-sm text-text-muted transition-colors hover:text-accent"
              >
                {post}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
