import WD from '../assets/image/white_dress.png'
import PT from '../assets/image/grey_polo_shirt.png'
import SH from '../assets/image/Structured-High-Collar Shirt.png'
import BP from '../assets/image/blue_puffer_vest.png'
import MM from '../assets/image/mountmiller.png'
import OB from '../assets/image/off-shoulder_bodycon.png'
import TS from '../assets/image/t-shirt.png'
import TD from '../assets/image/two_tone_dress.png'
import WP from '../assets/image/woven-pant.png'
import BD from '../assets/image/black_dress.png'

export const outfits = [
  // Women's Outfits
  {
    id: 'w_outfit1',
    name: 'White Dress',
    gender: 'women',
    description: 'A classic white dress perfect for elegant occasions.',
    image: WD,
    price: 15000,
    modelPath: '/model/white_dress.glb'
  },
  {
    id: 'w_outfit2',
    name: 'Off-Shoulder Bodycon',
    gender: 'women',
    description: 'A stunning off-shoulder bodycon dress that enhances your silhouette.',
    image: OB,
    price: 12000,
    modelPath: '/model/off-shoulder_bodycon.glb'
  },
  {
    id: 'w_outfit3',
    name: 'Two Tone Dress',
    gender: 'women',
    description: 'A chic two-tone dress for a modern look.',
    image: TD,
    price: 18000,
    modelPath: '/model/two_tone_dress.glb'
  },
  {
    id: 'w_outfit4',
    name: 'Woven Pants',
    gender: 'women',
    description: 'Comfortable woven pants suitable for any casual setting.',
    image: WP,
    price: 4500,
    modelPath: '/model/woven-pant.glb'
  },
  {
    id: 'w_outfit5',
    name: 'Black Dress',
    gender: 'women',
    description: 'A classic black dress for evening wear.',
    image: BD,
    price: 9500,
    modelPath: '/model/black_dress.glb'
  },

  // Men's Outfits
  {
    id: 'm_outfit1',
    name: 'Polo Shirt',
    gender: 'men',
    description: 'A sophisticated polo shirt designed for casual and smart-casual events.',
    image: PT,
    price: 25000,
    modelPath: '/model/grey_polo_shirt.glb'
  },
  {
    id: 'm_outfit2',
    name: 'Structured High-Collar Shirt',
    gender: 'men',
    description: 'A crisp, high-collar shirt for a sharp, professional look.',
    image: SH,
    price: 8500,
    modelPath: '/model/Structured-High-Collar Shirt.glb'
  },
  {
    id: 'm_outfit3',
    name: 'Blue Puffer Vest',
    gender: 'men',
    description: 'Warm and stylish blue puffer vest for chilly days.',
    image: BP,
    price: 5500,
    modelPath: '/model/blue_puffer_vest.glb'
  },
  {
    id: 'm_outfit4',
    name: 'Mount Miller Jacket',
    gender: 'men',
    description: 'Rugged outdoor jacket for adventure and style.',
    image: MM,
    price: 12500,
    modelPath: '/model/mountmiller.glb'
  },
  {
    id: 'm_outfit5',
    name: 'Classic T-Shirt',
    gender: 'men',
    description: 'Essential cotton t-shirt for everyday comfort.',
    image: TS,
    price: 2500,
    modelPath: '/model/t-shirt.glb'
  },
];
