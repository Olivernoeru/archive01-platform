import { Category, Product } from '../types';

export const SEED_CATEGORIES: Category[] = [
  { id: 1, name: 'Jacket' },
  { id: 2, name: 'Shirt' },
  { id: 3, name: 'Pants' },
  { id: 4, name: 'Knitwear' },
  { id: 5, name: 'Dress' },
  { id: 6, name: 'Bags' },
];

export const SEED_PRODUCTS: Record<string, any>[] = [
  {
    id: 1,
    name: 'Vintage 90s Carhartt Detroit Jacket',
    categoryId: 1,
    target: 'Men',
    description:
      'Arsip rilisan Detroit jacket era akhir 90-an dengan patina alami pada heavy duck canvas. Lining selimut wol houndstooth, kerah korduroi cokelat tua, dan zipper kuningan YKK orisinal masih berfungsi lancar.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4kfdWWL0GbibJnephX8nEEpjVxT0BtXPCZXF55J4YP_qNDV29BzLkCu4iZf3cz-LVe7qOMeRNOV0OvMOKBaFR9Wd3pdm_42Dgyt0qOl7aSGeQZoytZA8SZxoZO53MeVXLFMtEepbjM11gUYCos6XzmtODsqHZFmo5Mp72Awm6bj_UMO5plSUMao_8rxeBWsuXCRJvOrJMhnvhub_RLivfOnSfbrruw95zwtFrbOw',
    color: 'Black',
    condition: '9/10',
    status: 'Tersedia',
    hasOrders: false,
    variants: [
      { id: 'v-1-m', size: 'M', price: 385000, stock: 1 },
    ],
  },
  {
    id: 2,
    name: 'Japanese Pleated Corduroy Trousers',
    categoryId: 3,
    target: 'Unisex',
    description:
      'Celana korduroi lipit ganda buatan Jepang dengan siluet tapered longgar. Tekstur wale medium yang lembut dan warna espresso pekat.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBDy9khPmuvUjXfYg0ZYUujA-0OSTtSNQBlUUJ_UnyELjdFfLPbQrDqf-gmvmpsYyD-woFbFLp9T72kyN5__RBbBp0NP7bxq7RvCtkXf2NqJ4WFA7vvHyfdM9u3jHWDeVGzAQW-TUekItZzisElrusijtYQ8pyv4Suo1fUr9dfjqpZW_XLg2VrRX8bglz0gmCZGYvTOqGRg3YE9Z3jIF67J1AaD1G0h_w25xBxjDWY',
    color: 'Espresso',
    condition: '9.5/10',
    status: 'Tersedia',
    hasOrders: true,
    variants: [
      { id: 'v-2-32', size: '32', price: 290000, stock: 3 },
    ],
  },
  {
    id: 3,
    name: 'Heavyweight Washed Vintage Hoodie',
    categoryId: 4,
    target: 'Unisex',
    description:
      'Hoodie katun fleece 500gsm dengan efek garment wash charcoal pudar alami. Potongan boxy drop-shoulder tanpa tali.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCUhgb1tZ4GC8swGnLzRGbIGAQ-8JXZQjicM8ZVAhvtE_9RGnu2Mw7S5TFBbr5nooCR5RkcsXmzgItP2K_E7pizK5wXBGRMpGEFX3hQhNKhrNj6xBZeYqQKUkPBSQ3HWMLV-NuSjyo42Kl_H9pBT4kjc38aCPlDXYqfenwffiThkYqTwyiMwWCPcvgGNs_v5pm9sq-TY3_coDOC8PXFm5_Tjw-OhA_s5B95o3m9xkY',
    color: 'Charcoal',
    condition: '8.5/10',
    status: 'Tersedia',
    hasOrders: false,
    variants: [
      { id: 'v-3-fs', size: 'Free Size', price: 450000, stock: 0 },
    ],
  },
  {
    id: 4,
    name: '90s Earth-Tone Plaid Flannel',
    categoryId: 2,
    target: 'Men',
    description:
      'Kemeja flanel katun brushed motif kotak earth-tone klasik era 90-an. Kancing cat-eye orisinal utuh.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBN1TbCgjU6hw02K9aDUOJzyQEHwLP79drkaqg79PDoaSe6g6opuZRgnqRUKXWx7v85-iPeV_pD5BP_y8P2tzDnlKs-fSU_Jvc0qCzB9cgoqzDhzq88BN2lavbn0dd5_y_eh_OVdXMexp-wV1TgcM2NLA58E5vGfS459-G7IlZVw9_HjuzMLeQ1J4Ae1t58o8SSeLtKB2v8DU-l5MAXI7u73iCXTj6OiTLQLs8TYlk',
    color: 'Olive Plaid',
    condition: '8/10',
    status: 'Tidak Tersedia',
    hasOrders: true,
    variants: [
      { id: 'v-4-l', size: 'L', price: 210000, stock: 1 },
    ],
  },
  {
    id: 5,
    name: 'Vintage Belted Minimalist Trench',
    categoryId: 1,
    target: 'Women',
    description:
      'Trench coat gabardine minimalis warna stone dengan ikat pinggang senada. Potongan panjang rapi dengan detail storm flap bersih.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA-DJWCdIOXUHdGDq54rmHmmXsMUYNkGwKTSWy_HClUn-yYNlqRtN6eCpQTjcjEUkNkcAugo7MPtXV5H4qaM6lnLKa70etW7pNYCUcCX1ca6F0TRd1Qx8LzqEKCGngl3JYe4pyB9Us79PnVFpzSTSP4YtoZ7GNLJSo6wiAv13YUeQe8QLMamnpSvyZfe3UIPcoDJPz7kMBVmUKqmfQkoighCZbNzJE-9QHWn54C-7o',
    color: 'Stone',
    condition: '9/10',
    status: 'Tersedia',
    hasOrders: false,
    variants: [
      { id: 'v-5-s', size: 'S', price: 620000, stock: 1 },
    ],
  },
  {
    id: 6,
    name: 'Wool Fisherman Cable Knit Cardigan',
    categoryId: null,
    target: 'Unisex',
    description:
      'Kardigan rajut cable knit berbahan wol murni warna oatmeal dengan kancing kayu alami. Hangat dan berstruktur kokoh.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPlxmHo73kJmSl8rDVet_70AwgHe9ZyBnfx0BCGwJrpPl7mOJSLS3tOnkjTIV71ygmrn_0774ck3RbohC3wXmWv103klew_dLqjdOc2ZAGKO4r8uZPm_0UBILUWXFMGTaqBqvI41gqbeF0Ds62n91vk93coh1ygh3ePlQWH53Lr0ostXw8MM1z90GrFQMLEbRgBrGLVS75fCpTfcClE5oL8DoF9qB5Sr318KHcOlA',
    color: 'Oatmeal',
    condition: '9/10',
    status: 'Tersedia',
    hasOrders: false,
    variants: [
      { id: 'v-6-m', size: 'M', price: 350000, stock: 1 },
    ],
  },
];
