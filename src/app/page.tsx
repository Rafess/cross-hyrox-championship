import Link from "next/link";

export default function Home() {
  return (
    <main className="construction-page">
      <header className="site-header" aria-label="HybridBox">
        <Link className="wordmark" href="/" aria-label="HybridBox início">
          HYBRID<span>BOX</span>
        </Link>
        <span className="header-note">COMPETIÇÕES HÍBRIDAS</span>
        <span className="header-index">BRASIL · 2026</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-kicker">
          <span className="status-dot" aria-hidden="true" />
          <span>UM NOVO ESPAÇO ESTÁ A CAMINHO</span>
        </div>

        <h1 id="hero-title" className="hero-title">
          EM
          <br />
          EM REFORMA<span className="title-period">.</span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-copy">
            Estamos nesse exato momento construindo o HybridBox, um lugar na
            internet para competições híbridas
          </p>
          <div className="progress-mark" aria-label="Projeto em andamento">
            <span className="progress-label">PREPARANDO A LARGADA</span>
            <span className="progress-track" aria-hidden="true">
              <span />
            </span>
            <span className="progress-value">EM BREVE</span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>FORÇA. RESISTÊNCIA. COMUNIDADE.</span>
        <span className="footer-center">HYBRIDBOX © 2026</span>
        <span>
          VEM AÍ <span aria-hidden="true">↗</span>
        </span>
      </footer>
    </main>
  );
}
