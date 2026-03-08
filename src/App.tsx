/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Clock, 
  Home, 
  Sparkles, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Star,
  ArrowRight,
  LayoutDashboard,
  Heart,
  Zap
} from 'lucide-react';

// --- Components ---

const CHECKOUT_URL = "https://pay.kiwify.com.br/JaaNlPA";

const Button = ({ children, className = "", primary = true, href = CHECKOUT_URL, onClick }: { children: React.ReactNode, className?: string, primary?: boolean, href?: string, onClick?: (e: React.MouseEvent) => void }) => (
  <motion.a
    href={onClick ? undefined : href}
    target={onClick ? undefined : "_blank"}
    rel={onClick ? undefined : "noopener noreferrer"}
    animate={{
      scale: [1, 1.03, 1],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={(e) => {
      if (onClick) {
        e.preventDefault();
        onClick(e);
      }
    }}
    className={`inline-block text-center px-6 md:px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all shadow-lg cursor-pointer whitespace-nowrap ${
      primary 
        ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200" 
        : "bg-white text-emerald-600 border-2 border-emerald-600 hover:bg-emerald-50"
    } ${className}`}
  >
    {children}
  </motion.a>
);

const SectionTitle = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-6 md:mb-8">
    <h2 className={`text-2xl md:text-3xl font-bold mb-4 uppercase tracking-wider ${light ? 'text-white' : 'text-slate-900'}`}>
      {children}
    </h2>
    {subtitle && <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-emerald-50' : 'text-slate-600'}`}>{subtitle}</p>}
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full justify-between items-center text-left font-semibold text-slate-800 hover:text-emerald-600 transition-colors uppercase tracking-wide text-sm"
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-slate-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const scrollToOffer = () => {
    document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-emerald-100 selection:text-emerald-900">
      {/* Hero Section */}
      <header className="relative bg-soft-beige pt-8 pb-12 md:pt-12 md:pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-center gap-2 mb-8">
                <span className="bg-amber-100 text-amber-700 px-5 py-2.5 rounded-lg text-base font-extrabold uppercase tracking-widest animate-pulse shadow-sm">
                  ⚡ Oferta especial disponível por tempo limitado
                </span>
              </div>
              <div className="flex flex-col items-center mb-8">
                <span className="text-[#1A365D] font-black text-4xl md:text-6xl tracking-tighter leading-[0.8]">
                  Método
                </span>
                <span className="text-[#1A365D] font-black text-5xl md:text-7xl tracking-tighter leading-[0.8] uppercase">
                  15M
                </span>
                <div className="mt-4 text-emerald-600 font-bold text-lg md:text-xl tracking-tight text-center max-w-lg">
                  Organize sua casa em apenas 15 minutos por dia
                </div>
              </div>
              <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                Chega de perder o fim de semana <span className="text-slate-900 font-bold">limpando</span>. Organize sua casa com apenas <span className="text-emerald-600 font-bold">alguns minutos</span> por dia.
              </p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-6 flex justify-center"
              >
                <img 
                  src="https://i.im.ge/2026/03/08/egr5GS.ChatGPT-Image-7-de-mar-de-2026-15-48-44-removebg-preview.png" 
                  alt="Método 15M eBook" 
                  className="max-w-full h-auto drop-shadow-[0_20px_50px_rgba(16,185,129,0.2)] md:max-w-3xl scale-105"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <div className="flex flex-col items-center justify-center gap-6">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button onClick={() => document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' })}>
                    QUERO COMEÇAR AGORA
                  </Button>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                    Garantia de 7 dias
                  </div>
                </div>
                <p className="text-slate-500 text-sm italic font-medium">
                  Comece hoje a criar uma casa mais organizada, leve e funcional.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Problem Section */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16 max-w-3xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 uppercase tracking-tight">
              Você sente que a casa está sempre <span className="text-emerald-600">ganhando</span> de você?
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6 text-lg text-slate-600">
                <p>
                  A sensação de que o trabalho doméstico nunca termina gera um cansaço mental constante. Você se sente culpada por não dar conta, mas a verdade é que <strong>o problema não é preguiça, é falta de método.</strong>
                </p>
                <ul className="space-y-4 mt-8">
                  {[
                    "Cansaço extremo após o trabalho",
                    "Finais de semana perdidos em faxinas pesadas",
                    "Estresse visual com objetos fora do lugar",
                    "Sensação de sobrecarga constante"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="w-2 h-2 bg-red-400 rounded-full shrink-0" />
                      <span className="font-medium text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-emerald-50 p-8 rounded-3xl border-l-8 border-emerald-500 mb-10 shadow-sm">
                <p className="text-xl text-emerald-900 leading-relaxed font-medium">
                  "A rotina é corrida, o trabalho é cansativo e, quando você finalmente chega em casa, a última coisa que quer é encarar a bagunça acumulada."
                </p>
              </div>
              
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" 
                  alt="Casa desorganizada vs organizada" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs">
                <p className="text-slate-800 font-semibold italic">
                  "A sensação era de que a casa me consumia energia todos os dias, em vez de ser um lugar de descanso."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-10 md:py-16 bg-soft-green">
        <div className="container mx-auto px-6">
          <SectionTitle 
            subtitle="O Método 15M foi desenhado para quem não tem tempo, mas não abre mão de viver em um ambiente leve e organizado."
          >
            Apresentando o <span className="text-emerald-600">Método 15M</span>
          </SectionTitle>
          
          <div className="grid md:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
            {[
              { icon: Clock, title: "Sessões de 15 min", desc: "Foco total em períodos curtos que não pesam na sua rotina." },
              { icon: LayoutDashboard, title: "Zonas Estratégicas", desc: "Organização dividida por áreas para evitar a sensação de caos." },
              { icon: Zap, title: "Micro Hábitos", desc: "Pequenas ações diárias que evitam o acúmulo de grandes bagunças." },
              { icon: Sparkles, title: "Resultados Reais", desc: "Uma casa que se mantém em ordem sem esforço hercúleo." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-50 hover:shadow-md transition-shadow text-center"
              >
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <item.icon className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-base font-bold mb-2 text-slate-900 leading-tight uppercase tracking-wide min-h-[2.5rem] flex items-center justify-center">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What you will learn */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <SectionTitle>O que você vai <span className="text-emerald-600">aprender</span> no eBook</SectionTitle>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Como organizar sua casa em apenas 15 minutos por dia",
                "O plano simples de organização em 7 dias",
                "Técnicas práticas para organizar cada ambiente da casa de forma rápida.",
                "Estratégias para parar de acumular coisas desnecessárias.",
                "Checklist semanal para manter a rotina organizada",
                "Como reduzir o estresse causado pela bagunça no dia a dia."
              ].map((benefit, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                  <span className="text-slate-700 font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Benefits */}
      <section className="py-10 md:py-16 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <SectionTitle light subtitle="A organização externa reflete na sua paz interna.">
            Imagine a sua <span className="text-emerald-400">nova rotina</span>...
          </SectionTitle>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              { icon: Heart, title: "Menos Estresse", desc: "Chegar em casa e encontrar um ambiente calmo e acolhedor, sem o peso visual da bagunça." },
              { icon: Home, title: "Leveza no Lar", desc: "Transformar sua casa em um verdadeiro refúgio, onde cada objeto tem seu lugar." },
              { icon: Clock, title: "Mais Tempo Livre", desc: "Finais de semana dedicados ao que realmente importa: você e sua família." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                  <item.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white uppercase tracking-wide">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 md:py-16 bg-soft-blue">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle="Pessoas reais que transformaram suas casas com o Método 15M.">
            O que dizem nossos <span className="text-emerald-600">alunos</span>
          </SectionTitle>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {[
              { 
                name: "Mariana Silva", 
                role: "Mãe e Advogada", 
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
                text: "Eu achava impossível manter a casa em ordem trabalhando fora. O Método 15M me ensinou que a constância vale mais que a intensidade. Mudou minha vida!" 
              },
              { 
                name: "Ricardo Oliveira", 
                role: "Designer", 
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
                text: "Moro em um apartamento pequeno e a bagunça acumulava rápido. Com 15 minutos por dia, agora meu espaço está sempre pronto para receber visitas." 
              },
              { 
                name: "Ana Paula Costa", 
                role: "Professora", 
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200",
                text: "O checklist semanal é maravilhoso. Não perco mais meus sábados limpando tudo. Agora eu realmente descanso no final de semana." 
              }
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50 flex flex-col items-center text-center"
              >
                <div className="mb-6 relative">
                  <div className="w-20 h-20 rounded-full border-4 border-emerald-500 overflow-hidden shadow-md">
                    <img 
                      src={t.image} 
                      alt={t.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="flex gap-1 mb-4 justify-center">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-slate-600 italic mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section id="offer" className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-soft-beige rounded-[3rem] p-8 md:p-16 text-center border-2 border-emerald-100 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4 text-slate-900 uppercase tracking-tight">Comece sua <span className="text-emerald-600">transformação</span> hoje</h2>
              <p className="text-lg text-slate-600 mb-4">
                Um investimento pequeno para um benefício que você sentirá todos os dias ao abrir a porta de casa.
              </p>
              
              <div className="mb-6 flex flex-col items-center">
                <p className="text-slate-400 line-through text-lg mb-1">De R$ 99,90</p>
                <div className="flex flex-col items-center">
                  <span className="text-emerald-600 text-sm font-bold uppercase tracking-widest">Por apenas</span>
                  <span className="text-4xl md:text-5xl font-black text-slate-900">R$ 27,90</span>
                </div>
                <p className="text-emerald-600 font-bold mt-2">Pagamento único. Acesso imediato.</p>
              </div>

              <Button className="w-full sm:w-auto mb-4">
                QUERO COMEÇAR AGORA
              </Button>

              <div className="flex justify-center mb-6 relative">
                <img 
                  src="https://i.im.ge/2026/03/08/egr5GS.ChatGPT-Image-7-de-mar-de-2026-15-48-44-removebg-preview.png" 
                  alt="Ebook Mockup" 
                  className="max-w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] relative z-10 md:max-w-3xl scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 w-2/3 h-8 bg-black/5 blur-3xl rounded-[100%] translate-y-4"></div>
              </div>
              
              <div className="flex flex-wrap justify-center gap-6 text-slate-500 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Acesso Vitalício
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Download Imediato
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Pagamento Seguro
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-10 md:py-16 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10 bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-52 h-52 shrink-0 flex items-center justify-center"
            >
              <img 
                src="https://i.im.ge/2026/03/08/egrhXa.10002431-removebg-preview.png" 
                alt="Selo de Garantia 7 Dias" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-3 text-slate-900 uppercase tracking-tight"><span className="text-emerald-600">Risco Zero</span>: Garantia Incondicional de 7 Dias</h3>
              <p className="text-slate-600 leading-relaxed">
                Eu confio tanto no Método 15M que ofereço uma garantia total. Se em até 7 dias você sentir que o conteúdo não é para você, basta enviar um e-mail e eu devolvo 100% do seu dinheiro. Sem perguntas, sem burocracia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <SectionTitle>Perguntas <span className="text-emerald-600">Frequentes</span></SectionTitle>
            <div className="space-y-2">
              <FAQItem 
                question="Preciso ter muito tempo para aplicar o método?" 
                answer="De forma alguma! O método foi criado justamente para quem tem pouco tempo. Cada sessão de organização dura apenas 15 minutos, o que é fácil de encaixar em qualquer rotina."
              />
              <FAQItem 
                question="O eBook funciona para apartamentos pequenos?" 
                answer="Sim! O método é baseado em princípios de organização que funcionam em qualquer tipo de moradia, desde quitinetes até casas grandes."
              />
              <FAQItem 
                question="Em quanto tempo começo a ver resultados?" 
                answer="Você sentirá a diferença logo no primeiro dia de aplicação. Ao final da primeira semana (7 dias), o impacto visual e a sensação de ordem serão nítidos."
              />
              <FAQItem 
                question="Como recebo o eBook após a compra?" 
                answer="O envio é automático e imediato. Assim que o pagamento for confirmado, você receberá um link de download no seu e-mail."
              />
              <FAQItem 
                question="O acesso é vitalício?" 
                answer="Sim! Uma vez adquirido, o eBook é seu para sempre. Você pode baixar e consultar quantas vezes quiser."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-10 md:py-16 bg-emerald-600 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white rounded-full" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-2xl md:text-4xl font-bold mb-6 uppercase tracking-tight">Sua casa organizada não precisa ser um <span className="text-white">sonho distante</span>.</h2>
          <p className="text-xl text-emerald-50 mb-10 max-w-2xl mx-auto">
            O segredo não é a intensidade da faxina, mas a inteligência do método. Junte-se a centenas de pessoas que já simplificaram suas rotinas.
          </p>
          <Button primary={false} className="bg-white text-emerald-600 hover:bg-emerald-50 shadow-emerald-800/20 border-none">
            QUERO COMEÇAR AGORA
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-12 bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="flex flex-col items-center md:items-start mb-4">
                <span className="text-white font-black text-2xl tracking-tighter leading-none">
                  Método
                </span>
                <span className="text-emerald-500 font-black text-3xl tracking-tighter leading-none -mt-1 uppercase">
                  15M
                </span>
              </div>
              <p>© 2026 Todos os direitos reservados.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <span>Produto Digital</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-500" />
                <span>Entrega Imediata</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Garantia de 7 Dias</span>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs opacity-50">
            <p>Este produto não garante resultados milagrosos. A organização depende da aplicação consistente do método apresentado.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
