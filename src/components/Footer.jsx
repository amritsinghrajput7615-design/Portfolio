export default function Footer() {
  return (
    <footer
      className="py-7 px-[8vw] flex items-center justify-between flex-wrap gap-4"
      style={{ borderTop: '1px solid rgba(123,47,255,0.12)' }}
    >
      <span className="text-[13px] text-[rgba(170,175,255,0.35)]">
        © Amrit Kumar 2025. All rights reserved.
      </span>
      <div className="flex gap-2.5">
        {['𝕏', 'in', '⌥', '◎'].map((s, i) => (
          <button key={i} className="social-btn">
            {s}
          </button>
        ))}
      </div>
    </footer>
  )
}
