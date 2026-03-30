import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  ShoppingBag, 
  ChevronRight, 
  Flame, 
  Users, 
  CheckCircle2, 
  Menu, 
  X,
  ArrowRight
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { staggerChildren: 0.2 }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-red-600/30">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-zinc-950/90 backdrop-blur-md py-4 shadow-lg shadow-black/50' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Flame className="w-8 h-8 text-red-600" />
            <span className="text-2xl font-bold tracking-tight">Ca-Town <span className="text-red-600">Halal</span> House</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#menu" className="text-sm font-medium hover:text-red-500 transition-colors">Menu</a>
            <a href="#featured" className="text-sm font-medium hover:text-red-500 transition-colors">Featured</a>
            <a href="#location" className="text-sm font-medium hover:text-red-500 transition-colors">Location</a>
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-semibold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-600/20">
              <ShoppingBag className="w-4 h-4" />
              Order Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-zinc-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-zinc-950 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-medium">
              <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-red-500 transition-colors">Menu</a>
              <a href="#featured" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-red-500 transition-colors">Featured</a>
              <a href="#location" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-red-500 transition-colors">Location</a>
              <button className="bg-red-600 text-white px-6 py-4 rounded-full font-semibold flex items-center justify-center gap-2 mt-4">
                <ShoppingBag className="w-5 h-5" />
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=2000&auto=format&fit=crop" 
            alt="Spicy Hot Pot" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-semibold mb-6">
              <Flame className="w-4 h-4" />
              <span>Popular dishes sell out daily</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              Authentic <span className="text-red-600">Halal Chinese</span> Cuisine in Calgary
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 mb-10 max-w-2xl leading-relaxed">
              Bold flavors. Generous portions. Unforgettable hot pot. Experience the rare taste of 100% halal Sichuan-style dining.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-600/20">
                <ShoppingBag className="w-5 h-5" />
                Order Now
              </button>
              <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95">
                View Menu
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF */}
      <section className="py-12 border-y border-zinc-800 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-6 h-6 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <div>
                <p className="text-2xl font-bold text-white">4.8/5</p>
                <p className="text-sm text-zinc-400">Loved by Calgary locals</p>
              </div>
            </div>
            <div className="h-12 w-px bg-zinc-800 hidden md:block"></div>
            <div className="flex-1 italic text-zinc-300 text-lg text-center md:text-left">
              "Finally, authentic halal Chinese food in Calgary! The braised beef hot pot is absolutely incredible. Huge portions and amazing flavor."
              <span className="block text-sm text-zinc-500 mt-2 not-italic font-medium">— Sarah M. (Fantuan Delivery)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED DISHES */}
      <section id="featured" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Signature <span className="text-red-600">Dishes</span></h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Our most loved dishes, prepared fresh daily with premium halal ingredients and authentic spices.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                name: "Braised Beef Hot Pot",
                desc: "Tender slow-cooked halal beef in our signature rich, spicy Sichuan broth. Perfect for sharing.",
                img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "Sizzling Cumin Lamb",
                desc: "Premium lamb cuts wok-tossed with toasted cumin, dried chilies, and fresh cilantro.",
                img: "https://images.unsplash.com/photo-1625938146369-adc83368bda7?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "Spicy Beef in Chili Oil",
                desc: "Thinly sliced beef poached in a fiery, numbing chili oil broth with Napa cabbage.",
                img: "https://images.unsplash.com/photo-1544985338-750730b20124?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "Sizzling Beef Plate",
                desc: "Tender halal beef served on a hot iron plate with onions and our house black pepper sauce.",
                img: "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "Sichuan Lamb Chops",
                desc: "Juicy, bone-in lamb chops crusted with our secret blend of Sichuan spices and roasted to perfection.",
                img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop"
              }
            ].map((dish, i) => (
              <motion.div key={i} variants={fadeIn} className="group bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-red-500/50 transition-colors">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={dish.img} 
                    alt={dish.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-80" />
                </div>
                <div className="p-6 relative">
                  <h3 className="text-2xl font-bold mb-2">{dish.name}</h3>
                  <p className="text-zinc-400 mb-6 line-clamp-2">{dish.desc}</p>
                  <button className="w-full bg-zinc-800 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                    Order this <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-24 bg-zinc-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-red-900/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Ca-Town <span className="text-red-600">Halal</span> House?</h2>
              <p className="text-xl text-zinc-300 mb-8">We bring the bold, unapologetic flavors of authentic Sichuan cuisine to Calgary's halal community. No compromises.</p>
              
              <div className="space-y-6">
                {[
                  { title: "100% Halal Certified", desc: "Strictly sourced halal meats and ingredients." },
                  { title: "Rare Authentic Flavors", desc: "True Sichuan taste, rarely found halal in Calgary." },
                  { title: "Generous Portions", desc: "Great value meals designed to satisfy and share." },
                  { title: "Perfect for Groups", desc: "Spacious dining and shareable hot pots for 2-6 people." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 bg-red-500/20 p-2 rounded-full h-fit">
                      <CheckCircle2 className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{item.title}</h4>
                      <p className="text-zinc-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div {...fadeIn} className="relative h-[600px] rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop" 
                alt="Restaurant Dining" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. MENU PREVIEW */}
      <section id="menu" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Explore the <span className="text-red-600">Menu</span></h2>
              <p className="text-zinc-400 text-lg max-w-xl">From fiery hot pots to refreshing cold dishes, discover your new favorite meal.</p>
            </div>
            <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 rounded-full font-semibold transition-colors flex items-center gap-2 whitespace-nowrap">
              View Full Menu <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {/* Category 1 */}
            <motion.div {...fadeIn}>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 border-b border-zinc-800 pb-4">
                <Flame className="text-red-500" /> Hot Pot (2-6 People)
              </h3>
              <div className="space-y-6">
                {[
                  { name: "Signature Braised Beef Hot Pot", price: "$45.99", desc: "Slow-cooked beef, tofu, vegetables in spicy broth." },
                  { name: "Sichuan Lamb Hot Pot", price: "$48.99", desc: "Tender lamb slices with numbing peppercorns." }
                ].map((item, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="text-lg font-bold group-hover:text-red-500 transition-colors">{item.name}</h4>
                      <span className="text-amber-500 font-bold">{item.price}</span>
                    </div>
                    <p className="text-zinc-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Category 2 */}
            <motion.div {...fadeIn}>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 border-b border-zinc-800 pb-4">
                <Flame className="text-red-500" /> Beef & Lamb Stir Fry
              </h3>
              <div className="space-y-6">
                {[
                  { name: "Sizzling Beef Plate", price: "$22.99", desc: "Tender beef with onions and black pepper sauce." },
                  { name: "Cumin Lamb", price: "$24.99", desc: "Wok-fried lamb with toasted cumin and chilies." },
                  { name: "Spicy Beef in Chili Oil", price: "$26.99", desc: "Poached beef slices in fiery chili broth." }
                ].map((item, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="text-lg font-bold group-hover:text-red-500 transition-colors">{item.name}</h4>
                      <span className="text-amber-500 font-bold">{item.price}</span>
                    </div>
                    <p className="text-zinc-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Category 3 */}
            <motion.div {...fadeIn}>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 border-b border-zinc-800 pb-4">
                <Flame className="text-red-500" /> Cold Dishes
              </h3>
              <div className="space-y-6">
                {[
                  { name: "Spicy Beef Shank", price: "$14.99", desc: "Thinly sliced braised beef shank in chili oil." },
                  { name: "Smashed Cucumber Salad", price: "$9.99", desc: "Refreshing cucumber with garlic and vinegar." }
                ].map((item, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="text-lg font-bold group-hover:text-red-500 transition-colors">{item.name}</h4>
                      <span className="text-amber-500 font-bold">{item.price}</span>
                    </div>
                    <p className="text-zinc-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Category 4 */}
            <motion.div {...fadeIn}>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 border-b border-zinc-800 pb-4">
                <Flame className="text-red-500" /> Signature Specials
              </h3>
              <div className="space-y-6">
                {[
                  { name: "Mapo Tofu (Beef)", price: "$18.99", desc: "Silken tofu and minced beef in spicy numbing sauce." },
                  { name: "Dry-Fried Green Beans", price: "$16.99", desc: "Blister-fried beans with minced halal beef." }
                ].map((item, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="text-lg font-bold group-hover:text-red-500 transition-colors">{item.name}</h4>
                      <span className="text-amber-500 font-bold">{item.price}</span>
                    </div>
                    <p className="text-zinc-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-16 text-center">
            <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full text-lg font-bold inline-flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg shadow-red-600/20">
              <ShoppingBag className="w-5 h-5" />
              Order Now for Pickup or Delivery
            </button>
          </div>
        </div>
      </section>

      {/* 6. GROUP DINING / HOT POT SECTION */}
      <section className="py-24 bg-red-950/30 border-y border-red-900/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Users className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h2 className="text-4xl md:text-6xl font-bold mb-6">The Ultimate <span className="text-red-500">Shareable</span> Feast</h2>
          <p className="text-xl md:text-2xl text-zinc-300 mb-10">
            Our signature hot pots are designed to feed 2-6 people. Gather your friends and family around a bubbling pot of rich, spicy, authentic halal goodness.
          </p>
          <button className="bg-white text-red-600 hover:bg-zinc-200 px-8 py-4 rounded-full text-lg font-bold inline-flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-xl">
            Order a Hot Pot Tonight
          </button>
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How to <span className="text-red-600">Order</span></h2>
            <p className="text-zinc-400 text-lg">Get Calgary's best halal Chinese food in three simple steps.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-red-600/0 via-red-600/50 to-red-600/0 -translate-y-1/2 z-0" />
            
            {[
              { step: "01", title: "Choose Your Dishes", desc: "Browse our extensive menu of hot pots, stir-fries, and cold dishes." },
              { step: "02", title: "Order Online", desc: "Place your order quickly through our delivery partners like Fantuan." },
              { step: "03", title: "Pickup or Delivery", desc: "Enjoy hot, fresh, authentic halal Chinese food at home." }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeIn} className="relative z-10 bg-zinc-900 border border-zinc-800 p-8 rounded-3xl text-center">
                <div className="w-16 h-16 bg-zinc-950 border-2 border-red-600 rounded-full flex items-center justify-center text-2xl font-bold text-red-500 mx-auto mb-6 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LOCATION + DELIVERY */}
      <section id="location" className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div {...fadeIn} className="bg-zinc-950 rounded-3xl p-8 md:p-12 border border-zinc-800">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Find <span className="text-red-600">Us</span></h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-red-500 shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Location</h4>
                    <p className="text-zinc-400">1715 Centre St NW<br/>Calgary, AB T2E 2S3</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Clock className="w-6 h-6 text-red-500 shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Hours</h4>
                    <p className="text-zinc-400">Mon - Sun: 11:00 AM - 10:00 PM</p>
                    <p className="text-red-500 text-sm mt-1 font-medium">Holiday hours may vary</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-red-500 shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Contact</h4>
                    <p className="text-zinc-400">+1 (403) 764-7779</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-zinc-800">
                <h4 className="text-lg font-bold text-white mb-4">Available on:</h4>
                <div className="flex flex-wrap gap-4">
                  <span className="px-4 py-2 bg-zinc-800 rounded-lg text-sm font-medium text-zinc-300">Fantuan Delivery</span>
                  <span className="px-4 py-2 bg-zinc-800 rounded-lg text-sm font-medium text-zinc-300">UberEats</span>
                  <span className="px-4 py-2 bg-zinc-800 rounded-lg text-sm font-medium text-zinc-300">DoorDash</span>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="relative h-full min-h-[400px] rounded-3xl overflow-hidden border border-zinc-800 group">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-red-600 text-white p-4 rounded-full shadow-[0_0_40px_rgba(220,38,38,0.6)] animate-bounce">
                  <MapPin className="w-8 h-8" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-24 bg-zinc-950 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-900/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to try the Best <span className="text-red-600">Halal Chinese</span> Food in Calgary?</h2>
          <p className="text-xl text-zinc-400 mb-10">Don't miss out. Our signature braised beef hot pot and cumin lamb are waiting for you.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg shadow-red-600/20">
              <ShoppingBag className="w-5 h-5" />
              Order Now
            </button>
            <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-10 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all hover:scale-105">
              Browse Menu
            </button>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-zinc-950 py-12 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-6 h-6 text-red-600" />
                <span className="text-xl font-bold tracking-tight">Ca-Town <span className="text-red-600">Halal</span> House</span>
              </div>
              <p className="text-zinc-500 max-w-sm">
                Authentic, bold, and 100% halal Sichuan-style Chinese cuisine in the heart of Calgary.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-zinc-500">
                <li><a href="#menu" className="hover:text-red-500 transition-colors">Menu</a></li>
                <li><a href="#featured" className="hover:text-red-500 transition-colors">Featured Dishes</a></li>
                <li><a href="#location" className="hover:text-red-500 transition-colors">Location & Hours</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Order Online</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-zinc-500">
                <li>1715 Centre St NW</li>
                <li>Calgary, AB T2E 2S3</li>
                <li>+1 (403) 764-7779</li>
                <li>hello@catownhalal.com</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-sm">
              © {new Date().getFullYear()} Ca-Town Halal House. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-zinc-600">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
