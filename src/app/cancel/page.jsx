// app/cancel/page.js
import Link from 'next/link';

export default function CancelPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-yellow-500 text-6xl mb-4">✗</div>
        <h1 className="text-2xl font-bold mb-4">
          Pago cancelado
        </h1>
        <p className="text-gray-600 mb-6">
          No te preocupes, no se ha realizado ningún cargo.
          Puedes intentarlo de nuevo cuando quieras.
        </p>
        <Link
          href="/"
          className="inline-block bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition"
        >
          Intentar de nuevo
        </Link>
      </div>
    </main>
  );
}