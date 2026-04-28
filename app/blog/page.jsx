'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'

const ease = [0.25, 0.1, 0.25, 1]
const sociais = ['INSTAGRAM', 'TWITTER', 'FACEBOOK']

const posts = [
  {
    title: 'O ano de Nabil Sami em fotos — 2024',
    category: 'RETROSPECTIVA',
    date: '01 Dez 2024',
    readTime: '5 min',
    image: 'https://www.nabilsami.com/img/s/v-10/p1595188176-5.jpg',
    href: '/blog/2024',
  },
  {
    title: 'Este sou eu — Nabil Sami Photography',
    category: 'SOBRE',
    date: '29 Jun 2023',
    readTime: '4 min',
    image: 'https://www.nabilsami.com/img/s/v-10/p1862799156-5.jpg',
    href: '/blog/este-sou-eu',
  },
  {
    title: 'Dia Nacional da Fotografia — 08 de Janeiro',
    category: 'FOTOGRAFIA',
    date: '08 Jan 2023',
    readTime: '3 min',
    image: 'https://www.nabilsami.com/img/s/v-10/p1606439102-5.jpg',
    href: '/blog/dia-nacional-fotografia',
  },
  {
    title: 'Nabil Sami Photography — 2022 in Photos',
    category: 'RETROSPECTIVA',
    date: '01 Dez 2022',
    readTime: '6 min',
    image: 'https://www.nabilsami.com/img/s/v-10/p1737115124-5.jpg',
    href: '/blog/2022',
  },
  {
    title: 'Photographic Exhibition — Community Building',
    category: 'EXPOSIÇÃO',
    date: '15 Set 2019',
    readTime: '3 min',
    image: 'https://www.nabilsami.com/img/s/v-10/p1678398299-5.jpg',
    href: '/blog/community-building',
  },
  {
    title: 'World Photography Day — The Power of Photography',
    category: 'FOTOGRAFIA',
    date: '19 Ago 2021',
    readTime: '4 min',
    image: 'https://www.nabilsami.com/img/s/v-10/p1595196362-5.jpg',
    href: '/blog/world-photography-day',
  },
  {
    title: "The World's Physiognomy — Exhibition",
    category: 'EXPOSIÇÃO',
    date: '10 Set 2016',
    readTime: '3 min',
    image: 'https://www.nabilsami.com/img/s/v-10/p572166121-5.jpg',
    href: '/blog/worlds-physiognomy',
  },
]

const overlay = 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)'

function PostMeta({ category, date, readTime, small = false }) {
  return (
    <>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '10px',
        fontWeight: 400,
        letterSpacing: '0.3em',
        color: 'rgba(255,255,255,0.6)',
        marginBottom: '10px',
      }}>
        {category}
      </p>
      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: small ? '24px' : 'clamp(32px, 4vw, 52px)',
        fontWeight: 300,
        fontStyle: 'italic',
        color: '#fff',
        lineHeight: 1.2,
        margin: 0,
        maxWidth: small ? '100%' : '600px',
      }}>
        {/* título passado via children */}
      </p>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '11px',
        fontWeight: 400,
        color: 'rgba(255,255,255,0.4)',
        marginTop: '12px',
      }}>
        {date} · {readTime} leitura
      </p>
    </>
  )
}

export default function BlogPage() {
  const [featured, ...secondary] = posts

  return (
    <main style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ padding: '160px 80px 80px', textAlign: 'center' }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.4em',
            color: 'rgba(255,255,255,0.4)',
            marginBottom: '32px',
          }}
        >
          BLOG
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(64px, 8vw, 110px)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1,
            margin: 0,
          }}
        >
          <span style={{ color: '#fff', display: 'block' }}>Stories behind</span>
          <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block' }}>the photographs.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            width: '1px',
            height: '60px',
            background: 'rgba(255,255,255,0.15)',
            margin: '48px auto 0',
          }}
        />
      </section>

      {/* ── GRID ─────────────────────────────────────────────── */}
      <section style={{ padding: '0 80px 80px' }}>

        {/* Post destaque */}
        <motion.a
          href={featured.href}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          style={{
            position: 'relative',
            display: 'block',
            borderRadius: '2px',
            overflow: 'hidden',
            textDecoration: 'none',
          }}
          className="blog-card blog-featured"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, ease }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              style={{ objectFit: 'cover' }}
            />
          </motion.div>

          <div style={{ position: 'absolute', inset: 0, background: overlay }} />

          <div style={{ position: 'absolute', bottom: 0, left: 0, padding: '48px' }}>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '10px',
              letterSpacing: '0.3em',
              color: 'rgba(255,255,255,0.6)',
              marginBottom: '10px',
            }}>
              {featured.category}
            </p>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#fff',
              lineHeight: 1.2,
              margin: 0,
              maxWidth: '600px',
            }}>
              {featured.title}
            </p>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              color: 'rgba(255,255,255,0.4)',
              marginTop: '12px',
            }}>
              {featured.date} · {featured.readTime} leitura
            </p>
          </div>
        </motion.a>

        {/* Lista editorial */}
        <div style={{ marginTop: '2px' }}>
          {secondary.map((post, i) => (
            <motion.a
              key={post.href}
              href={post.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className="blog-list-item"
              style={{ textDecoration: 'none', display: 'block' }}
            >
              <motion.div
                className="blog-list-row"
                whileHover="hover"
                initial="rest"
                animate="rest"
              >
                {/* Número */}
                <span className="blog-list-num">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Categoria */}
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '10px',
                  fontWeight: 400,
                  letterSpacing: '0.2em',
                  color: 'rgba(255,255,255,0.35)',
                }}>
                  {post.category}
                </span>

                {/* Título */}
                <motion.span
                  variants={{
                    rest: { color: '#fff' },
                    hover: { color: 'rgba(255,255,255,0.7)' },
                  }}
                  transition={{ duration: 0.4 }}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(22px, 2.5vw, 32px)',
                    fontWeight: 300,
                    fontStyle: 'italic',
                    lineHeight: 1.2,
                  }}
                >
                  {post.title}
                </motion.span>

                {/* Data */}
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.3)',
                  textAlign: 'right',
                  whiteSpace: 'nowrap',
                }}>
                  {post.date}
                </span>

                {/* Imagem */}
                <div className="blog-list-img-wrap">
                  <motion.div
                    variants={{
                      rest: { scale: 1, opacity: 0.7 },
                      hover: { scale: 1.03, opacity: 1 },
                    }}
                    transition={{ duration: 0.4 }}
                    style={{ position: 'relative', width: '200px', height: '120px' }}
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      style={{ objectFit: 'cover', borderRadius: '2px' }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </motion.a>
          ))}
        </div>

        {/* Paginação */}
        <div style={{ textAlign: 'center', marginTop: '80px' }}>
          <a
            href="#"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: 'rgba(255,255,255,0.4)',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
          >
            « Older Posts
          </a>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 80px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
        className="blog-footer"
      >
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '11px',
          fontWeight: 400,
          letterSpacing: '0.1em',
          color: 'rgba(255,255,255,0.25)',
        }}>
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
        .blog-list-row {
          display: grid;
          grid-template-columns: 48px 120px 1fr 100px 200px;
          align-items: center;
          gap: 40px;
          padding: 32px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          transition: background 0.4s ease;
          cursor: pointer;
        }

        .blog-list-item:hover .blog-list-row {
          background: rgba(255,255,255,0.02);
        }

        .blog-list-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 14px;
          font-style: italic;
          color: rgba(255,255,255,0.2);
        }

        .blog-list-img-wrap {
          display: flex;
          justify-content: flex-end;
        }

        .blog-featured { height: 500px; }

        @media (max-width: 1024px) {
          .blog-list-row {
            grid-template-columns: 48px 100px 1fr 80px 160px;
            gap: 24px;
          }
          section { padding-left: 40px !important; padding-right: 40px !important; }
          .blog-footer { padding: 32px 40px !important; }
        }

        @media (max-width: 768px) {
          .blog-featured { height: 300px !important; }

          .blog-list-row {
            grid-template-columns: 1fr;
            gap: 8px;
            padding: 24px 0;
          }

          .blog-list-num,
          .blog-list-img-wrap {
            display: none;
          }

          section { padding-left: 24px !important; padding-right: 24px !important; }
          section:first-of-type { padding-top: 100px !important; padding-bottom: 40px !important; }
          .blog-footer { flex-direction: column; gap: 20px; padding: 32px 24px !important; }
        }
      `}</style>
    </main>
  )
}
