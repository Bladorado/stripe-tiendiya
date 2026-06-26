import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export async function POST(request) {
    console.log('🚨🚨🚨 ALGUIEN LLAMÓ A ESTA API 🚨🚨🚨');
    console.log('Hora:', new Date().toISOString());
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    // Verificamos que el aviso viene realmente de Stripe
    let evento
    try {
        evento = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET
        )
    } catch (err) {
        return NextResponse.json({ error: 'Firma inválida' }, { status: 400 })
    }

    if (evento.type === 'checkout.session.completed') {
        console.log("Pago exitoso")
    }

    if (evento.type === 'checkout.session.expired') {
        console.log("Pago cancelado por tiempò")
    }


    // const session = evento.data.object
    // const { tipo, id } = session.metadata ?? {}

    // const body = await request.text();
    // console.log('Body recibido (primeros 100 caracteres):', body.substring(0, 100));

    // Siempre respondemos 200 para que Stripe sepa que recibimos el aviso
    return NextResponse.json({ received: true })
}