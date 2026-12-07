function Navbar({
  activePage,
  onNavigate,
  cartCount,
  isAdminLoggedIn,
}) {
  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Main Navigation">
        <button
          type="button"
          className="brand-button"
          onClick={() => onNavigate('home')}
        >
          <span className="brand-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>ShopMini</strong>
            <small>Everyday Store</small>
          </span>
        </button>

        <div className="nav-links">
          <button
            type="button"
            className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            Home
          </button>

          <button
            type="button"
            className={`nav-link cart-link ${activePage === 'cart' ? 'active' : ''}`}
            onClick={() => onNavigate('cart')}
          >
            <span>Cart</span>
            <span className="cart-badge" aria-label={`${cartCount} items in cart`}>
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            className={`nav-link admin-link ${activePage === 'admin' ? 'active' : ''}`}
            onClick={() => onNavigate('admin')}
          >
            {isAdminLoggedIn ? 'Admin Dashboard' : 'Admin'}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
