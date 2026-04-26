import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import Planet3D from './Planet3D'

const EMAILJS_SERVICE_ID  = 'service_2ei8d2a'
const EMAILJS_TEMPLATE_ID = 'template_p5aczjd'
const EMAILJS_PUBLIC_KEY  = '254JmRZ7naAIS2ztd'

export default function ContactSection({ sectionRef, visible }) {
  const formRef = useRef()
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setStatus('success')
        formRef.current.reset()
      })
      .catch((err) => {
        console.error('EmailJS error:', err)
        setStatus('error')
      })
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-[100px] px-[8vw] relative overflow-hidden"
      style={{ minHeight: 640 }}
    >
      {/* Glow bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 60% 50%,rgba(123,47,255,0.06) 0%,transparent 70%)' }}
      />

      {/* Planet */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: 'min(480px,45vw)', height: 'min(480px,45vw)' }}
      >
        <Planet3D />
      </div>

      {/* Form */}
      <div className="max-w-[500px] relative z-[2]">
        <div className={`fade-left ${visible ? 'visible' : ''}`}>
          <div className="section-label">GET IN TOUCH</div>
          <h2
            className="font-extrabold tracking-[-0.03em] text-white mb-10"
            style={{ fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.05 }}
          >
            Contact<span className="text-[#7b2fff]">.</span>
          </h2>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className={`fade-left ${visible ? 'visible' : ''} flex flex-col gap-[18px]`}
          style={{ transitionDelay: '0.15s' }}
        >
          {/* name — matches {{name}} in template */}
          <div>
            <div className="text-xs font-semibold text-[rgba(200,200,255,0.5)] tracking-[0.06em] uppercase mb-2">
              Your Name*
            </div>
            <input
              className="form-input"
              name="name"
              placeholder="John Doe"
              required
            />
          </div>

          {/* email — matches {{email}} / Reply-To in template */}
          <div>
            <div className="text-xs font-semibold text-[rgba(200,200,255,0.5)] tracking-[0.06em] uppercase mb-2">
              Your Email*
            </div>
            <input
              className="form-input"
              name="email"
              type="email"
              placeholder="johndoe@email.com"
              required
            />
          </div>

          {/* title — matches {{title}} used in Subject line */}
          <div>
            <div className="text-xs font-semibold text-[rgba(200,200,255,0.5)] tracking-[0.06em] uppercase mb-2">
              Subject*
            </div>
            <input
              className="form-input"
              name="title"
              placeholder="Project inquiry"
              required
            />
          </div>

          {/* message — matches {{message}} in template */}
          <div>
            <div className="text-xs font-semibold text-[rgba(200,200,255,0.5)] tracking-[0.06em] uppercase mb-2">
              Your Message*
            </div>
            <textarea
              className="form-input"
              name="message"
              rows={4}
              placeholder="Hello there!"
              style={{ resize: 'vertical' }}
              required
            />
          </div>

          {/* Submit */}
          <div className="mt-2 flex flex-col gap-3">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="send-btn disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message →'}
            </button>

            {status === 'success' && (
              <p className="text-sm text-emerald-400 font-medium">
                ✓ Message sent! I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-rose-400 font-medium">
                ✗ Something went wrong. Please try again.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
