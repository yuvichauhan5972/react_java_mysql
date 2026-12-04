import { useEffect, useMemo, useState } from 'react'
import Login from "./Login";
const money = value => new Iintl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

export default function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState({})
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const [customer, setCustomeBr] = useState({ customerName: '', email: '' })
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState([])
  const [showOrders, setShowOrders] = useState(false)
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [showLogin, setShowLogin] = useState(false);
  async function loadProducts() {
    setLoading(true)
    try {
      const response = await fetch('/api/products')
      if (!response.ok) throw new Error('Unable to load products. Is the Java backend running?')
      setProducts(await response.json())
    } catch (error) { setNotice(error.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadProducts() }, [])

  const categories = ['All', ...new Set(products.map(p => p.category))]
  const filtered = useMemo(() => products.filter(p =>
    (category === 'All' || p.category === category) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
  ), [products, category, search])

  const cartItems = products.filter(p => cart[p.id]).map(p => ({ ...p, quantity: cart[p.id] }))
  const totalItems = cartItems.reduce((sum, p) => sum + p.quantity, 0)
  const total = cartItems.reduce((sum, p) => sum + p.price * p.quantity, 0)

  function changeQuantity(id, amount) {
    setCart(old => {
      const next = { ...old }
      const quantity = (next[id] || 0) + amount
      if (quantity <= 0) delete next[id]
      else next[id] = Math.min(quantity, 20)
      return next
    })
  }

  async function checkout(event) {
    event.preventDefault()
    if (!cartItems.length) return
    setNotice('')
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...customer,
          items: cartItems.map(p => ({ productId: p.id, quantity: p.quantity }))
        })
      })
      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.message || 'Checkout failed. Please check your details.')
      }
      const order = await response.json()
      setNotice(`Order #${order.id} placed successfully. Thank you, ${customer.customerName}!`)
      setCart({})
      setCustomer({ customerName: '', email: '' })
      await loadOrders()
    } catch (error) { setNotice(error.message) }
  }

  async function loadOrders() {
    try {
      const response = await fetch('/api/orders')
      if (response.ok) setOrders(await response.json())
    } catch { /* order history is optional until backend is reachable */ }
  }

  useEffect(() => { loadOrders() }, [])

  return (
    <div className="site-shell">
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">s.</span> shopease</a>
        <div className="nav-links"><a href="#products">Shop</a><a href="#about">About</a></div>
        <a className="cart-pill" href="#cart">Bag <span>{totalItems}</span></a>
      </nav>

      <header className="hero">
        <div className="hero-copy">
          <span className="kicker">THE EVERYDAY EDIT · NEW SEASON</span>
          <h1>Good things.<br/><em>Better living.</em></h1>
          <p>Thoughtful picks for work, weekends and everything in between. Find your next favourite.</p>
          <a className="hero-button" href="#products">Explore the collection <span>↗</span></a>
        </div>
        <div className="hero-art">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200" alt="Curated fashion and lifestyle collection"/>
          <div className="hero-note">A little something<br/>for every day.</div>
        </div>
      </header>

      <main>
        <section id="products" className="catalog">
          <div className="section-top">
            <div><span className="kicker">CURATED FOR YOU</span><h2>Find your thing<span>.</span></h2></div>
            <label className="search"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products"/></label>
          </div>
          <div className="filters">
            {categories.map(item => <button key={item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          {loading ? <p className="state">Loading the collection…</p> : filtered.length === 0 ? <p className="state">No products found.</p> : (
            <div className="product-grid">
              {filtered.map((p, index) => (
                <article className="product-card" key={p.id}>
                  <div className="product-image">
                    <img src={p.imageUrl} alt={p.name} loading="lazy"/>
                    <span className="product-number">0{index + 1}</span>
                    <button className="quick-add" onClick={() => changeQuantity(p.id, 1)} aria-label={`Add ${p.name} to bag`}>＋</button>
                  </div>
                  <div className="product-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3></div><strong>{money(p.price)}</strong></div>
                  <p className="description">{p.description}</p>
                  {cart[p.id] > 0 && <span className="in-bag">In your bag · {cart[p.id]}</span>}
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="cart" className="checkout-section">
          <div className="checkout-intro"><span className="kicker">ALMOST YOURS</span><h2>Your bag<span>.</span></h2><p>Review your picks and place a demo order.</p></div>
          <div className="checkout-card">
            <div className="bag-lines">
              {cartItems.length === 0 ? <p className="empty-bag">Your bag is waiting for something good.</p> : cartItems.map(item => (
                <div className="bag-line" key={item.id}>
                  <img src={item.imageUrl} alt=""/>
                  <div className="bag-product"><strong>{item.name}</strong><small>{money(item.price)} each</small></div>
                  <div className="quantity"><button onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)}>＋</button></div>
                  <strong>{money(item.price * item.quantity)}</strong>
                </div>
              ))}
            </div>
            <div className="total-line"><span>Subtotal · {totalItems} items</span><strong>{money(total)}</strong></div>
            <form className="checkout-form" onSubmit={checkout}>
              <input aria-label="Your name" placeholder="Your full name" value={customer.customerName} onChange={e => setCustomer({...customer, customerName: e.target.value})} required/>
              <input aria-label="Email address" type="email" placeholder="Email address" value={customer.email} onChange={e => setCustomer({...customer, email: e.target.value})} required/>
              <button className="checkout-button" type="submit" disabled={!cartItems.length}>Place demo order <span>→</span></button>
            </form>
            <p className="demo-note">Demo checkout only — no payment is collected.</p>
            {notice && <p className="notice" role="status">{notice}</p>}
          </div>
        </section>

        <section className="orders-section">
          <button className="orders-toggle" onClick={async () => { const next = !showOrders; setShowOrders(next); if (next) await loadOrders() }}>
            Recent orders <span>{showOrders ? '−' : '+'}</span>
          </button>
          {showOrders && <div className="orders-list">{orders.length ? orders.slice().reverse().map(order => <div className="order-row" key={order.id}><span>Order #{order.id} · {order.customerName}</span><strong>{money(order.total)}</strong></div>) : <p className="description">No orders have been placed yet.</p>}</div>}
        </section>
      </main>

      <footer id="about"><a className="brand" href="#"><span className="brand-mark">s.</span> shopease</a><span>Made for everyday living.</span><span>React · Spring Boot · MySQL</span></footer>
    </div>
  )
}
