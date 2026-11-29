import type {
  DietaryFilter,
  Language,
  MenuCategory,
  MenuItem,
} from '../utils/menuLogic';

export interface AppCopy {
  documentTitle: string;
  nav: {
    menu: string;
    philosophy: string;
    kitchen: string;
    visit: string;
    visitCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    lead: string;
    exploreCta: string;
    serviceTitle: string;
    serviceDesc: string;
    photoAlt: string;
    photoCaption: string;
    highlights: Array<{ label: string; value: string }>;
  };
  philosophy: {
    kicker: string;
    heading: string;
    tablistLabel: string;
    photoAlt: string;
    photoTitle: string;
    photoDesc: string;
  };
  menu: {
    kicker: string;
    heading: string;
    lead: string;
    categories: Record<MenuCategory, string>;
    dietaryLabel: string;
    dietary: Record<DietaryFilter, string>;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearchLabel: string;
    gridLabel: string;
    gridButton: string;
    listLabel: string;
    listButton: string;
    showingCount: (shown: number, total: number) => string;
    resetFilters: string;
    emptyTitle: string;
    emptyDesc: string;
    showAllPlates: string;
    viewDetails: string;
    detailsShort: string;
    courseLabel: string;
    minLabel: string;
  };
  modal: {
    closeLabel: string;
    closeButton: string;
    prevDish: string;
    nextDish: string;
    prepLabel: (mins: number) => string;
    ingredientsLabel: string;
    pairingLabel: string;
    dietaryLabel: string;
  };
  visit: {
    kicker: string;
    heading: string;
    lead: string;
    phoneLabel: string;
    telegramLabel: string;
    telegramHandle: string;
    addressLabel: string;
    addressValue: string;
    mapCta: string;
    hoursLabel: string;
    hoursValue: string;
    diningLabel: string;
    diningValue: string;
    pricingLabel: string;
    pricingValue: string;
  };
  footer: {
    hours: string;
    telegram: string;
    directions: string;
    copyright: (year: number) => string;
  };
}

export const TRANSLATIONS: Record<Language, AppCopy> = {
  en: {
    documentTitle: '3spoon — Contemporary Khmer Kitchen, Siem Reap',
    nav: {
      menu: 'Menu',
      philosophy: 'Philosophy',
      kitchen: 'Kitchen',
      visit: 'Visit',
      visitCta: 'Visit Us',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      eyebrow: '3spoon · Wat Bo, Siem Reap · Khmer Kitchen',
      headline: 'Khmer cooking, pounded fresh every morning.',
      lead: 'At 3spoon, our kitchen prepares traditional Cambodian dishes with hand-pounded kroeung, Mekong river fish, and Kampot peppercorns—prepared fresh daily for sharing at the table.',
      exploreCta: 'Explore the Menu',
      serviceTitle: 'Daily Khmer Kitchen Service',
      serviceDesc:
        'Samlor Mchou sour clay-pot soups, slow-braised Khor, crispy Mekong river fish with green mango, and wok-seared Kampot pepper Lok Lak.',
      photoAlt:
        'Teak dining tables, woven rattan chairs, and celadon stoneware inside the 3spoon Khmer dining room',
      photoCaption: 'Teak & Courtyard Dining · Celadon Stoneware Service',
      highlights: [
        { label: 'Kitchen Hours', value: 'Mon–Sun · 11:00–20:30' },
        { label: 'Every Dish', value: '$2.50 / 10,000៛' },
        { label: 'Khmer Menu', value: '61 Homestyle Plates' },
        { label: 'Contact', value: '+85512447044 / +85515980980' },
      ],
    },
    philosophy: {
      kicker: 'Khmer Craft',
      heading: 'Built from fresh herbs, mortar, and clay pot.',
      tablistLabel: 'Khmer kitchen craft stages',
      photoAlt:
        'Cambodian chefs pounding fresh lemongrass, galangal, and turmeric kroeung in a granite mortar at 3spoon',
      photoTitle: 'Morning Kroeung Preparation',
      photoDesc:
        'Fresh lemongrass, galangal, turmeric, and kaffir lime pounded daily before service.',
    },
    menu: {
      kicker: 'Khmer Kitchen · Daily Menu',
      heading: 'Our Khmer Menu',
      lead: 'All 61 homestyle Khmer plates are $2.50 / 10,000៛ each. Browse by dish style, dietary preference, or ingredient.',
      categories: {
        All: 'All',
        'Soups & Curries': 'Soups & Curries',
        'Stir-Fries': 'Stir-Fries',
        'Fried & Crispy': 'Fried & Crispy',
        'Salads & Sides': 'Salads & Sides',
        'Rice & Noodles': 'Rice & Noodles',
      },
      dietaryLabel: 'Dietary:',
      dietary: {
        All: 'All',
        Vegetarian: 'Vegetarian',
        'Gluten-Free': 'Gluten-Free',
        Spicy: 'Spicy',
      },
      searchLabel: 'Search dishes or ingredients',
      searchPlaceholder: 'Search dishes or ingredients',
      clearSearchLabel: 'Clear search query',
      gridLabel: 'Visual grid view',
      gridButton: 'Grid',
      listLabel: 'Compact list view',
      listButton: 'List',
      showingCount: (shown, total) => `Showing ${shown} of ${total} plates`,
      resetFilters: 'Reset filters',
      emptyTitle: 'No dishes match your current selection',
      emptyDesc:
        'Try clearing your ingredient search or switching dietary filters.',
      showAllPlates: 'Show All Menu Plates',
      viewDetails: 'View Details',
      detailsShort: 'Details',
      courseLabel: 'COURSE',
      minLabel: 'MIN',
    },
    modal: {
      closeLabel: 'Close dish details',
      closeButton: 'Close',
      prevDish: 'Previous dish',
      nextDish: 'Next dish',
      prepLabel: (mins) => `${mins} min prep`,
      ingredientsLabel: 'Key Ingredients',
      pairingLabel: 'Recommended Pairing',
      dietaryLabel: 'Dietary Notes',
    },
    visit: {
      kicker: 'Location, Hours & Contact',
      heading: 'Visit 3spoon in Wat Bo, Siem Reap.',
      lead: 'Join us in Wat Bo Village, Siem Reap for lunch or dinner—gathering around clay-pot Samlor Mchou, slow-braised Khor, and crispy Mekong river fish, or reach us directly on Telegram.',
      phoneLabel: 'Contact Phone',
      telegramLabel: 'Telegram',
      telegramHandle: '@threespoon',
      addressLabel: 'Address',
      addressValue:
        'Street 22, Wat Bo Village, Sangkat Salakamreuk, Krong Siem Reap, Siem Reap Province, Cambodia.',
      mapCta: 'Open in Google Maps',
      hoursLabel: 'Service Hours',
      hoursValue: 'Monday – Sunday · 11:00 – 20:30',
      diningLabel: 'Dining',
      diningValue: 'Indoor Dining Room & Courtyard Tables',
      pricingLabel: 'Menu Pricing',
      pricingValue: '$2.50 / 10,000៛ per plate',
    },
    footer: {
      hours: 'Mon–Sun, 11:00–20:30',
      telegram: 'Telegram',
      directions: 'Google Maps',
      copyright: (year) => `© ${year} 3spoon Kitchen. All rights reserved.`,
    },
  },
  km: {
    documentTitle: '3spoon — ភោជនីយដ្ឋានម្ហូបខ្មែរសហសម័យ',
    nav: {
      menu: 'ម៉ឺនុយ',
      philosophy: 'សិល្បៈចម្អិន',
      kitchen: 'ផ្ទះបាយ',
      visit: 'ទីតាំង',
      visitCta: 'ទីតាំងហាង',
      openMenuLabel: 'បើកម៉ឺនុយរុករក',
      closeMenuLabel: 'បិទម៉ឺនុយរុករក',
      languageLabel: 'ជ្រើសរើសភាសា',
    },
    hero: {
      eyebrow: '3spoon · ភូមិវត្តបូព៌ សៀមរាប · ម្ហូបខ្មែរ',
      headline: 'ម្ហូបខ្មែរបុរាណ បុកគ្រឿងថ្មីៗរាល់ព្រឹក។',
      lead: 'នៅ 3spoon ផ្ទះបាយយើងរៀបចំម្ហូបខ្មែរប្រពៃណីជាមួយគ្រឿងបុកស្រស់ ត្រីទន្លេមេគង្គ និងម្រេចកំពត ចម្អិនថ្មីៗរាល់ថ្ងៃសម្រាប់ទទួលទានជុំគ្នា។',
      exploreCta: 'មើលម៉ឺនុយម្ហូប',
      serviceTitle: 'សេវាកម្មម្ហូបខ្មែរប្រចាំថ្ងៃ',
      serviceDesc:
        'សម្លម្ជូរឆ្នាំងដី ខជើងជ្រូក ត្រីទន្លេចៀនស្រួយញាំស្វាយខ្ចី និងបាយឡុកឡាក់ម្រេចកំពត ចម្អិនថ្មីរាល់ថ្ងៃ។',
      photoAlt:
        'តុឈើទា កៅអីផ្តៅ និងចានសេរ៉ាមិចនៅក្នុងភោជនីយដ្ឋានម្ហូបខ្មែរ 3spoon',
      photoCaption: 'បន្ទប់ទទួលទានឈើទា និងសួនច្បារ · ចានសេរ៉ាមិច',
      highlights: [
        { label: 'ម៉ោងបើកបម្រើ', value: 'ចន្ទ–អាទិត្យ · 11:00–20:30' },
        { label: 'តម្លៃគ្រប់មុខ', value: '$2.50 / 10,000៛' },
        { label: 'ម៉ឺនុយម្ហូបខ្មែរ', value: '៦១ មុខម្ហូបខ្មែរ' },
        { label: 'ទំនាក់ទំនង', value: '+85512447044 / +85515980980' },
      ],
    },
    philosophy: {
      kicker: 'សិល្បៈម្ហូបខ្មែរ',
      heading: 'រសជាតិពីជីស្រស់ ត្បាល់បុក និងឆ្នាំងដី។',
      tablistLabel: 'ដំណាក់កាលរៀបចំម្ហូបខ្មែរ',
      photoAlt:
        'ចុងភៅខ្មែរកំពុងបុកស្លឹកគ្រៃ រំដេង រមៀត និងស្លឹកក្រូចសើចក្នុងត្បាល់ថ្មនៅ 3spoon',
      photoTitle: 'ការបុកគ្រឿងថ្មីពេលព្រឹក',
      photoDesc:
        'ស្លឹកគ្រៃ រំដេង រមៀត និងស្លឹកក្រូចសើចបុកស្រស់រាល់ថ្ងៃមុនម៉ោងបើក។',
    },
    menu: {
      kicker: 'ម្ហូបខ្មែរ · ម៉ឺនុយប្រចាំថ្ងៃ',
      heading: 'ម៉ឺនុយម្ហូបខ្មែរ',
      lead: 'មុខម្ហូបខ្មែរទាំង ៦១ មុខមានតម្លៃ $2.50 / 10,000៛ ដូចគ្នា។ ជ្រើសរើសមើលតាមប្រភេទម្ហូប តម្រូវការអាហារ ឬគ្រឿងផ្សំ។',
      categories: {
        All: 'ទាំងអស់',
        'Soups & Curries': 'សម្ល និងខ',
        'Stir-Fries': 'ម្ហូបឆា',
        'Fried & Crispy': 'ម្ហូបចៀន និងបំពង',
        'Salads & Sides': 'ភ្លា និងអន្លក់',
        'Rice & Noodles': 'បាយ និងមី',
      },
      dietaryLabel: 'ប្រភេទ៖',
      dietary: {
        All: 'ទាំងអស់',
        Vegetarian: 'បួស',
        'Gluten-Free': 'គ្មានគ្លុយតែន',
        Spicy: 'ហឹរ',
      },
      searchLabel: 'ស្វែងរកម្ហូប ឬគ្រឿងផ្សំ',
      searchPlaceholder: 'ស្វែងរកម្ហូប ឬគ្រឿងផ្សំ',
      clearSearchLabel: 'សម្អាតពាក្យស្វែងរក',
      gridLabel: 'បង្ហាញជាក្រឡា',
      gridButton: 'ក្រឡា',
      listLabel: 'បង្ហាញជាបញ្ជី',
      listButton: 'បញ្ជី',
      showingCount: (shown, total) => `បង្ហាញ ${shown} ក្នុងចំណោម ${total} មុខ`,
      resetFilters: 'កំណត់ឡើងវិញ',
      emptyTitle: 'មិនមានមុខម្ហូបត្រូវនឹងការជ្រើសរើសរបស់អ្នកទេ',
      emptyDesc:
        'សូមសម្អាតពាក្យស្វែងរក ឬប្តូរតម្រងប្រភេទអាហារ។',
      showAllPlates: 'បង្ហាញម៉ឺនុយទាំងអស់',
      viewDetails: 'ព័ត៌មានលម្អិត',
      detailsShort: 'លម្អិត',
      courseLabel: 'មុខទី',
      minLabel: 'នាទី',
    },
    modal: {
      closeLabel: 'បិទព័ត៌មានម្ហូប',
      closeButton: 'បិទ',
      prevDish: 'មុខម្ហូបមុន',
      nextDish: 'មុខម្ហូបបន្ទាប់',
      prepLabel: (mins) => `ចម្អិន ${mins} នាទី`,
      ingredientsLabel: 'គ្រឿងផ្សំសំខាន់ៗ',
      pairingLabel: 'ភេសជ្ជៈសមគ្នា',
      dietaryLabel: 'កំណត់សម្គាល់អាហារ',
    },
    visit: {
      kicker: 'ទីតាំង ម៉ោងបើកបម្រើ និងទំនាក់ទំនង',
      heading: 'អញ្ជើញមកទទួលទាននៅ 3spoon ភូមិវត្តបូព៌។',
      lead: 'សូមអញ្ជើញមកទទួលទានអាហារថ្ងៃត្រង់ ឬពេលល្ងាចនៅភូមិវត្តបូព៌ ខេត្តសៀមរាប ជាមួយសម្លម្ជូរឆ្នាំងដី ខជើងជ្រូក និងត្រីទន្លេចៀនស្រួយ ឬទាក់ទងមកកាន់ Telegram របស់យើងខ្ញុំផ្ទាល់។',
      phoneLabel: 'លេខទូរស័ព្ទទំនាក់ទំនង',
      telegramLabel: 'តេឡេក្រាម (Telegram)',
      telegramHandle: '@threespoon',
      addressLabel: 'អាសយដ្ឋាន',
      addressValue:
        'ផ្លូវលេខ ២២ ភូមិវត្តបូព៌ សង្កាត់សាលាកំរើក ក្រុងសៀមរាប ខេត្តសៀមរាប ប្រទេសកម្ពុជា។',
      mapCta: 'បើកមើលក្នុង Google Maps',
      hoursLabel: 'ម៉ោងបើកបម្រើ',
      hoursValue: 'ថ្ងៃចន្ទ – ថ្ងៃអាទិត្យ · 11:00 – 20:30',
      diningLabel: 'កន្លែងទទួលទាន',
      diningValue: 'បន្ទប់ម៉ាស៊ីនត្រជាក់ និងតុសួនច្បារ',
      pricingLabel: 'តម្លៃម៉ឺនុយ',
      pricingValue: '$2.50 / 10,000៛ ក្នុងមួយមុខ',
    },
    footer: {
      hours: 'ចន្ទ–អាទិត្យ, 11:00–20:30',
      telegram: 'Telegram',
      directions: 'Google Maps',
      copyright: (year) => `© ${year} 3spoon Kitchen. រក្សាសិទ្ធិគ្រប់យ៉ាង។`,
    },
  },
};

export function getLocalizedDish(item: MenuItem, language: Language) {
  if (language === 'km') {
    return {
      name: item.nameKm ?? item.name,
      description: item.descriptionKm ?? item.description,
      ingredients: item.ingredientsKm ?? item.ingredients,
      pairingNote: item.pairingNoteKm ?? item.pairingNote,
    };
  }
  return {
    name: item.name,
    description: item.description,
    ingredients: item.ingredients,
    pairingNote: item.pairingNote,
  };
}
