import { TESTIMONIALS } from '../data'

export default function TestimonialsSection({ sectionRef, visible }) {
  return (
    <section id="testimonials" ref={sectionRef} className="py-[100px] px-[8vw]">
      <div className="max-w-[960px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''} mb-[52px]`}>
          <div className="section-label">WHAT OTHERS SAY</div>
          <h2
            className="font-extrabold tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.05 }}
          >
            Testimonials<span className="text-[#7b2fff]">.</span>
          </h2>
        </div>

        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`testi-card fade-up ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="text-[42px] text-[#7b2fff] leading-none mb-4 opacity-70">"</div>
              <p className="text-[14.5px] text-[rgba(200,205,255,0.7)] leading-[1.75] mb-6">{t.quote}</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,#7b2fff,#00c3ff)' }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-[rgba(170,175,255,0.4)] mt-0.5">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
