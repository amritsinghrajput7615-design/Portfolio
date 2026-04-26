import WaveCanvas from './WaveCanvas'

export default function HeroSection({ scrollTo }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      <WaveCanvas />

      {/* Radial glow */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '20%',
          right: '10%',
          width: 500,
          height: 500,
          background: 'radial-gradient(circle,rgba(123,47,255,0.18) 0%,transparent 70%)',
        }}
      />

      {/* Hero text */}
      <div className="relative z-[2] px-[8vw] max-w-[680px]">
        {/* Available badge */}
        <div className="flex items-center gap-2 mb-5">
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#7b2fff]"
            style={{ boxShadow: '0 0 8px #7b2fff', animation: 'pulse2 2s infinite' }}
          />
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7b2fff]">
            Available for work
          </span>
        </div>

        <h1 className="font-extrabold leading-[1.06] tracking-[-0.04em] mb-5" style={{ fontSize: 'clamp(42px,6vw,80px)' }}>
          Hi, I'm{' '}
          <span
            style={{
              background: 'linear-gradient(90deg,#7b2fff,#00c3ff,#7b2fff)',
              backgroundSize: '200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'gradShift 4s ease infinite',
            }}
          >
            Amrit Kumar
          </span>
        </h1>

        <p className="text-lg text-[rgba(180,180,255,0.55)] leading-[1.7] mb-9 max-w-[480px]">
          I develop 3D visuals, user interfaces and web applications
        </p>

        <div className="flex gap-3.5">
          <button className="send-btn" onClick={() => scrollTo('work')}>
            View My Work
          </button>
          <button
            className="px-9 py-3.5 bg-transparent border border-[rgba(123,47,255,0.4)] rounded-full text-[rgba(200,205,255,0.7)] text-sm font-medium font-sora cursor-pointer transition-all duration-250 hover:border-[#7b2fff] hover:text-white"
            onClick={() => scrollTo('contact')}
          >
            Contact Me
          </button>
        </div>
      </div>

      {/* Code card */}
      <div
        className="absolute right-[5%] bottom-[8%] z-[2]"
        style={{
          width: 'min(520px,48vw)',
          animation: 'float 6s ease-in-out infinite',
        }}
      >
        <div
          className="rounded-2xl p-6 backdrop-blur-md"
          style={{
            background: 'rgba(123,47,255,0.08)',
            border: '1px solid rgba(123,47,255,0.2)',
            boxShadow: '0 0 60px rgba(123,47,255,0.15)',
          }}
        >
          {/* Window dots */}
          <div className="flex gap-1.5 mb-3">
            {['#ff5f57', '#ffbd2e', '#28c840'].map((c) => (
              <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            ))}
          </div>

          <div className="font-mono text-[11px] leading-[1.8] text-[rgba(255,255,255,0.7)]">
            <div>
              <span style={{ color: '#569cd6' }}>const</span>{' '}
              <span style={{ color: '#9cdcfe' }}>portfolio</span>{' '}
              <span style={{ color: '#d4d4d4' }}>=</span>{' '}
              <span style={{ color: '#ce9178' }}>{'{'}</span>
            </div>
            <div className="pl-4">
              <span style={{ color: '#9cdcfe' }}>name</span>
              <span style={{ color: '#d4d4d4' }}>:</span>{' '}
              <span style={{ color: '#ce9178' }}>"Amrit Kumar"</span>,
            </div>
            <div className="pl-4">
              <span style={{ color: '#9cdcfe' }}>role</span>
              <span style={{ color: '#d4d4d4' }}>:</span>{' '}
              <span style={{ color: '#ce9178' }}>"Full Stack Dev"</span>,
            </div>
            <div className="pl-4">
              <span style={{ color: '#9cdcfe' }}>skills</span>
              <span style={{ color: '#d4d4d4' }}>:</span>{' '}
              <span style={{ color: '#4fc1ff' }}>["React", "3D", "Node"]</span>,
            </div>
            <div className="pl-4">
              <span style={{ color: '#9cdcfe' }}>passion</span>
              <span style={{ color: '#d4d4d4' }}>:</span>{' '}
              <span style={{ color: '#ce9178' }}>"Building great UX"</span>
            </div>
            <div>
              <span style={{ color: '#ce9178' }}>{'}'}</span>;
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[rgba(120,120,190,0.3)] text-[10px] tracking-[0.12em] uppercase">
        <div
          className="w-px h-10"
          style={{
            background: 'linear-gradient(to bottom,rgba(123,47,255,0.5),transparent)',
            animation: 'pulse2 2s infinite',
          }}
        />
        scroll
      </div>
    </section>
  )
}
