'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'

const PHOTOS = [
  'https://www.nabilsami.com/img/s/v-10/p1070134086-5.jpg',
  'https://www.nabilsami.com/img/s/v-10/p1605534462-5.jpg',
  'https://www.nabilsami.com/img/s/v-10/p258652418-5.jpg',
  'https://www.nabilsami.com/img/s/v-10/p718764655-5.jpg',
  'https://www.nabilsami.com/img/s/v-10/p828229827-5.jpg',
  'https://www.nabilsami.com/img/s/v-10/p2313011954-5.jpg',
  'https://www.nabilsami.com/img/s/v-10/p91751163-5.jpg',
  'https://www.nabilsami.com/img/s/v-10/p129331776-5.jpg',
  'https://www.nabilsami.com/img/s/v-10/p5534048-5.jpg',
]

const ease = [0.25, 0.1, 0.25, 1]

export default function BrazilPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const openLightbox = (i) => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)

  const prev = useCallback(() =>
    setLightboxIndex(i => (i - 1 + PHOTOS.length) % PHOTOS.length), [])
  const next = useCallback(() =>
    setLightboxIndex(i => (i + 1) % PHOTOS.length), [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handler = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxIndex, prev, next])

  useEffect(() => {
    if (lightboxIndex === null) return
    const el = document.getElementById(`thumb-${lightboxIndex}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [lightboxIndex])

  return (
    <main style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ padding: '160px 80px 60px', textAlign: 'center' }}>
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
            marginBottom: '24px',
          }}
        >
          TRAVELS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(64px, 9vw, 120px)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#fff',
            lineHeight: 1,
            margin: 0,
          }}
        >
          Brasil
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ marginTop: '40px' }}
        >
          {/* Ao implementar subpastas de cidades, o link de voltar das páginas de cidade
              deve apontar para /portfolio/travels/brasil (não para /portfolio) */}
          <Link
            href="/portfolio?tab=TRAVELS"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.25em',
              color: 'rgba(255,255,255,0.35)',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
          >
            ← VOLTAR AO PORTFOLIO
          </Link>
        </motion.div>
      </section>

      {/* Masonry grid */}
      <section style={{ padding: '0 80px 120px' }}>
        <div className="masonry">
          {PHOTOS.map((src, i) => (
            <motion.div
              key={src}
              className="masonry-item"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              onClick={() => openLightbox(i)}
            >
              <img src={src} alt={`Brasil ${i + 1}`} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-overlay"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button className="lb-close" onClick={closeLightbox}>✕</button>

          {/* Counter */}
          <div className="lb-counter">
            {lightboxIndex + 1} / {PHOTOS.length}
          </div>

          {/* Main image */}
          <img
            src={PHOTOS[lightboxIndex]}
            alt=""
            className="lb-image"
            onClick={e => e.stopPropagation()}
          />

          {/* Prev */}
          <button className="lb-arrow lb-prev" onClick={e => { e.stopPropagation(); prev() }}>‹</button>

          {/* Next */}
          <button className="lb-arrow lb-next" onClick={e => { e.stopPropagation(); next() }}>›</button>

          {/* Filmstrip */}
          <div className="filmstrip" onClick={e => e.stopPropagation()}>
            <div className="filmstrip-inner">
              {PHOTOS.map((src, index) => (
                <img
                  key={src}
                  id={`thumb-${index}`}
                  src={src}
                  alt=""
                  onClick={e => { e.stopPropagation(); setLightboxIndex(index) }}
                  className={`filmstrip-thumb${index === lightboxIndex ? ' filmstrip-thumb-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 80px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '11px',
          letterSpacing: '0.1em',
          color: 'rgba(255,255,255,0.25)',
        }}>
          © 2025 Nabil Sami Photography
        </span>
        <Link href="/portfolio" style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '10px',
          letterSpacing: '0.2em',
          color: 'rgba(255,255,255,0.3)',
          textDecoration: 'none',
          transition: 'color 0.3s ease',
        }}
          onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
        >
          PORTFOLIO
        </Link>
      </footer>

      <style>{`
        .masonry {
          columns: 3;
          column-gap: 12px;
        }
        .masonry-item {
          break-inside: avoid;
          margin-bottom: 12px;
          overflow: hidden;
          cursor: pointer;
        }
        .masonry-item img {
          width: 100%;
          display: block;
          transition: transform 0.5s ease, opacity 0.3s ease;
        }
        .masonry-item:hover img {
          transform: scale(1.03);
          opacity: 0.85;
        }

        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.95);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lb-close {
          position: absolute;
          top: 24px;
          right: 32px;
          background: none;
          border: none;
          color: rgba(255,255,255,0.5);
          font-size: 24px;
          cursor: pointer;
          transition: color 0.2s;
          z-index: 2;
        }
        .lb-close:hover { color: #fff; }
        .lb-counter {
          position: absolute;
          top: 28px;
          left: 0;
          right: 0;
          text-align: center;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.4);
          z-index: 2;
          bottom: 76px;
          top: auto;
          bottom: 76px;
        }
        .lb-image {
          max-width: 90vw;
          max-height: calc(100vh - 160px);
          object-fit: contain;
        }
        .lb-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: rgba(255,255,255,0.5);
          font-size: 48px;
          cursor: pointer;
          padding: 0 24px;
          transition: color 0.2s;
          z-index: 2;
          line-height: 1;
        }
        .lb-arrow:hover { color: #fff; }
        .lb-prev { left: 0; }
        .lb-next { right: 0; }

        .filmstrip {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 64px;
          overflow-x: auto;
          overflow-y: hidden;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(8px);
          scrollbar-width: none;
        }
        .filmstrip::-webkit-scrollbar { display: none; }
        .filmstrip-inner {
          display: flex;
          gap: 4px;
          padding: 6px 12px;
          width: max-content;
          margin: 0 auto;
        }
        .filmstrip-thumb {
          height: 48px;
          width: 72px;
          object-fit: cover;
          opacity: 0.4;
          cursor: pointer;
          transition: opacity 0.2s;
          flex-shrink: 0;
        }
        .filmstrip-thumb:hover { opacity: 0.7; }
        .filmstrip-thumb-active {
          opacity: 1;
          outline: 1px solid rgba(255,255,255,0.7);
          outline-offset: -1px;
        }

        @media (max-width: 1024px) {
          .masonry { columns: 2; }
        }
        @media (max-width: 640px) {
          .masonry { columns: 1; }
          section { padding: 100px 24px 80px !important; }
        }
        @media (max-width: 640px) {
          .masonry { columns: 1; }
          section { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </main>
  )
}
