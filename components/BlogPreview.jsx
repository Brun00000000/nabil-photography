'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const posts = [
  {
    title: 'O ano de Nabil Sami em fotos — 2024',
    category: 'RETROSPECTIVA',
    date: '01 Dez 2024',
    image: 'https://www.nabilsami.com/img/s/v-10/p1595188176-5.jpg',
    href: '/blog/2024-year-in-photos',
  },
  {
    title: 'Este sou eu — Nabil Sami Photography',
    category: 'SOBRE',
    date: '29 Jun 2023',
    image: 'https://www.nabilsami.com/img/s/v-10/p1595195386-5.jpg',
    href: '/blog/este-sou-eu',
  },
  {
    title: 'Dia Nacional da Fotografia — 08 de Janeiro',
    category: 'FOTOGRAFIA',
    date: '08 Jan 2023',
    image: 'https://www.nabilsami.com/img/s/v-10/p1606439102-5.jpg',
    href: '/blog/dia-nacional-fotografia',
  },
]

const ease = [0.25, 0.1, 0.25, 1]

const MotionLink = motion(Link)

function PostCard({ post, featured = false, delay = 0 }) {
  return (
    <MotionLink
      href={post.href}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease }}
      whileHover={{ scale: 1.02 }}
      style={{
        position: 'relative',
        display: 'block',
        height: featured ? '500px' : '300px',
        borderRadius: '2px',
        overflow: 'hidden',
        textDecoration: 'none',
        transition: 'transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)',
        flexShrink: 0,
      }}
    >
      <Image
        src={post.image}
        alt={post.title}
        fill
        style={{ objectFit: 'cover' }}
      />

      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
        }}
      />

      {/* Conteúdo */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          padding: '32px',
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.3em',
            color: 'rgba(255,255,255,0.6)',
            marginBottom: '8px',
          }}
        >
          {post.category}
        </p>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: featured ? '24px' : '18px',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#fff',
            lineHeight: 1.3,
            margin: 0,
          }}
        >
          {post.title}
        </h3>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            fontWeight: 400,
            color: 'rgba(255,255,255,0.4)',
            marginTop: '8px',
          }}
        >
          {post.date}
        </p>
      </div>
    </MotionLink>
  )
}

export default function BlogPreview() {
  const [featured, ...secondary] = posts

  return (
    <section
      id="blog"
      style={{ position: 'relative', background: '#0a0a0a', padding: '80px 80px 160px' }}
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

      {/* Header */}
      <div className="blog-header">
        <div>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.4em',
              color: 'rgba(255,255,255,0.4)',
              marginBottom: '16px',
            }}
          >
            BLOG
          </p>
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
            <span style={{ color: '#fff', display: 'block' }}>Stories behind</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', display: 'block' }}>
              the photographs.
            </span>
          </h2>
        </div>

        <Link
          href="/blog"
          className="blog-ver-todos-link"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            fontWeight: 400,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.5)',
            textDecoration: 'none',
            transition: 'color 0.3s ease',
            whiteSpace: 'nowrap',
            paddingBottom: '4px',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
        >
          Ver todos os posts →
        </Link>
      </div>

      {/* Grid de posts */}
      <div style={{ marginTop: '64px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <PostCard post={featured} featured delay={0} />
        <div className="blog-secondary-grid">
          {secondary.map((post, i) => (
            <PostCard key={post.href} post={post} delay={0.2 + i * 0.1} />
          ))}
        </div>
      </div>

      {/* CTA final */}
      <div style={{ textAlign: 'center', marginTop: '64px' }}>
        <Link
          href="/blog"
          className="blog-cta"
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
          Ver todos os posts
        </Link>
      </div>

      <style>{`
        .blog-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .blog-secondary-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        @media (max-width: 768px) {
          section#blog { padding: 120px 24px 80px; }

          .blog-header { flex-direction: column; align-items: flex-start; gap: 24px; }

          .blog-secondary-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
