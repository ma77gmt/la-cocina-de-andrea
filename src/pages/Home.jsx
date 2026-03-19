import { useMemo, useState } from "react"
import Hero from "../components/Hero"
import FeaturedProduct from "../components/FeaturedProduct"
import CategoryFilter from "../components/CategoryFilter"
import CakeCard from "../components/CakeCard"
import BrandStory from "../components/BrandStory"
import ProductModal from "../components/ProductModal"
import { cakes, categories } from "../data/cakes"

function Home() {
  const [activeCategory, setActiveCategory] = useState("Todos")
  const [selectedProduct, setSelectedProduct] = useState(null)

  const featuredProduct = cakes.find((cake) => cake.featured)

  const filteredCakes = useMemo(() => {
    if (activeCategory === "Todos") return cakes
    return cakes.filter((cake) => cake.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <section id="inicio">
        <Hero />
      </section>

      <section id="destacado">
        <FeaturedProduct product={featuredProduct} />
      </section>

      <section id="coleccion" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-[var(--gold)]">
            Colección
          </p>
          <h2 className="mt-3 text-4xl font-light text-[var(--chocolate)]">
            Nuestra colección
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-[var(--taupe)]">
            Tartas y especialidades elaboradas con nata casera, fruta fresca,
            bizcochos jugosos e ingredientes seleccionados.
          </p>
        </div>

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredCakes.map((cake) => (
            <CakeCard
              key={cake.id}
              image={cake.image}
              name={cake.name}
              price={cake.price}
              category={cake.category}
              description={cake.description}
              onOpen={() => setSelectedProduct(cake)}
            />
          ))}
        </div>
      </section>

      <section id="marca">
        <BrandStory />
      </section>

      <section id="contacto" className="bg-[var(--cream)] py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[var(--gold)]">
            Contacto
          </p>

          <h2 className="mt-4 text-5xl font-light text-[var(--chocolate)]">
            Encargos personalizados
          </h2>

          <p className="mx-auto mt-6 max-w-2x2 text-center leading-relaxed text-[var(--taupe)]">
            Creamos tartas y mesas dulces para momentos especiales, con una
            estética cuidada y un sabor que marca la diferencia. Si tienes dudas,
            quieres consultar disponibilidad o pedir algo personalizado, escríbenos.
          </p>

          <a
            href="https://wa.me/34654786348?text=Hola,%20me%20gustar%C3%ADa%20hacer%20una%20consulta%20sobre%20vuestros%20productos."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-full bg-green-500 px-8 py-3 text-sm font-medium text-white transition hover:bg-green-600"
          >
            Contactar por WhatsApp
          </a>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}

export default Home