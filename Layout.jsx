// src/Components/Layout.jsx
import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import img1 from '../assets/logo.png';
import './Layout.css'; // You can keep the nav styles here
import Footer from './Footer';
import Nav from './Nav';

const Layout = () => {
  return (
    <>
      
      <Outlet /> 
      <Nav/>  
      <Footer />
    </>
  );
};

export default Layout;
