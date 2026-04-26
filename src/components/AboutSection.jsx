import { SKILLS } from '../data'

export default function AboutSection({ sectionRef, visible }) {
  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-[120px] px-[8vw] relative"
    >
      <div className="max-w-[900px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <div className="section-label">WHAT I DO</div>
          <h2
            className="font-extrabold tracking-[-0.03em] text-white mb-4"
            style={{ fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.05, marginBottom: 16 }}
          >
            I build things for the{' '}
            <span className="text-[#7b2fff]">web</span>
            <span className="text-[#7b2fff]">.</span>
          </h2>
          <p className="text-base text-[rgba(170,175,255,0.5)] max-w-[580px] leading-[1.75] mb-[60px]">
            Passionate about creating digital experiences that combine beautiful design with robust engineering. Every project is a chance to push boundaries.
          </p>
        </div>

        <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>
          {SKILLS.map((s, i) => (
            <div
              key={i}
              className={`skill-card fade-up ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="text-[40px] mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold mb-2.5 tracking-[-0.02em]">{s.title}</h3>
              <p className="text-[13.5px] text-[rgba(170,175,255,0.5)] leading-[1.7]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
