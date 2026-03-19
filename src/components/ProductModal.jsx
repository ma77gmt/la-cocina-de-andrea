function ProductModal({ product, onClose }) {
  if (!product) return null

  const whatsappMessage = encodeURIComponent(
    `Hola Andrea, me gustaría pedir información sobre "${product.name}".`
  )

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-8">
      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-[var(--ivory)] shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-sm text-[var(--chocolate)] shadow-md transition hover:bg-[var(--cream)]"
        >
          Cerrar
        </button>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="h-full">
            <img
              src={product.image}
              alt={product.name}
              className="h-full min-h-[320px] w-full rounded-t-[2rem] object-cover md:rounded-l-[2rem] md:rounded-tr-none"
            />
          </div>

          <div className="p-8 md:p-10">
            <p className="text-[11px] uppercase tracking-[0.35em] text-[var(--gold)]">
              {product.category}
            </p>

            <div className="mt-3 flex items-start justify-between gap-4">
              <h2 className="text-4xl font-medium text-[var(--chocolate)] md:text-5xl">
                {product.name}
              </h2>

              <span className="rounded-full bg-[var(--cream)] px-4 py-2 text-sm text-[var(--rose)]">
                {product.price}
              </span>
            </div>

            <p className="mt-6 text-base leading-8 text-[var(--taupe)]">
              {product.description}
            </p>

            <div className="mt-8">
              <h3 className="text-2xl font-medium text-[var(--chocolate)]">
                Ingredientes
              </h3>

              <ul className="mt-4 flex flex-wrap gap-3">
                {product.ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-full bg-[var(--cream)] px-4 py-2 text-sm text-[var(--chocolate)]"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-medium text-[var(--chocolate)]">
                Alérgenos
              </h3>

              <ul className="mt-4 flex flex-wrap gap-3">
                {product.allergens.map((allergen) => (
                  <li
                    key={allergen}
                    className="rounded-full border border-[var(--rose)] px-4 py-2 text-sm text-[var(--rose)]"
                  >
                    {allergen}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/34654786348?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block rounded-full bg-[var(--gold)] px-8 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal