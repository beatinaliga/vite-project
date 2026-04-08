import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Outlet, useLocation } from 'react-router-dom';
import HomePage from './components/HomePage';
import PriceChecker from './components/PriceChecker';
import ApiPractice from './components/ApiPractice';
import './App.css';

const Layout = () => {
  const location = useLocation();

  useEffect(() => {
    switch (location.pathname) {
      case '/':
        document.title = 'Home';
        break;
      case '/price-checker':
        document.title = 'Price Checker';
        break;
      case '/api-practice':
        document.title = 'API Functionality';
        break;
      default:
        document.title = 'App';
    }
  }, [location.pathname]);

  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/price-checker">Price Checker</Link> | 
        <Link to="/api-practice">API Practice</Link>
      </nav>
      <Outlet />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
