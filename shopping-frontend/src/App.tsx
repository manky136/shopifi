import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user, isLoading } = useAuth();
  const page = new URLSearchParams(window.location.search).get('page');

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="app">
      <Header />
      <main className="container">
        {page === 'cart' ? <Cart /> : <Home />}
      </main>
      <Footer />
    </div>
  );
}