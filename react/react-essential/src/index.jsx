import ReactDOM from 'react-dom/client';

import App from './App.jsx';
import './index.css';

const entryPoint = document.querySelector('#root');
ReactDOM.createRoot(entryPoint).render(<App />);