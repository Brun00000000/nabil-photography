'use client'

import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] },
})

const sociais = ['INSTAGRAM', 'TWITTER', 'FACEBOOK']

export default function Contato() {
  return (
    <section
      id="contato"
      style={{ position: 'relative', background: '#0a0a0a', padding: '100px 80px 0' }}
    >
      {/* Fade de entrada */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '120px',
          background: 'linear-gradient(to bottom, #0a0a0a 0%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Conteúdo centralizado */}
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>

        {/* Tag */}
        <motion.span
          {...fadeUp(0)}
          style={{
            display: 'block',
            fontFamily: "'Inter', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.4em',
            color: 'rgba(255,255,255,0.4)',
            marginBottom: '32px',
          }}
        >
          CONTATO
        </motion.span>

        {/* Headline */}
        <motion.h2
          {...fadeUp(0.1)}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(48px, 6vw, 88px)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          <span style={{ color: '#fff', display: 'block' }}>Let&apos;s create</span>
          <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block' }}>
            something beautiful.
          </span>
        </motion.h2>

        {/* Subtítulo */}
        <motion.p
          {...fadeUp(0.2)}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: 1.8,
            color: 'rgba(255,255,255,0.5)',
            marginTop: '24px',
          }}
        >
          Disponível para retratos, trabalhos de viagem e colaborações criativas.
        </motion.p>

        {/* Linha vertical */}
        <motion.div
          {...fadeUp(0.3)}
          style={{
            width: '1px',
            height: '60px',
            background: 'rgba(255,255,255,0.2)',
            margin: '48px auto',
          }}
        />

        {/* Email */}
        <motion.a
          {...fadeUp(0.4)}
          href="mailto:nabilsamiphotography@gmail.com"
          className="contato-email"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(20px, 3vw, 32px)',
            fontWeight: 300,
            color: '#fff',
            textDecoration: 'none',
            transition: 'color 0.3s ease',
          }}
        >
          nabilsamiphotography@gmail.com
        </motion.a>

        {/* CTA */}
        <motion.div {...fadeUp(0.55)} style={{ marginTop: '40px' }}>
          <a
            href="/contato"
            className="contato-cta-btn"
            style={{
              display: 'inline-block',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: '#fff',
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '14px 40px',
              transition: 'border-color 0.3s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
          >
            ENTRAR EM CONTATO
          </a>
        </motion.div>
      </div>

      {/* Espaço antes do footer */}
      <div style={{ height: '86px' }} />

      {/* Footer */}
      <motion.footer {...fadeUp(0.5)}>
        <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.06)' }} />

        <div className="footer-row">
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.1em',
              color: 'rgba(255,255,255,0.25)',
            }}
          >
            © 2025 Nabil Sami Photography
          </span>

          <div style={{ display: 'flex', gap: '32px' }}>
            {sociais.map(rede => (
              <a
                key={rede}
                href="#"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '10px',
                  fontWeight: 400,
                  letterSpacing: '0.2em',
                  color: 'rgba(255,255,255,0.3)',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
              >
                {rede}
              </a>
            ))}
          </div>
        </div>
      </motion.footer>

      <style>{`
        .contato-email:hover {
          color: rgba(255,255,255,0.6) !important;
          text-decoration: underline;
        }

        .footer-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 32px 0;
        }

        @media (max-width: 768px) {
          section#contato { padding: 120px 24px 0; }

          .footer-row {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
        }
      `}</style>
    </section>
  )
}
