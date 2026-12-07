import { useState } from 'react';

function ProductForm({ editingProduct, onSubmit, onCancelEdit, isSubmitting }) {
  const isEditing = Boolean(editingProduct);

  const [title, setTitle] = useState(editingProduct ? editingProduct.title : '');
  const [price, setPrice] = useState(
    editingProduct ? String(editingProduct.price) : ''
  );
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setValidationError('');

    const trimmedTitle = title.trim();
    const trimmedPrice = String(price).trim();
    const numericPrice = Number(trimmedPrice);

    if (!trimmedTitle) {
      setValidationError('Please enter a product title.');
      return;
    }

    if (
      trimmedPrice === '' ||
      Number.isNaN(numericPrice) ||
      !Number.isFinite(numericPrice) ||
      numericPrice < 0
    ) {
      setValidationError(
        'Please enter a valid price (cannot be empty, invalid, or negative).'
      );
      return;
    }

    const didSucceed = await onSubmit({
      title: trimmedTitle,
      price: numericPrice,
    });

    if (didSucceed && !isEditing) {
      setTitle('');
      setPrice('');
    }
  };

  return (
    <section className="card form-card" aria-labelledby="product-form-heading">
      <div className="card-header">
        <div>
          <h2 id="product-form-heading" className="card-title">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h2>
          <p className="card-subtitle">
            {isEditing
              ? `Updating product #${editingProduct.id}`
              : 'Fill in the details below to create a product'}
          </p>
        </div>
        {isEditing && (
          <span className="edit-mode-badge">Editing</span>
        )}
      </div>

      <form className="product-form" onSubmit={handleSubmit} noValidate>
        {validationError && (
          <div className="form-validation-error" role="alert">
            {validationError}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="product-title" className="form-label">
            Product Title
          </label>
          <input
            id="product-title"
            type="text"
            className="form-input"
            placeholder="e.g. Wireless Headphones"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="product-price" className="form-label">
            Price ($)
          </label>
          <input
            id="product-price"
            type="number"
            step="0.01"
            min="0"
            className="form-input"
            placeholder="e.g. 49.99"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? isEditing
                ? 'Updating...'
                : 'Adding...'
              : isEditing
                ? 'Save Changes'
                : 'Add Product'}
          </button>

          {isEditing && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ProductForm;
