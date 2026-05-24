import SDALogo from './SDALogo'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-16 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d0e3f 0%, #121358 50%, #1a1c7a 100%)',
      }}
    >
      {/* Subtle dot pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <SDALogo className="w-28 h-28 mb-6 drop-shadow-2xl relative z-10" />

      <p className="relative z-10 text-[#a0aacc] text-sm tracking-[0.15em] uppercase mb-4 font-inter">
        Seventh-day Adventist Church
      </p>

      <h1 className="relative z-10 font-playfair text-white leading-tight mb-4 max-w-3xl"
          style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
        Welcome to Effiekuma SDA Church
      </h1>

      <p className="relative z-10 text-[#c0c8e8] text-lg leading-relaxed max-w-xl mb-10 font-inter">
        A community of faith rooted in the love of God, committed to worship,
        fellowship, and service in Effiekuma and beyond.
      </p>

      <div className="relative z-10 flex flex-wrap gap-4 justify-center">
        <a
          href="#services"
          className="bg-white text-navy font-semibold px-8 py-3 rounded-full text-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl no-underline"
        >
          Join Us for Worship
        </a>
        <a
          href="#about"
          className="border-2 border-white/50 hover:border-white text-white font-semibold px-8 py-3 rounded-full text-sm transition-all duration-200 hover:bg-white/10 no-underline"
        >
          Learn More
        </a>
      </div>
    </section>
  )
}
