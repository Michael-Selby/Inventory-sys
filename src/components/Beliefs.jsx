const beliefs = [
  {
    num: '01',
    title: 'The Holy Scriptures',
    desc: 'The Bible is the written Word of God, the supreme authority in all matters of faith and practice.',
  },
  {
    num: '02',
    title: 'The Trinity',
    desc: 'One God — Father, Son, and Holy Spirit — a unity of three co-eternal Persons.',
  },
  {
    num: '03',
    title: 'Salvation by Grace',
    desc: 'Salvation is a gift of God\'s grace through faith in Jesus Christ alone, not earned by works.',
  },
  {
    num: '04',
    title: 'The Sabbath',
    desc: 'The seventh-day Sabbath (Saturday) is a holy day of rest, worship, and fellowship with God.',
  },
  {
    num: '05',
    title: 'Second Coming of Christ',
    desc: 'Jesus Christ will return visibly, gloriously, and soon to bring redemption to His people.',
  },
  {
    num: '06',
    title: 'Healthy Living',
    desc: 'Our bodies are temples of the Holy Spirit — we honour God through wholesome, healthy lifestyles.',
  },
]

export default function Beliefs() {
  return (
    <section id="beliefs" className="py-20 px-6 bg-navy">
      <div className="max-w-5xl mx-auto">
        <span className="inline-block bg-white/10 text-white text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-3">
          What We Believe
        </span>
        <h2
          className="font-playfair text-white leading-tight mb-3"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
        >
          Our Core Beliefs
        </h2>
        <p className="text-[#9ba5cc] text-base leading-relaxed max-w-xl mb-10">
          Seventh-day Adventists hold 28 Fundamental Beliefs rooted entirely in Scripture.
          Here are a few pillars of our faith.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {beliefs.map((b) => (
            <div
              key={b.num}
              className="bg-white/5 border border-white/10 rounded-xl p-5 transition-all duration-200 hover:bg-white/10"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white text-xs font-bold mb-3">
                {b.num}
              </span>
              <h4 className="text-white font-semibold text-base mb-2">{b.title}</h4>
              <p className="text-[#8a96c0] text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
