function filterProducts(products, minPrice, maxPrice, sortBy) {
  if (!Array.isArray(products)) return [];

  const min = Math.min(minPrice, maxPrice);
  const max = Math.max(minPrice, maxPrice);

  const filtered = products.filter(
    (p) => typeof p.price === "number" && p.price >= min && p.price <= max
  );

  let comparator = null;
  if (sortBy === "name") {
    comparator = (a, b) => String(a.name).localeCompare(String(b.name));
  } else if (sortBy === "price") {
    comparator = (a, b) => a.price - b.price;
  } else if (sortBy != null) {
    return filtered.slice();
  }

  return comparator ? [...filtered].sort(comparator) : filtered.slice();
}

const catalog = [
  { name: "Sneakers", price: 80 },
  { name: "Hat",      price: 25 },
  { name: "Watch",    price: 120 },
  { name: "Socks",    price: 10 },
];

const result = filterProducts(catalog, 20, 100, "price");
console.log("Résultat final :", JSON.stringify(result, null, 2));
