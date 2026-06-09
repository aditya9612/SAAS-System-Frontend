function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "Nike Air Max",
      price: "₹4,999",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2,999",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      id: 3,
      name: "Headphones",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
    {
      id: 4,
      name: "Laptop",
      price: "₹49,999",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-60 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="font-bold text-lg">
                {product.name}
              </h3>

              <p className="text-blue-600 font-bold">
                {product.price}
              </p>

              <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg">
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;