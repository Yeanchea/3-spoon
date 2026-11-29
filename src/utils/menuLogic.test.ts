import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterMenuItems,
  formatCurrency,
  formatDualCurrency,
  formatRiel,
  type MenuItem,
} from './menuLogic';
import { MENU_ITEMS } from '../data/menuData';

const SAMPLE_ITEMS: MenuItem[] = [
  {
    id: 'sour-fish-roe-soup',
    courseNumber: '01',
    name: 'Sour Fish & Roe Soup (Sngor Chhrook Trey)',
    nameKm: 'ស្ងោរជ្រក់ត្រីពងត្រី',
    category: 'Soups & Curries',
    price: 2.5,
    description: 'Clear clay-pot tamarind-lime broth with Mekong fish cuts and roe.',
    descriptionKm: 'ស្ងោរជ្រក់ត្រីទន្លេ និងពងត្រីក្នុងឆ្នាំងដីជាមួយជីនាងវង និងម្ទេស។',
    ingredients: ['river fish', 'fish roe', 'sweet basil', 'lime broth'],
    ingredientsKm: ['ត្រីទន្លេ', 'ពងត្រី', 'ជីនាងវង', 'ទឹកក្រូចឆ្មារ'],
    pairingNote: 'Steamed Sen Kra Ob jasmine rice',
    dietary: ['Gluten-Free', 'Spicy'],
    prepMinutes: 15,
    motif: 'broth',
  },
  {
    id: 'acacia-egg-omelette',
    courseNumber: '02',
    name: 'Acacia Leaf Omelette (Pong Tia Chien Sa-om)',
    nameKm: 'ពងទាចៀនស្អំ',
    category: 'Fried & Crispy',
    price: 2.5,
    description: 'Golden pan-fried duck-egg omelette studded with fragrant cha-om.',
    ingredients: ['duck eggs', 'acacia leaves', 'fish sauce'],
    pairingNote: 'Chili garlic dipping sauce',
    dietary: ['Vegetarian', 'Gluten-Free'],
    prepMinutes: 10,
    motif: 'hearth',
  },
  {
    id: 'beef-lok-lak-plate',
    courseNumber: '03',
    name: 'Beef Lok Lak Rice Plate with Fried Egg',
    nameKm: 'បាយឡុកឡាក់សាច់គោ',
    category: 'Rice & Noodles',
    price: 2.5,
    description: 'Pepper-glazed seared beef over crisp lettuce with rice and egg.',
    ingredients: ['beef tenderloin', 'Kampot black pepper', 'jasmine rice', 'fried egg'],
    pairingNote: 'Lime-pepper dipping sauce',
    dietary: ['Gluten-Free'],
    prepMinutes: 15,
    motif: 'ember',
  },
];

test('filterMenuItems filters by category, dietary tag, and English or Khmer search query', () => {
  assert.equal(
    filterMenuItems(SAMPLE_ITEMS, { category: 'All', dietary: 'All', query: '' }).length,
    3,
  );

  const friedVeg = filterMenuItems(SAMPLE_ITEMS, {
    category: 'Fried & Crispy',
    dietary: 'Vegetarian',
    query: '',
  });
  assert.equal(friedVeg.length, 1);
  assert.equal(friedVeg[0].id, 'acacia-egg-omelette');

  const queryMatch = filterMenuItems(SAMPLE_ITEMS, {
    category: 'All',
    dietary: 'All',
    query: 'Kampot',
  });
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].id, 'beef-lok-lak-plate');

  const khmerQueryMatch = filterMenuItems(SAMPLE_ITEMS, {
    category: 'All',
    dietary: 'All',
    query: 'ពងត្រី',
  });
  assert.equal(khmerQueryMatch.length, 1);
  assert.equal(khmerQueryMatch[0].id, 'sour-fish-roe-soup');
});

test('currency formatting displays USD and KHR accurately', () => {
  assert.equal(formatCurrency(2.5), '$2.50');
  assert.equal(formatRiel(2.5), '10,000៛');
  assert.equal(formatDualCurrency(2.5), '$2.50 / 10,000៛');
});

test('all 61 unique photographed dishes in MENU_ITEMS have bilingual text, imageUrl, and $2.50 / 10,000៛ pricing', () => {
  assert.equal(MENU_ITEMS.length, 61);
  const seenImages = new Set<string>();
  const seenIds = new Set<string>();

  for (const item of MENU_ITEMS) {
    assert.equal(item.price, 2.5);
    assert.equal(formatDualCurrency(item.price), '$2.50 / 10,000៛');
    assert.ok(item.name.trim().length > 0);
    assert.ok((item.nameKm ?? '').trim().length > 0);
    assert.ok(item.description.trim().length > 0);
    assert.ok((item.descriptionKm ?? '').trim().length > 0);
    assert.ok(item.imageUrl?.startsWith('/assets/aistudio/'));
    assert.equal(seenImages.has(item.imageUrl!), false);
    assert.equal(seenIds.has(item.id), false);
    seenImages.add(item.imageUrl!);
    seenIds.add(item.id);
  }
});
