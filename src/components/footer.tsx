import Image from 'next/image'

export default async function Footer() {
  const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Events', href: '#events' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-[#4140D1] text-white">
      <div className="container mx-auto flex flex-col gap-6 py-6 md:py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-center md:justify-start gap-3">
          <Image
            src="/logo.png"
            height={30}
            width={60}
            className="h-14 w-14"
            alt="Event Hub Logo"
          />

          <div>
            <p className="text-2xl font-bold uppercase tracking-[0.24em]">
              Event Hub
            </p>
            <p className="text-sm text-white/70">Where moments come alive</p>
          </div>
        </div>

        <nav className="flex items-center justify-center gap-3 text-sm flex-row sm:gap-6 md:items-center md:justify-end">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-white/80"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="">
        <div className="container mx-auto px-6 py-4 text-center text-sm text-white/70">
          &copy; {new Date().getFullYear()} Event Hub. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
