import { EXPERIENCE } from '../data'

export default function ExperienceSection({ sectionRef, visible }) {
  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-[100px] px-[8vw] relative overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.01)' }}
    >
      <div className="max-w-[900px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''} text-center mb-[70px]`}>
          <div className="section-label">MY JOURNEY</div>
          <h2
            className="font-extrabold tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.05 }}
          >
            Experience<span className="text-[#7b2fff]">.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="timeline-line" />

          <div className="flex flex-col gap-[60px]">
            {EXPERIENCE.map((e, i) => (
              <div
                key={i}
                className="grid items-center"
                style={{ gridTemplateColumns: '1fr 60px 1fr' }}
              >
                {/* Left slot */}
                <div
                  className={`fade-left ${visible ? 'visible' : ''} text-right pr-8`}
                  style={{
                    transitionDelay: `${i * 0.15}s`,
                    opacity: e.side === 'right' ? 0 : undefined,
                    pointerEvents: e.side === 'right' ? 'none' : undefined,
                  }}
                >
                  {e.side === 'left' && (
                    <div className="timeline-card">
                      <div className="text-xs text-[#7b2fff] font-semibold tracking-[0.06em] mb-1.5">{e.period}</div>
                      <h3 className="text-lg font-bold mb-1">{e.role}</h3>
                      <div className="text-[13px] text-[rgba(200,200,255,0.45)] mb-3.5 italic">{e.company}</div>
                      <ul className="list-none p-0">
                        {e.points.map((p, j) => (
                          <li key={j} className="text-[13px] text-[rgba(170,175,255,0.5)] leading-[1.65] mb-1.5 flex items-start gap-2 text-left">
                            <span className="text-[#7b2fff] mt-0.5 flex-shrink-0">▸</span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Center dot */}
                <div className="flex justify-center">
                  <div className="glow-dot" />
                </div>

                {/* Right slot */}
                <div
                  className={`fade-right ${visible ? 'visible' : ''} pl-8`}
                  style={{
                    transitionDelay: `${i * 0.15}s`,
                    opacity: e.side === 'left' ? 0 : undefined,
                    pointerEvents: e.side === 'left' ? 'none' : undefined,
                  }}
                >
                  {e.side === 'right' && (
                    <div className="timeline-card">
                      <div className="text-xs text-[#7b2fff] font-semibold tracking-[0.06em] mb-1.5">{e.period}</div>
                      <h3 className="text-lg font-bold mb-1">{e.role}</h3>
                      <div className="text-[13px] text-[rgba(200,200,255,0.45)] mb-3.5 italic">{e.company}</div>
                      <ul className="list-none p-0">
                        {e.points.map((p, j) => (
                          <li key={j} className="text-[13px] text-[rgba(170,175,255,0.5)] leading-[1.65] mb-1.5 flex items-start gap-2">
                            <span className="text-[#00c3ff] mt-0.5 flex-shrink-0">▸</span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
