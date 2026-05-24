import SDALogo from './SDALogo'

export default function Footer() {
  return (
    <footer className="bg-[#0d0e3f] text-[#8a96c0] text-center py-8 px-4 text-sm font-inter">
      <div className="flex items-center justify-center gap-3 mb-3">
        <SDALogo className="w-9 h-9" />
        <span className="font-playfair text-white text-lg">Effiekuma SDA Church</span>
      </div>
      <p>Seventh-day Adventist Church &nbsp;·&nbsp; Effiekuma, Ghana</p>
      <p className="mt-2">
        &copy; {new Date().getFullYear()} Effiekuma SDA Church. All rights reserved.
        &nbsp;|&nbsp;
        <a
          href="https://www.adventist.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#b0b8e0] hover:text-white transition-colors no-underline"
        >
          adventist.org
        </a>
      </p>
    </footer>
  )
}
