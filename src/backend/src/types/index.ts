export type UserState = 
  | 'nova_conversa'
  | 'esperando_salario'
  | 'esperando_foto'
  | 'aguardando_pagamento'
  | 'concluido'

export interface User {
  id: string
  phone: string
  state: UserState
  salary_goal: number | null
  screen_time_image: string | null
  stripe_session_id: string | null
  stripe_payment_status: string | null
  created_at: string
  updated_at: string
}

export interface EvolutionWebhookPayload {
  event: string
  session: string
  payload: {
    from: string
    to: string
    message?: {
      type: string
      caption?: string
    }
  }
}

export interface StripeWebhookPayload {
  id: string
  object: string
  metadata: {
    phone: string
  }
  payment_status: string
}

export interface OpenAIResponse {
  content: string
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}