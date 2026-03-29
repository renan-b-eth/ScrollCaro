import axios from 'axios'

const EVOLUTION_API_URL = process.env.EVOLUTION_API_URL
const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY
const EVOLUTION_INSTANCE_NAME = process.env.EVOLUTION_INSTANCE_NAME

if (!EVOLUTION_API_URL || !EVOLUTION_API_KEY || !EVOLUTION_INSTANCE_NAME) {
  console.warn('Evolution API configuration is incomplete. WhatsApp messaging will not work.')
}

export interface SendMessageOptions {
  number: string
  text: string
}

export async function sendWhatsAppMessage(options: SendMessageOptions): Promise<boolean> {
  if (!EVOLUTION_API_URL || !EVOLUTION_API_KEY || !EVOLUTION_INSTANCE_NAME) {
    console.error('Evolution API not configured')
    return false
  }

  try {
    const response = await axios.post(
      `${EVOLUTION_API_URL}/message/sendText/${EVOLUTION_INSTANCE_NAME}`,
      {
        number: options.number,
        text: options.text,
      },
      {
        headers: {
          'apikey': EVOLUTION_API_KEY,
          'Content-Type': 'application/json',
        },
      }
    )

    return response.status === 200 || response.status === 201
  } catch (error) {
    console.error('Error sending WhatsApp message:', error)
    return false
  }
}

export async function sendWhatsAppImage(
  number: string,
  imageBase64: string,
  caption?: string
): Promise<boolean> {
  if (!EVOLUTION_API_URL || !EVOLUTION_API_KEY || !EVOLUTION_INSTANCE_NAME) {
    console.error('Evolution API not configured')
    return false
  }

  try {
    const response = await axios.post(
      `${EVOLUTION_API_URL}/message/sendImage/${EVOLUTION_INSTANCE_NAME}`,
      {
        number,
        image: imageBase64,
        caption,
      },
      {
        headers: {
          'apikey': EVOLUTION_API_KEY,
          'Content-Type': 'application/json',
        },
      }
    )

    return response.status === 200 || response.status === 201
  } catch (error) {
    console.error('Error sending WhatsApp image:', error)
    return false
  }
}

export function formatPhoneNumber(phone: string): string {
  // Remove all non-digits
  const digits = phone.replace(/\D/g, '')
  
  // Add country code if not present (assumes Brazil)
  if (digits.length === 10 || digits.length === 11) {
    return '55' + digits
  }
  
  return digits
}