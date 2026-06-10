// app/success/page.js
'use client';

import { useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

// Componente interno que usa useSearchParams
// Necesitamos Suspense porque useSearchParams puede suspender mientras carga
function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    // Aquí podrías enviar un evento a tu analítica o lo que necesites
    console.log('Pago exitoso! Session ID:', sessionId);
  }, [sessionId]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-green-500 text-6xl mb-4">✓</div>
        <h1 className="text-2xl font-bold mb-4">
          ¡Pago completado con éxito!
        </h1>
        <p className="text-gray-600 mb-6">
          Gracias por tu compra. En unos minutos recibirás un correo con los detalles de tu pedido.
        </p>
        <p className="text-sm text-gray-500 mb-6">
          ID de sesión: {sessionId?.substring(0, 20)}...
        </p>
        <Link
          href="/"
          className="inline-block bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition"
        >
          Volver a la tienda
        </Link>
      </div>
    </main>
  );
}

// Componente principal con Suspense
export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <SuccessContent />
    </Suspense>
  );
}