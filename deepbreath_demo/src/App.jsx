import React, { useState, useMemo } from 'react';
import {
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
  Leaf,
  X,
  Plus,
  Minus,
} from 'lucide-react';

// Sample products data
const PRODUCTS = [
  {
    id: 'mband',
    name: 'Mini Band – zestaw 3 taśm',
    price: 79,
    original: 99,
    rating: 4.8,
    reviews: 1421,
    badge: 'Bestseller',
    category: 'Sprzęt',
    img: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'hipband',
    name: 'Hip Band – szeroka taśma glute',
    price: 99,
    original: 119,
    rating: 4.7,
    reviews: 812,
    badge: 'Polecane',
    category: 'Sprzęt',
    img: 'https://images.unsplash.com/photo-1594737625785-c97b912d1d1a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'softkb',
    name: 'Soft Kettlebell – 8 kg',
    price: 179,
    original: 199,
    rating: 4.9,
    reviews: 503,
    badge: 'Nowość',
    category: 'Sprzęt',
    img: 'https://images.unsplash.com/photo-1605296867424-35fc25c9214f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'mat',
    name: 'Mata treningowa PRO',
    price: 149,
    original: 169,
    rating: 4.6,
    reviews: 264,
    badge: 'Eco',
    category: 'Sprzęt',
    img: 'https://images.unsplash.com/photo-1599050751795-5cdaaa91f7d6?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ebook90',
    name: 'Forma w 90 dni – eBook',
    price: 129,
    original: 149,
    rating: 4.9,
    reviews: 1712,
    badge: 'Program',
    category: 'Programy',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'diet',
    name: 'Jadłospis – balans i energia',
    price: 89,
    original: 109,
    rating: 4.7,
    reviews: 623,
    category: 'Programy',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
  },
];

// Categories definition
const CATEGORIES = [
  { key: 'all', label: 'Wszystko' },
  { key: 'Sprzęt', label: 'Sprzęt' },
  { key: 'Programy', label: 'Programy' },
];

export default function App() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  // Filter products based on category and search query
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [category, search]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const changeQty = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const cartCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.qty, 0), [cartItems]);
  const cartSubtotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0), [cartItems]);

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* Info bar */}
      <div className="bg-gray-50 border-b border-gray-200 text-sm py-2 px-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><Truck size={16}/> Wysyłka od 24h</span>
          <span className="flex items-center gap-1"><ShieldCheck size={16}/> Zwroty 30 dni</span>
          <span className="flex items-center gap-1"><Leaf size={16}/> Eco materiały</span>
        </div>
        <span className="hidden sm:flex items-center gap-1"><Star size={16}/> 4.9/5 opinie</span>
      </div>

      {/* Header */}
      <header className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Deep Breath</h1>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Szukaj..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-md px-2 py-1 text-sm w-32 sm:w-48 focus:outline-none focus:ring-2 focus:ring-black/50"
          />
          <button
            className="relative"
            onClick={() => setCartOpen(true)}
            aria-label="Koszyk"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full px-1.5 py-0.5">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero section */}
      <section className="px-4 py-10 max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight">Forma w 90 dni</h2>
          <p className="mt-4 text-lg text-gray-600">
            Program, który zmieni Twoje ciało i nawyki – bez wychodzenia z domu.
          </p>
          <button className="mt-6 bg-black text-white px-6 py-3 rounded-md hover:bg-black/80 transition">Zobacz program</button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1605296867470-6e4a3a32b3a0?auto=format&fit=crop&w=800&q=80"
          alt="Fitness woman"
          className="w-full h-64 md:h-80 object-cover rounded-lg"
        />
      </section>

      {/* Category filter */}
      <nav className="px-4">
        <ul className="flex justify-center space-x-4">
          {CATEGORIES.map((c) => (
            <li key={c.key}>
              <button
                onClick={() => setCategory(c.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium border ${
                  category === c.key ? 'bg-black text-white border-black' : 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200'
                }`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Products listing */}
      <main className="flex-1 px-4 py-8 max-w-5xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <div key={product.id} className="border rounded-lg overflow-hidden shadow-sm">
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <div className="flex items-center gap-2 text-sm mt-1">
                <span className="font-bold">{product.price} zł</span>
                <span className="line-through text-gray-400">{product.original} zł</span>
              </div>
              <button
                onClick={() => addToCart(product)}
                className="mt-4 w-full bg-black text-white py-2 rounded-md hover:bg-black/80 transition"
              >
                Dodaj do koszyka
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* Cart overlay */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-end z-50" onClick={() => setCartOpen(false)}>
          <div className="w-80 bg-white h-full shadow-xl flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center px-4 py-4 border-b">
              <h3 className="font-semibold text-lg">Koszyk</h3>
              <button onClick={() => setCartOpen(false)}><X size={20}/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cartItems.length === 0 ? (
                <p className="text-center text-gray-600">Twój koszyk jest pusty.</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.price} zł</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => changeQty(item.id, -1)}
                          className="w-6 h-6 flex items-center justify-center border rounded"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center">{item.qty}</span>
                        <button
                          onClick={() => changeQty(item.id, 1)}
                          className="w-6 h-6 flex items-center justify-center border rounded"
                        >
                          <Plus size={14} />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-auto text-red-500 hover:underline text-sm"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-4 border-t">
              <div className="flex justify-between font-medium">
                <span>Suma:</span>
                <span>{cartSubtotal.toFixed(2)} zł</span>
              </div>
              <button className="mt-4 w-full bg-black text-white py-2 rounded-md hover:bg-black/80 transition">
                Przejdź do kasy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
