import Link from "next/link"

const footerLinks = {
  Vehicles: [
    { label: "RC Cars", href: "/vehicles/rc-cars" },
    { label: "Drones", href: "/vehicles/drones" },
    { label: "Mountain Riders", href: "/vehicles/mountain-riders" },
    { label: "Trucks", href: "/vehicles/trucks" },
    { label: "Configure", href: "/configure" },
  ],
  Services: [
    { label: "Parts & Accessories", href: "/parts" },
    { label: "Rental", href: "/rental" },
    { label: "Service Centers", href: "/service" },
    { label: "Warranty", href: "/warranty" },
  ],
  Support: [
    { label: "Help Center", href: "/faq" },
    { label: "Contact Support", href: "/support" },
    { label: "Track Order", href: "/orders" },
    { label: "Returns", href: "/returns" },
  ],
  Company: [
    { label: "About", href: "/#about" },
    { label: "Vision", href: "/#vision" },
    { label: "Careers", href: "/careers" },
    { label: "Reserve", href: "/reserve" },
  ],
}

const socialLinks = [
  { label: "X", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "LinkedIn", href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-xl font-bold tracking-[0.2em] text-foreground">
                SCAALR
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              The future standard of transportation. From RC to full-scale automotive.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={link.label}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground tracking-wide">
                {category}
              </h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} SCAALR Technologies. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Founded by Adhin. Engineered for the future.
          </p>
        </div>
      </div>
    </footer>
  )
}
