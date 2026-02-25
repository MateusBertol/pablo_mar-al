"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-up-active");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll(
      ".benefit-card, .image-box, .section-header, .hero-text, .hero-image, .offer-box"
    );

    animateElements.forEach((el) => {
      el.classList.add("fade-up-element");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              O Maior Encontro de<br />
              <span>Negócios do Brasil</span>
            </h1>

            <ul className="hero-benefits">
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span>
                Mais de 25 e 26 de novembro em Alphaville (SP)
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span>
                Acesso presencial aos 2 dias de evento
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span>
                Conteúdos e estratégias práticas
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span>
                Networking, ambiência e novas rodadas de negócios
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span>
                Acesso aos maiores empresários do Brasil
              </li>
            </ul>

            <a href="#offer" className="cta-button primary-btn">
              QUERO GARANTIR MEU ACESSO COM DESCONTO
            </a>
            <div className="progress-bar-container">
              <div className="progress-fill" style={{ width: "85%" }}></div>
              <span className="progress-text">Vagas limitadas - 85% preenchidas</span>
            </div>
          </div>
          <div className="hero-image">
            <Image
              src="/hero_business_men_1772046236642.png"
              alt="Dois empresários confiantes"
              width={600}
              height={600}
              priority
            />
            <div className="glow-effect"></div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS SECTION */}
      <section className="diferenciais">
        <div className="section-header">
          <h2>
            O QUE TORNA ESSE <span className="gold-text">ENCONTRO DIFERENTE</span>
            <br />
            DE TUDO QUE VOCÊ JÁ VIU NO MERCADO
          </h2>
          <p>Esqueça a teoria de quem nunca esteve em &quot;guerra&quot;, aqui a prática será levada a sério.</p>
          <p className="subtitle">Estratégias validadas em grandes negócios do Brasil e do mundo.</p>
        </div>

        <div className="images-grid">
          <div className="image-box">
            <Image
              src="/meeting_differentials_1772046278852.png"
              alt="Reunião de negócios"
              width={600}
              height={400}
            />
            <p>Mesas e debates em tempo real com quem já faz acontecer</p>
          </div>
        </div>

        <h3 className="diferenciais-subtitle">
          Além disso, você terá acesso a <span className="gold-text">conteúdos<br />e estratégias exclusivas</span>, incluindo:
        </h3>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="card-icon">
              <span className="material-icons-outlined">trending_up</span>
            </div>
            <p>Estratégias inovadoras para alavancagem de negócios e escala exponencial.</p>
          </div>
          <div className="benefit-card">
            <div className="card-icon">
              <span className="material-icons-outlined">attach_money</span>
            </div>
            <p>Estruturação de um modelo focado em Caixa, Lucro e Recorrência.</p>
          </div>
          <div className="benefit-card">
            <div className="card-icon">
              <span className="material-icons-outlined">people</span>
            </div>
            <p>Como montar um ecossistema de negócios que gere caixa sozinho.</p>
          </div>
          <div className="benefit-card">
            <div className="card-icon">
              <span className="material-icons-outlined">rocket_launch</span>
            </div>
            <p>Como atrair as mentes brilhantes para tracionar seus processos.</p>
          </div>
          <div className="benefit-card">
            <div className="card-icon">
              <span className="material-icons-outlined">groups</span>
            </div>
            <p>Networking de alto nível com pessoas no mesmo propósito.</p>
          </div>
          <div className="benefit-card">
            <div className="card-icon">
              <span className="material-icons-outlined">verified</span>
            </div>
            <p>Processos testados e validados pelos maiores do Brasil.</p>
          </div>
        </div>

        <div className="center-cta">
          <p className="alert-text">Aviso importante: As vagas são limitadas para podermos dar atenção e nível à mesa.</p>
          <a href="#offer" className="cta-button primary-btn">
            QUERO FAZER PARTE DO ENCONTRO DE NEGÓCIOS
          </a>
        </div>
      </section>

      {/* O QUE VAI VIVER SECTION */}
      <section className="experiencia">
        <div className="experience-container">
          <div className="experience-text">
            <h2>
              O que você <span className="gold-text">vai viver</span> nesses 2 dias
            </h2>
            <p className="subtitle">O que de fato, vai ditar as regras:</p>
            <ul className="hero-benefits">
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span> 2 dias de imersão total
                focados em Liderança, Time e Networking.
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span> Acesso a contatos que abrirão portas para o seu negócio.
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span> Oportunidades claras para pitch de suas soluções.
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span> Ambientes preparados para conexão.
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">check_circle</span> Encerramento com Mastermind e Jantar de Celebração.
              </li>
            </ul>
            <p className="scarcity-warning">Atenção: Vagas extremamente limitadas.</p>
            <p className="scarcity-sub">
              Este não é um evento de multidões. É um encontro focado no refinamento e na expansão em grupos seletos para os negócios renderem.
            </p>
            <a href="#offer" className="cta-button primary-btn">
              QUERO GARANTIR MINHA VAGA
            </a>
          </div>
          <div className="experience-image">
            <Image
              src="/speaker_blazer_1772046449913.png"
              alt="Mentor"
              width={500}
              height={700}
            />
            <div className="glow-effect right-glow"></div>
          </div>
        </div>
      </section>

      {/* O QUE VAI LEVAR SECTION */}
      <section className="levar">
        <div className="section-header">
          <h2>
            O que você <span className="gold-text">vai levar</span> desse Encontro?
          </h2>
          <p>Os 4 pilares de um ecossistema milionário.</p>
        </div>
        <div className="levar-grid">
          <div className="benefit-card hover-lift">
            <div className="card-icon">
              <span className="material-icons-outlined">handshake</span>
            </div>
            <h4>Ambiência</h4>
            <p>Estar na mesa certa faz com que seu negócio escale mais rápido.</p>
          </div>
          <div className="benefit-card hover-lift">
            <div className="card-icon">
              <span className="material-icons-outlined">lightbulb</span>
            </div>
            <h4>Estratégia Real</h4>
            <p>O que funciona hoje no Brasil e como grandes empresas estruturam as vendas.</p>
          </div>
          <div className="benefit-card hover-lift">
            <div className="card-icon">
              <span className="material-icons-outlined">network_check</span>
            </div>
            <h4>Conexões Valiosas</h4>
            <p>A rede de contatos, parceiros e clientes em potencial com quem fará negócios.</p>
          </div>
          <div className="benefit-card hover-lift">
            <div className="card-icon">
              <span className="material-icons-outlined">settings_suggest</span>
            </div>
            <h4>Processos Práticos</h4>
            <p>Ferramentas, check-lists e modelos aplicáveis no dia seguinte.</p>
          </div>
        </div>
        <div className="center-cta">
          <a href="#offer" className="cta-button primary-btn">
            QUERO GARANTIR MEU ACESSO
          </a>
        </div>
      </section>

      {/* SPEAKER SECTION */}
      <section className="speaker">
        <div className="speaker-container">
          <div className="speaker-image">
            <Image
              src="/speaker_white_shirt_1772046541514.png"
              alt="Palestrante Principal"
              width={500}
              height={700}
            />
          </div>
          <div className="speaker-content">
            <p className="pre-title">Para Quem É</p>
            <h2>ESSE ENCONTRO</h2>
            <p>Exclusivo para o empreendedor que:</p>
            <ul className="hero-benefits">
              <li>
                <span className="material-icons-outlined gold-icon">star</span> Já tem resultado, mas sente que bateu num teto e precisa escalar;
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">star</span> Deseja se conectar com outros grandes empresários e formar parcerias;
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">star</span> Procura acesso aos bastidores que não estão na internet;
              </li>
              <li>
                <span className="material-icons-outlined gold-icon">star</span> É empresário(a), C-level ou tem planos reais para acelerar agora.
              </li>
            </ul>
            <p className="speaker-alert">
              Se você não tem negócios ativos ou desejo forte de expansão, este ambiente pode não ser para você. Valorizamos tempo e foco.
            </p>
            <a href="#offer" className="cta-button primary-btn">
              EU TENHO O PERFIL - QUERO IR
            </a>
          </div>
        </div>
      </section>

      {/* OFFER SECTION */}
      <section id="offer" className="oferta">
        <div className="offer-box">
          <h2>
            A Decisão agora está nas<br />
            <span className="gold-text">Suas Mãos.</span>
          </h2>

          <div className="price-box">
            <p className="old-price">De R$ 1.997,00 por</p>
            <p className="new-price">
              12x de R$ <span>197,00</span>
            </p>
            <p className="cash-price">ou R$ 1.997,00 à vista</p>
            <div className="progress-bar-container center-progress">
              <span className="progress-text">
                <strong>85% das vagas preenchidas.</strong>
              </span>
              <p className="progress-sub">As vagas podem acabar a qualquer momento.</p>
            </div>
          </div>

          <a href="#" className="cta-button pulse-btn large-btn">
            QUERO PARTICIPAR DO ENCONTRO DE NEGÓCIOS
          </a>
          <p className="security-text">
            <span className="material-icons-outlined">lock</span> Compra 100% Segura e com Garantia Inicial
          </p>
        </div>
      </section>

      <footer>
        <p>&copy; 2026 - O Maior Encontro de Negócios do Brasil. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
