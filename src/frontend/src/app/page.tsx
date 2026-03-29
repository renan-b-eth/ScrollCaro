'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, TrendingUp, Clock, DollarSign, Zap, Target, ChevronDown, AlertTriangle } from 'lucide-react'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToWhatsApp = () => {
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999'
    const message = encodeURIComponent('Quero descobrir quanto perco com procrastinação!')
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-600/20 rounded-full blur-[150px] -translate-y-1/2" />
        
        {/* Content */}
        <div className={`relative z-10 max-w-4xl mx-auto text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-brand-500/10 border border-brand-500/20">
            <Zap className="w-4 h-4 text-brand-400" />
            <span className="text-sm font-medium text-brand-300">Novo: Auditoria Financeira do Procrastinador</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="text-white">Descubra quanto o</span>
            <br />
            <span className="bg-gradient-to-r from-brand-400 via-orange-400 to-amber-400 bg-clip-text text-transparent animate-gradient">
              TikTok rouba
            </span>
            <br />
            <span className="text-white">do seu salário</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Você rola o feed achando que são 5 minutos. São 4 horas. 
            <br />
            <span className="text-brand-400 font-semibold">E isso tem um preço.</span>
          </p>

          {/* CTA Button */}
          <button
            onClick={scrollToWhatsApp}
            className="group relative inline-flex items-center gap-3 px-8 py-5 bg-brand-600 hover:bg-brand-500 text-white font-bold text-lg rounded-2xl transition-all duration-300 animate-pulse-glow hover:scale-105"
          >
            <MessageCircle className="w-6 h-6" />
            <span>Descobrir Meu Prejuízo Agora</span>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-400 to-orange-500 rounded-2xl blur opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
          </button>

          {/* Price Tag */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-700/50 border border-dark-600">
            <span className="text-gray-500 line-through text-sm">R$ 49,90</span>
            <span className="text-brand-400 font-bold">R$ 4,90</span>
            <span className="text-xs text-gray-500 ml-2">pagamento único</span>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-gray-500" />
          </div>
        </div>
      </section>

      {/* Warning Banner */}
      <section className="px-4 py-4 bg-red-950/30 border-y border-red-900/30">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-3 text-red-400">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium text-center">
            <strong>Aviso:</strong> Este diagnóstico pode causar desconforto existencial. Resultados podem variar entre "opa" e "preciso mudar minha vida".
          </p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="px-4 py-20 bg-dark-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Você está perdendo dinheiro enquanto lê isso
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A procrastinação digital é o imposto mais caro que você paga sem perceber.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group p-8 rounded-3xl bg-dark-700/50 border border-dark-600 hover:border-brand-500/50 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 mb-6 rounded-2xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                <Clock className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">4+ horas por dia</h3>
              <p className="text-gray-400 leading-relaxed">
                Brasileiro médio gasta 4,5 horas diárias em redes sociais. Você provavelmente está acima da média.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group p-8 rounded-3xl bg-dark-700/50 border border-dark-600 hover:border-brand-500/50 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 mb-6 rounded-2xl bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                <DollarSign className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">R$ 800+ mensais</h3>
              <p className="text-gray-400 leading-relaxed">
                Quem ganha R$ 4.000 e perde 4h/dia em redes sociais "joga fora" R$ 800 do salário. Todo mês.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group p-8 rounded-3xl bg-dark-700/50 border border-dark-600 hover:border-brand-500/50 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 mb-6 rounded-2xl bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                <TrendingUp className="w-7 h-7 text-orange-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Prejuízo composto</h3>
              <p className="text-gray-400 leading-relaxed">
                Em 1 ano, são R$ 9.600 perdidos. Em 5 anos? Mais de R$ 50.000. O efeito bambu é real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="px-4 py-20 bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/20 via-transparent to-transparent" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Como funciona o ScrollCaro
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Em 3 passos, você vai saber exatamente quanto está perdendo (e vai querer chorar).
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center text-2xl font-black text-white">
                1
              </div>
              <div className="p-8 rounded-3xl bg-dark-800 border border-dark-700 h-full">
                <div className="w-14 h-14 mb-6 rounded-2xl bg-brand-500/10 flex items-center justify-center">
                  <MessageCircle className="w-7 h-7 text-brand-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Mande uma mensagem</h3>
                <p className="text-gray-400 leading-relaxed">
                  Clique no botão e abra uma conversa no WhatsApp com nosso bot. É rapidinho.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center text-2xl font-black text-white">
                2
              </div>
              <div className="p-8 rounded-3xl bg-dark-800 border border-dark-700 h-full">
                <div className="w-14 h-14 mb-6 rounded-2xl bg-brand-500/10 flex items-center justify-center">
                  <Target className="w-7 h-7 text-brand-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Envie seus dados</h3>
                <p className="text-gray-400 leading-relaxed">
                  Nos mande uma foto do seu "tempo de tela" e quanto você quer ganhar por mês.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center text-2xl font-black text-white">
                3
              </div>
              <div className="p-8 rounded-3xl bg-dark-800 border border-dark-700 h-full">
                <div className="w-14 h-14 mb-6 rounded-2xl bg-brand-500/10 flex items-center justify-center">
                  <Zap className="w-7 h-7 text-brand-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Receba o Roast</h3>
                <p className="text-gray-400 leading-relaxed">
                  Pague R$ 4,90 e receba uma humilhação sarcástica com a conta exata do seu prejuízo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-4 py-20 bg-dark-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              R$ 4,90 para saber a verdade
            </h2>
            <p className="text-gray-400 text-lg">
              Pague uma vez. Chore para sempre.
            </p>
          </div>

          <div className="relative max-w-md mx-auto">
            {/* Decorative glow */}
            <div className="absolute inset-0 bg-brand-500/20 rounded-3xl blur-3xl" />
            
            <div className="relative p-10 rounded-3xl bg-gradient-to-b from-dark-700 to-dark-800 border border-brand-500/30">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-brand-500/10 border border-brand-500/20">
                  <span className="text-xs font-semibold text-brand-400 uppercase">Pagamento único</span>
                </div>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-gray-500 text-2xl line-through">R$ 49,90</span>
                  <span className="text-6xl font-black text-white">R$ 4,90</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  'Análise do seu tempo de tela',
                  'Cálculo do prejuízo diário',
                  'Projeção mensal e anual',
                  'Roast personalizado com apps usados',
                  'Matemática completa do损失',
                  'Motivo para mudar sua vida',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToWhatsApp}
                className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold text-lg rounded-xl transition-all duration-300 animate-pulse-glow"
              >
                Quero Meu Roast Agora
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                Pagamento seguro via Stripe • Processado por Rendey LLC
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-20 bg-dark-900">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Como o bot sabe quanto eu perco?',
                a: 'Você envia uma foto do seu tempo de tela (aquele relatório do celular). O GPT-4o-mini analisa e calcula as horas gastas em redes sociais e jogos, multiplicando pelo valor da sua hora trabalhada.'
              },
              {
                q: 'O que é um "Roast"?',
                a: 'É uma humilhação engraçada e sarcástica. Tipo um amigo que te xinga com carinho. O bot vai te zoar dizendo quanto dinheiro você jogou fora no TikTok.'
              },
              {
                q: 'Preciso pagar toda vez?',
                a: 'Não! O pagamento é único. Você recebe o diagnóstico completo uma vez. Se quiser repetir (porque não aprendeu), é só pagar de novo.'
              },
              {
                q: 'Meus dados estão seguros?',
                a: 'Sim. Não armazenamos suas fotos. O processamento é feito em tempo real e descartado após a análise. Sua privacidade é levada a sério (mas você ainda vai continuar no Instagram, né?).'
              },
            ].map((faq, index) => (
              <details key={index} className="group p-6 rounded-2xl bg-dark-800 border border-dark-700">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-lg font-semibold text-white">{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="mt-4 text-gray-400 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-20 bg-gradient-to-b from-dark-800 to-dark-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Cansado de jogar dinheiro fora?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            A maioria das pessoas vai ignorar esse site e continuar perdendo dinheiro. 
            Você pode ser diferente.
          </p>
          <button
            onClick={scrollToWhatsApp}
            className="inline-flex items-center gap-3 px-10 py-6 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xl rounded-2xl transition-all duration-300 animate-pulse-glow hover:scale-105"
          >
            <MessageCircle className="w-7 h-7" />
            <span>Descobrir Meu Prejuízo Agora</span>
          </button>
          <p className="mt-6 text-sm text-gray-500">
            R$ 4,90 • Pagamento único • Sem pegadinha
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 bg-dark-900 border-t border-dark-800">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white">ScrollCaro</span>
            <span className="text-gray-500 text-sm">by Rendey LLC</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 ScrollCaro. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  )
}