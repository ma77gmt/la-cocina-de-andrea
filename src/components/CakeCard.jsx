function CakeCard({ image, name, price, category, description, onOpen }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] bg-[var(--ivory)] shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)]">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/10 opacity-0 transition duration-300 group-hover:opacity-100" />

        <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 transition duration-300 group-hover:opacity-100">
          <button
            onClick={onOpen}
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-[var(--chocolate)] shadow-md transition hover:bg-[var(--cream)]"
          >
            Ver detalle
          </button>
        </div>
      </div>

      <div className="p-6">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[var(--gold)]">
          {category}
        </p>

        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="max-w-[70%] text-3xl leading-tight font-medium text-[var(--chocolate)]">
            {name}
          </h3>

          <span className="rounded-full bg-[var(--cream)] px-3 py-1 text-sm text-[var(--rose)]">
            {price}
          </span>
        </div>

        <p className="mt-4 text-sm leading-7 text-[var(--taupe)] md:text-base">
          {description}
        </p>
      </div>
    </article>
  )
}

export default CakeCard