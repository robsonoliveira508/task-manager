import { useState } from 'react';

function App() {
  const [message, setMessage] = useState('Olá, mundo!');
  return (
    <div>
      <h1>{message}</h1>
      <button onClick={ () => setMessage('Olá, foi clicado')}>Mudar mensagem</button>
    </div>
  );
}

export default App;