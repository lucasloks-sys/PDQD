import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, XCircle, Target, Search, Zap, BarChart3, ChevronRight, Check, AlertCircle } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/5531993740884?text=Ol%C3%A1%21+Gostaria+de+solicitar+um+diagn%C3%B3stico+para+minha+empresa.";
const LOGO_URL = "https://storage.googleapis.com/maca-image-uploads/1066746/218084a4-f458-45b6-993d-886866164d1f.jpeg";
const PROFILE_URL = "https://storage.googleapis.com/maca-image-uploads/1066746/30419d28-090f-488b-b8c7-4340e44b8277.jpeg";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const CTAButton = ({ text, className = "" }: { text: string, className?: string }) => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 bg-brand-black text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-lg ${className}`}
  >
    {text}
    <ArrowRight className="w-5 h-5" />
  </a>
);

export default function App() {
  return (
    <div className="min-h-screen bg-brand-white selection:bg-brand-black selection:text-white overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <img 
            src={LOGO_URL} 
            alt="PaoDeQueijo.Digital" 
            className="h-12 object-contain mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center bg-brand-black text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-gray-800 transition-colors"
          >
            Solicitar Diagnóstico
          </a>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gray-100 via-white to-white -z-10" />
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-sm font-medium mb-8">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Consultoria Estratégica
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-brand-black leading-[1.1] mb-8">
                O dinheiro que sua empresa poderia estar ganhando <span className="text-gray-400">já está aí.</span>
                <br />Você só ainda não viu.
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Eu faço um pente fino no seu marketing e encontro oportunidades simples, rápidas e negligenciadas que aumentam seu resultado sem precisar reinventar o negócio.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <CTAButton text="Quero mapear minhas oportunidades" />
            </FadeIn>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-24 bg-brand-black text-white px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <FadeIn>
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  A maioria das empresas não tem problema de estratégia.
                  <br /><span className="text-gray-400">Tem problema de clareza.</span>
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  No meio da correria, o óbvio passa batido. E é aí que o dinheiro fica na mesa.
                </p>
              </FadeIn>
            </div>
            <div className="space-y-4">
              {[
                "Campanhas rodando sem saber o que realmente funciona",
                "Leads chegando, mas sem conversão consistente",
                "Funil com vazamentos invisíveis",
                "Equipe ocupada, mas sem impacto proporcional"
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                    <AlertCircle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-lg text-gray-200">{item}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Positioning */}
        <section className="py-32 px-6 text-center max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Eu não entro no seu negócio para trazer ideias mirabolantes.
            </h2>
            <p className="text-2xl text-gray-600 mb-12">
              Eu entro para encontrar o que já deveria estar funcionando — e não está.
              <br /><br />
              Enquanto muita gente tenta reinventar o jogo, <strong className="text-brand-black font-semibold">eu ajusto o que está quebrado.</strong>
            </p>
          </FadeIn>
        </section>

        {/* Methodology FARO */}
        <section className="py-24 bg-gray-50 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <FadeIn>
                <h2 className="font-display text-4xl font-bold mb-6">O Sistema FARO</h2>
                <p className="text-xl text-gray-600">
                  Um filtro próprio de priorização que identifica oportunidades com foco total em eficiência.
                </p>
              </FadeIn>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {[
                { icon: BarChart3, title: "Foco", desc: "Alta alavancagem" },
                { icon: Target, title: "Ação", desc: "Alta relevância" },
                { icon: Search, title: "Resolução", desc: "Alta obviedade" },
                { icon: Zap, title: "Otimização", desc: "Baixo esforço de execução" }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center h-full">
                    <div className="w-16 h-16 mx-auto bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
                      <item.icon className="w-8 h-8 text-brand-black" />
                    </div>
                    <h3 className="font-display text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.4}>
              <div className="bg-brand-black text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-around gap-8 text-center md:text-left">
                <div className="text-2xl font-display font-medium">O resultado é simples:</div>
                <div className="flex flex-col sm:flex-row gap-6 md:gap-12">
                  <div className="flex items-center gap-2"><Check className="text-green-400" /> Menos achismo</div>
                  <div className="flex items-center gap-2"><Check className="text-green-400" /> Mais decisão</div>
                  <div className="flex items-center gap-2"><Check className="text-green-400" /> Mais resultado rápido</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* What I do */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="font-display text-4xl font-bold mb-8">O que eu faço na prática</h2>
              <p className="text-xl text-gray-600 mb-8">
                Faço um diagnóstico completo do seu funil de marketing e vendas, analisando cada etapa da jornada do seu cliente.
              </p>
              <div className="space-y-4 mb-12">
                {[
                  "Aquisição (tráfego e canais)",
                  "Conversão (páginas, ofertas, copy)",
                  "Operação (CRM, follow-up, processos)",
                  "Retenção e monetização"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-black" />
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-gray-50 p-10 rounded-3xl border border-gray-200">
                <h3 className="font-display text-2xl font-bold mb-6">E transformo isso em:</h3>
                <ul className="space-y-6">
                  {[
                    "Lista priorizada de oportunidades",
                    "Ações diretas para execução",
                    "Foco no que realmente move resultado"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="bg-white p-2 rounded-full shadow-sm shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-brand-black" />
                      </div>
                      <span className="text-xl text-gray-800 pt-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Differential */}
        <section className="py-24 bg-brand-black text-white px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-12">
                A maioria das consultorias entrega estratégia.<br />
                <span className="text-gray-400">Eu entrego clareza do que fazer agora.</span>
              </h2>
              <div className="flex flex-col sm:flex-row justify-center gap-8 text-xl text-gray-300">
                <p>Sem apresentações longas.</p>
                <p className="hidden sm:block">•</p>
                <p>Sem complexidade.</p>
                <p className="hidden sm:block">•</p>
                <p>Só o que gera impacto.</p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* About */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <FadeIn>
                <div className="relative">
                  <div className="absolute inset-0 bg-gray-200 rounded-3xl transform translate-x-4 translate-y-4 -z-10" />
                  <img 
                    src={PROFILE_URL} 
                    alt="Foto do Consultor" 
                    className="rounded-3xl w-full object-cover aspect-[4/5] shadow-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </FadeIn>
            </div>
            <div className="md:col-span-7 md:pl-12">
              <FadeIn delay={0.2}>
                <h2 className="font-display text-4xl font-bold mb-6">Quem sou eu</h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Mais de 13 anos atuando com marketing, growth e vendas, com forte presença em empresas de tecnologia, educação e startups B2B e B2C.
                </p>
                <div className="space-y-4 mb-8">
                  <h3 className="font-bold text-lg">Já liderei:</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2"><ChevronRight className="w-5 h-5 shrink-0 text-brand-black" /> Estratégias completas de aquisição, conversão e retenção</li>
                    <li className="flex items-start gap-2"><ChevronRight className="w-5 h-5 shrink-0 text-brand-black" /> Projetos de Go-to-Market</li>
                    <li className="flex items-start gap-2"><ChevronRight className="w-5 h-5 shrink-0 text-brand-black" /> Implementação de CRMs e reestruturação de funis</li>
                    <li className="flex items-start gap-2"><ChevronRight className="w-5 h-5 shrink-0 text-brand-black" /> Lançamentos de produtos digitais com foco em performance</li>
                  </ul>
                </div>
                <p className="text-lg font-medium text-brand-black p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  "Tenho perfil analítico, pensamento estratégico e mentalidade de dono. Minha especialidade é estruturar e otimizar operações que precisam crescer — com eficiência."
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Target Audience */}
        <section className="py-24 bg-gray-50 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
            <FadeIn>
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 h-full">
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-green-100 p-3 rounded-full">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-display text-3xl font-bold">Para quem é</h3>
                </div>
                <ul className="space-y-6">
                  {[
                    "Já têm operação rodando",
                    "Estão investindo em marketing",
                    "Sabem que poderiam estar performando melhor",
                    "Precisam de clareza para crescer com consistência"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-lg text-gray-700">
                      <Check className="w-6 h-6 text-green-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 h-full">
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-red-100 p-3 rounded-full">
                    <XCircle className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="font-display text-3xl font-bold">Para quem não é</h3>
                </div>
                <ul className="space-y-6">
                  {[
                    "Quem está começando do zero",
                    "Quem busca “fórmulas mágicas”",
                    "Quem quer complexidade em vez de resultado"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-lg text-gray-700">
                      <XCircle className="w-6 h-6 text-red-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight">
                Se você sente que sua empresa poderia estar performando mais — <span className="text-gray-400">provavelmente você está certo.</span>
              </h2>
              <p className="text-2xl text-gray-600 mb-12">
                E provavelmente a solução é mais simples do que parece.
                <br />Clique abaixo e solicite seu diagnóstico.
              </p>
              <CTAButton text="Quero mapear minhas oportunidades" className="scale-110" />
            </FadeIn>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-black text-gray-400 py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <img 
            src={LOGO_URL} 
            alt="PaoDeQueijo.Digital" 
            className="h-8 object-contain mix-blend-screen opacity-50 grayscale"
            referrerPolicy="no-referrer"
          />
          <p className="text-sm">
            © {new Date().getFullYear()} PaoDeQueijo.Digital. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
