import { useEffect, useState } from "react";
function App() {

  const [products, setProducts] = useState([]);
const [cart, setCart] = useState([]);

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const [token, setToken] = useState(
  localStorage.getItem("token") || ""
);
 const [showLogin, setShowLogin] = useState(false);
 const [showRegister, setShowRegister] = useState(false);
 const [name, setName] = useState("");

 const [message, setMessage] = useState("");

useEffect(() => {
  fetch("http://127.0.0.1:8000/products")
    .then((res) => res.json())
    .then((data) => setProducts(data))
    .catch((err) => console.log(err));
}, []);
const loadCart = () => {
  fetch("http://127.0.0.1:8000/cart")
    .then((res) => res.json())
    .then((data) => setCart(data));
};
useEffect(() => {
  loadCart();
}, []);

const addToCart = (productId) => {

  if (!token) {
    alert("Please Login First");
    return;
  }
  const userId = localStorage.getItem("user_id");
  fetch(
  `http://127.0.0.1:8000/cart/add?user_id=${userId}&product_id=${productId}&quantity=1`,
  {
      method: "POST",
    }
  )
    .then((res) => res.json())
    .then((data) => {
      alert(data.message);
      loadCart();
    })
    .catch((err) => {
      console.log(err);
    });
};

const loginUser = async () => {
  const response = await fetch(
    "http://127.0.0.1:8000/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const data = await response.json();

console.log("Login Response:", data);

if (data.access_token) {
  localStorage.setItem("token", data.access_token);
  localStorage.setItem("user_id", data.user_id);

  alert("Login Successful");

  setToken(data.access_token);
} else {
  alert("Login Failed");
}


};
const registerUser = async () => {
  const response = await fetch(
    "http://127.0.0.1:8000/auth/register",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    }
  );

  const data = await response.json();
  if (response.ok) {
  alert("User Registered Successfully ✅");

  setShowRegister(false);

  setName("");
  setEmail("");
  setPassword("");
} else {
  alert(data.detail || "Registration Failed ❌");
}


};
 console.log(products);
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

      {!token ? (
        <>
          <button
            onClick={() => setShowLogin(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Login
          </button>

          <button
            onClick={() => setShowRegister(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Register
          </button>
        </>
      ) : (
        <button
          onClick={() => {
            localStorage.removeItem("token");
            setToken("");
          }}
          className="bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      )}

      <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
        Cart ({cart.length})
      </button>

    </div>

  </div>
</nav>
{message && (
  <div className="bg-green-500 text-white p-3 text-center">
    {message}
  </div>
)}
  
      {showLogin && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-xl w-96">

      <h2 className="text-2xl font-bold mb-4">
        Login
      </h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <div className="flex gap-3">
        <button
          onClick={loginUser}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Login
        </button>

        <button
          onClick={() => setShowLogin(false)}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>

    </div>
  </div>
)}
{showRegister && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-xl w-96">

      <h2 className="text-2xl font-bold mb-4">
        Register
      </h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <div className="flex gap-3">
        <button
          onClick={registerUser}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Register
        </button>

        <button
          onClick={() => setShowRegister(false)}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>

    </div>
  </div>
)}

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
        <div className="p-4">
          <h3 className="font-bold text-lg">
            {product.name}
          </h3>

          <p className="text-gray-600 mt-2">
            {product.description}
          </p>

          <p className="text-blue-600 font-bold mt-2">
            ₹ {product.price}
          </p>

          <p className="text-sm text-gray-500">
            Stock: {product.stock}
          </p>

          <button
            onClick={() => addToCart(product.id)}
            className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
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