export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Minimalist Watch",
    price: 129.99,
    description: "Elegancia en cada detalle. Reloj minimalista con diseño moderno y acabado premium.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: "Accesorios"
  },
  {
    id: 2,
    name: "Leather Backpack",
    price: 89.99,
    description: "Mochila de cuero genuino con diseño contemporáneo. Perfecta para el día a día.",
    image: "https://images.unsplash.com/photo-1548036820-f5b97875165b?w=400&h=400&fit=crop",
    category: "Accesorios"
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 199.99,
    description: "Sonido de alta fidelidad con cancelación de ruido. Diseño ergonómico y cómodo.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c295051?w=400&h=400&fit=crop",
    category: "Electrónica"
  },
  {
    id: 4,
    name: "Smart Speaker",
    price: 149.99,
    description: "Asistente virtual integrado con sonido envolvente y diseño minimalista.",
    image: "https://images.unsplash.com/photo-1589492477829-5e6231a2d395?w=400&h=400&fit=crop",
    category: "Electrónica"
  },
  {
    id: 5,
    name: "Designer Sunglasses",
    price: 249.99,
    description: "Protección UV400 con marco de acetato premium. Estilo y funcionalidad.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    category: "Accesorios"
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: 179.99,
    description: "Teclado mecánico con switches azules. Personalizable y de alta precisión.",
    image: "https://images.unsplash.com/photo-1595225476374-77ee68980832?w=400&h=400&fit=crop",
    category: "Electrónica"
  }
];
