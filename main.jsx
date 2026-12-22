import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
function App() {
  const [status, setStatus] = useState('Consultando API...');
  useEffect(() => {
    fetch('/api/teste').then(r => r.json()).then(d => setStatus(JSON.stringify(d))).catch(() => setStatus('API indisponível'));
  }, []);
  return <main><h1>QA Fullstack</h1><p>Resposta da API</p><pre>{status}</pre></main>;
}
createRoot(document.getElementById('root')).render(<App />);
