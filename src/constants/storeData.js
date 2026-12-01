// Store & Payment Configuration for CiBmall Digital Pins Store

// Items sorted by price ascending (cheapest first)
export const STORE_ITEMS = [
  {
    id: 'myr-5',
    title: 'MYR 5',
    tag: null,
    points: 500,
    price: 5.25,
    originalPrice: 5.29,
    isPopular: false
  },
  {
    id: 'myr-10',
    title: 'MYR 10',
    tag: null,
    points: 1000,
    price: 10.50,
    originalPrice: 10.58,
    isPopular: false
  },
  {
    id: 'myr-20',
    title: 'MYR 20',
    tag: 'HOT',
    points: 2000,
    price: 20.98,
    originalPrice: 21.15,
    isPopular: true
  },
  {
    id: 'myr-30',
    title: 'MYR 30',
    tag: 'HOT',
    points: 3000,
    price: 31.48,
    originalPrice: 31.73,
    isPopular: true
  },
  {
    id: 'myr-50',
    title: 'MYR 50',
    tag: 'HOT',
    points: 5000,
    price: 52.46,
    originalPrice: 52.80,
    isPopular: true
  },
  {
    id: 'myr-100',
    title: 'MYR 100',
    tag: null,
    points: 10000,
    price: 104.90,
    originalPrice: 105.75,
    isPopular: false
  },
  {
    id: 'myr-200',
    title: 'MYR 200',
    tag: null,
    points: 20000,
    price: 209.81,
    originalPrice: 211.50,
    isPopular: false
  },
  {
    id: 'cib-500',
    title: 'CIB POINT RM500 (MY)',
    tag: null,
    points: 50000,
    price: 524.52,
    originalPrice: 528.75,
    isPopular: false
  }
];

export const TRANSACTION_FEE = 1.00; // RM1 per transaction (Buy more, save more!)

export const PAYMENT_DETAILS = {
  bankName: 'Maybank',
  accountNumber: '162227577265',
  accountName: 'BADRUL HISHAM FAUZI',
  whatsappNumber: '601121354481',
  whatsappDisplay: '+60 1121354481'
};
