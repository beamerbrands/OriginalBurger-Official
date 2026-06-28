// Import product images
import oklahomaSrc from '../images/menu/burgers/Oaklahama onion smash.webp';
import originalSmashSrc from '../images/menu/burgers/Original Smash Burger.webp';
import pulledSmashSrc from '../images/menu/burgers/Pulled smash Burger.webp';
import smashShroomSrc from '../images/menu/burgers/Smash shroom burger.webp';
import juicyLucySrc from '../images/menu/burgers/juicy lucy.webp';
import sourdoughSrc from '../images/menu/burgers/Sourdough Sandwich.webp';
import brisketSrc from '../images/menu/burgers/brisket burger.webp';
import smashHotdogSrc from '../images/menu/burgers/smash hot dog 7 inch.webp';
import originalHotdogSrc from '../images/menu/burgers/original hot dog.webp';

import originalCheesesFriesSrc from '../images/menu/burgers/sides/original cheese fries.webp';
import smashCheesesFriesSrc from '../images/menu/burgers/sides/smash cheese fries.webp';
import potatoWedgesSrc from '../images/menu/burgers/sides/potato wedges.webp';
import onionRingsSrc from '../images/menu/burgers/sides/Onion Rings.webp';
import crispyWingsSrc from '../images/menu/burgers/sides/crispy wings.webp';
import garlicBreadSrc from '../images/menu/burgers/sides/Garlic Bread.webp';
import cheeseGarlicBreadSrc from '../images/menu/burgers/sides/Cheese Garlic Bread.webp';

import biscoffShakeSrc from '../images/menu/burgers/desserts/10_Biscoff Cheesecake_19035.webp';
import kunafaShakeSrc from '../images/menu/burgers/desserts/kunafa shake.webp';
import nutellaBrownieSrc from '../images/menu/burgers/desserts/nutella brownies.webp';
import oreoCookieSrc from '../images/menu/burgers/desserts/oreo cookies.webp';
import peanutShakeSrc from '../images/menu/burgers/desserts/Peanut Shake_1248.webp';
import coldCoffeeSrc from '../images/menu/burgers/desserts/coffee.webp';
import thaiBobaSrc from '../images/menu/burgers/desserts/7_Thai Bobba_18983.webp';
import taroBobaSrc from '../images/menu/burgers/desserts/6_Taroo Bobba_18967.webp';

import passionMojitoSrc from '../images/menu/burgers/beverages/Passion Fruit Mojito_1.webp';
import watermelonMojitoSrc from '../images/menu/burgers/beverages/Water Melon Mojito.webp';
import raspberryMojitoSrc from '../images/menu/burgers/beverages/1_Rasberry Mojito_18864.webp';

export interface MenuVariant {
  name: string;
  price: number;
  type?: 'veg' | 'nonveg';
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  variants: MenuVariant[];
  image: string;
  bestseller?: boolean;
  chefsChoice?: boolean;
  tag?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'burgers',
    name: 'Burgers',
    slug: 'burgers',
    items: [
      // Smash Burgers
      {
        id: 'oklahoma-onion-smash',
        name: 'Oklahoma Onion Smash',
        description: 'Double smashed patties, caramelized onion melt, American cheese, house sauce.',
        variants: [
          { name: 'Veg', price: 365, type: 'veg' },
          { name: 'Chicken', price: 395, type: 'nonveg' },
          { name: 'Buff', price: 445, type: 'nonveg' },
          { name: 'Lamb', price: 485, type: 'nonveg' },
        ],
        image: oklahomaSrc,
        bestseller: true,
        tag: '#1 Seller',
      },
      {
        id: 'original-smash',
        name: 'Original Smash Burger',
        description: 'Classic smashed patty, melted cheddar, pickles, onions, OBC signature sauce.',
        variants: [
          { name: 'Veg', price: 365, type: 'veg' },
          { name: 'Chicken', price: 395, type: 'nonveg' },
          { name: 'Buff', price: 455, type: 'nonveg' },
          { name: 'Lamb', price: 495, type: 'nonveg' },
        ],
        image: originalSmashSrc,
        bestseller: true,
        tag: 'OG',
      },
      {
        id: 'whole-meat-smash',
        name: 'Whole Meat Smash Burger',
        variants: [
          { name: 'Classic', price: 415, type: 'nonveg' },
          { name: 'Buff', price: 415, type: 'nonveg' },
        ],
        image: smashShroomSrc,
      },
      {
        id: 'pulled-smash',
        name: 'Pulled Smash Burger',
        variants: [
          { name: 'Buff', price: 455, type: 'nonveg' },
          { name: 'Lamb', price: 495, type: 'nonveg' },
        ],
        image: pulledSmashSrc,
      },
      {
        id: 'smash-shroom',
        name: 'Smash Shroom Burger',
        description: 'Crispy mushroom patty, melted cheese, special sauce.',
        variants: [
          { name: 'Veg', price: 335, type: 'veg' },
        ],
        image: smashShroomSrc,
        chefsChoice: true,
      },
      // Classic Burgers
      {
        id: 'juicy-lucy',
        name: 'Juicy Lucy',
        variants: [
          { name: 'Chicken', price: 335, type: 'nonveg' },
          { name: 'Lamb', price: 425, type: 'nonveg' },
        ],
        image: juicyLucySrc,
      },
      {
        id: 'cheese-bomb',
        name: 'Cheese Bomb',
        description: 'Triple cheese layer, smashed patty, cheese sauce, jalapeño, brioche bun.',
        variants: [
          { name: 'Veg', price: 335, type: 'veg' },
        ],
        image: pulledSmashSrc,
        chefsChoice: true,
      },
      {
        id: 'rodeo',
        name: 'Rodeo',
        variants: [
          { name: 'Veg', price: 260, type: 'veg' },
        ],
        image: pulledSmashSrc,
      },
      {
        id: 'shroom',
        name: 'Shroom',
        variants: [
          { name: 'Veg', price: 335, type: 'veg' },
        ],
        image: smashShroomSrc,
      },
      // Sourdough
      {
        id: 'sourdough-sandwich',
        name: 'Sourdough Sandwich',
        description: 'Grilled sourdough with premium fillings.',
        variants: [
          { name: 'Oyster Mushroom', price: 345, type: 'veg' },
          { name: 'Krunchy Chicken', price: 395, type: 'nonveg' },
          { name: 'Pulled Buff', price: 405, type: 'nonveg' },
        ],
        image: sourdoughSrc,
        bestseller: true,
      },
      {
        id: 'brisket-burger',
        name: 'Brisket Burger',
        description: 'Slow-cooked brisket, premium toppings.',
        variants: [
          { name: 'Regular', price: 595, type: 'nonveg' },
        ],
        image: brisketSrc,
        chefsChoice: true,
      },
      // Smash Melts
      {
        id: 'cheese-melt',
        name: 'Cheese Melt',
        description: 'Melted cheese with your choice of protein.',
        variants: [
          { name: 'Shroom', price: 320, type: 'veg' },
          { name: 'Chicken', price: 365, type: 'nonveg' },
          { name: 'Buff', price: 425, type: 'nonveg' },
          { name: 'Lamb', price: 455, type: 'nonveg' },
        ],
        image: smashShroomSrc,
      },
      // Slam Dunk
      {
        id: 'slam-dunk-chicken',
        name: 'Slam Dunk Chicken',
        variants: [
          { name: 'Korean Gochujang', price: 345, type: 'nonveg' },
          { name: 'Nashville', price: 315, type: 'nonveg' },
        ],
        image: pulledSmashSrc,
      },
      {
        id: 'slam-dunk-mushroom',
        name: 'Slam Dunk Oyster Mushroom',
        variants: [
          { name: 'Classic', price: 325, type: 'veg' },
          { name: 'Nashville', price: 335, type: 'veg' },
        ],
        image: pulledSmashSrc,
      },
      {
        id: 'slam-dunk-cheese',
        name: 'Slam Dunk Cottage Cheese',
        variants: [
          { name: 'Korean Gochujang', price: 385, type: 'veg' },
          { name: 'Nashville', price: 350, type: 'veg' },
        ],
        image: pulledSmashSrc,
      },
      // Hot Dogs
      {
        id: 'smash-hotdog',
        name: 'Smash Hot Dog (7 inch)',
        variants: [
          { name: 'Veg', price: 265, type: 'veg' },
          { name: 'Buff', price: 360, type: 'nonveg' },
          { name: 'Lamb', price: 380, type: 'nonveg' },
        ],
        image: smashHotdogSrc,
      },
      {
        id: 'original-hotdog',
        name: 'Original Hot Dog (7 inch)',
        variants: [
          { name: 'Chicken', price: 310, type: 'nonveg' },
        ],
        image: originalHotdogSrc,
      },
    ],
  },
  {
    id: 'sides',
    name: 'Sides',
    slug: 'sides',
    items: [
      // Cheese Fries
      {
        id: 'original-cheese-fries',
        name: 'Original Cheese Fries',
        variants: [
          { name: 'Regular', price: 245, type: 'veg' },
        ],
        image: originalCheesesFriesSrc,
      },
      {
        id: 'smash-cheese-fries',
        name: 'Smash Cheese Fries',
        variants: [
          { name: 'Shroom', price: 290, type: 'veg' },
          { name: 'Chicken', price: 295, type: 'nonveg' },
          { name: 'Buff', price: 295, type: 'nonveg' },
          { name: 'Lamb', price: 350, type: 'nonveg' },
        ],
        image: smashCheesesFriesSrc,
        bestseller: true,
      },
      // Mac 'n' Cheese
      {
        id: 'original-mac',
        name: 'Original Mac',
        variants: [
          { name: 'Regular', price: 260, type: 'veg' },
        ],
        image: smashCheesesFriesSrc,
      },
      {
        id: 'smash-mac',
        name: 'Smash Mac',
        variants: [
          { name: 'Shroom', price: 285, type: 'veg' },
          { name: 'Chicken', price: 295, type: 'nonveg' },
          { name: 'Buff', price: 310, type: 'nonveg' },
          { name: 'Lamb', price: 335, type: 'nonveg' },
        ],
        image: smashCheesesFriesSrc,
      },
      // Fries & Rings
      {
        id: 'truffle-fries',
        name: 'Truffle Fries',
        variants: [
          { name: 'Classic', price: 295, type: 'veg' },
        ],
        image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        id: 'american-fries',
        name: 'American Fries',
        variants: [
          { name: 'Classic', price: 175, type: 'veg' },
          { name: 'Peri Peri', price: 185, type: 'veg' },
        ],
        image: originalCheesesFriesSrc,
      },
      {
        id: 'potato-wedges',
        name: 'Potato Wedges',
        variants: [
          { name: 'Classic', price: 195, type: 'veg' },
          { name: 'Peri Peri', price: 205, type: 'veg' },
        ],
        image: potatoWedgesSrc,
      },
      {
        id: 'onion-rings',
        name: 'Onion Rings (6 pcs)',
        variants: [
          { name: 'Classic', price: 210, type: 'veg' },
          { name: 'Peri Peri', price: 220, type: 'veg' },
        ],
        image: onionRingsSrc,
      },
      // Hot & Spicy Chicken
      {
        id: 'krispy-wings',
        name: 'Krispy Wings (4 pcs)',
        variants: [
          { name: 'Classic', price: 255, type: 'nonveg' },
          { name: 'Peri Peri', price: 265, type: 'nonveg' },
          { name: 'Slam Dunk', price: 275, type: 'nonveg' },
        ],
        image: crispyWingsSrc,
      },
      {
        id: 'cluckets',
        name: 'Cluckets (3 pcs)',
        variants: [
          { name: 'Classic', price: 235, type: 'nonveg' },
          { name: 'Peri Peri', price: 245, type: 'nonveg' },
          { name: 'Slam Dunk', price: 275, type: 'nonveg' },
        ],
        image: crispyWingsSrc,
      },
      // OG Toast
      {
        id: 'garlic-bread',
        name: 'Garlic Bread (4 pcs)',
        variants: [
          { name: 'Regular', price: 145, type: 'veg' },
        ],
        image: garlicBreadSrc,
      },
      {
        id: 'cheesy-garlic-bread',
        name: 'Cheesy Garlic Bread (4 pcs)',
        variants: [
          { name: 'Regular', price: 155, type: 'veg' },
        ],
        image: cheeseGarlicBreadSrc,
      },
      {
        id: 'avocado-toast',
        name: 'Avocado Toast',
        variants: [
          { name: 'Regular', price: 295, type: 'veg' },
        ],
        image: cheeseGarlicBreadSrc,
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    slug: 'desserts',
    items: [
      // Thick Shakes & Boba
      {
        id: 'biscoff-shake',
        name: 'Biscoff',
        variants: [
          { name: 'Shake', price: 310, type: 'veg' },
        ],
        image: biscoffShakeSrc,
      },
      {
        id: 'nutella-brownie',
        name: 'Nutella Brownie',
        variants: [
          { name: 'Shake', price: 295, type: 'veg' },
        ],
        image: nutellaBrownieSrc,
      },
      {
        id: 'oreo-cookie',
        name: 'Oreo Cookie',
        variants: [
          { name: 'Shake', price: 245, type: 'veg' },
        ],
        image: oreoCookieSrc,
      },
      {
        id: 'peanut-butter',
        name: 'Peanut Butter',
        variants: [
          { name: 'Shake', price: 295, type: 'veg' },
        ],
        image: peanutShakeSrc,
      },
      {
        id: 'kunafa-shake',
        name: 'Kunafa Shake',
        variants: [
          { name: 'Shake', price: 395, type: 'veg' },
        ],
        image: kunafaShakeSrc,
      },
      {
        id: 'tripple-chocolate',
        name: 'Tripple Chocolate',
        variants: [
          { name: 'Shake', price: 295, type: 'veg' },
        ],
        image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        id: 'cold-coffee',
        name: 'Cold Coffee',
        variants: [
          { name: 'Coffee', price: 265, type: 'veg' },
        ],
        image: coldCoffeeSrc,
      },
      {
        id: 'thai-boba',
        name: 'Thai Boba Tea',
        variants: [
          { name: 'Boba', price: 290, type: 'veg' },
        ],
        image: thaiBobaSrc,
      },
      {
        id: 'taro-boba',
        name: 'Taro Boba Tea',
        variants: [
          { name: 'Boba', price: 290, type: 'veg' },
        ],
        image: taroBobaSrc,
      },
    ],
  },
  {
    id: 'beverages',
    name: 'Beverages',
    slug: 'beverages',
    items: [
      // Mojitos
      {
        id: 'original-cool',
        name: 'Original Cool',
        variants: [
          { name: 'Mojito', price: 180, type: 'veg' },
        ],
        image: passionMojitoSrc,
      },
      {
        id: 'watermelon',
        name: 'Watermelon',
        variants: [
          { name: 'Mojito', price: 190, type: 'veg' },
        ],
        image: watermelonMojitoSrc,
      },
      {
        id: 'passion-fruit',
        name: 'Passion Fruit',
        variants: [
          { name: 'Mojito', price: 200, type: 'veg' },
        ],
        image: passionMojitoSrc,
      },
      {
        id: 'raspberry',
        name: 'Raspberry',
        variants: [
          { name: 'Mojito', price: 210, type: 'veg' },
        ],
        image: raspberryMojitoSrc,
      },
      // Add-ons
    ],
  },
];
