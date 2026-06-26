import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// Inicializamos Stripe con nuestra clave secreta
// Esta clave viene del archivo .env.local
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Esta función se ejecuta cuando alguien hace una petición POST a /api/pagos
export async function POST(request) {
  try {
    // 1. Creamos la sesión de pago en Stripe
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',  // Es un pago único, no una suscripción
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/cancel`,
      line_items: [
        {
          // IMPORTANTE: Aquí va el ID del precio que creaste en Stripe
          // Debes copiarlo de tu dashboard de Stripe
          price: 'price_1TgkRbLDDQK1mhdAfp4qlZQQ',
           // 👈 CAMBIA ESTO por tu ID real
          quantity: 1,
        },
      ],
    });

    // 2. Devolvemos la URL de checkout al navegador
    return NextResponse.json({ url: session.url });
    
  } catch (error) {
    // Si algo sale mal, devolvemos un error
    console.error('Error al crear sesión de pago:', error);
    return NextResponse.json(
      { error: 'Error al crear la sesión de pago' },
      { status: 500 }
    );
  }
}