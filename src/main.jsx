import { createRoot } from 'react-dom/client';
import { startApp } from './startApp.jsx';
import './styles.css';

const root = createRoot(document.getElementById('root'));
void startApp(root, import.meta.env.PROD);
