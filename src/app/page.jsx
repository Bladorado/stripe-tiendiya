'use client'; // Necesitamos usar hooks de React (useState, useEffect)

import { useState } from 'react';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  const handleBuy = async () => {
    // 1. Activamos el estado de carga para que el botón muestre "Procesando..."
    setIsLoading(true);

    try {
      // 2. Llamamos a nuestra API Route
      const response = await fetch('/api/pagos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // 3. Obtenemos la URL de pago que Stripe nos devolvió
      const data = await response.json();

      // 4. Redirigimos al usuario a la página de checkout de Stripe
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No se recibió URL de pago');
      }
    } catch (error) {
      console.error('Error al iniciar pago:', error);
      alert('Hubo un error. Inténtalo de nuevo.');
    } finally {
      // 5. Si algo falla, desactivamos el estado de carga
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-4">
          Curso Next.js + Stripe
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Aprende a integrar pagos reales en Next.js con Stripe.
          Producto 100% digital, acceso inmediato.
        </p>
        <div className="text-center mb-8">
          <span className="text-4xl font-bold">19.99€</span>
          <span className="text-gray-500 ml-2">(IVA incluido)</span>
        </div>
        <button
          onClick={handleBuy}
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Procesando...' : 'Comprar ahora'}
        </button>
      </div>
    </main>
  );
}