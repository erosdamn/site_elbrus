import lamb from '../assets/lamb.jpg';
import turkey from '../assets/turkey.jpg';
import goose from '../assets/goose.jpg';
import duck from '../assets/duck.jpg';

// Меню ресторана
export const products = [
  { id: 1, name: 'Ягнёнок', category: 'cold', desc: 'Фаршированный гречневой кашей, курагой, апельсином и зелёным яблоком', price: 620, weight: '225 г', img: lamb },
  { id: 2, name: 'Индейка', category: 'cold', desc: 'Фаршированная гречневой кашей, курагой, апельсином и зелёным яблоком', price: 450, weight: '225 г', img: turkey },
  { id: 3, name: 'Гусь', category: 'cold', desc: 'Фаршированный яблоками, зеленью и ароматными специями', price: 7900, weight: '225 г', img: goose },
  { id: 4, name: 'Утка', category: 'cold', desc: 'Фаршированная рисом, курагой и айвой', price: 3230, weight: '225 г', img: duck },
  { id: 5, name: 'Гусь с яблоками', category: 'hot', desc: 'Запечённый гусь с яблоками и пряными травами', price: 17900, weight: '225 г', img: goose },
  { id: 6, name: 'Утка с айвой', category: 'hot', desc: 'Нежная утка с рисом, курагой и айвой', price: 220, weight: '225 г', img: duck },
  { id: 7, name: 'Ягнёнок на гриле', category: 'hot', desc: 'Сочный ягнёнок с овощами и зеленью', price: 520, weight: '225 г', img: lamb },
  { id: 8, name: 'Индейка запечённая', category: 'hot', desc: 'Румяная индейка с цитрусами', price: 1620, weight: '225 г', img: turkey },
  { id: 9, name: 'Мясное ассорти', category: 'meat', desc: 'Большое блюдо для компании с зеленью и овощами', price: 1450, weight: '300 г', img: lamb },
  { id: 10, name: 'Рыба на гриле', category: 'fish', desc: 'Рыба с лимоном, овощами и свежей зеленью', price: 1290, weight: '250 г', img: goose },
  { id: 11, name: 'Фирменное жаркое', category: 'special', desc: 'Фирменное блюдо от шеф-повара', price: 980, weight: '280 г', img: turkey },
  { id: 12, name: 'Домашний лимонад', category: 'drinks', desc: 'Освежающий напиток собственного приготовления', price: 260, weight: '400 мл', img: duck }
];

export const sections = [
  { id: 'cold', title: 'Холодные закуски', short: 'Холодные закуски' },
  { id: 'hot', title: 'Горячие закуски', short: 'Горячие закуски' },
  { id: 'meat', title: 'Мясные блюда', short: 'Мясные блюда' },
  { id: 'soups', title: 'Супы', short: 'Супы' },
  { id: 'fish', title: 'Рыбные блюда', short: 'Рыба' },
  { id: 'grill', title: 'Гриль меню', short: 'Гриль' },
  { id: 'special', title: 'Фирменные блюда', short: null }, // нет в полосе под баннером
  { id: 'drinks', title: 'Напитки', short: 'Напитки' },
];
