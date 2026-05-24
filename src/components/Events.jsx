const events = [
  {
    day: '07',
    month: 'Jun',
    title: 'Evangelism Week of Prayer',
    desc: 'A week of powerful revival meetings open to the entire community. 6:00 PM nightly.',
  },
  {
    day: '14',
    month: 'Jun',
    title: 'Community Health Outreach',
    desc: 'Free health screening and education for the Effiekuma community. 9:00 AM – 2:00 PM.',
  },
  {
    day: '21',
    month: 'Jun',
    title: 'Pathfinder Club Investiture',
    desc: 'Annual ceremony honouring our Pathfinder members. All families welcome.',
  },
  {
    day: '05',
    month: 'Jul',
    title: 'Church Anniversary Celebration',
    desc: 'Special worship service and fellowship lunch to celebrate God\'s faithfulness.',
  },
]

export default function Events() {
  return (
    <section id="events" className="py-20 px-6 bg-[#f4f5f9]">
      <div className="max-w-5xl mx-auto">
        <span className="inline-block bg-[#e8eaf8] text-navy text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-3">
          Church Calendar
        </span>
        <h2
          className="font-playfair text-navy leading-tight mb-3"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
        >
          Upcoming Events
        </h2>
        <p className="text-gray-500 text-base leading-relaxed max-w-xl mb-8">
          Stay connected with what is happening at Effiekuma SDA Church.
        </p>

        <div className="flex flex-col gap-4">
          {events.map((e) => (
            <div
              key={e.title}
              className="flex items-center gap-5 bg-white border border-[#e2e4f0] rounded-xl px-5 py-4 transition-all duration-200 hover:border-navy hover:shadow-lg"
            >
              <div className="bg-navy text-white rounded-xl px-4 py-2 text-center min-w-[60px] flex-shrink-0">
                <strong className="block text-2xl leading-none font-playfair">{e.day}</strong>
                <span className="text-[#a0b0d0] text-[0.65rem] uppercase tracking-widest">{e.month}</span>
              </div>
              <div>
                <h4 className="text-navy font-semibold text-base mb-1">{e.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
