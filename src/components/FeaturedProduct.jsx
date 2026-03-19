function FeaturedProduct({ product }) {
  if (!product) return null

  return (
    <section className="bg-[var(--ivory)] py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] shadow-xl">
          <img
            src={product.image}
            alt={product.name}
            className="h-[500px] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[var(--gold)]">
            Producto estrella
          </p>

          <h2 className="mt-4 text-5xl font-light text-[var(--chocolate)] md:text-6xl">
            {product.name}
          </h2>

          <p className="mt-6 text-lg leading-8 text-[var(--taupe)]">
            Nuestros alfajores se han convertido en una de las especialidades
            más queridas de la casa. Suaves, delicados y con un relleno
            generoso, destacan por su sabor auténtico y por dejar ganas de
            repetir.
          </p>

          <div className="mt-8 flex items-center gap-6">
            <span className="text-2xl text-[var(--rose)]">{product.price}</span>

            <a
              href="#coleccion"
              className="rounded-full bg-[var(--gold)] px-7 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Ver colección
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProduct