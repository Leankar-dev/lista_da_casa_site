import type { Locale } from '@/i18n/config';
import { categoryColors } from '@/styles/tokens';

export type CategoryId = keyof typeof categoryColors;

export const categoryIds = Object.keys(categoryColors) as CategoryId[];

export const categoryEmojis: Record<CategoryId, string> = {
  fruits: '🍎',
  vegetables: '🥦',
  dairy: '🥛',
  meat: '🥩',
  fish: '🐟',
  bakery: '🍞',
  beverages: '🥤',
  cleaning: '🧹',
  hygiene: '🧴',
  frozen: '❄️',
  snacks: '🍪',
  sweets: '🍬',
  grocery: '🛒',
  petFood: '🐾',
  transport: '🚌',
  education: '📚',
  meals: '🍲',
  takeaway: '🥡',
  parapharmacy: '💊',
  other: '📦',
};

const namesPtBr: Record<CategoryId, string> = {
  fruits: 'Frutas e Vegetais',
  vegetables: 'Legumes e Verduras',
  dairy: 'Laticínios',
  meat: 'Carne e Frango',
  fish: 'Peixe e Frutos do Mar',
  bakery: 'Padaria e Pastelaria',
  beverages: 'Bebidas',
  cleaning: 'Limpeza',
  hygiene: 'Higiene Pessoal',
  frozen: 'Congelados',
  snacks: 'Snacks',
  sweets: 'Doces',
  grocery: 'Mercearia',
  petFood: 'Animais',
  transport: 'Transportes',
  education: 'Educação',
  meals: 'Refeições',
  takeaway: 'Take-Away',
  parapharmacy: 'Parafarmácia',
  other: 'Outros',
};

export const categoryNames: Record<Locale, Record<CategoryId, string>> = {
  'pt-br': namesPtBr,
  'pt-pt': { ...namesPtBr, dairy: 'Lacticínios' },
  en: {
    fruits: 'Fruits & Vegetables',
    vegetables: 'Vegetables and Greens',
    dairy: 'Dairy',
    meat: 'Meat and Chicken',
    fish: 'Fish and Seafood',
    bakery: 'Bakery and Pastry',
    beverages: 'Beverages',
    cleaning: 'Cleaning',
    hygiene: 'Personal Hygiene',
    frozen: 'Frozen',
    snacks: 'Snacks',
    sweets: 'Sweets',
    grocery: 'Grocery',
    petFood: 'Pets',
    transport: 'Transport',
    education: 'Education',
    meals: 'Meals',
    takeaway: 'Takeout',
    parapharmacy: 'Pharmacy',
    other: 'Other',
  },
  es: {
    fruits: 'Frutas y Verduras',
    vegetables: 'Verduras y Hortalizas',
    dairy: 'Lácteos',
    meat: 'Carne y Pollo',
    fish: 'Pescado y Mariscos',
    bakery: 'Panadería y Pastelería',
    beverages: 'Bebidas',
    cleaning: 'Limpieza',
    hygiene: 'Higiene Personal',
    frozen: 'Congelados',
    snacks: 'Snacks',
    sweets: 'Dulces',
    grocery: 'Abarrotes',
    petFood: 'Mascotas',
    transport: 'Transporte',
    education: 'Educación',
    meals: 'Comidas',
    takeaway: 'Take-Away',
    parapharmacy: 'Parafarmacia',
    other: 'Otros',
  },
  it: {
    fruits: 'Frutta e Verdura',
    vegetables: 'Ortaggi e Insalate',
    dairy: 'Latticini',
    meat: 'Carne e Pollo',
    fish: 'Pesce e Frutti di Mare',
    bakery: 'Panetteria e Pasticceria',
    beverages: 'Bevande',
    cleaning: 'Pulizia',
    hygiene: 'Igiene Personale',
    frozen: 'Surgelati',
    snacks: 'Snack',
    sweets: 'Dolci',
    grocery: 'Alimentari',
    petFood: 'Animali',
    transport: 'Trasporti',
    education: 'Istruzione',
    meals: 'Pasti',
    takeaway: 'Cibo da Asporto',
    parapharmacy: 'Parafarmacia',
    other: 'Altro',
  },
};

const suggestionsPtBr = [
  'Achocolatado', 'Açúcar', 'Água', 'Alface', 'Alho', 'Azeite', 'Banana', 'Batata', 'Bolacha', 'Café',
  'Carne', 'Cebola', 'Cenoura', 'Cerveja', 'Condicionador', 'Creme Dental', 'Desinfetante', 'Desodorante',
  'Detergente', 'Farinha', 'Feijão', 'Fio Dental', 'Frango', 'Iogurte', 'Laranja', 'Leite', 'Limão',
  'Linguiça', 'Macarrão', 'Maçã', 'Manteiga', 'Óleo', 'Ovos', 'Pão', 'Papel Higiênico', 'Peixe', 'Presunto',
  'Queijo', 'Refrigerante', 'Rúcula', 'Sabão', 'Sabonete', 'Sal', 'Shampoo', 'Suco', 'Tomate', 'Vinho',
];

const suggestionsEn = [
  'Apple', 'Arugula', 'Banana', 'Bar Soap', 'Beans', 'Beef', 'Beer', 'Bread', 'Butter', 'Carrot', 'Cheese',
  'Chicken', 'Coffee', 'Conditioner', 'Cookies', 'Dental Floss', 'Deodorant', 'Dish Soap', 'Disinfectant',
  'Eggs', 'Fish', 'Flour', 'Garlic', 'Ham', 'Hot Chocolate', 'Juice', 'Lemon', 'Lettuce', 'Milk',
  'Olive Oil', 'Onion', 'Orange', 'Pasta', 'Potato', 'Rice', 'Salt', 'Sausage', 'Shampoo', 'Soap', 'Soda',
  'Sugar', 'Toilet Paper', 'Tomato', 'Toothpaste', 'Vegetable Oil', 'Water', 'Wine', 'Yogurt',
];

const suggestionsEs = [
  'Aceite', 'Aceite de Oliva', 'Acondicionador', 'Agua', 'Ajo', 'Arroz', 'Azúcar', 'Café', 'Carne', 'Cebolla',
  'Cerveza', 'Champú', 'Chocolate', 'Desinfectante', 'Desodorante', 'Frijoles', 'Galletas', 'Harina',
  'Hilo Dental', 'Huevos', 'Jabón', 'Jabón de Baño', 'Jamón', 'Lavavajillas', 'Leche', 'Lechuga', 'Limón',
  'Mantequilla', 'Manzana', 'Naranja', 'Pan', 'Papel Higiénico', 'Pasta', 'Pasta de Dientes', 'Patata',
  'Pescado', 'Plátano', 'Pollo', 'Queso', 'Refresco', 'Rúcula', 'Sal', 'Salchicha', 'Tomate', 'Vino', 'Yogur',
  'Zanahoria', 'Zumo',
];

const suggestionsIt = [
  'Acqua', 'Aglio', 'Arancia', 'Balsamo', 'Banane', 'Bibita gassata', 'Birra', 'Biscotti', 'Burro', 'Caffè',
  'Carote', 'Carta igienica', 'Cioccolata calda', 'Cipolla', 'Dentifricio', 'Deodorante',
  'Detersivo per piatti', 'Disinfettante', 'Fagioli', 'Farina', 'Filo interdentale', 'Formaggio', 'Latte',
  'Lattuga', 'Limone', 'Manzo', 'Mela', "Olio d'oliva", 'Olio di semi', 'Pane', 'Pasta', 'Patate', 'Pesce',
  'Pollo', 'Pomodori', 'Prosciutto', 'Riso', 'Rucola', 'Sale', 'Salsiccia', 'Sapone', 'Saponetta', 'Shampoo',
  'Succo di frutta', 'Uova', 'Vino', 'Yogurt', 'Zucchero',
];

export const suggestions: Record<Locale, readonly string[]> = {
  'pt-br': suggestionsPtBr,
  'pt-pt': suggestionsPtBr.map((name) =>
    name === 'Papel Higiênico' ? 'Papel Higiénico' : name === 'Suco' ? 'Sumo' : name,
  ),
  en: suggestionsEn,
  es: suggestionsEs,
  it: suggestionsIt,
};

export interface SampleItem {
  name: string;
  quantity: number;
  priceCents: number;
  category: CategoryId;
}

export const sampleItems: Record<Locale, readonly SampleItem[]> = {
  'pt-br': [
    { name: 'Detergente', quantity: 3, priceCents: 290, category: 'cleaning' },
    { name: 'Shampoo', quantity: 1, priceCents: 1490, category: 'hygiene' },
    { name: 'Café', quantity: 1, priceCents: 1990, category: 'grocery' },
  ],
  'pt-pt': [
    { name: 'Detergente', quantity: 3, priceCents: 129, category: 'cleaning' },
    { name: 'Shampoo', quantity: 1, priceCents: 349, category: 'hygiene' },
    { name: 'Café', quantity: 1, priceCents: 299, category: 'grocery' },
  ],
  en: [
    { name: 'Dish Soap', quantity: 3, priceCents: 249, category: 'cleaning' },
    { name: 'Shampoo', quantity: 1, priceCents: 499, category: 'hygiene' },
    { name: 'Coffee', quantity: 1, priceCents: 799, category: 'grocery' },
  ],
  es: [
    { name: 'Lavavajillas', quantity: 3, priceCents: 115, category: 'cleaning' },
    { name: 'Champú', quantity: 1, priceCents: 325, category: 'hygiene' },
    { name: 'Café', quantity: 1, priceCents: 310, category: 'grocery' },
  ],
  it: [
    { name: 'Detersivo per piatti', quantity: 3, priceCents: 129, category: 'cleaning' },
    { name: 'Shampoo', quantity: 1, priceCents: 349, category: 'hygiene' },
    { name: 'Caffè', quantity: 1, priceCents: 320, category: 'grocery' },
  ],
};
