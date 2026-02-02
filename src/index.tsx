import React from 'react';
import { createRoot } from 'react-dom/client';

const App = () => <h1>Unanxiety Web Test</h1>;

const container = document.getElementById('root');
if (container) createRoot(container).render(<App />);
