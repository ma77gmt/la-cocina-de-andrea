import heroImage from "../assets/nata.jpeg"

function Hero() {
  return (
    <section className="bg-[var(--cream)]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[var(--gold)]">
            Colección artesanal
          </p>

          <h2 className="mt-4 text-6xl leading-[0.95] font-light text-[var(--chocolate)] md:text-7xl">
            Pastelería artesana para momentos memorables
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--taupe)] md:text-lg">
            Tartas con nata casera, fruta fresca y bizcochos jugosos.
          </p>
        </div>

        <div>
          <img
            src={heroImage}
            alt="Tarta con nata"
            className="h-[500px] w-full rounded-[2rem] object-cover shadow-xl"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero