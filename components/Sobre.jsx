'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const ease = [0.25, 0.1, 0.25, 1]

export default function Sobre() {
  return (
    <section
      id="sobre"
      style={{ position: 'relative', background: '#0a0a0a', padding: '160px 80px 80px' }}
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

      <div className="sobre-grid">
        {/* Coluna esquerda — imagem */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          style={{ position: 'relative' }}
        >
          <div
            style={{
              position: 'relative',
              aspectRatio: '3 / 4',
              maxWidth: '85%',
              margin: '0 auto',
            }}
          >
            {/* Foto com overflow hidden próprio */}
            <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
              <Image
                src="https://www.nabilsami.com/img/s/v-12/u595165854-o536941202-54.jpg"
                alt="Nabil Sami"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Detalhe decorativo de canto — relativo à imagem */}
            <div
              style={{
                position: 'absolute',
                bottom: '-24px',
                right: '-24px',
                width: '120px',
                height: '120px',
                borderRight: '1px solid rgba(255,255,255,0.2)',
                borderBottom: '1px solid rgba(255,255,255,0.2)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </motion.div>

        {/* Coluna direita — texto */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column' }}
        >
          {/* Tag */}
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.4em',
              color: 'rgba(255,255,255,0.4)',
              marginBottom: '32px',
            }}
          >
            SOBRE
          </span>

          {/* Headline */}
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(40px, 5vw, 72px)',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            <span style={{ color: '#fff', display: 'block' }}>Capturing the world</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', display: 'block' }}>
              one frame at a time.
            </span>
          </h2>

          {/* Parágrafos */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px',
              fontWeight: 400,
              lineHeight: 1.8,
              color: 'rgba(255,255,255,0.6)',
              marginTop: '32px',
            }}
          >
            Baseado no Brasil, Nabil Sami é fotógrafo especializado em retratos, viagens e narrativas
            visuais. Com mais de uma década de experiência, seu trabalho o levou a percorrer continentes.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px',
              fontWeight: 400,
              lineHeight: 1.8,
              color: 'rgba(255,255,255,0.6)',
              marginTop: '16px',
            }}
          >
            Cada fotografia é uma conversa entre luz, momento e emoção. Sua abordagem é silenciosa
            e observacional — esperando o mundo se revelar.
          </p>

          {/* CTA */}
          <Link
            href="/sobre"
            className="sobre-cta"
            style={{
              marginTop: '48px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: '#fff',
              textDecoration: 'none',
              alignSelf: 'flex-start',
            }}
          >
            Conhecer o fotógrafo →
          </Link>
        </motion.div>
      </div>

      <style>{`
        .sobre-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .sobre-cta {
          position: relative;
          padding-bottom: 2px;
        }

        .sobre-cta::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: #fff;
          transition: width 0.3s ease;
        }

        .sobre-cta:hover::after {
          width: 100%;
        }

        @media (max-width: 768px) {
          .sobre-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          section#sobre {
            padding: 120px 24px 80px;
          }
        }
      `}</style>
    </section>
  )
}
