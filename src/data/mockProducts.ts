// Mock Product Database for Butterflies Boutique

export interface ProductSize {
  size: string;
  available: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: 'sarees' | 'lehengas' | 'kurtis' | 'aari-blouses' | 'kids-collection' | 'bridal-collection' | 'festive-collection' | 'new-arrivals';
  price: number;
  discountPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  images: {
    front: string;
    side: string;
    back: string;
    full: string;
  };
  fabricZoom: string;
  embroideryZoom: string;
  description: string;
  fabric: string;
  color: string;
  occasion: string;
  workType: string;
  careInstructions: string;
  deliveryDays: number;
  sizes: ProductSize[];
  inStock: boolean;
  stockCount: number;
  badge?: string;
  reviews_data?: Array<{
    author: string;
    rating: number;
    text: string;
    date: string;
  }>;
  relatedProducts?: string[];
}

export const mockProducts: Product[] = [
  // Sarees Collection
  {
    id: 'saree-001',
    name: 'Luxe Kanchipuram Silk Saree',
    category: 'sarees',
    price: 8999,
    discountPrice: 6999,
    rating: 4.8,
    reviews: 124,
    image: 'https://medias.utsavfashion.com/media/catalog/product/cache/1/small_image/295x/040ec09b1e35df139433887a97daa66f/k/a/kanchipuram-saree-in-navy-blue-v1-snga5989.jpg',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20traditional%20purple%20Kanchipuram%20silk%20saree%20with%20gold%20zari%2C%20elegant%20traditional%20pose%2C%20photorealistic%2C%20high%20quality%2C%20wedding%20wear&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20traditional%20Kanchipuram%20saree%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20traditional%20Kanchipuram%20saree%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20traditional%20Kanchipuram%20silk%20saree%2C%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20Kanchipuram%20silk%20saree%20fabric%20with%20intricate%20gold%20zari%20designs%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20Kanchipuram%20silk%20saree%20embroidery%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Exquisite Kanchipuram silk saree with traditional zari weaving. Features intricate patterns and luxurious feel, perfect for weddings and formal occasions.',
    fabric: 'Kanchipuram Silk',
    color: 'Purple Gold',
    occasion: 'Wedding, Festive',
    workType: 'Zari Weaving',
    careInstructions: 'Dry clean only. Store in cool, dry place. Avoid direct sunlight.',
    deliveryDays: 5,
    sizes: [
      { size: 'Free Size', available: true }
    ],
    inStock: true,
    stockCount: 25,
    badge: 'New Arrival',
    reviews_data: [
      {
        author: 'Priya Sharma',
        rating: 5,
        text: 'Absolutely stunning! The quality is premium and delivery was prompt.',
        date: '2024-01-15'
      },
      {
        author: 'Asha Malhotra',
        rating: 4,
        text: 'Beautiful saree, excellent craftsmanship. Highly recommended!',
        date: '2024-01-10'
      }
    ],
    relatedProducts: ['saree-002', 'saree-003']
  },
  {
    id: 'saree-002',
    name: 'Cream Banarasi Saree with Gold Pallu',
    category: 'sarees',
    price: 7499,
    discountPrice: 5999,
    rating: 4.7,
    reviews: 98,
    image: 'https://www.mohifashion.com/cdn/shop/files/LOT_7_1_0068_Layer101.jpg?v=1717683964&width=823',
    images: {
      front: 'https://images.pexels.com/photos/9107180/pexels-photo-9107180.jpeg?w=500&h=700&fit=crop',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20Banarasi%20saree%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20Banarasi%20saree%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20Banarasi%20silk%20saree%2C%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20Banarasi%20silk%20fabric%20with%20gold%20zari%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20Banarasi%20saree%20embroidery%2C%20photorealistic&image-size=square_hd',
    description: 'Classic Banarasi saree in cream with beautiful gold pallu. Traditional weaving combined with contemporary appeal.',
    fabric: 'Banarasi Silk',
    color: 'Cream & Gold',
    occasion: 'Wedding, Festival',
    workType: 'Traditional Weaving',
    careInstructions: 'Dry clean only. Store in cool, dry place.',
    deliveryDays: 5,
    sizes: [
      { size: 'Free Size', available: true }
    ],
    inStock: true,
    stockCount: 15,
    badge: 'Best Seller',
    relatedProducts: ['saree-001', 'saree-003']
  },
  {
    id: 'saree-003',
    name: 'Emerald Green Chanderi Saree',
    category: 'sarees',
    price: 4999,
    discountPrice: 3499,
    rating: 4.6,
    reviews: 76,
    image: 'https://www.shopgarb.com/cdn/shop/products/pure-south-indian-half-saree-style-lehenga-choli-with-voni-171.jpg?v=1677964321&width=493',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20emerald%20green%20Chanderi%20saree%2C%20elegant%2C%20photorealistic%2C%20festive%20wear&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20Chanderi%20saree%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20Chanderi%20saree%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20Chanderi%20saree%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20Chanderi%20saree%20fabric%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20Chanderi%20saree%20embroidery%2C%20photorealistic&image-size=square_hd',
    description: 'Elegant Chanderi saree in rich emerald green. Perfect for festive occasions with subtle embroidery.',
    fabric: 'Chanderi Cotton',
    color: 'Emerald Green',
    occasion: 'Festive, Casual',
    workType: 'Hand Embroidery',
    careInstructions: 'Hand wash with mild soap. Dry flat.',
    deliveryDays: 4,
    sizes: [
      { size: 'Free Size', available: true }
    ],
    inStock: true,
    stockCount: 30,
    relatedProducts: ['saree-001', 'saree-002']
  },

  // Lehengas Collection
  {
    id: 'lehenga-001',
    name: 'Bridal Lehenga - Royal Purple',
    category: 'lehengas',
    price: 24999,
    discountPrice: 19999,
    rating: 4.9,
    reviews: 156,
    image: 'https://suratikart.com/cdn/shop/files/2001MSTMAIN_526143c7-6de3-4109-92af-b2f92a6a9f92.jpg?v=1723012624',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20royal%20purple%20bridal%20lehenga%20with%20intricate%20gold%20embroidery%2C%20traditional%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20lehenga%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20lehenga%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20lehenga%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20bridal%20lehenga%20fabric%20and%20embroidery%20detail%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20bridal%20lehenga%20zari%20work%2C%20photorealistic&image-size=square_hd',
    description: 'Stunning bridal lehenga in royal purple with intricate gold embroidery. Perfect for your special day with premium fabrics.',
    fabric: 'Silk, Net',
    color: 'Royal Purple',
    occasion: 'Bridal',
    workType: 'Zari & Kundan Work',
    careInstructions: 'Professional dry clean recommended.',
    deliveryDays: 10,
    sizes: [
      { size: 'XS', available: true },
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true },
      { size: 'XXL', available: false }
    ],
    inStock: true,
    stockCount: 8,
    badge: 'Premium',
    reviews_data: [
      {
        author: 'Neha Kapoor',
        rating: 5,
        text: 'I wore this for my wedding and felt like a princess! Best investment ever.',
        date: '2024-01-20'
      }
    ],
    relatedProducts: ['lehenga-002', 'aari-blouse-001']
  },
  {
    id: 'lehenga-002',
    name: 'Festive Lehenga - Crimson Red',
    category: 'lehengas',
    price: 12999,
    discountPrice: 9999,
    rating: 4.7,
    reviews: 89,
    image: 'https://www.gillkart.com/cdn/shop/files/6id2f_512.webp?v=1730614066',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20crimson%20red%20festive%20lehenga%20with%20elegant%20embroidery%2C%20traditional%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20lehenga%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20lehenga%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20lehenga%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20festive%20lehenga%20fabric%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20festive%20lehenga%20embroidery%2C%20photorealistic&image-size=square_hd',
    description: 'Beautiful festive lehenga in crimson red with elegant embroidery. Versatile for weddings and celebrations.',
    fabric: 'Silk, Net',
    color: 'Crimson Red',
    occasion: 'Wedding, Festive',
    workType: 'Hand Embroidery',
    careInstructions: 'Dry clean recommended.',
    deliveryDays: 7,
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true }
    ],
    inStock: true,
    stockCount: 12,
    badge: 'Best Seller',
    relatedProducts: ['lehenga-001', 'lehenga-003']
  },
  {
    id: 'lehenga-003',
    name: 'Partywear Lehenga - Gold & Navy',
    category: 'lehengas',
    price: 8999,
    discountPrice: 6499,
    rating: 4.5,
    reviews: 67,
    image: 'https://img.clevup.in/346979/SKU-15894_0-1746776451277.jpg?width=600&format=webp',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20gold%20and%20navy%20partywear%20lehenga%2C%20modern%20traditional%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20partywear%20lehenga%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20partywear%20lehenga%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20partywear%20lehenga%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20partywear%20lehenga%20fabric%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20partywear%20lehenga%20embroidery%2C%20photorealistic&image-size=square_hd',
    description: 'Stylish partywear lehenga combining gold and navy tones. Modern design with traditional craftsmanship.',
    fabric: 'Cotton Silk Blend',
    color: 'Gold & Navy',
    occasion: 'Party, Festive',
    workType: 'Machine Embroidery',
    careInstructions: 'Hand wash or gentle machine wash.',
    deliveryDays: 5,
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true },
      { size: 'XXL', available: true }
    ],
    inStock: true,
    stockCount: 20,
    relatedProducts: ['lehenga-001', 'lehenga-002']
  },

  // Kurtis Collection
  {
    id: 'kurti-001',
    name: 'Designer Kurti - Purple Embroidery',
    category: 'kurtis',
    price: 2499,
    discountPrice: 1799,
    rating: 4.6,
    reviews: 234,
    image: 'https://i.pinimg.com/236x/aa/a9/5d/aaa95d1d92cb04b96f2701f958a00cb9.jpg',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20designer%20kurti%20with%20purple%20embroidery%2C%20elegant%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kurti%20fabric%20and%20embroidery%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kurti%20embroidery%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Elegant designer kurti with beautiful purple embroidery. Perfect for casual and semi-formal occasions.',
    fabric: 'Rayon',
    color: 'Cream & Purple',
    occasion: 'Casual, Party',
    workType: 'Hand Embroidery',
    careInstructions: 'Hand wash in cold water.',
    deliveryDays: 3,
    sizes: [
      { size: 'XS', available: true },
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true },
      { size: 'XXL', available: true }
    ],
    inStock: true,
    stockCount: 50,
    badge: 'Popular',
    reviews_data: [
      {
        author: 'Meera Desai',
        rating: 5,
        text: 'Love this kurti! Great quality and so comfortable to wear.',
        date: '2024-01-18'
      }
    ],
    relatedProducts: ['kurti-002', 'kurti-003']
  },
  {
    id: 'kurti-002',
    name: 'Casual Kurti - Gold Print',
    category: 'kurtis',
    price: 1999,
    discountPrice: 1499,
    rating: 4.4,
    reviews: 178,
    image: 'https://assets0.mirraw.com/images/13690567/image_original_long_webp.webp?1767723827',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20navy%20kurti%20with%20gold%20print%2C%20casual%20elegant%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kurti%20fabric%20and%20print%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kurti%20print%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Comfortable casual kurti with gold print design. Great for everyday wear with stylish aesthetics.',
    fabric: 'Cotton Blend',
    color: 'Navy & Gold',
    occasion: 'Casual',
    workType: 'Print Design',
    careInstructions: 'Machine wash in cold water.',
    deliveryDays: 3,
    sizes: [
      { size: 'XS', available: true },
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true }
    ],
    inStock: true,
    stockCount: 65,
    badge: 'Best Seller',
    relatedProducts: ['kurti-001', 'kurti-003']
  },
  {
    id: 'kurti-003',
    name: 'Ethnic Kurti - Peacock Design',
    category: 'kurtis',
    price: 2899,
    discountPrice: 2099,
    rating: 4.7,
    reviews: 145,
    image: 'https://m.media-amazon.com/images/I/61BLwZTn1AL._AC_UY350_.jpg',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20ethnic%20kurti%20with%20peacock%20design%2C%20traditional%20elegant%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20kurti%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kurti%20fabric%20and%20design%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kurti%20peacock%20design%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Beautiful ethnic kurti featuring a traditional peacock design. Perfect blend of tradition and contemporary style.',
    fabric: 'Silk Cotton',
    color: 'Teal & Gold',
    occasion: 'Festive, Casual',
    workType: 'Embroidery & Print',
    careInstructions: 'Hand wash recommended.',
    deliveryDays: 4,
    sizes: [
      { size: 'XS', available: true },
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: false },
      { size: 'XL', available: true }
    ],
    inStock: true,
    stockCount: 35,
    relatedProducts: ['kurti-001', 'kurti-002']
  },

  // Aari Blouses Collection
  {
    id: 'aari-blouse-001',
    name: 'Premium Aari Blouse - Zari Work',
    category: 'aari-blouses',
    price: 3999,
    discountPrice: 2999,
    rating: 4.8,
    reviews: 92,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKAmr49vxSCg8I4kNudvwTVw2YUDVqFOkiHw&s',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20deep%20purple%20aari%20blouse%20with%20intricate%20zari%20work%2C%20elegant%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20aari%20blouse%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20aari%20blouse%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20aari%20blouse%20full%20view%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20aari%20blouse%20fabric%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20aari%20blouse%20zari%20work%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Exquisite aari blouse with premium zari work. Handcrafted with intricate needle artistry passed down through generations.',
    fabric: 'Silk',
    color: 'Deep Purple',
    occasion: 'Festive, Wedding',
    workType: 'Aari Embroidery & Zari',
    careInstructions: 'Professional dry clean only.',
    deliveryDays: 8,
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true }
    ],
    inStock: true,
    stockCount: 18,
    badge: 'Premium',
    reviews_data: [
      {
        author: 'Ananya Singh',
        rating: 5,
        text: 'The aari work is absolutely stunning! Worth every penny.',
        date: '2024-01-12'
      }
    ],
    relatedProducts: ['aari-blouse-002', 'lehenga-001']
  },
  {
    id: 'aari-blouse-002',
    name: 'Elegant Aari Blouse - Gold Embroidery',
    category: 'aari-blouses',
    price: 3499,
    discountPrice: 2599,
    rating: 4.6,
    reviews: 71,
    image: 'https://www.anantexports.in/cdn/shop/files/IMG-20240705-WA0021.jpg?v=1774805965&width=1500',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20cream%20aari%20blouse%20with%20gold%20embroidery%2C%20elegant%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20aari%20blouse%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20aari%20blouse%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20aari%20blouse%20full%20view%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20aari%20blouse%20fabric%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20aari%20blouse%20gold%20embroidery%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Sophisticated aari blouse with beautiful gold embroidery. Perfect complement to any saree or lehenga.',
    fabric: 'Silk Blend',
    color: 'Cream & Gold',
    occasion: 'Festive, Party',
    workType: 'Aari Embroidery',
    careInstructions: 'Hand wash or professional dry clean.',
    deliveryDays: 7,
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true }
    ],
    inStock: true,
    stockCount: 24,
    relatedProducts: ['aari-blouse-001', 'saree-001']
  },

  // Kids Collection
  {
    id: 'kids-001',
    name: 'Kids Lehenga - Pink Princess',
    category: 'kids-collection',
    price: 2999,
    discountPrice: 2199,
    rating: 4.7,
    reviews: 128,
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/342955154/IH/FO/TE/188767794/rk3049-2-500x500.jpg',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20pink%20princess%20lehenga%2C%20adorable%2C%20traditional%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20lehenga%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20lehenga%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20lehenga%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kids%20lehenga%20fabric%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kids%20lehenga%20embroidery%2C%20photorealistic&image-size=square_hd',
    description: 'Adorable kids lehenga in beautiful pink. Perfect for festivals, weddings, and special occasions.',
    fabric: 'Net & Silk',
    color: 'Pink & Gold',
    occasion: 'Festive, Wedding',
    workType: 'Embroidery',
    careInstructions: 'Gentle hand wash.',
    deliveryDays: 4,
    sizes: [
      { size: '2-3 Years', available: true },
      { size: '4-5 Years', available: true },
      { size: '6-7 Years', available: true },
      { size: '8-9 Years', available: true },
      { size: '10-12 Years', available: true }
    ],
    inStock: true,
    stockCount: 40,
    badge: 'Popular',
    relatedProducts: ['kids-002', 'kids-003']
  },
  {
    id: 'kids-002',
    name: 'Kids Kurti - Peacock Print',
    category: 'kids-collection',
    price: 1299,
    discountPrice: 899,
    rating: 4.5,
    reviews: 95,
    image: 'https://diademstore.com/cdn/shop/files/Front_1f42d72c-7d03-4177-b2e2-e2f8b7d18a93.jpg?v=1765529029&width=600',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20navy%20kurti%20with%20peacock%20print%2C%20cute%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20kurti%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20kurti%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20kurti%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kids%20kurti%20fabric%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kids%20kurti%20print%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Playful kids kurti with peacock print design. Comfortable and stylish for everyday wear.',
    fabric: 'Cotton Blend',
    color: 'Navy & Multi',
    occasion: 'Casual, Festive',
    workType: 'Print Design',
    careInstructions: 'Machine wash cold.',
    deliveryDays: 3,
    sizes: [
      { size: '2-3 Years', available: true },
      { size: '4-5 Years', available: true },
      { size: '6-7 Years', available: true },
      { size: '8-9 Years', available: true },
      { size: '10-12 Years', available: true }
    ],
    inStock: true,
    stockCount: 55,
    badge: 'Best Seller',
    relatedProducts: ['kids-001', 'kids-003']
  },
  {
    id: 'kids-003',
    name: 'Kids Ethnic Set - Purple & Gold',
    category: 'kids-collection',
    price: 3499,
    discountPrice: 2699,
    rating: 4.8,
    reviews: 112,
    image: 'https://www.royalexport.in/product-img/twirl-ready-lichi-silk-lehenga-1751346320.jpg',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20purple%20and%20gold%20ethnic%20set%2C%20elegant%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20ethnic%20set%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20ethnic%20set%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20little%20girl%20wearing%20kids%20ethnic%20set%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kids%20ethnic%20set%20fabric%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20kids%20ethnic%20set%20embroidery%2C%20photorealistic&image-size=square_hd',
    description: 'Stunning ethnic set for kids combining tradition and comfort. Features beautiful embroidery details.',
    fabric: 'Silk Cotton Blend',
    color: 'Purple & Gold',
    occasion: 'Festive, Wedding',
    workType: 'Embroidery & Print',
    careInstructions: 'Hand wash recommended.',
    deliveryDays: 5,
    sizes: [
      { size: '4-5 Years', available: true },
      { size: '6-7 Years', available: true },
      { size: '8-9 Years', available: true },
      { size: '10-12 Years', available: true }
    ],
    inStock: true,
    stockCount: 28,
    relatedProducts: ['kids-001', 'kids-002']
  },

  // Bridal Collection
  {
    id: 'bridal-001',
    name: 'Bridal Saree - Royal Heritage',
    category: 'bridal-collection',
    price: 35999,
    discountPrice: 28999,
    rating: 4.9,
    reviews: 34,
    image: 'https://sunasa.in/cdn/shop/files/yellow-and-red-banarasi-saree.jpg?v=1731787419',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20deep%20red%20bridal%20saree%20with%20gold%20zari%2C%20royal%20heritage%20look%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20saree%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20saree%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20saree%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20bridal%20saree%20fabric%20and%20zari%20work%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20bridal%20saree%20embroidery%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Magnificent bridal saree with royal heritage craftsmanship. Premium fabrics and exquisite embroidery work.',
    fabric: 'Banarasi Silk, Net',
    color: 'Deep Red & Gold',
    occasion: 'Bridal',
    workType: 'Zari & Kundan Work',
    careInstructions: 'Professional dry clean recommended.',
    deliveryDays: 12,
    sizes: [
      { size: 'Free Size', available: true }
    ],
    inStock: true,
    stockCount: 4,
    badge: 'Luxury',
    reviews_data: [
      {
        author: 'Divya Sharma',
        rating: 5,
        text: 'Absolutely regal! Made me feel like a queen on my wedding day.',
        date: '2024-01-05'
      }
    ],
    relatedProducts: ['bridal-002', 'aari-blouse-001']
  },
  {
    id: 'bridal-002',
    name: 'Bridal Lehenga - Peacock Royalty',
    category: 'bridal-collection',
    price: 42999,
    discountPrice: 34999,
    rating: 4.9,
    reviews: 28,
    image: 'https://www.royalexport.in/product-img/south-indian-stitched-saree-le8-1743589471.jpg',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20deep%20blue%20bridal%20lehenga%20with%20peacock%20inspired%20designs%2C%20royal%20look%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20lehenga%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20lehenga%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20bride%20wearing%20bridal%20lehenga%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20bridal%20lehenga%20fabric%20and%20embroidery%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20bridal%20lehenga%20peacock%20design%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Exquisite bridal lehenga with peacock inspired designs. Perfect for the most special day with premium embroidery.',
    fabric: 'Silk, Net, Organza',
    color: 'Deep Blue & Gold',
    occasion: 'Bridal',
    workType: 'Heavy Embroidery & Kundan',
    careInstructions: 'Professional dry clean only.',
    deliveryDays: 14,
    sizes: [
      { size: 'XS', available: true },
      { size: 'S', available: true },
      { size: 'M', available: true }
    ],
    inStock: true,
    stockCount: 3,
    badge: 'Luxury',
    relatedProducts: ['bridal-001', 'aari-blouse-001']
  },

  // Festive Collection
  {
    id: 'festive-001',
    name: 'Festive Saree - Celebration Gold',
    category: 'festive-collection',
    price: 6999,
    discountPrice: 4999,
    rating: 4.7,
    reviews: 156,
    image: 'https://assets0.mirraw.com/images/13756967/image_original_zoom.jpeg?1770463401',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20rich%20purple%20and%20gold%20festive%20saree%2C%20celebration%20wear%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20saree%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20saree%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20saree%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20festive%20saree%20fabric%20and%20zari%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20festive%20saree%20embroidery%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Gorgeous festive saree perfect for celebrations. Rich gold tones with elegant embroidery.',
    fabric: 'Silk Cotton Blend',
    color: 'Rich Purple & Gold',
    occasion: 'Festive, Celebration',
    workType: 'Zari Weaving',
    careInstructions: 'Hand wash recommended.',
    deliveryDays: 4,
    sizes: [
      { size: 'Free Size', available: true }
    ],
    inStock: true,
    stockCount: 38,
    badge: 'Festive Special',
    relatedProducts: ['festive-002', 'festive-003']
  },
  {
    id: 'festive-002',
    name: 'Festive Kurti - Diwali Special',
    category: 'festive-collection',
    price: 2199,
    discountPrice: 1499,
    rating: 4.6,
    reviews: 198,
    image: 'https://assets0.mirraw.com/images/13756967/image_original_zoom.jpeg?1770463401',
    images: {
      front: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20gold%20and%20deep%20red%20festive%20kurti%2C%20Diwali%20special%2C%20photorealistic&image-size=square_hd',
      side: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20kurti%20side%20view%2C%20photorealistic&image-size=square_hd',
      back: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20kurti%20back%20view%2C%20photorealistic&image-size=square_hd',
      full: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=South%20Indian%20woman%20wearing%20festive%20kurti%20full%20length%2C%20photorealistic&image-size=square_hd'
    },
    fabricZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20festive%20kurti%20fabric%20and%20embroidery%2C%20photorealistic&image-size=square_hd',
    embroideryZoom: 'https://coresg-normal.trae.ai/api/ide/v1/text-to-image?prompt=close%20up%20of%20festive%20kurti%20embroidery%20detail%2C%20photorealistic&image-size=square_hd',
    description: 'Special Diwali kurti with festive colors and designs. Perfect for the festival of lights.',
    fabric: 'Rayon Cotton Blend',
    color: 'Gold & Deep Red',
    occasion: 'Festive',
    workType: 'Embroidery & Print',
    careInstructions: 'Hand wash in cold water.',
    deliveryDays: 3,
    sizes: [
      { size: 'XS', available: true },
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true }
    ],
    inStock: true,
    stockCount: 72,
    badge: 'Best Seller',
    relatedProducts: ['festive-001', 'festive-003']
  }
];

export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return mockProducts.filter(product => product.category === category);
};

export const getRelatedProducts = (productId: string, limit: number = 3): Product[] => {
  const product = getProductById(productId);
  if (!product || !product.relatedProducts) return [];

  return product.relatedProducts
    .map(id => getProductById(id))
    .filter((p): p is Product => p !== undefined)
    .slice(0, limit);
};
