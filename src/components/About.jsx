import SDALogo from './SDALogo'

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-[#f4f5f9]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Image block */}
        <div className="relative">
          <div
            className="w-full h-80 md:h-96 rounded-2xl flex flex-col items-center justify-center gap-4 text-white/80"
            style={{ background: 'linear-gradient(135deg, #121358 0%, #1a1c7a 100%)' }}
          >
            <SDALogo className="w-20 h-20 opacity-60" />
            <span className="text-sm italic opacity-60">Effiekuma SDA Church</span>
          </div>
          <div className="absolute -bottom-4 -right-2 md:-right-5 bg-navy text-white rounded-xl px-5 py-3 text-center shadow-xl">
            <strong className="block text-3xl font-playfair">SDA</strong>
            <span className="text-[#b0b8e0] text-xs tracking-wide">Since Est.</span>
          </div>
        </div>

        {/* Text */}
        <div className="pt-4">
          <span className="inline-block bg-[#e8eaf8] text-navy text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-3">
            About Us
          </span>
          <h2 className="font-playfair text-navy leading-tight mb-4"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>
            A Church Built on Faith &amp; Community
          </h2>
          <p className="text-gray-500 leading-relaxed mb-4">
            Effiekuma SDA Church is a warm, welcoming congregation of the Seventh-day
            Adventist Church, located in Effiekuma. We are a family of believers
            dedicated to sharing the love of Jesus Christ through worship, Bible study,
            and community outreach.
          </p>
          <p className="text-gray-500 leading-relaxed mb-6">
            We believe in the soon return of Jesus Christ and are committed to helping
            every member and visitor grow in their walk with God. Whether you are a
            long-time Adventist or exploring faith for the first time, you are always
            welcome here.
          </p>
          <a
            href="#contact"
            className="inline-block bg-navy text-white font-semibold px-7 py-3 rounded-full text-sm transition-all duration-200 hover:bg-navy-light hover:-translate-y-1 no-underline"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
