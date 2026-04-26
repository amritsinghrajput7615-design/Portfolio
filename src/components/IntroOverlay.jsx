export default function IntroOverlay({ iPhase, introDone, scrollTo }) {
  return (
    <>
      {/* Dark veil */}
      {iPhase < 7 && (
        <div className="intro-overlay fixed inset-0 z-[500] flex items-center justify-center pointer-events-all">
          <div
            className="absolute inset-0 bg-[#0b0b1e] transition-opacity duration-[1200ms] ease-in-out"
            style={{ opacity: iPhase >= 6 ? 0 : 1 }}
          />
          <div
            className="absolute top-1/2 left-1/2 w-[560px] h-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none transition-opacity duration-[600ms] ease-in-out"
            style={{
              background: 'radial-gradient(ellipse,rgba(123,47,255,0.18) 0%,transparent 70%)',
              opacity: iPhase >= 1 && iPhase < 6 ? 1 : 0,
            }}
          />
        </div>
      )}

      {/* Animated title → permanent nav logo */}
      <div
        className={`intro-title${iPhase >= 6 ? ' phase-fly' : ''}`}
        style={{
          top: iPhase >= 6 ? '20px' : '50%',
          left: iPhase >= 6 ? '40px' : '50%',
          transform:
            iPhase >= 6
              ? 'scale(0.26)'
              : 'translate(-50%,-50%) scale(1)',
          transformOrigin: 'left top',
          pointerEvents: introDone ? 'auto' : 'none',
          cursor: introDone ? 'pointer' : 'default',
        }}
        onClick={() => introDone && scrollTo('home')}
      >
        <span
          className="t-vivek"
          style={{
            opacity: iPhase >= 1 ? 1 : 0,
            transform:
              iPhase >= 1
                ? iPhase >= 2
                  ? 'scale(1) translateX(-8px)'
                  : 'scale(1) translateX(0)'
                : 'scale(0.02) translateX(0)',
            filter: iPhase >= 1 ? 'blur(0px)' : 'blur(20px)',
          }}
        >
          Amrit.
        </span>

        <span
          className={`t-divider${iPhase === 4 ? ' morphing' : ''}`}
          style={{
            opacity: iPhase >= 2 ? 1 : 0,
            transform:
              iPhase >= 2
                ? 'translateX(0) scale(1)'
                : 'translateX(28px) scale(0.2)',
          }}
        >
          {iPhase >= 4 ? '|' : '</>'}
        </span>

        <span
          className="t-dev"
          style={{
            opacity: iPhase >= 4 ? 1 : 0,
            transform:
              iPhase >= 4
                ? 'translateX(0) scale(1)'
                : 'translateX(-8px) scale(0.85)',
            filter: iPhase >= 4 ? 'blur(0px)' : 'blur(6px)',
          }}
        >
          Developer
        </span>
      </div>

      {/* Bouncing ball — phase 3 only */}
      {iPhase === 3 && <div className="intro-ball" />}
    </>
  )
}
