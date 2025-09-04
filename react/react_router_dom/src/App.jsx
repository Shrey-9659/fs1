import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import FeedbackForm from "./Login";
import Signup from "./Signup";

function App() {
  // npm i react-router-dom
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Signup />} />
          <Route path="/form" element={<FeedbackForm />} />
          <Route path="*" element={<h3>No route desiged for this page</h3>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

{
  /* <div className='app'>
    <Header />
    <main className='main'>
      <Home />
    </main>
    </div> */
}
