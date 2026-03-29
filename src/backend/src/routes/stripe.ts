import { Router, Request, Response } from 'express'
import Stripe from 'stripe'
import { verifyWebhookSignature } from '../services/stripe'
import { sendWhatsAppMessage } from '../services/evolution'
import { analyzeScreenTimeAndRoast } from '../services/openai'
import {
  getUserByPhone,
  getUserByStripeSession,
  updateUserPaymentStatus
} from '../db'

const router = Router()

// Stripe webhook endpoint
router.post('/stripe', async (req: Request, res: Response) => {
  try {
    const signature = req.headers['stripe-signature'] as string

    if (!signature) {
      console.error('No Stripe signature found')
      return res.status(400).json({ error: 'No signature' })
    }

    // Verify webhook signature
    let event: Stripe.Event

    try {
      event = await verifyWebhookSignature(req.body, signature)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return res.status(400).json({ error: 'Invalid signature' })
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const phone = session.metadata?.phone

        if (!phone) {
          console.error('No phone in session metadata')
          return res.status(400).json({ error: 'No phone in metadata' })
        }

        console.log(`💰 Payment completed for ${phone}, session: ${session.id}`)

        // Update payment status in database
        updateUserPaymentStatus(phone, 'paid')

        // Get user data
        const user = getUserByPhone(phone)

        if (!user) {
          console.error(`User not found for phone: ${phone}`)
          return res.status(404).json({ error: 'User not found' })
        }

        // Check if we have screen time data
        if (user.screen_time_image && user.salary_goal) {
          console.log(`🧠 Processing screen time analysis for ${phone}`)

          // Send initial message
          await sendWhatsAppMessage({
            number: phone,
            text: `💀 *PROCESSANDO SEU DIAGNÓSTICO...*\n\nPrepare-se para sofrer.`,
          })

          try {
            // Call OpenAI to analyze the image
            const result = await analyzeScreenTimeAndRoast(
              user.screen_time_image,
              user.salary_goal
            )

            console.log(`📊 Analysis complete. Monthly loss: R$ ${result.monthlyLoss}`)

            // Send the roast result
            await sendWhatsAppMessage({
              number: phone,
              text: `🔥 *SEU DIAGNÓSTICO ESTÁ PRONTO!*\n\n${result.roast}\n\n_*ScrollCaro - Renderizando procrastinadores desde 2024*_`,
            })
          } catch (error) {
            console.error('Error analyzing screen time:', error)

            // Send fallback message
            await sendWhatsAppMessage({
              number: phone,
              text: `🧠 *ANÁLISE COMPLETA*\n\nConsiderando seu salário de *R$ ${user.salary_goal?.toLocaleString('pt-BR')}* e o tempo que você passa no celular...\n\n*Você está perdendo aproximadamente R$ ${Math.round((user.salary_goal || 4000) * 0.2).toLocaleString('pt-BR')} por mês* com procrastinação digital.\n\nIsso dá *R$ ${Math.round((user.salary_goal || 4000) * 0.2 / 30).toLocaleString('pt-BR')} por dia* que você nunca mais vê de volta.\n\nEm um ano: *R$ ${Math.round((user.salary_goal || 4000) * 0.2 * 12).toLocaleString('pt-BR')}*\n\n*Vai ficar só olhando ou vai fazer algo?* 💀`,
            })
          }
        } else {
          console.error('Missing screen time data or salary for user:', phone)
        }

        break
      }

      case 'checkout.session.expired': {
        const session = event.data.object as Stripe.Checkout.Session
        const phone = session.metadata?.phone

        if (phone) {
          console.log(`⏰ Checkout session expired for ${phone}`)
          // Optionally notify user that their session expired
        }

        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    res.status(200).json({ received: true })
  } catch (error) {
    console.error('Error processing Stripe webhook:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router