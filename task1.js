// Task 1 - Product Inventory Dashboard

const inventory = {
  Laptop: 15,
  Mouse: 42,
  Keyboard: 28,
  Monitor: 9,
  Headphones: 33,
};

// Display all product names
console.log("Product Names:");
Object.keys(inventory).forEach((product) => {
  console.log(product);
});

// Calculate total stock
const totalStock = Object.values(inventory).reduce((total, stock) => {
  return total + stock;
}, 0);

console.log(`\nTotal Stock: ${totalStock}`);

// Display inventory details
console.log("\nCurrent Inventory:");
Object.entries(inventory).forEach(([product, stock]) => {
  console.log(`${product}: ${stock} units in stock`);
});

// Add a new product
inventory.Webcam = 18;

// Display updated inventory
console.log("\nUpdated Inventory:");
Object.entries(inventory).forEach(([product, stock]) => {
  console.log(`${product}: ${stock} units in stock`);
});