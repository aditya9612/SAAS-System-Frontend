function App() {
  const products = [
    {
      id: 1,
      name: "Nike Air Max",
      price: "₹4,999",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2,999",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      id: 3,
      name: "Headphones",
      price: "₹1,999",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
    {
      id: 4,
      name: "Laptop",
      price: "₹49,999",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-3xl font-bold text-blue-600">
            ShopHub
          </h1>

          <ul className="hidden md:flex gap-8 font-medium">
            <li className="cursor-pointer hover:text-blue-600">Home</li>
            <li className="cursor-pointer hover:text-blue-600">Shop</li>
            <li className="cursor-pointer hover:text-blue-600">Categories</li>
            <li className="cursor-pointer hover:text-blue-600">Deals</li>
          </ul>

          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              Login
            </button>

            <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
              Cart
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h2 className="text-5xl font-bold mb-4">
            Summer Sale 2026
          </h2>

          <p className="text-xl mb-6">
            Up To 70% OFF On Fashion, Electronics & More
          </p>

          <button className="bg-orange-500 px-8 py-3 rounded-lg text-lg">
            Shop Now
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Shop By Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Men",
            "Women",
            "Kids",
            "Electronics",
            "Shoes",
            "Beauty",
            "Sports",
            "Accessories",
          ].map((item) => (
            <div
              key={item}
              className="bg-white shadow-lg rounded-xl p-8 text-center hover:scale-105 transition"
            >
              <h3 className="font-semibold text-lg">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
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

      {/* Flash Sale */}
      <section className="bg-orange-500 text-white py-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Flash Sale
          </h2>

          <p className="mt-2 text-xl">
            Limited Time Offer - Up To 50% OFF
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            🚚 Free Delivery
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            🔄 Easy Returns
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            🔒 Secure Payments
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            💬 24/7 Support
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-gray-100 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Customer Reviews
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-6">
          <div className="bg-white p-6 rounded-xl shadow">
            ⭐⭐⭐⭐⭐
            <p>Excellent Quality Products!</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            ⭐⭐⭐⭐⭐
            <p>Fast Delivery Service.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            ⭐⭐⭐⭐⭐
            <p>Best Online Shopping Experience.</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4">
            Subscribe Newsletter
          </h2>

          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="flex-1 p-3 rounded-lg text-black"
            />

            <button className="bg-orange-500 px-6 py-3 rounded-lg">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold">
            ShopHub
          </h2>

          <p className="mt-2">
            © 2026 All Rights Reserved
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;