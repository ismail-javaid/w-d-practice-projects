import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import {
  useAddProductMutation,
  useDeleteProductMutation,
  useGetProductsQuery,
  useUpdateProductMutation,
} from './features/products/productApi';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import CartPage from './components/CartPage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function getErrorMessage(error, fallbackMessage) {
  if (!error) {
    return fallbackMessage;
  }

  if (typeof error === 'string') {
    return error;
  }

  if (error.data && typeof error.data === 'object' && error.data.message) {
    return error.data.message;
  }

  if (error.status === 'FETCH_ERROR') {
    return 'Unable to reach the backend server at http://localhost:3000. Please make sure Express is running.';
  }

  if (typeof error.error === 'string' && error.error.trim()) {
    return error.error;
  }

  return fallbackMessage;
}

function App() {
  const [activePage, setActivePage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);


const [authLoading, setAuthLoading] = useState(true);

useEffect(() => {
  let mounted = true;

  const checkAdminSession = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        if (mounted) {
          setIsAdminLoggedIn(false);
          setAuthLoading(false);
        }
        return;
      }

      const response = await fetch('http://localhost:3000/admin/me', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      const result = await response.json();

      if (mounted) {
        setIsAdminLoggedIn(response.ok && result.role === 'admin');
      }
    } catch (error) {
      console.error('Session verification failed:', error);
      if (mounted) {
        setIsAdminLoggedIn(false);
      }
    } finally {
      if (mounted) {
        setAuthLoading(false);
      }
    }
  };

  checkAdminSession();

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') {
      setIsAdminLoggedIn(false);
      setActivePage('home');
    }
  });

  return () => {
    mounted = false;
    subscription.unsubscribe();
  };
}, []);


  const {
    data: productsData,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetProductsQuery();

  const [addProduct, { isLoading: isAdding }] = useAddProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const products = Array.isArray(productsData)
    ? productsData
    : productsData?.products || [];

  const getProductsErrorMessage = getErrorMessage(
    error,
    'Could not load products from the backend.'
  );

  const cartDetails = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const cartCount = cartDetails.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (productId) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.productId === productId
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { productId, quantity: 1 }];
    });
  };

  const handleAdminLogout = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error('Logout failed:', error.message);
    return;
  }

  setIsAdminLoggedIn(false);
  setActivePage('home');
};

  const handleIncreaseQty = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const handleDecreaseQty = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.productId !== productId)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAddProduct = async (newProduct) => {
    try {
      await addProduct(newProduct).unwrap();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: getErrorMessage(err, 'Failed to add product.'),
      };
    }
  };

  const handleUpdateProduct = async (updatedProduct) => {
    try {
      await updateProduct(updatedProduct).unwrap();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: getErrorMessage(err, 'Failed to update product.'),
      };
    }
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await deleteProduct(productId).unwrap();
      setCartItems((prevItems) =>
        prevItems.filter((item) => item.productId !== productId)
      );
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: getErrorMessage(err, 'Failed to delete product.'),
      };
    }
  };
  if (authLoading) {
  return <div>Checking authentication...</div>;
}

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        cartCount={cartCount}
        isAdminLoggedIn={isAdminLoggedIn}
      />

      <main className="app-main">
        {activePage === 'home' && (
          <HomePage
            products={products}
            isLoading={isLoading}
            isFetching={isFetching}
            isError={isError}
            errorMessage={getProductsErrorMessage}
            onRefresh={refetch}
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onGoToCart={() => setActivePage('cart')}
          />
        )}

        {activePage === 'cart' && (
          <CartPage
            cartDetails={cartDetails}
            onIncreaseQty={handleIncreaseQty}
            onDecreaseQty={handleDecreaseQty}
            onRemoveItem={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onContinueShopping={() => setActivePage('home')}
          />
        )}

        {activePage === 'admin' &&
          (isAdminLoggedIn ? (
            <AdminDashboard
              products={products}
              isLoading={isLoading}
              isFetching={isFetching}
              isError={isError}
              errorMessage={getProductsErrorMessage}
              onRefresh={refetch}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              isAdding={isAdding}
              isUpdating={isUpdating}
              isDeleting={isDeleting}
             onLogout={handleAdminLogout}
              onBackToStore={() => setActivePage('home')}
            />
          ) : (
            <AdminLogin
              onLoginSuccess={() => setIsAdminLoggedIn(true)}
              onBackToStore={() => setActivePage('home')}
            />
          ))}
      </main>

      <footer className="app-footer">
        <p>ShopMini — React + Express Practice Store</p>
      </footer>
    </div>
  );
}

export default App;
