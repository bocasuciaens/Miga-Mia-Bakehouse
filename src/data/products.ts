export type ProductCategory = 'masa-madre' | 'bolleria';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  image?: string;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  description: string;
  image: string;
  variants: ProductVariant[];
}

export interface CartItemMeta {
  hogaza?: string;
  bun?: string;
  poundCake?: string;
  mode?: 'same' | 'mix';
  flavors?: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  variantLabel: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image: string;
  meta?: CartItemMeta;
}

export type DeliveryMethod = 'delivery' | 'pickup';

export type RemainingPaymentMethod = 'transferencia' | 'terminal' | 'efectivo';

export type BreadPresentation = 'Entero' | 'Rebanado';

export interface PendingOrder {
  id: string;
  createdAt: string;
  confirmedAt?: string;
  customerName: string;
  customerPhone?: string;
  deliveryDate: string;
  deliveryMethod: DeliveryMethod;
  meetingPoint?: string;
  address: string;
  breadPresentation?: BreadPresentation;
  notes: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  depositAmount: number;
  remainingAmount: number;
  remainingPaymentMethod: RemainingPaymentMethod;
  requiresInvoice: boolean;
  paymentMode?: '50' | '100';
}

export const PACK_HOGAZA_FLAVORS = [
  'Tradicional',
  'Multigrano Integral',
  'Ajo y Mantequilla',
  'Jalapeño y Cheddar',
  'Plátano y Arándano',
  'Chispas de Chocolate',
] as const;

export const BUN_FLAVORS = ['Arándanos', 'Chocolate', 'Queso', 'Canela'] as const;

export const MINI_POUND_CAKE_FLAVORS = [
  'Plátano con Chispas',
  'Naranja',
  'Zanahoria',
] as const;

export const PRODUCTS: Product[] = [
  // PAN DE MASA MADRE (6 especialidades)
  {
    id: 'tradicional',
    name: 'Tradicional',
    category: 'masa-madre',
    categoryLabel: 'Pan de Masa Madre',
    description:
      'Corteza crujiente y miga abierta. El clásico de fermentación lenta.',
    image: '/assets/aistudio/501b0db219d2f4a1cee9f263f21977a8_152e62ba.jpg',
    variants: [
      { id: 'individual', label: 'Individual 200g', price: 35 },
      { id: 'mediano', label: 'Mediano 500g', price: 85 },
      { id: 'familiar', label: 'Familiar 800g', price: 130 },
    ],
  },
  {
    id: 'multigrano-integral',
    name: 'Multigrano Integral',
    category: 'masa-madre',
    categoryLabel: 'Pan de Masa Madre',
    description: 'Harina integral y mezcla de semillas en cada rebanada.',
    image: '/assets/aistudio/871982d465629244401b6b504f832fc6_29ee32f4.jpg',
    variants: [
      { id: 'individual', label: 'Individual 200g', price: 60 },
      { id: 'mediano', label: 'Mediano 500g', price: 110 },
      { id: 'familiar', label: 'Familiar 800g', price: 160 },
    ],
  },
  {
    id: 'ajo-mantequilla',
    name: 'Ajo y Mantequilla',
    category: 'masa-madre',
    categoryLabel: 'Pan de Masa Madre',
    description: 'Ajo rostizado y mantequilla, perfecto para acompañar.',
    image: '/assets/aistudio/61d19ad642c4ce4eb06328b95ec323b8_c5a72ddb.jpg',
    variants: [
      { id: 'individual', label: 'Individual 200g', price: 65 },
      { id: 'mediano', label: 'Mediano 500g', price: 120 },
      { id: 'familiar', label: 'Familiar 800g', price: 175 },
    ],
  },
  {
    id: 'jalapeno-cheddar',
    name: 'Jalapeño y Cheddar',
    category: 'masa-madre',
    categoryLabel: 'Pan de Masa Madre',
    description: 'Picosito suave con queso cheddar fundido en la miga.',
    image: '/assets/aistudio/c3e725ceebc974f9141cb2d0f274317d_d32017d2.jpg',
    variants: [
      { id: 'individual', label: 'Individual 200g', price: 65 },
      { id: 'mediano', label: 'Mediano 500g', price: 120 },
      { id: 'familiar', label: 'Familiar 800g', price: 175 },
    ],
  },
  {
    id: 'platano-arandano',
    name: 'Plátano y Arándano',
    category: 'masa-madre',
    categoryLabel: 'Pan de Masa Madre',
    description: 'Dulzor natural de plátano con arándanos.',
    image: '/assets/aistudio/b7549d69e327d07c35e09a90c99758a0_7acfd32f.jpg',
    variants: [
      { id: 'individual', label: 'Individual 200g', price: 65 },
      { id: 'mediano', label: 'Mediano 500g', price: 120 },
      { id: 'familiar', label: 'Familiar 800g', price: 175 },
    ],
  },
  {
    id: 'chispas-chocolate',
    name: 'Chispas de Chocolate',
    category: 'masa-madre',
    categoryLabel: 'Pan de Masa Madre',
    description: 'Masa de chocolate con chispas en cada bocado.',
    image: '/assets/aistudio/834791ede6b5318718e229f7425446f6_8050eb77.jpg',
    variants: [
      { id: 'individual', label: 'Individual 200g', price: 55 },
      { id: 'mediano', label: 'Mediano 500g', price: 105 },
      { id: 'familiar', label: 'Familiar 800g', price: 155 },
    ],
  },

  // BOLLERÍA ARTESANAL (6 especialidades)
  {
    id: 'buns-arandanos',
    name: 'Buns de Arándanos',
    category: 'bolleria',
    categoryLabel: 'Bollería Artesanal',
    description: 'Trenzados con relleno de arándanos y un toque cremoso.',
    image: '/assets/aistudio/24daa793e3a1d948869f1f58125fb13d_a59d8fb5.jpg',
    variants: [
      { id: 'individual', label: '1 pieza', price: 50 },
    ],
  },
  {
    id: 'buns-chocolate',
    name: 'Buns de Chocolate',
    category: 'bolleria',
    categoryLabel: 'Bollería Artesanal',
    description: 'Trenzados tipo babka con chocolate en cada capa.',
    image: '/assets/aistudio/74a27f6e18ec5aaaa9bfabb9c84994f2_9a278ad9.jpg',
    variants: [
      { id: 'individual', label: '1 pieza', price: 50 },
    ],
  },
  {
    id: 'buns-queso',
    name: 'Buns de Queso',
    category: 'bolleria',
    categoryLabel: 'Bollería Artesanal',
    description: 'Dorados al horno con queso gratinado y hierbas.',
    image: '/assets/aistudio/Gemini_Generated_Image_v9tu63v9tu63v9tu_5f5e1c90.jpg',
    variants: [
      { id: 'individual', label: '1 pieza', price: 50 },
    ],
  },
  {
    id: 'buns-canela',
    name: 'Buns de Canela',
    category: 'bolleria',
    categoryLabel: 'Bollería Artesanal',
    description:
      'Trenzados dorados con mantequilla, canela especiada y azúcar.',
    image: '/assets/aistudio/bun-canela.jpg',
    variants: [
      { id: 'individual', label: '1 pieza', price: 50 },
    ],
  },
  {
    id: 'pound-cake-entero',
    name: 'Pound Cake (Pieza entera)',
    category: 'bolleria',
    categoryLabel: 'Bollería Artesanal',
    description: 'Panqué artesanal de miga suave. Elige tu sabor.',
    image: '/assets/aistudio/3ee9db3596757471bec25c96add68673_b425e859.jpg',
    variants: [
      {
        id: 'platano-chispas',
        label: 'Plátano con Chispas',
        price: 230,
        image: '/assets/aistudio/3ee9db3596757471bec25c96add68673_b425e859.jpg',
      },
      {
        id: 'naranja',
        label: 'Naranja',
        price: 230,
        image: '/assets/aistudio/0c93ddcaa466bdb55b6aae4f7f1ded35_645869bb.jpg',
      },
      {
        id: 'zanahoria',
        label: 'Zanahoria',
        price: 230,
        image: '/assets/aistudio/111294cccfe73ebcf0f71ec2d4e9a437_59e216bd.jpg',
      },
    ],
  },
  {
    id: 'babka-entero',
    name: 'Babka (Pieza entera)',
    category: 'bolleria',
    categoryLabel: 'Bollería Artesanal',
    description:
      'Pan trenzado de masa enriquecida, horneado en molde. Elige tu sabor.',
    image: '/assets/aistudio/fac9574831bc771a8b7a9eaa1c827cb7_eb1c6e3e.jpg',
    variants: [
      {
        id: 'chocolate',
        label: 'Chocolate',
        price: 200,
        image: '/assets/aistudio/fac9574831bc771a8b7a9eaa1c827cb7_eb1c6e3e.jpg',
        description:
          'Pan trenzado de masa enriquecida con capas de chocolate amargo artesanal.',
      },
      {
        id: 'fresa',
        label: 'Fresa',
        price: 200,
        image: '/assets/aistudio/image_e61ca95e_63671d43.jpg',
        description:
          'Pan trenzado de masa enriquecida con relleno artesanal de fresa.',
      },
      {
        id: 'pie-de-manzana',
        label: 'Pie de Manzana',
        price: 200,
        image: '/assets/aistudio/image_8cf81beb_c183f812.jpg',
        description:
          'Pan trenzado con manzana caramelizada, canela especiada y crumble crujiente.',
      },
    ],
  },
];
