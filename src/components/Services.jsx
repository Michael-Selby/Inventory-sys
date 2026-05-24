const services = [
  {
    title: 'Sabbath School',
    description: 'In-depth Bible study and discussion for all ages every Saturday morning.',
    time: 'Saturday · 9:30 AM',
    icon: (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
    ),
  },
  {
    title: 'Divine Service',
    description: 'Our main weekly worship service with praise, prayer, and preaching from the Word.',
    time: 'Saturday · 11:00 AM',
    icon: <path d="M12 3L2 9v13h7v-7h6v7h7V9Z" />,
  },
  {
    title: 'Prayer Meeting',
    description: 'Midweek fellowship and prayer for the church and community needs.',
    time: 'Wednesday · 6:00 PM',
    icon: (
      <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" />
    ),
  },
  {
    title: 'Youth Programme',
    description: 'Adventist Youth (AY) meetings for young people to grow, connect, and serve.',
    time: 'Saturday · 4:00 PM',
    icon: (
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <span className="inline-block bg-[#e8eaf8] text-navy text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-3">
          Worship Schedule
        </span>
        <h2
          className="font-playfair text-navy leading-tight mb-3"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
        >
          Join Us for Services
        </h2>
        <p className="text-gray-500 text-base leading-relaxed max-w-xl mx-auto mb-10">
          We gather every week to worship, study God's Word, and grow in faith. All are welcome!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white border border-[#e2e4f0] rounded-2xl p-6 text-center transition-all duration-200 hover:border-navy hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-[#e8eaf8] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-navy">
                  {s.icon}
                </svg>
              </div>
              <h3 className="font-playfair text-navy text-lg mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.description}</p>
              <span className="inline-block bg-navy text-white text-xs font-semibold px-4 py-1 rounded-full">
                {s.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
