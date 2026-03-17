import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  ChevronDown, 
  Star, 
  Plus, 
  CheckCircle, 
  Menu, 
  X, 
  User, 
  ArrowRight,
  ArrowLeft,
  Minus,
  ShieldCheck,
  Package,
  Trash2,
  CreditCard,
  Home as HomeIcon,
  Store,
  Truck,
  Gift,
  Headphones,
  Globe,
  Wallet,
  Smartphone,
  LayoutGrid,
  Droplets,
  Facebook,
  Twitter,
  Youtube
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Category, CartItem } from './types';

// --- Components ---

const TopBar = () => (
  <div className="bg-stone-50 text-stone-600 text-[11px] py-2 hidden md:block border-b border-stone-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
      <div className="flex gap-6">
        <span className="cursor-pointer hover:text-turquoise uppercase tracking-wider font-bold">Шимт Идээ</span>
        <span className="cursor-pointer hover:text-turquoise">Бидний тухай</span>
        <span className="cursor-pointer hover:text-turquoise">Ферм</span>
        <span className="cursor-pointer hover:text-turquoise">Тогтвортой байдал</span>
      </div>
      <div className="flex items-center gap-2 cursor-pointer hover:text-turquoise">
        <Globe className="w-3 h-3" />
        <span>Хэл сонгох</span>
        <ChevronDown className="w-3 h-3" />
      </div>
    </div>
  </div>
);

const Navbar = ({ 
  cartCount, 
  onViewChange, 
  onCategoryChange,
  currentView 
}: { 
  cartCount: number; 
  onViewChange: (view: string) => void;
  onCategoryChange: (category: Category) => void;
  currentView: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onViewChange('home')}>
            <div className="w-10 h-10 turquoise-gradient rounded-lg flex items-center justify-center">
              <ShoppingBag className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-turquoise font-display uppercase tracking-tighter">shimt idee dairy</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1 cursor-pointer group" onClick={() => onViewChange('shop')}>
              <span className="text-sm font-bold text-stone-900 uppercase">Бүтээгдэхүүн</span>
              <ChevronDown className="w-4 h-4 text-stone-400 group-hover:rotate-180 transition-transform" />
            </div>
            <div className="relative cursor-pointer" onClick={() => { onCategoryChange('Сүү'); onViewChange('shop'); }}>
              <span className="text-sm font-bold text-stone-900 uppercase">Шинэ сүү</span>
              <span className="absolute -top-3 -right-4 bg-amber-400 text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white">Шинэ</span>
            </div>
            <div className="relative cursor-pointer" onClick={() => onViewChange('shop')}>
              <span className="text-sm font-bold text-stone-900 uppercase">Урамшуулал</span>
              <span className="absolute -top-3 -right-4 bg-turquoise text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white">Хямдрал</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => onViewChange('admin')}
              className="hidden md:block px-6 py-2 bg-turquoise text-white rounded-lg font-bold text-sm hover:bg-turquoise-dark transition-colors"
            >
              АДМИН
            </button>
            <button className="p-2 text-stone-600 hover:text-turquoise transition-colors">
              <User className="w-6 h-6" />
            </button>
            <button 
              onClick={() => onViewChange('cart')}
              className="relative p-2 text-stone-600 hover:text-turquoise transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-turquoise text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-stone-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <button 
                onClick={() => { onViewChange('home'); setIsOpen(false); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-stone-700 hover:text-turquoise"
              >
                Нүүр
              </button>
              <button 
                onClick={() => { onViewChange('shop'); setIsOpen(false); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-stone-700 hover:text-turquoise"
              >
                Дэлгүүр
              </button>
              <button 
                onClick={() => { onViewChange('admin'); setIsOpen(false); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-stone-700 hover:text-turquoise"
              >
                Админ
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-100 hover:shadow-xl hover:shadow-turquoise/5 transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={product.image_url} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {product.verified === 1 && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <ShieldCheck className="w-3 h-3 text-turquoise" />
            <span className="text-[10px] font-bold text-turquoise uppercase tracking-wider">Баталгаажсан</span>
          </div>
        )}
        <div className="absolute bottom-3 left-3 bg-turquoise/90 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium">
          {product.category}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-stone-900 group-hover:text-turquoise transition-colors">{product.name}</h3>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-xs font-medium text-stone-500">{product.rating}</span>
          </div>
        </div>
        <p className="text-sm text-stone-500 line-clamp-2 mb-4 h-10">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-turquoise">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="p-2 bg-stone-50 hover:bg-turquoise hover:text-white rounded-xl transition-all active:scale-95"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('Бүгд');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating'>('rating');
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Сүү',
    image_url: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                             p.description.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === 'All' || p.category === category;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return b.rating - a.rating;
      });
  }, [products, search, category, sortBy]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newProduct, price: parseFloat(newProduct.price) })
      });
      if (res.ok) {
        fetchProducts();
        setNewProduct({ name: '', description: '', price: '', category: 'Сүү', image_url: '' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerifyProduct = async (id: number) => {
    try {
      const res = await fetch(`/api/products/${id}/verify`, { method: 'PUT' });
      if (res.ok) fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Та энэ бүтээгдэхүүнийг устгахдаа итгэлтэй байна уу?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  // --- Views ---

  const HomeView = () => (
    <div className="space-y-0 pb-20 bg-white">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center overflow-hidden bg-turquoise-soft">
        {/* Background Pattern/Image */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1550583724-125581f77833?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Dairy Farm"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-turquoise-soft/80 via-transparent to-turquoise-soft/80" />
        </div>

        {/* Social Media Sidebar */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-4">
          <button className="w-10 h-10 bg-turquoise rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg">
            <Facebook className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 bg-turquoise-light rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg">
            <Twitter className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg">
            <Youtube className="w-5 h-5" />
          </button>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-7xl md:text-[100px] font-black text-stone-900 leading-none mb-4 tracking-tighter uppercase">
              ЦЭВЭР <span className="text-turquoise">ШИМТ</span> <span className="text-turquoise/30">...</span> ИДЭЭ
            </h1>
            <p className="text-lg md:text-2xl text-stone-600 mb-12 font-medium max-w-3xl mx-auto">
              Байгалийн шинэхэн, дээд зэрэглэлийн сүүн бүтээгдэхүүнийг таны ширээнд
            </p>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setView('shop')}
                className="px-12 py-4 bg-turquoise hover:bg-turquoise-dark text-white rounded-lg font-bold text-lg transition-all active:scale-95 uppercase tracking-wider shadow-xl shadow-turquoise/20"
              >
                ДЭЛГЭРЭНГҮЙ ҮЗЭХ
              </button>
            </div>
          </motion.div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
            {[0,1,2,3,4].map(i => (
              <div key={i} className={`w-2.5 h-2.5 rounded-full border border-turquoise/30 ${i === 0 ? 'bg-turquoise' : 'bg-transparent'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {[
              { icon: <Droplets className="w-8 h-8" />, label: 'ШИНЭ СҮҮ', sub: 'Өдөр бүр', color: 'bg-turquoise' },
              { icon: <ShieldCheck className="w-8 h-8" />, label: 'ОГРАНИК', sub: 'Баталгаажсан', color: 'bg-turquoise' },
              { icon: <Truck className="w-8 h-8" />, label: 'ХҮРГЭЛТ', sub: 'Захиалга хянах', color: 'bg-turquoise' },
              { icon: <Gift className="w-8 h-8" />, label: 'УРАМШУУЛАЛ', sub: 'Онцгой санал', color: 'bg-turquoise' },
              { icon: <Star className="w-8 h-8" />, label: 'ЛОЯЛТИ', sub: 'Оноо цуглуулах', color: 'bg-turquoise' },
              { icon: <Headphones className="w-8 h-8" />, label: 'ТУСЛАМЖ', sub: 'Холбоо барих', color: 'bg-turquoise' },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group cursor-pointer">
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-full border-2 border-stone-100 flex items-center justify-center text-stone-400 group-hover:border-turquoise group-hover:text-turquoise transition-all duration-300">
                    {item.icon}
                  </div>
                  <div className="absolute -top-1 -right-1 w-8 h-8 bg-turquoise rounded-full flex items-center justify-center text-white border-4 border-white">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="font-black text-stone-900 text-lg mb-1">{item.label}</h3>
                <p className="text-xs text-stone-400 font-medium">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-stone-100">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold font-display text-stone-900 mb-2">Ангиллаар үзэх</h2>
            <p className="text-stone-500">Фермийн шинэхэн бүтээгдэхүүнүүдтэй танилцаарай</p>
          </div>
          <button onClick={() => setView('shop')} className="text-turquoise font-bold flex items-center gap-1 hover:gap-2 transition-all">
            Бүгдийг үзэх <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Сүү', img: 'https://images.unsplash.com/photo-1563636619-e9107da5a1bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
            { name: 'Бяслаг', img: 'https://images.unsplash.com/photo-1486297678162-ad249fa5773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
            { name: 'Тараг', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
            { name: 'Цөцгийн тос', img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
          ].map((cat) => (
            <div 
              key={cat.name}
              onClick={() => { setCategory(cat.name as Category); setView('shop'); }}
              className="group cursor-pointer relative aspect-[4/5] rounded-3xl overflow-hidden"
            >
              <img 
                src={cat.img} 
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white mb-1">{cat.name}</h3>
                <span className="text-white/60 text-sm">Цуглуулгыг үзэх</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-stone-100">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-display text-stone-900 mb-4">Бүтээгдэхүүний зургууд</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">Манай фермийн гар аргаар бэлтгэсэн амтат бүтээгдэхүүнүүдийн цуглуулга</p>
        </div>
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {[
            { url: 'https://ais-dev-btwpt7byolhwzf2gds7hdc-130419664239.asia-northeast1.run.app/api/attachments/0', title: 'Хэлбэртэй ааруул' },
            { url: 'https://ais-dev-btwpt7byolhwzf2gds7hdc-130419664239.asia-northeast1.run.app/api/attachments/1', title: 'Өнгөт ааруул' },
            { url: 'https://ais-dev-btwpt7byolhwzf2gds7hdc-130419664239.asia-northeast1.run.app/api/attachments/2', title: 'Шимт Идээ - Эрдэнэт' },
            { url: 'https://ais-dev-btwpt7byolhwzf2gds7hdc-130419664239.asia-northeast1.run.app/api/attachments/3', title: 'Боорцог ба өрөм' },
            { url: 'https://ais-dev-btwpt7byolhwzf2gds7hdc-130419664239.asia-northeast1.run.app/api/attachments/4', title: 'Шимт Идээ багц' },
            { url: 'https://ais-dev-btwpt7byolhwzf2gds7hdc-130419664239.asia-northeast1.run.app/api/attachments/5', title: 'Ааруул бэлтгэл' },
            { url: 'https://ais-dev-btwpt7byolhwzf2gds7hdc-130419664239.asia-northeast1.run.app/api/attachments/6', title: 'Бүтээгдэхүүний дээж' },
            { url: 'https://ais-dev-btwpt7byolhwzf2gds7hdc-130419664239.asia-northeast1.run.app/api/attachments/7', title: 'Сүүн бүтээгдэхүүн' }
          ].map((photo, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative group rounded-3xl overflow-hidden break-inside-avoid shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-bold">{photo.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );

  const AdminView = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-8 border border-stone-100 sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Шинэ бүтээгдэхүүн нэмэх</h2>
            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Нэр</label>
                <input 
                  required
                  type="text" 
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-turquoise/20 outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Тайлбар</label>
                <textarea 
                  required
                  value={newProduct.description}
                  onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-turquoise/20 outline-none h-24" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Үнэ ($)</label>
                  <input 
                    required
                    type="number" 
                    step="0.01"
                    value={newProduct.price}
                    onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-turquoise/20 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Ангилал</label>
                  <select 
                    value={newProduct.category}
                    onChange={e => setNewProduct({...newProduct, category: e.target.value as Category})}
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-turquoise/20 outline-none"
                  >
                    {['Сүү', 'Бяслаг', 'Тараг', 'Цөцгийн тос', 'Зайрмаг'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Зургийн URL</label>
                <input 
                  required
                  type="url" 
                  value={newProduct.image_url}
                  onChange={e => setNewProduct({...newProduct, image_url: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-turquoise/20 outline-none" 
                />
              </div>
              <button type="submit" className="w-full py-3 bg-turquoise text-white rounded-xl font-bold hover:bg-turquoise-light transition-all">
                Бүтээгдэхүүн нэмэх
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6">Бүтээгдэхүүний удирдлага</h2>
          <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-stone-50 border-b border-stone-100">
                <tr>
                  <th className="px-6 py-4 text-sm font-bold text-stone-600">Бүтээгдэхүүн</th>
                  <th className="px-6 py-4 text-sm font-bold text-stone-600">Ангилал</th>
                  <th className="px-6 py-4 text-sm font-bold text-stone-600">Үнэ</th>
                  <th className="px-6 py-4 text-sm font-bold text-stone-600">Төлөв</th>
                  <th className="px-6 py-4 text-sm font-bold text-stone-600">Үйлдэл</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={p.image_url} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <span className="font-medium text-stone-900">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-stone-600">{p.category}</td>
                    <td className="px-6 py-4 text-sm font-bold text-turquoise">${p.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      {p.verified ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase">
                          <CheckCircle className="w-3 h-3" /> Баталгаажсан
                        </span>
                      ) : (
                        <button 
                          onClick={() => handleVerifyProduct(p.id)}
                          className="text-[10px] font-bold uppercase text-stone-400 hover:text-turquoise transition-colors"
                        >
                          Баталгаажуулах
                        </button>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-2 text-stone-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const ShopView = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400 mb-4">Хайх</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                type="text" 
                placeholder="Бүтээгдэхүүн хайх..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise/20 focus:border-turquoise transition-all"
              />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400 mb-4">Ангилал</h3>
            <div className="space-y-2">
              {['Бүгд', 'Сүү', 'Бяслаг', 'Тараг', 'Цөцгийн тос', 'Зайрмаг'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat as Category)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${category === cat ? 'bg-turquoise text-white' : 'text-stone-600 hover:bg-stone-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400 mb-4">Эрэмбэлэх</h3>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise/20 focus:border-turquoise transition-all"
            >
              <option value="rating">Шилдэг үнэлгээтэй</option>
              <option value="price-asc">Үнэ: Багаас их рүү</option>
              <option value="price-desc">Үнэ: Ихээс бага руу</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-stone-900">
              {category} бүтээгдэхүүн <span className="text-stone-400 font-normal text-lg ml-2">({filteredProducts.length})</span>
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="animate-pulse space-y-4">
                  <div className="aspect-square bg-stone-200 rounded-2xl" />
                  <div className="h-4 bg-stone-200 rounded w-3/4" />
                  <div className="h-4 bg-stone-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-200">
              <Package className="w-12 h-12 text-stone-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-stone-900 mb-2">Бүтээгдэхүүн олдсонгүй</h3>
              <p className="text-stone-500">Хайлт эсвэл шүүлтүүрээ өөрчилж үзнэ үү</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );

  const CartView = () => (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold font-display mb-8">Таны сагс</h2>
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-stone-100">
          <ShoppingBag className="w-16 h-16 text-stone-200 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-stone-900 mb-4">Таны сагс хоосон байна</h3>
          <button 
            onClick={() => setView('shop')}
            className="px-8 py-3 bg-turquoise text-white rounded-xl font-bold hover:bg-turquoise-light transition-all"
          >
            Худалдан авалт хийх
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-6 border-b border-stone-50 last:border-0">
                <img src={item.image_url} alt={item.name} className="w-20 h-20 rounded-xl object-cover" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <h4 className="font-bold text-stone-900">{item.name}</h4>
                  <p className="text-sm text-stone-500">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-3 bg-stone-50 rounded-lg p-1">
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-turquoise transition-colors"><Minus className="w-4 h-4" /></button>
                  <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-turquoise transition-colors"><Plus className="w-4 h-4" /></button>
                </div>
                <div className="text-right min-w-[80px]">
                  <p className="font-bold text-turquoise">${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-400 hover:text-red-600 transition-colors">Устгах</button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-turquoise-soft rounded-3xl p-8 space-y-4">
            <div className="flex justify-between text-stone-600">
              <span>Нийт дүн</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Хүргэлт</span>
              <span className="text-emerald-600 font-medium">ҮНЭГҮЙ</span>
            </div>
            <div className="h-px bg-turquoise/10 my-4" />
            <div className="flex justify-between text-xl font-bold text-turquoise">
              <span>Нийт</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => setView('checkout')}
              className="w-full py-4 bg-turquoise text-white rounded-2xl font-bold text-lg hover:bg-turquoise-light transition-all shadow-lg shadow-turquoise/20 flex items-center justify-center gap-2"
            >
              Төлбөр тооцоо руу шилжих <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const CheckoutView = () => (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <h2 className="text-3xl font-bold font-display">Төлбөр тооцоо</h2>
          
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <User className="w-5 h-5 text-turquoise" /> Холбоо барих мэдээлэл
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Нэр" className="px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise/20" />
                <input type="text" placeholder="Овог" className="px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise/20" />
              </div>
              <input type="email" placeholder="И-мэйл хаяг" className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise/20" />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Package className="w-5 h-5 text-turquoise" /> Хүргэлтийн хаяг
              </h3>
              <input type="text" placeholder="Гудамжны хаяг" className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise/20" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Хот" className="px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise/20" />
                <input type="text" placeholder="Шуудангийн код" className="px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise/20" />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-turquoise" /> Төлбөрийн хэрэгсэл
              </h3>
              <div className="p-4 border-2 border-turquoise bg-turquoise-soft/30 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-8 bg-stone-800 rounded flex items-center justify-center text-white text-[10px] font-bold">VISA</div>
                <div className="flex-1">
                  <p className="text-sm font-bold">4242-оор төгссөн</p>
                  <p className="text-xs text-stone-500">Дуусах хугацаа 12/26</p>
                </div>
                <CheckCircle className="text-turquoise w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-white rounded-3xl border border-stone-100 p-8 shadow-sm space-y-6">
            <h3 className="text-xl font-bold mb-4">Захиалгын хураангуй</h3>
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-stone-600">{item.name} x {item.quantity}</span>
                  <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-stone-100" />
            <div className="flex justify-between text-lg font-bold text-turquoise">
              <span>Нийт</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => { alert('Захиалга амжилттай!'); setCart([]); setView('home'); }}
              className="w-full py-4 bg-turquoise text-white rounded-2xl font-bold text-lg hover:bg-turquoise-light transition-all shadow-lg shadow-turquoise/20"
            >
              Захиалга өгөх
            </button>
            <p className="text-center text-xs text-stone-400">
              Захиалга өгснөөр та манай Үйлчилгээний нөхцөл болон Нууцлалын бодлогыг зөвшөөрч байна.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <Navbar 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        onViewChange={setView} 
        onCategoryChange={setCategory}
        currentView={view}
      />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
          >
            {view === 'home' && <HomeView />}
            {view === 'shop' && <ShopView />}
            {view === 'cart' && <CartView />}
            {view === 'checkout' && <CheckoutView />}
            {view === 'admin' && <AdminView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-stone-50 text-stone-500 py-12 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center gap-4 text-xs font-medium">
            <a href="#" className="hover:text-turquoise transition-colors">Бидний тухай</a>
            <span>|</span>
            <a href="#" className="hover:text-turquoise transition-colors">Тогтвортой хөгжил</a>
            <span>|</span>
            <a href="#" className="hover:text-turquoise transition-colors">Салбарын байршил</a>
            <span>|</span>
            <a href="#" className="hover:text-turquoise transition-colors">Хэвлэлийн мэдээ</a>
            <span>|</span>
            <a href="#" className="hover:text-turquoise transition-colors">Хүний нөөц</a>
            <span>|</span>
            <a href="#" className="hover:text-turquoise transition-colors">Холбоо барих</a>
            <span>|</span>
            <a href="#" className="hover:text-turquoise transition-colors">Лого</a>
          </div>
          <div className="text-xs opacity-60">
            © 2006-2026 Шимт Идээ групп
          </div>
        </div>
      </footer>
    </div>
  );
}
