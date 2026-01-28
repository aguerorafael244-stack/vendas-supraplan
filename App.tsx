
import React from 'react';
import Logo from './components/Logo';
import TrainingCard from './components/TrainingCard';
import { TrainingStyle } from './types';

const App: React.FC = () => {
  const CHECKOUT_URL = "https://pay.cakto.com.br/ey5ni33_745125";

  const trainingStyles: TrainingStyle[] = [
    {
      id: 'tradicional',
      title: 'Tradicional',
      subtitle: 'Hipertrofia Clássica',
      icon: (
        <svg className="w-8 h-8 text-gray-400 group-hover:text-[#D9FF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      id: 'low-volume',
      title: 'Low Volume',
      subtitle: 'Alta Intensidade / HIT',
      icon: (
        <svg className="w-8 h-8 text-gray-400 group-hover:text-[#D9FF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 'ppl',
      title: 'PPL',
      subtitle: 'Push, Pull, Legs',
      icon: (
        <svg className="w-8 h-8 text-gray-400 group-hover:text-[#D9FF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      id: 'full-body',
      title: 'Full Body',
      subtitle: 'Corpo Todo',
      icon: (
        <svg className="w-8 h-8 text-gray-400 group-hover:text-[#D9FF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#D9FF00] selection:text-black">
      {/* Navigation - Only Logo remains */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-center md:justify-start items-center">
          <Logo />
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D9FF00]/10 rounded-full blur-[120px]"></div>
             <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D9FF00]/5 rounded-full blur-[100px]"></div>
          </div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-[#D9FF00] rounded-full animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-gray-400">Novo lançamento 2024</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-8 uppercase">
              DOMINE SEUS <br /> 
              <span className="text-[#D9FF00]">LIMITES</span> AGORA.
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              A planilha definitiva para quem busca performance. Estilos de treino profissionais, histórico inteligente e o cálculo de carga que você precisava.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#D9FF00] text-black px-12 py-5 rounded-2xl font-black uppercase text-xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(217,255,0,0.3)]"
              >
                Garantir Vitalício - R$ 27,90
              </a>
              <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                Pagamento Único
              </p>
            </div>
          </div>
        </section>

        {/* Matrix Section */}
        <section id="matrix" className="py-24 px-6 bg-[#050505]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div className="grid grid-cols-2 gap-1">
                <div className="w-2 h-2 bg-[#D9FF00]"></div>
                <div className="w-2 h-2 bg-gray-700"></div>
                <div className="w-2 h-2 bg-gray-700"></div>
                <div className="w-2 h-2 bg-gray-700"></div>
              </div>
              <h2 className="text-gray-400 text-sm font-bold tracking-[0.3em] uppercase">
                Matriz de Treinamento
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trainingStyles.map((style) => (
                <TrainingCard key={style.id} style={style} />
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-tight uppercase">
                PRECISÃO <span className="text-[#D9FF00]">MATEMÁTICA</span> <br /> NOS SEUS RESULTADOS.
              </h2>
              
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="bg-[#D9FF00] w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 00-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">Cálculo de Carga Inteligente</h4>
                    <p className="text-gray-400 leading-relaxed">Chega de chutar pesos. O SUPRAPLAN calcula automaticamente sua carga ideal baseada na sua carga máxima (1RM) para cada repetição pretendida.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                    <svg className="w-6 h-6 text-[#D9FF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">Histórico de Performance (Logs)</h4>
                    <p className="text-gray-400 leading-relaxed">Acompanhe sua evolução constante. Registre cada sessão e veja sua progressão de carga de forma visual e intuitiva.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                    <svg className="w-6 h-6 text-[#D9FF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">Mapeamento de Treino</h4>
                    <p className="text-gray-400 leading-relaxed">Interface "Iniciar Novo Mapeamento" inspirada em consoles de alta performance. Simplicidade e foco no que importa: o ferro.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-[#0A0A0A] rounded-[40px] border border-white/10 p-2 overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="bg-[#111] rounded-[32px] p-10 flex flex-col items-center">
                   <div className="w-full flex justify-between items-center mb-12">
                     <div className="bg-white/5 p-3 rounded-full">
                       <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                       </svg>
                     </div>
                     <h3 className="text-2xl font-black tracking-widest uppercase">Tradicional</h3>
                     <div className="flex flex-col items-center">
                       <svg className="w-6 h-6 text-gray-500 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                       </svg>
                       <span className="text-[8px] font-black uppercase text-gray-600 tracking-tighter">Logs</span>
                     </div>
                   </div>

                   <div className="w-full aspect-[2/1] bg-[#D9FF00]/10 border-2 border-dashed border-[#D9FF00]/40 rounded-[30px] flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-[#D9FF00]/20 transition-all">
                      <div className="w-16 h-16 bg-[#D9FF00] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(217,255,0,0.4)]">
                        <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                      <span className="text-[#D9FF00] font-black uppercase tracking-widest text-lg">Iniciar Novo Mapeamento</span>
                   </div>

                   <div className="w-full mt-12 opacity-50">
                     <div className="flex items-center gap-2 mb-4">
                       <div className="w-2 h-2 bg-[#D9FF00] rounded-full"></div>
                       <span className="text-[10px] font-black tracking-widest text-gray-400 uppercase">Planilhas Registradas</span>
                     </div>
                     <div className="text-center py-8 text-gray-600 font-bold uppercase text-xs tracking-[0.2em]">
                       Nenhuma unidade ativa no console
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 px-6 bg-gradient-to-b from-black to-[#111]">
          <div className="max-w-4xl mx-auto text-center">
             <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-12 uppercase leading-none">
               INVISTA UMA VEZ. <br /> <span className="text-[#D9FF00]">TREINE PARA SEMPRE.</span>
             </h2>

             <div className="card-gradient rounded-[40px] p-12 relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#D9FF00]/10 rounded-full blur-3xl group-hover:bg-[#D9FF00]/20 transition-colors"></div>
                
                <div className="flex flex-col items-center">
                  <span className="bg-[#D9FF00] text-black px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-6">Oferta Vitalícia</span>
                  
                  <div className="flex items-start justify-center mb-6">
                    <span className="text-2xl font-bold mt-2 text-gray-400 uppercase">R$</span>
                    <span className="text-9xl font-black tracking-tighter leading-none">27</span>
                    <div className="flex flex-col items-start ml-2 mt-4">
                      <span className="text-4xl font-black">,90</span>
                      <span className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-2">Único</span>
                    </div>
                  </div>

                  <ul className="text-left space-y-4 mb-10 text-gray-300 font-bold max-w-md mx-auto">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#D9FF00] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      Acesso vitalício ao ecossistema SUPRAPLAN
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#D9FF00] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      Link de acesso enviado imediatamente para o seu e-mail.
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#D9FF00] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      Todos os 4 estilos de treino inclusos
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#D9FF00] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      Calculadora de Carga progressiva ilimitada
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#D9FF00] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      Histórico de Logs para sempre
                    </li>
                  </ul>

                  <a 
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block text-center bg-[#D9FF00] text-black py-6 rounded-2xl text-2xl font-black uppercase tracking-tighter hover:scale-[1.02] transition-transform shadow-[0_20px_40px_rgba(217,255,0,0.2)]"
                  >
                    Quero Garantir Meu Acesso
                  </a>
                  
                  <div className="flex gap-4 mt-8 opacity-40">
                    <img src="https://picsum.photos/40/25" alt="Mastercard" className="grayscale invert" />
                    <img src="https://picsum.photos/40/25" alt="Visa" className="grayscale invert" />
                    <img src="https://picsum.photos/40/25" alt="Pix" className="grayscale invert" />
                  </div>
                </div>
             </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
