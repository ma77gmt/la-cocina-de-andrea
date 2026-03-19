function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="mb-12 flex flex-wrap gap-3">
      {categories.map((category) => {
        const isActive = activeCategory === category

        return (
          <button
            key={category}
            onClick={() => onChange(category)}
            className={`rounded-full px-5 py-2 text-sm transition ${
              isActive
                ? "bg-[var(--chocolate)] text-white"
                : "bg-white text-[var(--chocolate)] hover:bg-[var(--rose)] hover:text-white"
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryFilter