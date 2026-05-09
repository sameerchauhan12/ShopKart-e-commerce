import axios from "axios";
import { useEffect, useState } from "react";
import { ShoppingCart, Star } from "lucide-react";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-3xl font-bold text-indigo-600">
          ShopKart
        </h1>

        <div className="relative">
          <ShoppingCart size={32} className="text-gray-700" />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {cartCount}
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-20 text-center">
        <h2 className="text-5xl font-bold mb-4">
          Discover Amazing Products
        </h2>

        <p className="text-lg">
          Best deals and latest collections for you
        </p>

        <button className="mt-6 bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Shop Now
        </button>
      </section>

      {/* Products */}
      <div className="px-6 py-10">
        <h2 className="text-4xl font-bold text-center mb-10">
          Featured Products
        </h2>

        {loading ? (
          <div className="text-center text-2xl font-semibold">
            Loading Products...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
              >
                {/* Product Image */}
                <div className="bg-gray-100 p-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-60 w-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="p-5 flex flex-col gap-3">
                  <h3 className="text-lg font-bold line-clamp-1">
                    {product.title}
                  </h3>

                  <p className="text-gray-500 text-sm line-clamp-2">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={18} fill="gold" />
                    <span className="text-gray-700 font-medium">
                      {product.rating.rate}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex justify-between items-center mt-2">
                    <h4 className="text-2xl font-bold text-indigo-600">
                      ${product.price}
                    </h4>

                    <button
                      onClick={addToCart}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6 mt-10">
        <p>© 2026 ShopKart. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
