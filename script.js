const { useMemo, useState, useEffect } = React;

const WHATSAPP_NUMBER = '919404024758';

const HERO_IMAGES = [
  'diwali.jpg',
  'https://images.unsplash.com/photo-1605333331008-8e6ca63496c5?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1599599810694-2202f0394f13?auto=format&fit=crop&q=80&w=2000'
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'how', label: 'How it works' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' }
];

const STATS = [
  { value: '500+', label: 'Happy Families' },
  { value: '1000+', label: 'Orders Delivered' },
  { value: '4.9/5', label: 'Average Rating' },
  { value: 'Since 2015', label: 'Trusted Brand' }
];

const PRODUCTS = [
  {
    id: 'chakali',
    name: 'Bhajni Chakali',
    description: 'Crispy spiral snacks with rice flour, sesame and warm spices.',
    price: 500,
    weight: '1Kg',
    tag: 'Popular',
    image: 'assets/Bhajni Chakali.jpeg'
  },
  {
    id: 'chakali',
    name: 'Moong Chakali',
    description: 'Crispy spiral snacks with All purpose  flour, Moong dal, sesame and warm spices.',
    price: 450,
    weight: '1Kg',
    tag: 'Popular',
    image: 'assets/Bhajni Chakali.jpeg'
  },
  {
    id: 'shankarpali',
    name: 'Sweet Shankarpali',
    description: 'Sweet crunchy bites with pure ghee and cardamom aroma.',
    price: 450,
    weight: '1Kg',
    tag: 'Best Seller',
    image: 'assets/Sweet Shankarpali.jpeg'
  },
  {
    id: 'shankarpali',
    name: 'Khare Shankarpali',
    description: 'Savory and crispy diamond-shaped bites.',
    price: 450,
    weight: '1Kg',
    tag: 'Best Seller',
    image: 'assets/Khare Shankarpali.jpeg'
  },
  {
    id: 'chiwda',
    name: 'Namkeen Poha Chiwda',
    description: 'Classic festive mix of poha, peanuts, cashews and curry leaves.',
    price: 450,
    weight: '1Kg',
    tag: 'Festive',
    image: 'assets/Pohe Chiwda.jpeg'
  },
  {
    id: 'chiwda',
    name: 'Namkeen Corn Chiwda',
    description: 'Light and crunchy corn flakes mix with spices and nuts.',
    price: 450,
    weight: '1Kg',
    tag: 'Festive',
    image: 'assets/Corn Chiwda.jpeg'
  },
  {
    id: 'shev',
    name: 'Shev',
    description: 'Crispy savory noodles made from gram flour and spices.',
    price: 450,
    weight: '1Kg',
    tag: 'Tea-time',
    image: 'assets/Shev.jpeg'
  },
  {
    id: 'mathri',
    name: 'Chora-Fale',
    description: 'Flaky savory bites with Maida and house spice blend.',
    price: 500,
    weight: '1Kg',
    tag: 'Tea-time',
    image: 'assets/Chora-Fale.jpeg'
  },
  {
    id: 'ladoo',
    name: 'Besan Ladoo',
    description: 'Melt-in-mouth besan ladoos roasted slowly in aromatic ghee.',
    price: 600,
    weight: '1Kg',
    tag: 'New',
    image: 'assets/Besan Ladoo.jpeg'
  },
  {
    id: 'ladoo',
    name: 'Anarse',
    description: 'Traditional sweet pastry made with rice and jaggery.',
    price: 600,
    weight: '1Kg',
    tag: 'New',
    image: 'assets/Anarse.jpeg'
  },
  {
    id: 'chirote',
    name: 'Chirote',
    description: 'Traditional layered festive sweet pastry garnished with sugar.',
    price: 600,
    weight: '1Kg',
    tag: 'Specials',
    image: 'assets/Chirote.jpeg'
  },
  {
    id: 'mathri',
    name: 'Mathri',
    description: 'Flaky savory bites with fenugreek and house spice blend.',
    price: 500,
    weight: '1Kg',
    tag: 'Tea-time',
    image: 'assets/Khare Shankarpali.jpeg'
  },
  {
    id: 'mathri',
    name: 'Banana Chips',
    description: 'Crunchy thin banana chips fried in pure Sunflower oil with a sprinkle of salt.',
    price: 450,
    weight: '1Kg',
    tag: 'Tea-time',
    image: 'assets/Bananachips.png'
  },
  {
    id: 'biscuit',
    name: 'Wheat Biscuit',
    description: 'Healthy and crunchy wheat-based biscuits.',
    price: 500,
    weight: '1Kg',
    tag: 'Tea-time',
    image: 'assets/Wheat Biscuit.jpeg'
  },
  {
    id: 'gift-box',
    name: 'Premium Gift Box',
    description: 'Curated 1kg festive assortment for families, gifting and corporate orders.',
    price: 500,
    weight: '1kg Mixed',
    tag: 'Special',
    image: 'https://images.unsplash.com/photo-1599599810745-e8e6d2c1b8e1?w=600&h=420&fit=crop'
  }
];

const REVIEWS = [
  {
    name: 'Priya Sharma',
    text: 'The quality is excellent and everything tasted fresh. Packaging was beautiful for gifting.'
  },
  {
    name: 'Rajesh Patel',
    text: 'Authentic homemade flavor and prompt delivery. My family loved the Chakali and Chiwda.'
  },
  {
    name: 'Anjali Verma',
    text: 'Ordered the gift box for Diwali and it was a complete hit. Definitely ordering again.'
  }
];

const FAQ = [
  {
    q: 'Do your products contain preservatives?',
    a: 'No. We prepare all products in small fresh batches without artificial colors or preservatives.'
  },
  {
    q: 'How long do products stay fresh?',
    a: 'Most items stay fresh for 1 Month when stored in an airtight container.'
  },
  {
    q: 'Do you take bulk orders?',
    a: 'Yes, we support festival hampers, family packs and corporate gifting with custom pricing.'
  },
  {
    q: 'What is your delivery timeline?',
    a: 'Local delivery is usually 1-2 days and pan-India shipping is generally 2-5 days.'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cart, setCart] = useState({});
  const [customer, setCustomer] = useState({ name: '', phone: '', note: '' });
  const [notice, setNotice] = useState('');
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const cartItems = useMemo(
    () => PRODUCTS.filter((product) => cart[product.id] > 0).map((product) => ({
      ...product,
      quantity: cart[product.id]
    })),
    [cart]
  );

  const totalAmount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const updateQty = (productId, delta) => {
    setCart((prev) => {
      const next = { ...prev };
      const current = next[productId] || 0;
      const quantity = Math.max(0, current + delta);
      if (quantity === 0) {
        delete next[productId];
      } else {
        next[productId] = quantity;
      }
      return next;
    });

    if (delta > 0) {
      setNotice('Product added to your order list');
      setTimeout(() => setNotice(''), 1700);
    }
  };

  const buildWhatsAppMessage = () => {
    const selectedProducts = cartItems.length
      ? cartItems.map((item) => `• ${item.name} x ${item.quantity} (${item.weight})`).join('\n')
      : '• Please suggest your best-selling box options';

    return `Hello Ankita's Food Product!%0A%0AName: ${encodeURIComponent(customer.name || 'Customer')}%0APhone: ${encodeURIComponent(customer.phone || 'Not shared')}%0A%0AOrder details:%0A${encodeURIComponent(selectedProducts)}%0A%0AEstimated total: ₹${totalAmount || 'Will confirm'}%0A%0ANotes: ${encodeURIComponent(customer.note || 'No additional notes')}`;
  };

  const handleOrderSubmit = (event) => {
    event.preventDefault();
    const message = buildWhatsAppMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
    setNotice('Opening WhatsApp with your order');
    setTimeout(() => setNotice(''), 1800);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="brand">
            <img src="Design%20logo.png" alt="Ankita Food Products" className="logo-img" />
          </a>
          <button className="menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
            <span />
            <span />
            <span />
          </button>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a href="#contact" className="btn nav-cta" onClick={() => setMenuOpen(false)}>Order Now</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-slides">
            {HERO_IMAGES.map((url, i) => (
              <div
                key={url}
                className={`hero-slide ${i === heroIndex ? 'active' : ''}`}
                style={{ backgroundImage: `linear-gradient(rgba(255, 250, 245, 0.4), rgba(0, 2, 8, 0.5)), url('${url}')` }}
              />
            ))}
          </div>
          <div className="container hero-content">
            <p className="eyebrow">Premium Diwali Faral</p>
            <h1>Authentic Flavors, <br/>Traditional Celebration.</h1>
            <p className="hero-text">
              Handcrafted festive snacks and sweets made with pure ghee, 
              natural ingredients, and recipes passed down through generations.
            </p>
            <div className="hero-actions">
              <a href="#products" className="btn">Explore Menu</a>
              <a href="#contact" className="btn ghost">Order on WhatsApp</a>
            </div>
          </div>
          <div className="hero-stats-bar">
            <div className="container stats-flex">
              {STATS.map((stat) => (
                <article key={stat.label} className="stat-item">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="section-pad">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Our Selection</p>
              <h2>Choose your festive favorites</h2>
              <p>Update quantities directly on each product card for a smoother ordering experience.</p>
            </div>

            <div className="products-grid">
              {PRODUCTS.map((product) => {
                const quantity = cart[product.id] || 0;
                return (
                  <article key={product.id} className="product-card">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <div className="product-meta">
                      <span className="chip">{product.tag}</span>
                      <span>{product.weight}</span>
                    </div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="card-footer">
                      <strong>₹{product.price}</strong>
                      <div className="qty-controls">
                        <button onClick={() => updateQty(product.id, -1)} aria-label={`Decrease ${product.name}`}></button>
                        <span>{quantity}</span>
                        <button onClick={() => updateQty(product.id, 1)} aria-label={`Increase ${product.name}`}>+</button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="order-summary">
              <h3>Your Order Summary</h3>
              {cartItems.length === 0 ? (
                <p className="summary-empty">No products selected yet.</p>
              ) : (
                <ul>
                  {cartItems.map((item) => (
                    <li key={item.id}>
                      <span>{item.name}  {item.quantity}</span>
                      <strong>₹{item.price * item.quantity}</strong>
                    </li>
                  ))}
                </ul>
              )}
              <div className="summary-total">
                <span>Estimated Total</span>
                <strong>₹{totalAmount}</strong>
              </div>
            </aside>
          </div>
        </section>

        <section id="how" className="section-pad muted-bg">
          <div className="container section-head">
            <p className="eyebrow">Simple Process</p>
            <h2>How ordering works</h2>
          </div>
          <div className="container steps-grid">
            {['Pick products', 'Share details', 'Confirm on WhatsApp', 'Get fresh delivery'].map((step, index) => (
              <article key={step} className="step-card">
                <span className="step-number">{index + 1}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="reviews" className="section-pad">
          <div className="container section-head">
            <p className="eyebrow">Loved by Customers</p>
            <h2>Recent reviews</h2>
          </div>
          <div className="container reviews-grid">
            {REVIEWS.map((review) => (
              <article key={review.name} className="review-card">
                <p>{review.text}</p>
                <strong>— {review.name}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="section-pad muted-bg">
          <div className="container section-head">
            <p className="eyebrow">Need Help?</p>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="container faq-grid">
            {FAQ.map((item) => (
              <article key={item.q} className="faq-card">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section-pad">
          <div className="container contact-grid">
            <article className="contact-card">
              <p className="eyebrow">Contact</p>
              <h2>Place your order quickly</h2>
              <p>Call us or send details on WhatsApp for fast confirmation.</p>
              <ul>
                <li><strong>Phone:</strong> <a href="tel:919404024758">+91 9404024758</a></li>
                <li><strong>WhatsApp:</strong> <a href="https://wa.me/919404024758" target="_blank" rel="noreferrer">Chat now</a></li>
                <li><strong>Hours:</strong> Mon-Sat, 9AM-9PM</li>
                <li><strong>Delivery:</strong> Local + Pan-India</li>
              </ul>
            </article>

            <form className="contact-form" onSubmit={handleOrderSubmit}>
              <label>
                <span>Name</span>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={customer.name}
                  onChange={(event) => setCustomer((prev) => ({ ...prev, name: event.target.value }))}
                  required
                />
              </label>
              <label>
                <span>Phone</span>
                <input
                  type="tel"
                  placeholder="Your phone number"
                  value={customer.phone}
                  onChange={(event) => setCustomer((prev) => ({ ...prev, phone: event.target.value }))}
                  required
                />
              </label>
              <label>
                <span>Notes</span>
                <textarea
                  rows="4"
                  placeholder="Address, preferred date, bulk request, etc."
                  value={customer.note}
                  onChange={(event) => setCustomer((prev) => ({ ...prev, note: event.target.value }))}
                />
              </label>
              <button type="submit" className="btn">Send on WhatsApp</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-row">
          <p> 2026 Ankita's Food Product</p>
          <p>Handcrafted festive sweets and faral made fresh with care.</p>
        </div>
      </footer>

      {notice && <div className="toast">{notice}</div>}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
