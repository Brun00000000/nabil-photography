'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'

const ease = [0.25, 0.1, 0.25, 1]
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay, ease },
})

const conquistas = [
  { numero: '2018', label: 'Primeiro livro publicado', desc: 'The Qiblih of a World Community' },
  { numero: '20+', label: 'Países visitados', desc: 'Como fotógrafo' },
  { numero: '3', label: 'Exposições realizadas', desc: 'Brasil e Colômbia' },
]

const sociais = ['INSTAGRAM', 'TWITTER', 'FACEBOOK']

export default function SobrePage() {
  return (
    <main style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar />

      {/* ── 1. HERO ─────────────────────────────────────────── */}
      <section style={{
        padding: '140px 80px 80px',
        display: 'grid',
        gridTemplateColumns: '1fr 1.2fr',
        gap: '80px',
        alignItems: 'center',
        background: '#0a0a0a',
      }} className="sobre-hero">

        {/* Coluna esquerda — texto */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.4em',
            color: 'rgba(255,255,255,0.4)',
            marginBottom: '24px',
          }}>
            SOBRE
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(64px, 8vw, 110px)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#fff',
            lineHeight: 1,
            margin: 0,
          }}>
            Nabil Sami
          </h1>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            fontWeight: 400,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.4)',
            marginTop: '20px',
          }}>
            Brazilian Photojournalist
          </p>
        </motion.div>

        {/* Coluna direita — foto */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          style={{ position: 'relative' }}
        >
          <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '3/2',
            overflow: 'hidden',
            borderRadius: '2px',
          }}>
            <Image
              src="https://www.nabilsami.com/img/s/v-10/p1729938252-5.jpg"
              fill
              priority
              alt="Nabil Sami"
              style={{ objectFit: 'cover', objectPosition: 'center center' }}
            />
          </div>
          <div style={{
            position: 'absolute',
            bottom: '-20px',
            right: '-20px',
            width: '80px',
            height: '80px',
            borderRight: '1px solid rgba(255,255,255,0.15)',
            borderBottom: '1px solid rgba(255,255,255,0.15)',
            pointerEvents: 'none',
          }} />
        </motion.div>
      </section>

      {/* ── 2. INTRO — DUAS COLUNAS ─────────────────────────── */}
      <section style={{ padding: '120px 80px' }}>
        <div className="sobre-intro-grid">
          {/* Coluna esquerda — foto */}
          <motion.div {...fadeUp(0)} style={{ maxWidth: '81%' }}>
            <div style={{ position: 'relative', aspectRatio: '3 / 4', borderRadius: '2px', overflow: 'hidden' }}>
              <Image
                src="https://www.nabilsami.com/img/s/v-10/p1862799156-5.jpg"
                alt="Nabil Sami"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
              />
            </div>
          </motion.div>

          {/* Coluna direita — texto */}
          <motion.div {...fadeUp(0.2)} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '10px',
                fontWeight: 400,
                letterSpacing: '0.4em',
                color: 'rgba(255,255,255,0.4)',
                marginBottom: '24px',
              }}
            >
              A HISTÓRIA
            </p>

            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(32px, 4vw, 56px)',
                fontWeight: 300,
                fontStyle: 'italic',
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              <span style={{ color: '#fff', display: 'block' }}>A Brazilian photojournalist</span>
              <span style={{ color: 'rgba(255,255,255,0.5)', display: 'block' }}>
                passionate about documenting the world.
              </span>
            </h2>

            {[
              "Um fotojornalista brasileiro apaixonado por documentar o mundo ao seu redor. Como fotojornalista, busco a verdade e observo o mundo para que, através das lentes da minha câmera e do poder das palavras, eu possa documentar a realidade — mostrando ao mundo o que a humanidade almeja e trazendo à tona realidades que precisam ser vistas.",
              "Nascido em uma família multicultural, aprendi a amar e me encantar com a forma como a cultura molda a perspectiva de cada pessoa. Minha mãe nasceu em Abadan, no Irã, e meu pai em Belo Horizonte, no Brasil — duas cidades, países, continentes e realidades distintas. Além dessas diferenças, eles foram unidos pela Fé Bahá'í, que é e continua sendo o centro de suas vidas.",
              "Minha perspectiva de mundo mudou quando me mudei de Salvador para Brasília aos sete anos de idade. Após o colégio, não tive dúvidas: minha área profissional precisava ser ligada à comunicação — falar, ouvir, buscar a verdade e compartilhá-la. Começar o curso de jornalismo é algo que não me arrependo; essa paixão só aumenta.",
              "Ao longo da vida, percorri rios e balsas no norte do Brasil, ondas do oceano em Salvador, a Floresta Amazônica, o Monte Carmelo em Israel, os Andes em Santiago e o calor da Colômbia. Mais de 20 países como fotógrafo, cada um revelando novos planos e novos sonhos.",
            ].map((texto, i) => (
              <p
                key={i}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '15px',
                  fontWeight: 400,
                  lineHeight: 1.9,
                  color: 'rgba(255,255,255,0.6)',
                  marginTop: i === 0 ? '32px' : '20px',
                }}
              >
                {texto}
              </p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 3. TIMELINE — CONQUISTAS ────────────────────────── */}
      <section
        style={{ padding: '80px' }}
      >
        <motion.p
          {...fadeUp(0)}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.4em',
            color: 'rgba(255,255,255,0.4)',
            textAlign: 'center',
            marginBottom: '64px',
          }}
        >
          DESTAQUES
        </motion.p>

        <div className="conquistas-grid">
          {conquistas.map(({ numero, label, desc }, i) => (
            <motion.div
              key={label}
              {...fadeUp(i * 0.15)}
              style={{ textAlign: 'center' }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '74px',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  color: '#fff',
                  lineHeight: 1,
                  margin: 0,
                }}
              >
                {numero}
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12.6px',
                  fontWeight: 400,
                  letterSpacing: '0.2em',
                  color: 'rgba(255,255,255,0.5)',
                  marginTop: '16px',
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14.7px',
                  fontWeight: 400,
                  color: 'rgba(255,255,255,0.3)',
                  marginTop: '8px',
                }}
              >
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 4. CITAÇÃO ──────────────────────────────────────── */}
      <section style={{ padding: '120px 80px' }}>
        <motion.div
          {...fadeUp(0)}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '120px',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.08)',
              lineHeight: 0.5,
              marginBottom: '40px',
              userSelect: 'none',
            }}
          >
            &ldquo;
          </p>

          <blockquote
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(24px, 3vw, 40px)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.6,
              margin: 0,
              border: 'none',
              padding: 0,
            }}
          >
            Minhas fotografias são o que vivo e vejo — e o que sinto. Busco conectar minha alma ao momento que estou vivenciando, capturando a realidade para os outros. Com o sorriso de uma pessoa jovem ou idosa, transmito a felicidade dela para a sua vida. Com um cenário bonito, mostro que o mundo não é feito só de ódio, preconceito ou inveja.
          </blockquote>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: 'rgba(255,255,255,0.4)',
              marginTop: '40px',
            }}
          >
            — Nabil Sami
          </p>
        </motion.div>
      </section>

      {/* ── 5. CTA FINAL ────────────────────────────────────── */}
      <section
        style={{
          padding: '80px',
          textAlign: 'center',
        }}
      >
        <motion.div {...fadeUp(0)}>
          <Link
            href="/portfolio"
            className="sobre-cta-btn"
            style={{
              display: 'inline-block',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: '#fff',
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '16px 48px',
              transition: 'border-color 0.3s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
          >
            VER PORTFOLIO →
          </Link>
        </motion.div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '32px 80px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
        className="sobre-footer"
      >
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
      </footer>

      <style>{`
        .sobre-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .conquistas-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 48px;
        }

        @media (max-width: 1024px) {
          .sobre-intro-grid { grid-template-columns: 1fr; gap: 48px; }
          .conquistas-grid { grid-template-columns: 1fr; gap: 40px; }
        }

        @media (max-width: 768px) {
          section { padding: 80px 24px !important; }
          .sobre-footer { flex-direction: column; gap: 20px; text-align: center; padding: 32px 24px !important; }

          .sobre-hero {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto auto;
            padding: 120px 24px 60px !important;
            gap: 40px !important;
          }

          /* imagem primeiro no mobile */
          .sobre-hero > div:last-child { order: -1; }

          /* aspect-ratio 16/9 no mobile */
          .sobre-hero > div:last-child > div:first-child {
            aspect-ratio: 16 / 9 !important;
          }
        }
      `}</style>
    </main>
  )
}
