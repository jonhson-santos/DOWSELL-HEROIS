import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Clock, 
  Shield, 
  Zap, 
  Target, 
  Flame,
  AlertTriangle,
  Crown,
  Star,
  ArrowRight,
  Lock,
  TrendingUp,
  Award,
  Heart,
  Trophy,
  ChevronRight,
  X,
  Rocket,
  Brain,
  Users
} from 'lucide-react';

function App() {
  const [timeLeft, setTimeLeft] = useState(897); // 15 minutos
  const [progress, setProgress] = useState(100);
  const [showUrgency, setShowUrgency] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
      
      setProgress((prev) => {
        if (prev <= 10) {
          setShowUrgency(true);
          return Math.max(0, prev - 0.2);
        }
        return prev - 0.18;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Top Confirmation Bar */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-700 py-4 px-4 border-b border-gray-600">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-3">
          <CheckCircle className="w-6 h-6 text-green-400" />
          <p className="text-white font-bold text-lg">
            ✔ O acesso ao que você comprou já está no seu e-mail.
          </p>
        </div>
        <div className="text-center mt-2">
          <p className="text-red-400 font-bold text-xl">
            Mas antes de sair daqui... preciso ser direto com você.
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-black to-gray-900 py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_0%,transparent_70%)]"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            <span className="text-white">Você disse</span>
            <span className="text-red-500"> NÃO</span>
            <span className="text-white"> para a</span><br />
            <span className="text-yellow-500">transformação completa...</span><br />
            <span className="text-red-400">Mas vai mesmo sair sem nada?</span>
          </h1>
          
          <div className="bg-gray-800/90 border-2 border-red-500 rounded-2xl p-8 max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-6">
              Pais inteligentes sabem que negar valor é rasgar dinheiro.
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              Por isso, estou abrindo <span className="text-red-400 font-bold">UMA ÚLTIMA PORTA</span> para você.
            </p>
          </div>
        </div>
      </div>

      {/* Pain Section */}
      <div className="bg-gray-900 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-red-900/30 border-2 border-red-500 rounded-2xl p-8 mb-8">
            <h3 className="text-3xl font-black text-white mb-6 text-center">
              A VERDADE DOLOROSA:
            </h3>
            
            <div className="text-xl text-gray-200 leading-relaxed space-y-6">
              <p>
                Você recusou a versão avançada. <span className="text-yellow-400 font-bold">Beleza.</span>
              </p>
              
              <p>
                Mas imagine como seu filho vai estar daqui a 3 meses... 
                <span className="text-red-400 font-bold"> ainda enrolando para arrumar a cama</span>, 
                ainda empurrando com a barriga, 
                <span className="text-red-400 font-bold"> ainda precisando de você em cada detalhe.</span>
              </p>
              
              <div className="bg-black/50 p-6 rounded-xl border border-red-400">
                <p className="text-2xl font-bold text-center">
                  Agora pensa: <span className="text-yellow-400">tudo isso poderia estar resolvido</span> com um atalho simples.
                </p>
                <p className="text-xl text-red-400 font-bold text-center mt-4">
                  E você vai deixar essa chance escapar... <span className="text-white">de novo?</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Downsell Offer */}
      <div className="bg-black py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/10 via-transparent to-red-600/10"></div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-yellow-600/20 border border-yellow-500 px-6 py-3 rounded-full mb-6">
              <Crown className="w-6 h-6 text-yellow-400" />
              <span className="text-yellow-400 font-bold text-lg">ÚLTIMA CHANCE - PACOTE ENXUTO</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="text-white">Hoje, você pode garantir o</span><br />
              <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">
                PACOTE ESSENCIAL
              </span><br />
              <span className="text-green-400">AUTONOMIA EXPRESS</span>
            </h2>
            
            <div className="bg-gradient-to-r from-red-600 to-yellow-600 p-1 rounded-2xl max-w-2xl mx-auto">
              <div className="bg-black rounded-2xl p-6">
                <p className="text-3xl font-black text-white mb-4">
                  Por apenas <span className="text-green-400">R$27 adicionais</span>, você leva:
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/80 border-2 border-yellow-500 rounded-2xl p-8 mb-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Rocket className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-yellow-400 mb-2">
                      O guia prático com os 5 hábitos mais rápidos
                    </h4>
                    <p className="text-gray-300">
                      de autonomia para seu filho. Direto ao ponto, sem enrolação.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-red-400 mb-2">
                      Exercícios de rotina que funcionam
                    </h4>
                    <p className="text-gray-300">
                      mesmo com crianças resistentes. Testado e aprovado.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-green-400 mb-2">
                      Técnicas de reforço positivo
                    </h4>
                    <p className="text-gray-300">
                      para cortar brigas e discussões. Paz na sua casa.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-purple-400 mb-2">
                      Plano simplificado
                    </h4>
                    <p className="text-gray-300">
                      que já coloca seu filho no caminho certo em dias.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-red-900/50 border border-red-500 rounded-xl">
              <div className="text-center">
                <p className="text-xl font-bold text-white mb-2">
                  👉 Não é a versão completa.
                </p>
                <p className="text-2xl font-bold text-yellow-400">
                  👉 Mas é o suficiente para não deixar seu filho no atraso.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mb-8">
            <button className="w-full max-w-4xl bg-gradient-to-r from-green-500 to-green-400 text-black font-black text-2xl md:text-4xl py-8 px-8 rounded-xl hover:from-green-400 hover:to-green-300 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-green-500/50 mb-6">
              <div className="flex items-center justify-center gap-4">
                <Flame className="w-10 h-10" />
                <span>SIM! EU QUERO PELO MENOS A VERSÃO ENXUTA</span>
                <ArrowRight className="w-10 h-10" />
              </div>
            </button>
            
            <div className="flex items-center justify-center gap-6 text-sm text-gray-400 mb-6">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Pagamento seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>Acesso imediato</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>7 dias de garantia</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scarcity Section */}
      <div className="bg-red-900 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-4xl font-black text-white mb-6">
              ⚠️ ESSA É A ÚLTIMA VEZ QUE VOCÊ VERÁ ISSO
            </h3>
            <p className="text-2xl text-red-200 mb-6">
              Se fechar essa página, <span className="font-bold text-white">acabou. Nunca mais.</span>
            </p>
          </div>
          
          <div className="bg-black/50 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white font-bold text-xl">Tempo restante:</span>
              <div className="bg-red-600 px-8 py-4 rounded-lg font-mono text-4xl font-bold">
                {formatTime(timeLeft)}
              </div>
            </div>
            
            <div className="w-full bg-gray-800 rounded-full h-6 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  showUrgency ? 'bg-red-500 animate-pulse' : 'bg-gradient-to-r from-red-500 to-yellow-500'
                }`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            {showUrgency && (
              <div className="mt-6 text-center">
                <span className="bg-red-600 text-white px-8 py-4 rounded-full text-2xl font-bold animate-pulse">
                  🚨 ÚLTIMOS MINUTOS!
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Guarantee */}
      <div className="bg-gray-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-black border-2 border-yellow-500 rounded-2xl p-8">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-10 h-10 text-black" />
              </div>
            </div>
            
            <h3 className="text-3xl font-black text-white mb-6">GARANTIA SIMPLES</h3>
            
            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              E se você achar que nem a versão enxuta vale a pena, 
              <span className="text-yellow-400 font-bold"> peça reembolso em até 7 dias</span>. 
              Simples assim. <span className="text-green-400 font-bold">Zero risco.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-black py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <button className="w-full max-w-4xl bg-gradient-to-r from-green-500 to-green-400 text-black font-black text-2xl md:text-3xl py-8 px-8 rounded-xl hover:from-green-400 hover:to-green-300 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-green-500/50 mb-8">
            <div className="flex items-center justify-center gap-4">
              <Trophy className="w-8 h-8" />
              <span>GARANTIR MINHA VERSÃO ENXUTA AGORA - R$27</span>
              <Trophy className="w-8 h-8" />
            </div>
          </button>
          
          <div className="mt-8">
            <button className="text-gray-500 text-sm hover:text-gray-400 transition-colors border border-gray-700 px-6 py-3 rounded-lg">
              Não, obrigado. Prefiro deixar meu filho aprender do jeito mais lento e difícil.
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 py-8 px-4 border-t border-gray-700">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © 2024 - Autonomia Infantil | Pagamento seguro | Suporte especializado
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;