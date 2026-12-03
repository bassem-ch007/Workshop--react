import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
import App from './App.jsx';
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter basename={basename}><App /></BrowserRouter></React.StrictMode>);
