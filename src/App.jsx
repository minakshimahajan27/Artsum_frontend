
import React from 'react';
import AppRoutes from './pages/AppRoute';
import './App.css';
import GoogleTranslate from "../src/pages/GoogleTranslate";


export default function App() {
  return (
    <div>
       <GoogleTranslate />
      <AppRoutes />
     
    </div>
  );
}
