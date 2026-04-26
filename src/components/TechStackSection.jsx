import { TECH } from '../data'
import Hex from './Hex'

export default function TechStackSection({ sectionRef, visible }) {
  return (
    <section id="skills" ref={sectionRef} className="py-[100px] px-[8vw]">
      <div className="max-w-[860px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''} text-center mb-14`}>
          <div className="section-label">MY ARSENAL</div>
          <h2
            className="font-extrabold tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.05 }}
          >
            Tech Stack<span className="text-[#7b2fff]">.</span>
          </h2>
        </div>

        <div
          className={`fade-up ${visible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.2s' }}
        >
          <div className="flex flex-wrap gap-2.5 justify-center">
            {TECH.map((t, i) => (
              <Hex key={i} {...t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
