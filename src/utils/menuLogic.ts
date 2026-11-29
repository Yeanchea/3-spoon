export type Language = 'en' | 'km';

export type MenuCategory =
  | 'All'
  | 'Soups & Curries'
  | 'Stir-Fries'
  | 'Fried & Crispy'
  | 'Salads & Sides'
  | 'Rice & Noodles';

export type DietaryTag = 'Vegetarian' | 'Gluten-Free' | 'Spicy';

export type DietaryFilter = 'All' | DietaryTag;

export type MotifVariant =
  | 'broth'
  | 'crudo'
  | 'hearth'
  | 'grain'
  | 'ember'
  | 'ice'
  | 'tea'
  | 'cellar';

export interface MenuItem {
  id: string;
  courseNumber: string;
  name: string;
  nameKm?: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  description: string;
  descriptionKm?: string;
  ingredients: string[];
  ingredientsKm?: string[];
  pairingNote: string;
  pairingNoteKm?: string;
  dietary: DietaryTag[];
  prepMinutes: number;
  imageUrl?: string;
  motif: MotifVariant;
  featured?: boolean;
}

export interface MenuFilterState {
  category: MenuCategory;
  dietary: DietaryFilter;
  query: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Soups & Curries',
  'Stir-Fries',
  'Fried & Crispy',
  'Salads & Sides',
  'Rice & Noodles',
];

export const DIETARY_FILTERS: DietaryFilter[] = [
  'All',
  'Vegetarian',
  'Gluten-Free',
  'Spicy',
];

export function filterMenuItems(
  items: MenuItem[],
  filters: MenuFilterState,
): MenuItem[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return items.filter((item) => {
    if (filters.category !== 'All' && item.category !== filters.category) {
      return false;
    }

    if (
      filters.dietary !== 'All' &&
      !item.dietary.includes(filters.dietary)
    ) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = [
        item.name,
        item.nameKm ?? '',
        item.description,
        item.descriptionKm ?? '',
        item.category,
        ...item.ingredients,
        ...(item.ingredientsKm ?? []),
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export const KHR_PER_USD = 4000;

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatRiel(amount: number, exchangeRate = KHR_PER_USD): string {
  const riel = Math.round(amount * exchangeRate);
  return `${riel.toLocaleString('en-US')}៛`;
}

export function formatDualCurrency(
  amount: number,
  exchangeRate = KHR_PER_USD,
): string {
  return `${formatCurrency(amount)} / ${formatRiel(amount, exchangeRate)}`;
}
