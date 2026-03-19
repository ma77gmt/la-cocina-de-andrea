import chocolat from "../assets/chocolat.jpeg"
import chocolateFrutas from "../assets/chocolateFrutas.jpeg"
import chocolateFrutas2 from "../assets/chocolateFrutas2.jpeg"
import frutas from "../assets/frutas.jpeg"
import galletas from "../assets/galletas.jpg"
import tartaleta from "../assets/tartaleta.jpeg"
import tartaPetit from "../assets/tartaPetit.jpeg"
import alfajores from "../assets/alfajores.jpeg"
import bollitos1 from "../assets/bollitosRellenos.jpeg"
import bollitos2 from "../assets/bollitosRellenos2.jpeg"

export const cakes = [
  {
    id: 1,
    name: "Tarta de nata y fruta fresca",
    price: "32€",
    image: frutas,
    category: "Nata y fruta",
    featured: false,
    description:
      "Nuestra esencia: nata casera, fruta abundante y una textura suave y jugosa.",
    ingredients: [
      "Nata casera",
      "Fruta fresca",
      "Bizcocho artesanal",
      "Huevos",
      "Harina de trigo",
      "Azúcar",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 2,
    name: "Chocolate Signature",
    price: "34€",
    image: chocolat,
    category: "Chocolate",
    featured: false,
    description:
      "Sabor intenso a cacao con una miga tierna y nada seca.",
    ingredients: [
      "Chocolate",
      "Cacao",
      "Huevos",
      "Harina de trigo",
      "Azúcar",
      "Mantequilla",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 3,
    name: "Chocolate y frutos rojos",
    price: "36€",
    image: chocolateFrutas,
    category: "Chocolate y fruta",
    featured: false,
    description:
      "La intensidad del chocolate equilibrada con fruta fresca y un acabado elegante.",
    ingredients: [
      "Chocolate",
      "Frutos rojos",
      "Bizcocho artesanal",
      "Huevos",
      "Harina de trigo",
      "Nata",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 4,
    name: "Selección premium de chocolate y fruta",
    price: "38€",
    image: chocolateFrutas2,
    category: "Chocolate y fruta",
    featured: false,
    description:
      "Una combinación vistosa, fresca y sofisticada para celebraciones especiales.",
    ingredients: [
      "Chocolate",
      "Fruta fresca",
      "Bizcocho artesanal",
      "Huevos",
      "Harina de trigo",
      "Nata",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 5,
    name: "Tartaleta Maison",
    price: "24€",
    image: tartaleta,
    category: "Especialidades",
    featured: false,
    description:
      "Pastelería fina con presentación cuidada y equilibrio perfecto de texturas.",
    ingredients: [
      "Masa sablé",
      "Crema",
      "Fruta",
      "Mantequilla",
      "Harina de trigo",
      "Huevos",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 6,
    name: "Petit Cake Artesanal",
    price: "20€",
    image: tartaPetit,
    category: "Especialidades",
    featured: false,
    description:
      "Formato individual con sabor delicado y una elaboración artesana impecable.",
    ingredients: [
      "Bizcocho artesanal",
      "Crema",
      "Huevos",
      "Harina de trigo",
      "Azúcar",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 7,
    name: "Alfajores de la casa",
    price: "16€",
    image: alfajores,
    category: "Alfajores",
    featured: true,
    description:
      "Uno de nuestros productos estrella: delicados, suaves y con un relleno irresistible.",
    ingredients: [
      "Maicena",
      "Harina de trigo",
      "Mantequilla",
      "Dulce de leche",
      "Coco rallado",
      "Huevos",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 8,
    name: "Galletas artesanas",
    price: "18€",
    image: galletas,
    category: "Especialidades",
    featured: false,
    description:
      "Piezas dulces elaboradas con mimo, perfectas para acompañar café o té.",
    ingredients: [
      "Harina de trigo",
      "Mantequilla",
      "Azúcar",
      "Huevos",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 9,
    name: "Bollitos rellenos clásicos",
    price: "14€",
    image: bollitos1,
    category: "Especialidades",
    featured: false,
    description:
      "Bollería tierna con relleno cremoso y acabado casero de alta calidad.",
    ingredients: [
      "Harina de trigo",
      "Leche",
      "Mantequilla",
      "Huevos",
      "Relleno cremoso",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
  {
    id: 10,
    name: "Bollitos rellenos premium",
    price: "15€",
    image: bollitos2,
    category: "Especialidades",
    featured: false,
    description:
      "Una versión especial de nuestra bollería más apetecible.",
    ingredients: [
      "Harina de trigo",
      "Leche",
      "Mantequilla",
      "Huevos",
      "Relleno especial",
    ],
    allergens: ["Gluten", "Huevos", "Lácteos"],
  },
]

export const categories = [
  "Todos",
  "Nata y fruta",
  "Chocolate",
  "Chocolate y fruta",
  "Especialidades",
  "Alfajores",
]