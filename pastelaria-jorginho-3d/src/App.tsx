import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero3D } from './components/Hero3D';
import { PastelBuilder3D } from './components/PastelBuilder3D';
import { MenuSection } from './components/MenuSection';
import { ItemModal } from './components/ItemModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { Category, Product, CartItem } from './types';
import { api } from './api/client';

export function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // Modals & Drawers State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');
  
  // Audio state
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    // Load categories & products from SQLite API
    api.getCategories().then(setCategories);
    api.getProducts().then(setProducts);

    // Check if orderId is in URL query parameters
    const params = new URLSearchParams(window.location.search);
    const urlOrderId = params.get('orderId');
    if (urlOrderId) {
      setActiveOrderId(urlOrderId);
      setIsTrackerOpen(true);
    }
  }, []);

  // Cart operations
  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.productId === newItem.productId && i.notes === newItem.notes);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      }
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart({
      id: product.id + '_' + Date.now(),
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderSuccess = (orderId: string, whatsapp: string) => {
    setActiveOrderId(orderId);
    setWhatsappUrl(whatsapp);
    setCartItems([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setIsTrackerOpen(true);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-ember-950 text-slate-100 flex flex-col font-sans selection:bg-gold-500 selection:text-ember-950">
      
      {/* Navigation Bar */}
      <Navbar
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onScrollToSection={handleScrollToSection}
      />

      {/* Hero 3D Section */}
      <Hero3D
        onOrderNow={() => handleScrollToSection('menu')}
        onOpenBuilder={() => handleScrollToSection('builder')}
      />

      {/* 3D Builder Studio */}
      <PastelBuilder3D onAddToCart={handleAddToCart} />

      {/* Main Menu Section */}
      <MenuSection
        categories={categories}
        products={products}
        onSelectProduct={(prod) => setSelectedProduct(prod)}
        onQuickAdd={handleQuickAdd}
      />

      {/* Customer Reviews Connected to SQLite */}
      <ReviewsSection />

      {/* Footer */}
      <Footer />

      {/* Modals & Slide-overs */}
      <ItemModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onAddQuickItem={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        subtotal={subtotal}
        discount={0}
        deliveryFee={subtotal >= 50 ? 0 : 5}
        total={subtotal >= 50 ? subtotal : subtotal + 5}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        orderId={activeOrderId}
        whatsappUrl={whatsappUrl}
      />

    </div>
  );
}
