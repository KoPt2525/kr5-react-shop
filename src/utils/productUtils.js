export const categories = {
  all: "Все категории",
  pets: "Котята и щенки",
  food: "Еда",
  cars: "Машинки",
  places: "Достопримечательности",
};
export const formatPrice = (value) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
export const getEffectivePrice = (product) =>
  Math.round(product.price * (1 - product.discountPercent / 100));
export function getVisibleProducts(
  products,
  {
    search = "",
    category = "all",
    sort = "default",
    available = false,
    favoritesOnly = false,
    favorites = [],
  } = {},
) {
  const query = search.trim().toLocaleLowerCase("ru");
  const result = products.filter(
    (p) =>
      p.title.toLocaleLowerCase("ru").includes(query) &&
      (category === "all" || p.category === category) &&
      (!available || p.isAvailable) &&
      (!favoritesOnly || favorites.includes(p.id)),
  );
  const comparators = {
    "price-asc": (a, b) => getEffectivePrice(a) - getEffectivePrice(b),
    "price-desc": (a, b) => getEffectivePrice(b) - getEffectivePrice(a),
    title: (a, b) => a.title.localeCompare(b.title, "ru"),
    rating: (a, b) => b.rating - a.rating,
  };
  return comparators[sort] ? result.sort(comparators[sort]) : result;
}
