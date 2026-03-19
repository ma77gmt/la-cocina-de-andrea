function Navbar() {
  const links = [
    { label: "Inicio", href: "#inicio" },
    { label: "Alfajores", href: "#destacado" },
    { label: "Colección", href: "#coleccion" },
    { label: "Marca", href: "#marca" },
    { label: "Contacto", href: "#contacto" },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[var(--cream)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="block">
          <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--taupe)]">
            Alta Repostería
          </p>
          <h1 className="text-3xl font-medium tracking-[0.04em] text-[var(--chocolate)]">
            Andrea’s Bakery
          </h1>
        </a>

        <nav>
          <ul className="flex gap-8 text-sm font-light text-[var(--chocolate)]">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative transition hover:text-[var(--rose)] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[var(--rose)] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar