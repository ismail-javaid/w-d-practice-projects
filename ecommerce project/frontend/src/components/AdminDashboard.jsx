import { useState } from 'react';
import StatusAlert from './StatusAlert';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import DeleteConfirmModal from './DeleteConfirmModal';

function AdminDashboard({
  products,
  isLoading,
  isFetching,
  isError,
  errorMessage,
  onRefresh,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  isAdding,
  isUpdating,
  isDeleting,
  onLogout,
  onBackToStore,
}) {
  const [editingProduct, setEditingProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [alert, setAlert] = useState(null);

  const totalValue = products.reduce(
    (sum, item) => sum + (Number(item.price) || 0),
    0
  );
  const averagePrice = products.length > 0 ? totalValue / products.length : 0;

  const handleFormSubmit = async (formValues) => {
    setAlert(null);

    if (editingProduct) {
      const result = await onUpdateProduct({
        id: editingProduct.id,
        ...formValues,
      });

      if (result.success) {
        setAlert({
          type: 'success',
          message: `Product "${formValues.title}" was updated successfully.`,
        });
        setEditingProduct(null);
        return true;
      }

      setAlert({
        type: 'error',
        message: result.message,
      });
      return false;
    }

    const result = await onAddProduct(formValues);

    if (result.success) {
      setAlert({
        type: 'success',
        message: `Product "${formValues.title}" was added to the store.`,
      });
      return true;
    }

    setAlert({
      type: 'error',
      message: result.message,
    });
    return false;
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) {
      return;
    }

    setAlert(null);
    const result = await onDeleteProduct(productToDelete.id);

    if (result.success) {
      if (editingProduct && editingProduct.id === productToDelete.id) {
        setEditingProduct(null);
      }

      setAlert({
        type: 'success',
        message: `Product "${productToDelete.title}" was deleted successfully.`,
      });
    } else {
      setAlert({
        type: 'error',
        message: result.message,
      });
    }

    setProductToDelete(null);
  };

  return (
    <div className="page-container admin-container">
      <div className="admin-header">
        <div>
          <span className="admin-mode-pill">Express API Connected</span>
          <h1 className="page-heading">Admin Dashboard</h1>
          <p className="section-subtitle">
            Manage store products. Changes sync with the Express backend via RTK Query.
          </p>
        </div>

        <div className="admin-header-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onBackToStore}
          >
            View Storefront
          </button>
          <button
            type="button"
            className="btn btn-danger-outline btn-sm"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <section className="stats-grid" aria-label="Product Summary">
        <div className="stat-card">
          <span className="stat-label">Total Products</span>
          <strong className="stat-value">{products.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Catalog Value</span>
          <strong className="stat-value">${totalValue.toFixed(2)}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Average Price</span>
          <strong className="stat-value">${averagePrice.toFixed(2)}</strong>
        </div>
      </section>

      <StatusAlert alert={alert} onClose={() => setAlert(null)} />

      <div className="dashboard-grid">
        <ProductForm
          key={editingProduct ? editingProduct.id : 'new'}
          editingProduct={editingProduct}
          onSubmit={handleFormSubmit}
          onCancelEdit={() => setEditingProduct(null)}
          isSubmitting={isAdding || isUpdating}
        />

        <ProductList
          products={products}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          errorMessage={errorMessage}
          onRefresh={onRefresh}
          onEdit={(product) => {
            setAlert(null);
            setEditingProduct(product);
          }}
          onDeleteClick={(product) => setProductToDelete(product)}
          editingProductId={editingProduct ? editingProduct.id : null}
        />
      </div>

      <DeleteConfirmModal
        product={productToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={() => setProductToDelete(null)}
        isDeleting={isDeleting}
      />
    </div>
  );
}

export default AdminDashboard;
