function Categories() {
  const categories = [
    "Men",
    "Women",
    "Kids",
    "Electronics",
    "Shoes",
    "Beauty",
    "Sports",
    "Accessories",
  ];

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Shop By Category
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((item) => (
          <div
            key={item}
            className="bg-white shadow-lg rounded-xl p-8 text-center hover:scale-105 transition"
          >
            <h3 className="font-semibold text-lg">{item}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;