import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { fireDB } from '../firebase/FirebaseConfig';

const products = [
  {
    title: "Blue Casual Shirt",
    price: 599,
    productImageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80",
    category: "shirt",
    description: "Comfortable blue casual shirt for everyday wear"
  },
  {
    title: "White Cotton Shirt",
    price: 699,
    productImageUrl: "https://images.unsplash.com/photo-1596172674291-a04c647db93d?w=500&q=80",
    category: "shirt",
    description: "Premium white cotton shirt"
  },
  {
    title: "Black Formal Jacket",
    price: 2999,
    productImageUrl: "https://images.unsplash.com/photo-1591047990975-bc82f3c814d2?w=500&q=80",
    category: "jacket",
    description: "Elegant black formal jacket for professional look"
  },
  {
    title: "Brown Leather Jacket",
    price: 3499,
    productImageUrl: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&q=80",
    category: "jacket",
    description: "Stylish brown leather jacket"
  },
  {
    title: "iPhone 14 Pro",
    price: 89999,
    productImageUrl: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=500&q=80",
    category: "mobile",
    description: "Latest iPhone with amazing camera and performance"
  },
  {
    title: "Samsung Galaxy S24",
    price: 79999,
    productImageUrl: "https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=500&q=80",
    category: "mobile",
    description: "Powerful Samsung Galaxy phone"
  },
  {
    title: "Dell XPS 13 Laptop",
    price: 119999,
    productImageUrl: "https://images.unsplash.com/photo-1588872657840-18bdf60038b2?w=500&q=80",
    category: "laptop",
    description: "Powerful ultrabook for professionals"
  },
  {
    title: "MacBook Pro 14",
    price: 199999,
    productImageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd8e9d?w=500&q=80",
    category: "laptop",
    description: "Premium MacBook for creative professionals"
  },
  {
    title: "Sports Running Shoes",
    price: 4999,
    productImageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    category: "shoes",
    description: "Comfortable running shoes for athletes"
  },
  {
    title: "Canvas Casual Shoes",
    price: 2999,
    productImageUrl: "https://images.unsplash.com/photo-1541291026-7eec264c27ff?w=500&q=80",
    category: "shoes",
    description: "Casual canvas shoes for everyday wear"
  },
  {
    title: "Fashion Blazer",
    price: 3500,
    productImageUrl: "https://images.unsplash.com/photo-1539533057440-7358bfed32c1?w=500&q=80",
    category: "fashion",
    description: "Stylish blazer for professional and casual occasions"
  },
  {
    title: "Designer Sunglasses",
    price: 5999,
    productImageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
    category: "fashion",
    description: "Premium designer sunglasses"
  },
  {
    title: "Smart Home Hub",
    price: 7999,
    productImageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    category: "home",
    description: "Control your entire home with voice commands"
  },
  {
    title: "Web Development Guide",
    price: 599,
    productImageUrl: "https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&q=80",
    category: "books",
    description: "Complete guide to modern web development"
  },
  {
    title: "JavaScript Masterclass",
    price: 699,
    productImageUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&q=80",
    category: "books",
    description: "Learn JavaScript from basics to advanced"
  }
];

export const addProductsToFirestore = async () => {
  try {
    let count = 0;
    for (const product of products) {
      await addDoc(collection(fireDB, 'products'), {
        ...product,
        time: serverTimestamp(),
        quantity: 1
      });
      count++;
      console.log(`✅ Added: ${product.title}`);
    }
    console.log(`\n🎉 Successfully added ${count} products!`);
    return { success: true, count };
  } catch (error) {
    console.error('❌ Error adding products:', error);
    return { success: false, error: error.message };
  }
};
