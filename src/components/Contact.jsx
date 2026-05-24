import { useState } from 'react'

const details = [
  {
    label: 'Address',
    value: 'Effiekuma, Ghana',
    icon: <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />,
  },
  {
    label: 'Phone',
    value: '+233 (0) 000 000 000',
    icon: <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />,
  },
  {
    label: 'Email',
    value: 'effiekumasda@gmail.com',
    icon: <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />,
  },
  {
    label: 'Sabbath Services',
    value: 'Every Saturday · 9:30 AM & 11:00 AM',
    icon: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />,
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  const inputClass =
    'w-full border border-[#dde0f0] focus:border-navy outline-none rounded-lg px-4 py-3 text-sm font-inter text-gray-800 transition-colors duration-200 bg-white'

  return (
    <section id="contact" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <span className="inline-block bg-[#e8eaf8] text-navy text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-3">
          Find Us
        </span>
        <h2
          className="font-playfair text-navy leading-tight mb-8"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
        >
          Get in Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Contact info */}
          <div>
            <p className="text-gray-500 leading-relaxed mb-6">
              We would love to hear from you. Visit us any Sabbath (Saturday) or reach
              out through the details below. New members and visitors are warmly welcomed!
            </p>
            <div className="flex flex-col gap-4">
              {details.map((d) => (
                <div key={d.label} className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#e8eaf8] rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-navy">
                      {d.icon}
                    </svg>
                  </div>
                  <div>
                    <strong className="block text-navy text-sm font-semibold">{d.label}</strong>
                    <span className="text-gray-500 text-sm">{d.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-navy text-sm font-semibold">Full Name</label>
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-navy text-sm font-semibold">Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-navy text-sm font-semibold">Subject</label>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select a topic</option>
                <option>General Enquiry</option>
                <option>Prayer Request</option>
                <option>First-time Visitor</option>
                <option>Membership Information</option>
                <option>Community Outreach</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-navy text-sm font-semibold">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your message..."
                required
                rows={5}
                className={`${inputClass} resize-y`}
              />
            </div>
            <button
              type="submit"
              className="bg-navy hover:bg-navy-light text-white font-semibold py-3 rounded-lg text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer border-none"
            >
              Send Message
            </button>
            {submitted && (
              <p className="text-navy text-sm text-center mt-1">
                ✅ Thank you! We'll get back to you soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
