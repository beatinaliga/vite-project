import React from 'react';

const HomePage = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <h2>Conditional Rendering</h2>
      <p>Conditional rendering in React allows you to render different components or elements based on certain conditions. This is often done using JavaScript operators like if, &&, or the ternary operator.</p>
      <h2>UseEffects</h2>
      <p>The useEffect Hook allows you to perform side effects in function components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount in React classes, but unified into a single API.</p>
      <h2>Routing Components</h2>
      <p>React Router provides routing components like BrowserRouter, Routes, Route, Link, and Outlet to handle navigation in single-page applications. BrowserRouter uses the HTML5 history API to keep the UI in sync with the URL.</p>
    </div>
  );
};

export default HomePage;