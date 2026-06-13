export default function PostCard({ title, excerpt, date, author, slug }) {
  return (
    <article className="group rounded-xl border border-border bg-surface p-6 transition-shadow hover:shadow-lg">
      <div className="mb-2 flex items-center gap-2 text-sm text-text-muted">
        <time dateTime={date}>{date}</time>
        <span>·</span>
        <span>{author}</span>
      </div>
      <h2 className="mb-2 text-xl font-semibold text-heading group-hover:text-accent">
        <a href={`/blog/${slug}`}>{title}</a>
      </h2>
      <p className="text-text-muted leading-relaxed">{excerpt}</p>
    </article>
  )
}
