function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="h-60 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-bold text-lg">{product.name}</h3>

        <p className="text-blue-600 font-bold">
          {product.price}
        </p>

        <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg">
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;