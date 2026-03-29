import { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'
import {
  getUserByPhone,
  createUser,
  updateUserSalary,
  updateUserScreenTime,
  updateUserStripeSession,
  updateUserState,
  resetUser
} from '../db'
import { sendWhatsAppMessage, formatPhoneNumber } from '../services/evolution'
import { createCheckoutSession } from '../services/stripe'

const router = Router()

// Evolution API webhook endpoint
router.post('/evolution', async (req: Request, res: Response) => {
  try {
    const { session, payload } = req.body

    // Validate payload
    if (!payload || !payload.from) {
      console.error('Invalid Evolution webhook payload:', req.body)
      return res.status(400).json({ error: 'Invalid payload' })
    }

    const phone = formatPhoneNumber(payload.from)
    const messageType = payload.message?.type
    const messageContent = payload.message?.caption || payload.message?.text || ''

    console.log(`📱 Received message from ${phone}:`, messageContent.substring(0, 50))

    // Get or create user
    let user = getUserByPhone(phone)

    if (!user) {
      // New user - create record
      const userId = uuidv4()
      user = createUser(phone, userId)
      console.log(`🆕 New user created: ${phone}`)

      // Send welcome message and ask for salary goal
      await sendWhatsAppMessage({
        number: phone,
        text: `🔥 *BEM-VINDO AO SCROLLCARO*\n\nOlá, procrastinador! Sou o bot que vai te mostrar quanto dinheiro você está *jogando fora* no Instagram, TikTok e YouTube.\n\nPrimeiro, me diz: *quanto você quer ganhar por mês?*\n\n(Me manda um número, ex: 4000)`,
      })

      updateUserState(phone, 'esperando_salario')
      return res.status(200).json({ success: true })
    }

    // Handle based on user state
    switch (user.state) {
      case 'nova_conversa':
      case 'esperando_salario': {
        // User is sending their salary goal
        const salaryValue = parseFloat(messageContent.replace(/[^0-9.,]/g, '').replace(',', '.'))

        if (isNaN(salaryValue) || salaryValue < 1000) {
          await sendWhatsAppMessage({
            number: phone,
            text: `🤨 Tá de brincadeira comigo?\n\nManda um valor válido, pelo menos R$ 1.000. Se quiser ganhar menos que isso, nem precisa continuar.`,
          })
          return res.status(200).json({ success: true })
        }

        updateUserSalary(phone, salaryValue)
        console.log(`💰 Salary goal set: R$ ${salaryValue}`)

        await sendWhatsAppMessage({
          number: phone,
          text: `📸 *ANOTADO!*\n\nVocê quer ganhar *R$ ${salaryValue.toLocaleString('pt-BR')}* por mês.\n\nAgora me manda uma *foto do seu tempo de tela* do celular.\n\nNo iPhone: Ajustes > Tempo de Uso > Ver Tudo > Captura de Tela\nNo Android: Ajustes > Rede e Internet > Uso de Dados > Estatísticas por App\n\n*Captura a tela e me manda aqui!*`,
        })

        updateUserState(phone, 'esperando_foto')
        break
      }

      case 'esperando_foto': {
        // User is sending screen time image
        if (messageType === 'image' && payload.message?.caption) {
          // Image sent - save and create checkout session
          const imageBase64 = payload.message.caption
          
          // For demo purposes, we'll accept text as placeholder
          updateUserScreenTime(phone, imageBase64 || 'pending')
          console.log(`📷 Screen time image received`)

          // Create Stripe checkout session
          try {
            const session = await createCheckoutSession(phone)
            updateUserStripeSession(phone, session.id)

            console.log(`💳 Checkout session created: ${session.id}`)

            await sendWhatsAppMessage({
              number: phone,
              text: `⏳ *QUASE LÁ!*\n\nSua imagem foi recebida. Agora é só fazer o pagamento de *R$ 4,90* para eu analisar seu prejuízo.\n\n🔗 *LINK DE PAGAMENTO:*\n${session.url}\n\n*Após o pagamento, você vai receber seu ROAST personalizado!* 💀`,
            })

            updateUserState(phone, 'aguardando_pagamento')
          } catch (error) {
            console.error('Error creating checkout session:', error)
            await sendWhatsAppMessage({
              number: phone,
              text: `😬 Ops! Algo deu errado ao criar o link de pagamento.\n\nTenta de novo mandando "oi" ou contactar o suporte.`,
            })
          }
        } else {
          // User sent text instead of image
          await sendWhatsAppMessage({
            number: phone,
            text: `📸 Eu preciso de uma *FOTO* do seu tempo de tela, não de um textão.\n\nCaptura a tela do relatório de uso do seu celular e me manda aqui como imagem.`,
          })
        }
        break
      }

      case 'aguardando_pagamento': {
        // User sends another message while waiting for payment
        await sendWhatsAppMessage({
          number: phone,
          text: `⏳ Ainda estamos esperando seu pagamento!\n\nClique no link que te enviei antes para fazer o pagamento de R$ 4,90.\n\nApós o pagamento, você vai receber seu diagnóstico completo!`,
        })
        break
      }

      case 'concluido': {
        // User has completed the process
        await sendWhatsAppMessage({
          number: phone,
          text: `✅ Você já recebeu seu diagnóstico!\n\nSe quiser fazer uma nova análise (porque não aprendeu nada), é só mandar "novo" para recomeçar.`,
        })
        
        // Check if user wants to restart
        if (messageContent.toLowerCase() === 'novo') {
          resetUser(phone)
          await sendWhatsAppMessage({
            number: phone,
            text: `🔄 *PROCESSO RESETADO*\n\nBora de novo! Me diz: *quanto você quer ganhar por mês?*`,
          })
          updateUserState(phone, 'esperando_salario')
        }
        break
      }

      default:
        console.log(`Unknown state: ${user.state}`)
    }

    res.status(200).json({ success: true })
  } catch (error) {
    console.error('Error processing Evolution webhook:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router