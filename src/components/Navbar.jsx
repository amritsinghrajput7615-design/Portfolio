export default function Navbar({ scrolled, activeNav, scrollTo }) {
  return (
    <nav
      className="navbar-appear fixed top-0 left-0 right-0 z-[100] h-16 flex items-center px-10 transition-all duration-400"
      style={{
        background: scrolled ? 'rgba(11,11,30,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(123,47,255,0.12)' : 'none',
      }}
    >
      {/* Spacer for logo area */}
      <div className="w-[200px] flex-shrink-0" />

      <div className="flex items-center gap-7">
        {['about', 'work', 'contact'].map((id, i) => (
          <button
            key={id}
            className={`nav-link-item nav-link-drop ${activeNav.toLowerCase() === id ? 'active' : ''}`}
            style={{ animationDelay: `${i * 0.08}s` }}
            onClick={() => scrollTo(id)}
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
       
      </div>
    </nav>
  )
}
