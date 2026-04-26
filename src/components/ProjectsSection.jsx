import { PROJECTS } from '../data'

export default function ProjectsSection({ sectionRef, visible }) {

  const handleLinkClick = (url) => {
    window.open(url, '_blank');
  }
  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-[100px] px-[8vw]"
      style={{ background: 'rgba(255,255,255,0.01)' }}
    >
      <div className="max-w-[960px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''} mb-5`}>
          <div className="section-label">MY WORK</div>
          <h2
            className="font-extrabold tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.05 }}
          >
            Projects<span className="text-[#7b2fff]">.</span>
          </h2>
          <p className="text-[15px] text-[rgba(170,175,255,0.45)] max-w-[540px] leading-[1.75] mt-3.5">
            Following projects showcase my skills through real-world examples. Each project is linked to its code repository and live demo.
          </p>
        </div>

        <div
          className="grid gap-6 mt-[52px]"
          style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}
        >
          {PROJECTS.map((p, i) => (
            <div
              key={i}
              className={`project-card group fade-up ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Image area */}
              <div className="h-[200px] relative overflow-hidden">
                <img
                  src={p.img}
                  alt={p.imgAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ display: 'block' }}
                />
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, rgba(11,11,30,0.1), rgba(11,11,30,0.55))' }}
                />
                {/* Action buttons */}
                <div className="absolute top-3 right-3 flex gap-1.5">
                  {['↗'].map((icon, j) => (
                    <div
                      key={j}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs cursor-pointer backdrop-blur-sm"
                      style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}
                      onClick={() => handleLinkClick(p.url)}
                    >
                      {icon}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {p.tags.map((t, j) => (
                    <span key={j} className="tag">{t}</span>
                  ))}
                </div>
                <h3 className="text-lg font-bold mb-2 tracking-[-0.02em]">{p.title}</h3>
                <p className="text-[13px] text-[rgba(170,175,255,0.5)] leading-[1.7]">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
