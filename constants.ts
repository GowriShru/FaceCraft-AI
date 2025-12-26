import { Dimensions } from './types';

export const PASSPORT_SIZES: Dimensions[] = [
  { label: 'US Passport (2x2")', width: 2, height: 2, unit: 'in' },
  { label: 'UK/EU Standard (35x45mm)', width: 35, height: 45, unit: 'mm' },
  { label: 'India Pan/Passport (3.5x4.5cm)', width: 35, height: 45, unit: 'mm' },
  { label: 'China Visa (33x48mm)', width: 33, height: 48, unit: 'mm' },
  { label: 'Schengen Visa (35x45mm)', width: 35, height: 45, unit: 'mm' },
  { label: 'Canada Visa (50x70mm)', width: 50, height: 70, unit: 'mm' },
];

export interface OutfitPrompt {
  id: string;
  label: string;
  prompt: string;
  category: 'Men' | 'Women' | 'Kids' | 'Hijab' | 'Traditional';
}

export const OUTFIT_PROMPTS: OutfitPrompt[] = [
  // Men
  { id: 'suit-dark', label: 'Dark Charcoal Suit', category: 'Men', prompt: 'a professional dark charcoal business suit with a silver tie' },
  { id: 'suit-navy', label: 'Navy Blue Suit', category: 'Men', prompt: 'a sharp navy blue business suit with a white shirt' },
  { id: 'suit-grey', label: 'Grey Wool Suit', category: 'Men', prompt: 'a professional light grey wool business suit' },
  { id: 'formal-shirt', label: 'White Oxford Shirt', category: 'Men', prompt: 'a crisp, perfectly ironed white Oxford button-down shirt' },
  { id: 'blue-shirt', label: 'Light Blue Shirt', category: 'Men', prompt: 'a professional light blue formal dress shirt' },
  { id: 'mandarin-shirt', label: 'Mandarin Collar', category: 'Men', prompt: 'a crisp formal white shirt with a mandarin collar' },
  { id: 'turtleneck-men', label: 'Black Turtleneck', category: 'Men', prompt: 'a clean, professional black turtleneck sweater' },
  { id: 'tuxedo-men', label: 'Formal Tuxedo', category: 'Men', prompt: 'a classic black tuxedo with a black bow tie' },
  { id: 'sweater-shirt', label: 'V-Neck & Tie', category: 'Men', prompt: 'a smart charcoal V-neck sweater over a white shirt and tie' },
  { id: 'trench-men', label: 'Beige Trench', category: 'Men', prompt: 'a professional classic beige trench coat' },
  { id: 'polo-men', label: 'Navy Polo', category: 'Men', prompt: 'a clean, solid navy blue polo shirt' },
  
  // Women
  { id: 'blazer-black', label: 'Black Blazer', category: 'Women', prompt: 'a sharp, professional black business blazer for women' },
  { id: 'blazer-cream', label: 'Cream Blazer', category: 'Women', prompt: 'an elegant cream-colored professional blazer' },
  { id: 'professional-dress', label: 'Navy Shift Dress', category: 'Women', prompt: 'a professional modest navy blue shift dress' },
  { id: 'silk-blouse', label: 'White Silk Blouse', category: 'Women', prompt: 'an elegant white silk formal blouse' },
  { id: 'tweed-blazer', label: 'Tweed Jacket', category: 'Women', prompt: 'a professional textured tweed business jacket' },
  { id: 'pantsuit-women', label: 'Charcoal Pantsuit', category: 'Women', prompt: 'a sharp, professional women charcoal grey pantsuit' },
  { id: 'pussybow-blouse', label: 'Pussy-bow Blouse', category: 'Women', prompt: 'an elegant formal emerald green pussy-bow neck blouse' },
  { id: 'knit-cardigan', label: 'Smart Cardigan', category: 'Women', prompt: 'a neat professional button-up black knit cardigan' },
  { id: 'trench-women', label: 'Classic Trench', category: 'Women', prompt: 'a stylish professional beige trench coat for women' },
  { id: 'high-neck-top', label: 'High Neck Top', category: 'Women', prompt: 'a clean, professional high-neck formal top in maroon' },
  
  // Kids
  { id: 'school-uniform', label: 'School Uniform', category: 'Kids', prompt: 'a neat formal school uniform with a white collar' },
  { id: 'kid-polo', label: 'Blue Polo', category: 'Kids', prompt: 'a neat clean light blue polo shirt' },
  { id: 'kid-dress', label: 'Floral Party Dress', category: 'Kids', prompt: 'a cute, modest formal floral dress for children' },
  { id: 'professional-vest', label: 'Waistcoat', category: 'Kids', prompt: 'a smart formal navy waistcoat over a white shirt for kids' },
  { id: 'cardigan-kids', label: 'Grey Cardigan', category: 'Kids', prompt: 'a neat, button-up grey cardigan for kids' },
  { id: 'hoodie-kids', label: 'Solid Hoodie', category: 'Kids', prompt: 'a neat, solid red hooded sweatshirt for a casual kid photo' },
  { id: 'denim-jacket-kids', label: 'Denim Jacket', category: 'Kids', prompt: 'a clean denim jacket over a white t-shirt for kids' },
  { id: 'sweater-kids', label: 'Cable Knit', category: 'Kids', prompt: 'a cozy and neat cream cable-knit sweater for kids' },
  { id: 'kid-kurta', label: 'Kids Traditional Kurta', category: 'Kids', prompt: 'a small neat traditional Indian Kurta for children' },
  { id: 'kid-hanbok', label: 'Kids Hanbok', category: 'Kids', prompt: 'a colorful traditional Korean Hanbok for children' },

  // Hijab
  { id: 'hijab-black', label: 'Black Chiffon Hijab', category: 'Hijab', prompt: 'traditional modest black chiffon hijab attire' },
  { id: 'hijab-nude', label: 'Nude Silk Hijab', category: 'Hijab', prompt: 'traditional modest nude-toned silk hijab attire' },
  { id: 'hijab-pattern', label: 'Floral Hijab', category: 'Hijab', prompt: 'elegant floral patterned modest hijab attire' },
  { id: 'hijab-navy', label: 'Navy Wrap Hijab', category: 'Hijab', prompt: 'a professional elegant navy blue wrap hijab' },
  { id: 'hijab-sport', label: 'Active Hijab', category: 'Hijab', prompt: 'a modern clean grey sports-style hijab' },
  { id: 'hijab-turban', label: 'Turban Wrap', category: 'Hijab', prompt: 'a modern modest charcoal turban style head wrap' },
  { id: 'hijab-satin', label: 'Emerald Satin Hijab', category: 'Hijab', prompt: 'a luxurious emerald green satin hijab' },

  // Traditional/Cultural
  { id: 'nehru-jacket', label: 'Nehru Jacket', category: 'Traditional', prompt: 'a professional and elegant Nehru jacket (Bandhgala) for men' },
  { id: 'sherwani-formal', label: 'Formal Sherwani', category: 'Traditional', prompt: 'a sophisticated, formal traditional Sherwani for men' },
  { id: 'kurta-men', label: 'White Kurta', category: 'Traditional', prompt: 'a traditional professional Indian white silk Kurta for men' },
  { id: 'saree-formal', label: 'Banarasi Saree', category: 'Traditional', prompt: 'a professional and elegant red and gold Banarasi Saree' },
  { id: 'lehenga-formal', label: 'Lehenga Choli', category: 'Traditional', prompt: 'an elegant, traditional formal Lehenga Choli' },
  { id: 'qipao-women', label: 'Silk Qipao (Cheongsam)', category: 'Traditional', prompt: 'a traditional elegant silk Qipao with floral patterns' },
  { id: 'academic-gown', label: 'Graduation Gown', category: 'Traditional', prompt: 'a formal black academic graduation gown and hood' },
  { id: 'thobe-men', label: 'Emirati Thobe', category: 'Traditional', prompt: 'a traditional clean white Emirati thobe for men' },
  { id: 'abaya-black', label: 'Classic Black Abaya', category: 'Traditional', prompt: 'an elegant, professional modest black abaya for women' },
  { id: 'kimono-red', label: 'Silk Kimono', category: 'Traditional', prompt: 'a beautiful traditional red silk Japanese Kimono' },
  { id: 'hanbok-blue', label: 'Korean Hanbok', category: 'Traditional', prompt: 'a beautiful traditional blue and white Korean Hanbok' },
  { id: 'kaftan-gold', label: 'Moroccan Kaftan', category: 'Traditional', prompt: 'a professional and elegant gold-embroidered Moroccan Kaftan' },
  { id: 'salwar-kameez', label: 'Salwar Kameez', category: 'Traditional', prompt: 'a professional and clean traditional blue Salwar Kameez' },
  { id: 'ao-dai', label: 'Vietnamese Ao Dai', category: 'Traditional', prompt: 'a traditional elegant white Vietnamese Ao Dai' },
  { id: 'dashiki-men', label: 'Modern Dashiki', category: 'Traditional', prompt: 'a vibrant and professional modern blue Dashiki for men' },
  { id: 'batik-men', label: 'Batik Shirt', category: 'Traditional', prompt: 'a professional and clean traditional Indonesian Batik shirt for men' },
  { id: 'dirndl-women', label: 'Traditional Dirndl', category: 'Traditional', prompt: 'a traditional professional Bavarian style Dirndl' },
  { id: 'lederhosen-men', label: 'Lederhosen', category: 'Traditional', prompt: 'a traditional Bavarian style Lederhosen with a white shirt' },
  { id: 'kente-men', label: 'Kente Stole', category: 'Traditional', prompt: 'a traditional Ghanian Kente cloth wrap over a white shirt' },
  { id: 'barong-men', label: 'Barong Tagalog', category: 'Traditional', prompt: 'a traditional Filipino white embroidered Barong Tagalog' },
];

export const BACKGROUND_COLORS = [
  { id: 'white', label: 'White', hex: '#FFFFFF', prompt: 'pure white' },
  { id: 'light-blue', label: 'Light Blue', hex: '#D0E0FF', prompt: 'light blue' },
  { id: 'grey', label: 'Grey', hex: '#E0E0E0', prompt: 'light grey' },
  { id: 'red', label: 'Red', hex: '#FFCCCC', prompt: 'red' },
];