function formatPrice(price) {
  const numeric = Number(price);
  if (Number.isNaN(numeric)) {
    return '$0.00';
  }
  return `$${numeric.toFixed(2)}`;
}

function ProductList({
  products,
  isLoading,
  isFetching,
  isError,
  errorMessage,
  onRefresh,
  onEdit,
  onDeleteClick,
  editingProductId,
}) {
  return (
    <section className="card list-card" aria-labelledby="product-list-heading">
      <div className="card-header list-header">
        <div>
          <h2 id="product-list-heading" className="card-title">
            All Products
          </h2>
          <p className="card-subtitle">
            {isLoading
              ? 'Loading products...'
              : `${products.length} ${products.length === 1 ? 'product' : 'products'} in catalog`}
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
            Fetching product records from the Express backend.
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
          <p className="state-title">No products found</p>
          <p className="state-description">
            Add your first product using the form to show it in the store.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop and Tablet Table View */}
          <div className="table-responsive">
            <table className="product-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Price</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const isBeingEdited = product.id === editingProductId;
                  return (
                    <tr
                      key={product.id}
                      className={isBeingEdited ? 'row-editing' : undefined}
                    >
                      <td className="id-cell">#{product.id}</td>
                      <td className="title-cell">{product.title}</td>
                      <td className="price-cell">{formatPrice(product.price)}</td>
                      <td className="actions-cell">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => onEdit(product)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger-outline btn-sm"
                          onClick={() => onDeleteClick(product)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="mobile-product-list">
            {products.map((product) => {
              const isBeingEdited = product.id === editingProductId;
              return (
                <article
                  key={product.id}
                  className={`mobile-product-card ${isBeingEdited ? 'card-editing' : ''}`}
                >
                  <div className="mobile-card-top">
                    <span className="id-badge">ID #{product.id}</span>
                    <span className="mobile-price">{formatPrice(product.price)}</span>
                  </div>
                  <h3 className="mobile-title">{product.title}</h3>
                  <div className="mobile-actions">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-outline btn-sm"
                      onClick={() => onDeleteClick(product)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

export default ProductList;
