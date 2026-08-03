import GithubProjects from './GithubProjects';
import ThemeToggle from './ThemeToggle';
import TechMarquee from './TechMarquee';
import { useState } from 'react';
import Logo from './Logo';
import FAQ from './FAQ';
import AnimatedNumber from './AnimatedNumber';
import {
  Globe,
  Smartphone,
  Palette,
  Sparkles,
  MessageSquare,
  Lightbulb,
  Code2,
  Rocket,
  Menu,
  X,
} from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import { useScrollReveal } from './useScrollReveal';
export default function App() {
  useScrollReveal();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const services = [
    {
      icon: Globe,
      title: 'Sites Profissionais',
      description:
        'Landing pages, sites institucionais e páginas de vendas com visual moderno, performance e foco em conversão.',
    },
    {
      icon: Smartphone,
      title: 'Aplicativos Web',
      description:
        'Sistemas e plataformas sob medida para automatizar processos, organizar operações e escalar seu negócio.',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description:
        'Interfaces bonitas, intuitivas e estratégicas para melhorar a experiência do usuário e fortalecer sua marca.',
    },
    {
      icon: Sparkles,
      title: 'Soluções Personalizadas',
      description:
        'Projetos digitais feitos de acordo com a necessidade real do cliente, sem fórmula pronta e sem gambiarra.',
    },
  ];

  const highlights = [
    'Design moderno e profissional',
    'Sites rápidos e responsivos',
    'Código limpo e escalável',
    'Foco em resultado e presença digital',
  ];

  const steps = [
    {
      icon: MessageSquare,
      number: '01',
      title: 'Briefing',
      text: 'Entendemos seu negócio, objetivo e o que a solução precisa entregar.',
    },
    {
      icon: Lightbulb,
      number: '02',
      title: 'Estratégia',
      text: 'Definimos estrutura, experiência do usuário e direção visual do projeto.',
    },
    {
      icon: Code2,
      number: '03',
      title: 'Desenvolvimento',
      text: 'Transformamos a ideia em um produto bonito, funcional e performático.',
    },
    {
      icon: Rocket,
      number: '04',
      title: 'Entrega',
      text: 'Publicamos, refinamos os detalhes e deixamos tudo pronto para uso.',
    },
  ];

  <section className="section section-alt reveal" id="projects">
    <div className="container">
      <div className="section-head">
        <span className="tag">Projetos</span>
        <h2>Meu trabalho em código aberto</h2>
        <p>
          Projetos reais desenvolvidos por mim, direto do GitHub. Alguns são
          protótipos, outros estão no ar — mas todos mostram minha forma de
          trabalhar.
        </p>
      </div>

      <GithubProjects username="Guarizin" />
    </div>
  </section>;
  return (
    <div className="app">
      <header className="header">
        <div className="container nav">
          <a href="#home" className="logo" onClick={closeMenu}>
            <Logo size={38} />
            <span>KorvTech</span>
          </a>

          <button
            className={`menu-toggle ${menuOpen ? 'menu-toggle-open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
            <a href="#services" onClick={closeMenu}>
              Serviços
            </a>
            <a href="#about" onClick={closeMenu}>
              Sobre
            </a>
            <a href="#process" onClick={closeMenu}>
              Processo
            </a>
            <a href="#projects" onClick={closeMenu}>
              Projetos
            </a>
            <a href="#faq" onClick={closeMenu}>
              FAQ
            </a>
            <a href="#contact" className="btn btn-small" onClick={closeMenu}>
              Falar comigo
            </a>
            <ThemeToggle />
          </nav>

          {menuOpen && <div className="menu-overlay" onClick={closeMenu} />}
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="tag">Soluções digitais com estratégia</span>
              <h1>
                Sites, apps e experiências digitais para destacar a sua marca.
              </h1>
              <p>
                A <strong>KorvTech</strong> cria soluções modernas para empresas
                que querem presença digital profissional, visual forte e
                tecnologia que realmente ajuda o negócio a crescer.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn">
                  Solicitar orçamento
                </a>
                <a href="#services" className="btn btn-secondary">
                  Ver serviços
                </a>
              </div>
              <div className="hero-metrics">
                <div className="metric">
                  <strong>100%</strong>
                  <span>Projetos personalizados</span>
                </div>
                <div className="metric">
                  <strong>Design</strong>
                  <span>Moderno e responsivo</span>
                </div>
                <div className="metric">
                  <strong>Foco</strong>
                  <span>Resultado e performance</span>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="window">
                <div className="window-top">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="window-body">
                  <div className="code-line w-90"></div>
                  <div className="code-line w-70"></div>
                  <div className="code-line w-80"></div>
                  <div className="code-line w-50"></div>
                  <div className="card-mini">
                    <h4>KorvTech</h4>
                    <p>Transformando ideias em soluções digitais</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="stats-section reveal">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <strong>
                  <AnimatedNumber value={100} suffix="%" />
                </strong>
                <span>Dedicação em cada projeto</span>
              </div>
              <div className="stat-item">
                <strong>
                  <AnimatedNumber value={24} suffix="h" />
                </strong>
                <span>Resposta rápida no atendimento</span>
              </div>
              <div className="stat-item">
                <strong>
                  <AnimatedNumber value={10} suffix="+" />
                </strong>
                <span>Tecnologias dominadas</span>
              </div>
              <div className="stat-item">
                <strong>
                  <AnimatedNumber value={365} suffix="" />
                </strong>
                <span>Dias por ano criando soluções</span>
              </div>
            </div>
          </div>
        </section>
        <section className="stats-section reveal">
          <div className="container">
            <div className="stats-grid">{}</div>
          </div>
        </section>
        <section className="tech-section">
          <div className="container">
            <p className="tech-label">Tecnologias que uso no dia a dia</p>
          </div>
          <TechMarquee />
        </section>
        <section className="section reveal" id="services">
          <div className="container">
            <div className="section-head">
              <span className="tag">Serviços</span>
              <h2>O que a KorvTech pode construir para você</h2>
              <p>
                Soluções pensadas para fortalecer marcas, melhorar processos e
                gerar presença digital de verdade.
              </p>
            </div>
            <div className="grid cards-4">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="card" key={service.title}>
                    <div className="card-icon">
                      <Icon size={26} strokeWidth={2} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section section-alt reveal" id="about">
          <div className="container about-grid">
            <div>
              <span className="tag">Sobre a KorvTech</span>
              <h2>Tecnologia com identidade, estratégia e capricho.</h2>
              <p className="muted">
                A KorvTech nasce com a proposta de criar produtos digitais que
                não sejam apenas bonitos, mas que também façam sentido para o
                negócio.
              </p>
              <p className="muted">
                Seja para lançar uma marca, vender um serviço, automatizar um
                processo ou criar uma plataforma, a ideia é entregar uma solução
                moderna, confiável e com cara de empresa séria.
              </p>
            </div>
            <div className="highlight-box">
              <h3>Por que escolher a KorvTech?</h3>
              <ul>
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section reveal" id="process">
          <div className="container">
            <div className="section-head">
              <span className="tag">Processo</span>
              <h2>Como funciona o desenvolvimento</h2>
              <p>
                Um fluxo simples, transparente e focado em criar algo útil e bem
                feito.
              </p>
            </div>
            <div className="grid cards-4">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <article className="card step-card" key={step.number}>
                    <div className="card-icon">
                      <Icon size={26} strokeWidth={2} />
                    </div>
                    <span className="step-number">{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="section section-alt reveal" id="projects">
          <div className="container">
            <div className="section-head">
              <span className="tag">Projetos</span>
              <h2>Meu trabalho em código aberto</h2>
              <p>
                Projetos reais desenvolvidos por mim, direto do GitHub. Alguns
                são protótipos, outros estão no ar — mas todos mostram minha
                forma de trabalhar.
              </p>
            </div>
            <GithubProjects username="Guarizin" />
          </div>
        </section>
        <section className="section reveal" id="faq">
          <div className="container">
            <div className="section-head">
              <span className="tag">Dúvidas frequentes</span>
              <h2>Ainda tem alguma dúvida?</h2>
              <p>
                Reuni as perguntas que mais recebo. Se a sua não estiver aqui, é
                só me chamar no WhatsApp — respondo rapidinho.
              </p>
            </div>

            <FAQ />
          </div>
        </section>
        <section className="section cta-section reveal" id="contact">
          <div className="container cta-box">
            <div>
              <span className="tag">Vamos tirar sua ideia do papel</span>
              <h2>Seu negócio merece uma presença digital à altura.</h2>
              <p>
                Se você precisa de site, sistema, app ou uma solução sob medida,
                a KorvTech pode construir isso com você.
              </p>
            </div>
            <div className="cta-actions">
              <a
                className="btn"
                href="https://wa.me/5511994754350"
                target="_blank"
                rel="noreferrer"
              >
                Chamar no WhatsApp
              </a>
              <a
                className="btn btn-secondary"
                href="korvtechservices@gmail.com"
              >
                Enviar e-mail
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <h3>KorvTech</h3>
            <p>
              Soluções digitais para marcas que querem crescer com tecnologia.
            </p>
          </div>
          <div className="footer-links">
            <a href="#services">Serviços</a>
            <a href="#about">Sobre</a>
            <a href="#projects">Projetos</a>
            <a href="#contact">Contato</a>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
