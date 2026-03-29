import OpenAI from 'openai'

const openaiApiKey = process.env.OPENAI_API_KEY

if (!openaiApiKey) {
  throw new Error('OPENAI_API_KEY is not defined in environment variables')
}

export const openai = new OpenAI({
  apiKey: openaiApiKey,
})

export interface RoastResult {
  roast: string
  dailyLoss: number
  monthlyLoss: number
  appsUsed: string[]
}

export async function analyzeScreenTimeAndRoast(
  imageBase64: string,
  salaryGoal: number
): Promise<RoastResult> {
  const systemPrompt = `Você é o auditor sarcástico e implacável do ScrollCaro. 
Dados: Salário meta: R$ ${salaryGoal}.
Ação: 
1. Leia o print de tempo de tela do usuário e some as horas gastas APENAS em redes sociais/jogos (TikTok, Insta, X, YouTube, Facebook, WhatsApp, jogos, etc). 
2. Calcule o valor da hora (Salário / 160h). 
3. Multiplique as horas perdidas pelo valor da hora = Prejuízo Diário. 
4. Multiplique por 30 = Prejuízo Mensal.
Saída: Uma mensagem formatada para WhatsApp (negrito, itálico) com um 'roast' doloroso e bem-humorado (Gen Z), citando os apps usados e exibindo a matemática do prejuízo. Manda ele ir estudar no final.`

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: systemPrompt,
      },
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: 'Analise esta imagem do tempo de tela e calcule meu prejuízo. Seja impiedoso no roast.',
          },
          {
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${imageBase64}`,
            },
          },
        ],
      },
    ],
    max_tokens: 1000,
    temperature: 0.9,
  })

  const roastText = response.choices[0]?.message?.content || 'Erro ao gerar roast. Tente novamente.'

  // Extract numbers for the result object (basic parsing)
  const monthlyLossMatch = roastText.match(/R\$\s*([\d.,]+)/)
  const monthlyLoss = monthlyLossMatch 
    ? parseFloat(monthlyLossMatch[1].replace(',', '.')) 
    : salaryGoal * 0.2 // Default fallback

  const appsUsed = ['TikTok', 'Instagram', 'YouTube', 'X'] // This would ideally be extracted from the image

  return {
    roast: roastText,
    dailyLoss: monthlyLoss / 30,
    monthlyLoss,
    appsUsed,
  }
}

export async function generateTextCompletion(prompt: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'Você é o ScrollCaro, um assistente sarcástico que ajuda usuários a entender seu prejuízo financeiro com procrastinação.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    max_tokens: 500,
    temperature: 0.8,
  })

  return response.choices[0]?.message?.content || 'Erro ao gerar resposta.'
}