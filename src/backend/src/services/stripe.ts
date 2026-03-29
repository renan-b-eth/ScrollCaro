import Stripe from 'stripe'

const stripeSecretKey = process.env.STRIPE_SECRET_KEY

if (!stripeSecretKey) {
  throw new Error('STRIPE_SECRET_KEY is not defined in environment variables')
}

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2024-04-10',
})

export const PRICE_IN_CENTS = 490 // R$ 4,90

export async function createCheckoutSession(phone: string): Promise<Stripe.Checkout.Session> {
  const baseUrl = process.env.BASE_URL || 'http://localhost:3001'
  
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['pix', 'card'],
    line_items: [
      {
        price_data: {
          currency: 'brl',
          product_data: {
            name: 'ScrollCaro - Diagnóstico do Procrastinador',
            description: 'Análise do seu prejuízo financeiro com procrastinação digital. Incluye roast personalizado.',
          },
          unit_amount: PRICE_IN_CENTS,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${baseUrl}/success`,
    cancel_url: `${baseUrl}/cancel`,
    metadata: {
      phone: phone,
    },
    payment_intent_data: {
      metadata: {
        phone: phone,
      },
    },
  })

  return session
}

export async function getSession(sessionId: string): Promise<Stripe.Checkout.Session | null> {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    return session
  } catch (error) {
    console.error('Error retrieving Stripe session:', error)
    return null
  }
}

export async function verifyWebhookSignature(
  payload: Buffer,
  signature: string
): Promise<Stripe.Event> {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  
  if (!webhookSecret) {
    throw new Error('STRIPE_WEBHOOK_SECRET is not defined')
  }

  return stripe.webhooks.constructEvent(
    payload,
    signature,
    webhookSecret
  )
}