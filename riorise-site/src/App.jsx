import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Gamepad2, Users, Shield, Clock, Zap, Star, Github, Twitter } from 'lucide-react'
import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Gamepad2 className="h-8 w-8 text-primary neon-glow" />
              <span className="text-2xl font-bold neon-text">Riorise</span>
              <Badge variant="secondary" className="ml-2">Servidor 13</Badge>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#home" className="hover:text-primary transition-colors">Início</a>
              <a href="#rules" className="hover:text-primary transition-colors">Regras</a>
              <a href="#about" className="hover:text-primary transition-colors">Sobre</a>
              <Button className="neon-glow">
                <Zap className="h-4 w-4 mr-2" />
                Conectar
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center hero-gradient">
        <div className="container mx-auto px-4">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="floating-animation">
              <h1 className="text-6xl md:text-8xl font-bold mb-6 neon-text">
                RIORISE
              </h1>
              <div className="text-2xl md:text-3xl mb-4 text-muted-foreground">
                Servidor 13
              </div>
            </div>
            
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-muted-foreground">
              Bem-vindo ao servidor mais épico do Rio! Prepare-se para uma experiência única 
              com regras justas e diversão garantida.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="neon-glow text-lg px-8 py-4">
                <Users className="h-5 w-5 mr-2" />
                Entrar no Servidor
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                <Shield className="h-5 w-5 mr-2" />
                Ver Regras
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="gaming-gradient border-primary/20 card-hover">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-muted-foreground">Jogadores Ativos</div>
                </CardContent>
              </Card>
              
              <Card className="gaming-gradient border-primary/20 card-hover">
                <CardContent className="p-6 text-center">
                  <Clock className="h-12 w-12 text-accent mx-auto mb-4" />
                  <div className="text-3xl font-bold text-accent">24/7</div>
                  <div className="text-muted-foreground">Online</div>
                </CardContent>
              </Card>
              
              <Card className="gaming-gradient border-primary/20 card-hover">
                <CardContent className="p-6 text-center">
                  <Star className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-yellow-400">5.0</div>
                  <div className="text-muted-foreground">Avaliação</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Rules Section */}
      <section id="rules" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
              Regras Famílias aplicações servidor 13
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Regras essenciais para manter a ordem e diversão no servidor
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="gaming-gradient border-primary/30 neon-glow mb-8">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Shield className="h-6 w-6 text-primary mr-3" />
                  Regra Principal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-primary/10 border border-primary/30 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Badge className="bg-primary text-primary-foreground mr-3">ZZ</Badge>
                    <span className="text-xl font-semibold">Zique Zaque pra não pegar balas</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>Prisão: 40 minutos</span>
                  </div>
                  <p className="mt-4 text-muted-foreground">
                    Esta é uma regra fundamental do servidor. Mantenha-se em movimento 
                    estratégico para evitar conflitos desnecessários.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Regras Adicionais */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="gaming-gradient border-border card-hover">
                <CardHeader>
                  <CardTitle className="text-lg">Respeito Mútuo</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Trate todos os jogadores com respeito e cordialidade.
                  </p>
                </CardContent>
              </Card>

              <Card className="gaming-gradient border-border card-hover">
                <CardHeader>
                  <CardTitle className="text-lg">Fair Play</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Jogue limpo, sem trapaças ou exploits.
                  </p>
                </CardContent>
              </Card>

              <Card className="gaming-gradient border-border card-hover">
                <CardHeader>
                  <CardTitle className="text-lg">Comunicação</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use o chat de forma responsável e construtiva.
                  </p>
                </CardContent>
              </Card>

              <Card className="gaming-gradient border-border card-hover">
                <CardHeader>
                  <CardTitle className="text-lg">Diversão</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    O objetivo principal é se divertir junto com a comunidade.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 neon-text">
              Sobre o Servidor
            </h2>
            
            <Card className="gaming-gradient border-primary/20 neon-glow mb-12">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">S</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">Criado por Shade</h3>
                <p className="text-lg text-muted-foreground mb-6">
                  O Riorise Servidor 13 foi criado com paixão e dedicação para proporcionar 
                  a melhor experiência de jogo possível. Nossa comunidade é baseada em 
                  respeito, diversão e fair play.
                </p>
                <div className="flex justify-center space-x-4">
                  <Button variant="outline" size="sm">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </Button>
                  <Button variant="outline" size="sm">
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">2024</div>
                <div className="text-muted-foreground">Ano de Criação</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">13</div>
                <div className="text-muted-foreground">Número do Servidor</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">∞</div>
                <div className="text-muted-foreground">Diversão Garantida</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Gamepad2 className="h-8 w-8 text-primary mr-2" />
              <span className="text-2xl font-bold">Riorise Servidor 13</span>
            </div>
            <p className="text-muted-foreground mb-6">
              Criado com ❤️ por Shade para a comunidade gamer
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <a href="#home" className="text-muted-foreground hover:text-primary transition-colors">
                Início
              </a>
              <a href="#rules" className="text-muted-foreground hover:text-primary transition-colors">
                Regras
              </a>
              <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                Sobre
              </a>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2024 Riorise Servidor 13. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

