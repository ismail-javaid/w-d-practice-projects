import ProductCard from './ProductCard';

function HomePage({
  products,
  isLoading,
  isFetching,
  isError,
  errorMessage,
  onRefresh,
  cartItems,
  onAddToCart,
  onGoToCart,
}) {
  const getQuantityInCart = (productId) => {
    const found = cartItems.find((item) => item.productId === productId);
    return found ? found.quantity : 0;
  };

  return (
    <div className="page-container">
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-tag">Curated Everyday Essentials</span>
          <h1 className="hero-title">Simple, quality products for daily life.</h1>
          <p className="hero-subtitle">
            Browse our collection below and add your favorite items straight to
            your shopping cart.
          </p>
        </div>
        <div className="hero-actions">
          <a href="#catalog" className="btn btn-primary">
            Browse Products
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onGoToCart}
          >
            View Cart
          </button>
        </div>
      </section>

      <section id="catalog" className="catalog-section" aria-labelledby="catalog-heading">
        <div className="section-header">
          <div>
            <h2 id="catalog-heading" className="section-title">
              Featured Products
            </h2>
            <p className="section-subtitle">
              {isLoading
                ? 'Loading products...'
                : `${products.length} ${products.length === 1 ? 'item' : 'items'} available`}
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onRefresh}
            disabled={isLoading || isFetching}
          >
            {isFetching && !isLoading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {isLoading ? (
          <div className="state-box" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p className="state-title">Loading products...</p>
            <p className="state-description">
              Fetching products from the Express backend.
            </p>
          </div>
        ) : isError ? (
          <div className="state-box state-error" role="alert">
            <p className="state-title">Unable to load products</p>
            <p className="state-description">{errorMessage}</p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onRefresh}
            >
              Try Again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="state-box">
            <p className="state-title">No products available right now</p>
            <p className="state-description">
              Check back soon or sign in to the Admin page to add new products.
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantityInCart={getQuantityInCart(product.id)}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
