// Task 2 - URL Filter Builder

const filters = {
  category: "electronics",
  maxPrice: "500",
  brand: "Samsung",
};

// Create URL query string
const queryParams = new URLSearchParams(filters);

// Create full URL
const fullURL = `https://shop.com/products?${queryParams.toString()}`;

console.log("Generated URL:");
console.log(fullURL);

// Parse the query string
const parsedParams = new URLSearchParams(queryParams);

// Print each key and value
console.log("\nApplied Filters:");
for (const [key, value] of parsedParams.entries()) {
  console.log(`${key}: ${value}`);
}

// Check if maxPrice exists
if (parsedParams.has("maxPrice")) {
  console.log(
    `\nPrice filter is active: PKR ${parsedParams.get("maxPrice")}`
  );
}