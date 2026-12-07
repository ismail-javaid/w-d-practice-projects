function formatPrice(price) {
  const numeric = Number(price);
  if (Number.isNaN(numeric)) {
    return '$0.00';
  }
  return `$${numeric.toFixed(2)}`;
}

function CartPage({
  cartDetails,
  onIncreaseQty,
  onDecreaseQty,
  onRemoveItem,
  onClearCart,
  onContinueShopping,
}) {
  const totalItems = cartDetails.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartDetails.reduce(
    (sum, item) => sum + (Number(item.product.price) || 0) * item.quantity,
    0
  );

  return (
    <div className="page-container">
      <div className="section-header">
        <div>
          <h1 className="page-heading">Shopping Cart</h1>
          <p className="section-subtitle">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartDetails.length > 0 && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        )}
      </div>

      {cartDetails.length === 0 ? (
        <div className="card state-box">
          <p className="state-title">Your cart is empty</p>
          <p className="state-description">
            Looks like you have not added any products yet. Head back to the
            storefront to browse items.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onContinueShopping}
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="card cart-items-card" aria-label="Cart Items">
            <ul className="cart-items-list">
              {cartDetails.map(({ product, quantity }) => {
                const itemSubtotal = (Number(product.price) || 0) * quantity;

                return (
                  <li key={product.id} className="cart-item-row">
                    <div className="cart-item-info">
                      <h2 className="cart-item-title">{product.title}</h2>
                      <p className="cart-item-unit">
                        Unit price: {formatPrice(product.price)}
                      </p>
                    </div>

                    <div className="cart-item-controls">
                      <div className="qty-control" aria-label={`Quantity for ${product.title}`}>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onDecreaseQty(product.id)}
                          disabled={quantity <= 1}
                          aria-label={`Decrease quantity of ${product.title}`}
                        >
                          -
                        </button>
                        <span className="qty-value">{quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onIncreaseQty(product.id)}
                          aria-label={`Increase quantity of ${product.title}`}
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-subtotal">
                        {formatPrice(itemSubtotal)}
                      </div>

                      <button
                        type="button"
                        className="btn btn-danger-outline btn-sm"
                        onClick={() => onRemoveItem(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <aside className="card cart-summary-card" aria-label="Order Summary">
            <h2 className="card-title">Order Summary</h2>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Total Items</span>
                <strong>{totalItems}</strong>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free (Demo)</span>
              </div>
              <div className="summary-divider" />
              <div className="summary-row summary-total">
                <span>Total Price</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-danger-outline clear-cart-btn"
              onClick={onClearCart}
            >
              Clear Cart
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default CartPage;
