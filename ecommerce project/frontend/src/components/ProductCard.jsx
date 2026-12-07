function formatPrice(price) {
  const numeric = Number(price);
  if (Number.isNaN(numeric)) {
    return '$0.00';
  }
  return `$${numeric.toFixed(2)}`;
}

function ProductCard({ product, quantityInCart, onAddToCart }) {
  return (
    <article className="store-product-card">
      <div className="product-visual" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      </div>

      <div className="product-card-body">
        <h3 className="product-card-title">{product.title}</h3>
        <div className="product-card-meta">
          <span className="product-card-price">{formatPrice(product.price)}</span>
          {quantityInCart > 0 && (
            <span className="in-cart-pill">{quantityInCart} in cart</span>
          )}
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary product-add-btn"
        onClick={() => onAddToCart(product.id)}
      >
        Add to Cart
      </button>
    </article>
  );
}

export default ProductCard;
