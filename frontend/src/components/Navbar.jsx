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