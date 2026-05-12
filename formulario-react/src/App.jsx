// src/App.jsx
// Este es el componente raíz. En aplicaciones más grandes aquí vivirían
// el ruteo, providers de contexto, etc. En esta práctica solo renderizamos
// nuestro formulario centrado en una pantalla con fondo gris claro.

import RegisterForm from "./components/RegisterForm";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <RegisterForm />
    </div>
  );
}

export default App;
