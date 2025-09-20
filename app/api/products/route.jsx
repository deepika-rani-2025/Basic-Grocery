

export async function GET(req) {
  const products = [
    { id: 1, name: "Milk", category: "Dairy", price: 19 },
    { id: 2, name: "Bread", category: "Bakery", price: 25 },
    { id: 3, name: "Eggs (Dozen)", category: "Poultry", price: 50 },
    { id: 4, name: "Butter", category: "Dairy", price: 45 },
    { id: 5, name: "Apple", category: "Fruits", price: 30 },
    { id: 6, name: "Orange", category: "Fruits", price: 28 },
    { id: 7, name: "Chicken Breast", category: "Poultry", price: 120 },
    { id: 8, name: "Yogurt", category: "Dairy", price: 35 },
    { id: 9, name: "Banana", category: "Fruits", price: 20 },
    { id: 10, name: "Croissant", category: "Bakery", price: 40 },
    { id: 11, name: "Cheese", category: "Dairy", price: 80 },
    { id: 12, name: "Mango", category: "Fruits", price: 60 },
    { id: 13, name: "Whole Wheat Bread", category: "Bakery", price: 30 },
    { id: 14, name: "Salmon Fillet", category: "Seafood", price: 200 },
    { id: 15, name: "Shrimp", category: "Seafood", price: 150 },
    { id: 16, name: "Lettuce", category: "Vegetables", price: 15 },
  ];

  return new Response(JSON.stringify({ products }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}