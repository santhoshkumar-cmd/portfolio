export default function AnimatedBackground() {
  return (
    <div className="bg-decor" aria-hidden="true">
      <div className="bg-decor-grid" />
      <div className="bg-decor-accent bg-decor-accent--top" />
      <div className="bg-decor-accent bg-decor-accent--bottom" />
    </div>
  )
}
