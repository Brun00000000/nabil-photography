'use client'

import { useState, useEffect, useCallback, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import { X, ChevronLeft, ChevronRight, Lock } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

const ease = [0.25, 0.1, 0.25, 1]
const sociais = ['INSTAGRAM', 'TWITTER', 'FACEBOOK']

const TRAVEL_ALBUMS = [
  {
    label: 'Brasil',
    cover: 'https://www.nabilsami.com/img/s/v-10/p55799302-5.jpg',
    href: '/portfolio/travels/brasil',
  },
  {
    label: 'Alemanha',
    cover: 'https://www.nabilsami.com/img/s/v-10/p814707392-5.jpg',
    href: '/portfolio/travels/alemanha',
  },
  {
    label: 'Itália',
    cover: 'https://www.nabilsami.com/img/s/v-10/p4023817142-5.jpg',
    href: '/portfolio/travels/italia',
  },
  {
    label: 'Israel',
    cover: 'https://www.nabilsami.com/img/s/v-10/p436144505-5.jpg',
    href: '/portfolio/travels/israel',
  },
]

const PHOTOS = {
  PORTRAITS: [
    'p109058818','p1595187778','p1595188176','p1595188476','p1595189268',
    'p1595195386','p1595196362','p1605534462','p1605537176','p1605540872',
    'p1606438832','p1606439102','p1606439150','p1678398299','p1737115124',
    'p2204601227','p2835747979','p473440682','p572166121','p628754191',
  ].map(id => `https://www.nabilsami.com/img/s/v-10/${id}-5.jpg`),

  CLIENTS: [
    'p1345080591','p1345081427','p1345092727','p1347157931','p1366431791',
    'p1911006575','p2199115664','p2811562846','p3872908437','p3880245521',
    'p4023740992','p4023741672','p4023742171','p4023742710','p4023743330',
    'p4023745509','p4023749858','p4023768041','p4023769461','p4023769476',
    'p4023780374','p4023780429','p4023780583','p4023784613','p4023785193',
    'p4023796213','p4023802203','p4023816849','p4023817561','p4023819465',
    'p4023838508','p4023871784','p4045304524','p4098116821','p4099636602',
    'p415626370','p617539792','p818241469',
  ].map(id => `https://www.nabilsami.com/img/s/v-10/${id}-5.jpg`),

  PHOTOSHOOTS: [
    'p2313011954','p2313014759','p2313015321','p2313016762','p2313017139',
    'p2313017825','p2313018629','p2313019793','p2313019959','p2313020586',
    'p2313020984','p2313025458','p2313025643','p2313042397','p2313042842',
    'p2313043000','p2313043255','p2313043545','p2313043851','p2313044195',
  ].map(id => `https://www.nabilsami.com/img/s/v-10/${id}-5.jpg`),
}

const shuffled = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Ordem estável para SSR (sem shuffle) — shuffle acontece no cliente via useEffect
const STABLE_ALL = [...PHOTOS.PORTRAITS, ...PHOTOS.PHOTOSHOOTS]

const TABS = ['ALL', 'PORTRAITS', 'TRAVELS', 'CLIENT ACCESS', 'PHOTOSHOOTS']

function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('ALL')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [clientUnlocked, setClientUnlocked] = useState(false)
  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState(false)
  // Inicia com ordem estável (igual ao SSR); shuffla só no cliente após hydration
  const [allPhotos, setAllPhotos] = useState(STABLE_ALL)

  const searchParams = useSearchParams()

  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab && TABS.includes(tab)) setActiveTab(tab)
  }, [searchParams])

  useEffect(() => {
    setAllPhotos(shuffled([...PHOTOS.PORTRAITS, ...PHOTOS.PHOTOSHOOTS]))
  }, [])

  const getPhotos = useCallback(() => {
    if (activeTab === 'ALL') return allPhotos
    if (activeTab === 'PORTRAITS') return PHOTOS.PORTRAITS
    if (activeTab === 'TRAVELS') return []
    if (activeTab === 'CLIENT ACCESS') return clientUnlocked ? PHOTOS.CLIENTS : []
    if (activeTab === 'PHOTOSHOOTS') return PHOTOS.PHOTOSHOOTS
    return []
  }, [activeTab, clientUnlocked, allPhotos])

  const handlePassword = () => {
    if (password === 'nabil2024') {
      setClientUnlocked(true)
      setPasswordError(false)
    } else {
      setPasswordError(true)
    }
  }

  useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex === null) return
      const photos = getPhotos()
      if (e.key === 'ArrowRight') setLightboxIndex(i => (i + 1) % photos.length)
      if (e.key === 'ArrowLeft') setLightboxIndex(i => Math.max(i - 1, 0))
      if (e.key === 'Escape') setLightboxIndex(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, getPhotos])

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightboxIndex])

  useEffect(() => {
    if (lightboxIndex === null) return
    const thumb = document.getElementById(`thumb-${lightboxIndex}`)
    if (thumb) thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [lightboxIndex])

  const photos = getPhotos()
  const showPasswordScreen = activeTab === 'CLIENT ACCESS' && !clientUnlocked

  return (
    <main style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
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
            marginBottom: '32px',
          }}
        >
          PORTFOLIO
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(72px, 10vw, 130px)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1,
            margin: 0,
          }}
        >
          <span style={{ color: '#fff', display: 'block' }}>The work</span>
          <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block' }}>of a lifetime.</span>
        </motion.h1>
      </section>

      {/* ── TABS ─────────────────────────────────────────────── */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        overflowX: 'auto',
        scrollbarWidth: 'none',
        WebkitOverflowScrolling: 'touch',
      }} className="portfolio-page-tabs-scroll">
      <div style={{
        padding: '40px 24px',
        display: 'flex',
        justifyContent: 'center',
        gap: '40px',
        width: 'max-content',
        margin: '0 auto',
      }}>
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0 0 6px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: activeTab === tab ? '#fff' : 'rgba(255,255,255,0.4)',
              borderBottom: activeTab === tab ? '1px solid #fff' : '1px solid transparent',
              transition: 'color 0.3s ease, border-color 0.3s ease',
            }}
            onMouseEnter={e => { if (tab !== activeTab) e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
            onMouseLeave={e => { if (tab !== activeTab) e.currentTarget.style.color = 'rgba(255,255,255,0.4)' }}
          >
            {tab}
          </button>
        ))}
      </div>
      </div>

      {/* ── CLIENT ACCESS — SENHA ────────────────────────────── */}
      {showPasswordScreen && (
        <div style={{ textAlign: 'center', padding: '120px 80px' }}>
          <Lock size={24} style={{ color: 'rgba(255,255,255,0.3)', margin: '0 auto 32px', display: 'block' }} />
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '32px',
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.6)',
            marginBottom: '48px',
          }}>
            This gallery is password protected
          </p>
          <div style={{ display: 'flex', gap: '0', maxWidth: '400px', margin: '0 auto' }}>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handlePassword()}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                borderBottom: `1px solid ${passwordError ? 'rgba(255,100,100,0.6)' : 'rgba(255,255,255,0.2)'}`,
                color: 'white',
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                padding: '12px 0',
                outline: 'none',
              }}
            />
            <button
              onClick={handlePassword}
              style={{
                background: 'white',
                color: '#0a0a0a',
                border: 'none',
                fontFamily: "'Inter', sans-serif",
                fontSize: '10px',
                letterSpacing: '0.2em',
                padding: '12px 24px',
                cursor: 'pointer',
                marginLeft: '16px',
                transition: 'background 0.3s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.85)')}
              onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
            >
              ENTER
            </button>
          </div>
          {passwordError && (
            <p style={{
              color: 'rgba(255,100,100,0.8)',
              fontSize: '12px',
              marginTop: '16px',
              fontFamily: "'Inter', sans-serif",
            }}>
              Incorrect password
            </p>
          )}
        </div>
      )}

      {/* ── TRAVEL ALBUMS ────────────────────────────────────── */}
      {!showPasswordScreen && activeTab === 'TRAVELS' && (
        <AnimatePresence mode="wait">
          <motion.div
            key="travels-albums"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ padding: '40px 80px 120px' }}
          >
            <div className="travel-albums-grid">
              {TRAVEL_ALBUMS.map((album, index) => (
                <motion.div
                  key={album.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={album.href} style={{ display: 'block', textDecoration: 'none' }}>
                    <div className="travel-album-card">
                      <Image
                        src={album.cover}
                        fill
                        alt={album.label}
                        style={{ objectFit: 'cover', transition: 'transform 0.6s ease' }}
                        className="travel-album-img"
                      />
                      <div className="travel-album-overlay" />
                      <div className="travel-album-info">
                        <span style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '10px',
                          letterSpacing: '0.3em',
                          color: 'rgba(255,255,255,0.6)',
                          display: 'block',
                          marginBottom: '10px',
                        }}>
                          TRAVELS
                        </span>
                        <p style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: '32px',
                          fontStyle: 'italic',
                          fontWeight: 300,
                          color: '#fff',
                          margin: 0,
                          lineHeight: 1,
                        }}>
                          {album.label}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* ── GRID MASONRY ─────────────────────────────────────── */}
      {!showPasswordScreen && activeTab !== 'TRAVELS' && (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ padding: '40px 80px 120px' }}
          >
            <div className="portfolio-masonry">
              {photos.map((src, index) => (
                <motion.div
                  key={src}
                  className="portfolio-masonry-item"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.02 }}
                  onClick={() => setLightboxIndex(index)}
                >
                  <Image
                    src={src}
                    width={800}
                    height={600}
                    alt=""
                    style={{ display: 'block', width: '100%', height: 'auto' }}
                  />
                  <div className="portfolio-overlay" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* ── LIGHTBOX ─────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.96)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={() => setLightboxIndex(null)}
          >
            {/* Fechar */}
            <X
              size={20}
              onClick={() => setLightboxIndex(null)}
              style={{ position: 'absolute', top: 32, right: 32, color: 'rgba(255,255,255,0.6)', cursor: 'pointer', zIndex: 10 }}
            />

            {/* Seta esquerda — centralizada na área acima do filmstrip */}
            {lightboxIndex > 0 && (
              <ChevronLeft
                size={32}
                onClick={e => { e.stopPropagation(); setLightboxIndex(i => i - 1) }}
                style={{
                  position: 'absolute',
                  left: 32,
                  top: '50%',
                  transform: 'translateY(calc(-50% - 32px))',
                  color: 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                  zIndex: 10,
                }}
              />
            )}

            {/* Foto principal */}
            <div
              onClick={e => e.stopPropagation()}
              style={{
                maxWidth: '90vw',
                maxHeight: 'calc(100vh - 80px)',
                paddingBottom: '80px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={photos[lightboxIndex]}
                alt=""
                style={{
                  maxWidth: '90vw',
                  maxHeight: 'calc(100vh - 160px)',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>

            {/* Contador */}
            <p style={{
              position: 'absolute',
              bottom: '76px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: 'rgba(255,255,255,0.4)',
              whiteSpace: 'nowrap',
              zIndex: 10,
            }}>
              {lightboxIndex + 1} / {photos.length}
            </p>

            {/* Seta direita */}
            {photos.length > 1 && (
              <ChevronRight
                size={32}
                onClick={e => { e.stopPropagation(); setLightboxIndex(i => (i + 1) % photos.length) }}
                style={{
                  position: 'absolute',
                  right: 32,
                  top: '50%',
                  transform: 'translateY(calc(-50% - 32px))',
                  color: 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                  zIndex: 10,
                }}
              />
            )}

            {/* ── FILMSTRIP ──────────────────────────────────── */}
            <div
              onClick={e => e.stopPropagation()}
              className="filmstrip"
            >
              <div className="filmstrip-inner">
                {photos.map((src, index) => (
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 80px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
        className="portfolio-footer"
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
        .portfolio-page-tabs-scroll::-webkit-scrollbar { display: none; }

        .portfolio-masonry {
          columns: 3;
          column-gap: 8px;
        }

        .portfolio-masonry-item {
          break-inside: avoid;
          margin-bottom: 8px;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .portfolio-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.3);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .portfolio-masonry-item:hover .portfolio-overlay {
          opacity: 1;
        }

        .travel-albums-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .travel-album-card {
          position: relative;
          height: 400px;
          overflow: hidden;
          cursor: pointer;
          border-radius: 2px;
        }

        .travel-album-card:hover .travel-album-img {
          transform: scale(1.04);
        }

        .travel-album-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.15) 55%, transparent 100%);
          z-index: 1;
          transition: background 0.4s ease;
        }

        .travel-album-card:hover .travel-album-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 55%, rgba(0,0,0,0.05) 100%);
        }

        .travel-album-info {
          position: absolute;
          bottom: 36px;
          left: 36px;
          z-index: 2;
        }

        .filmstrip {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 1001;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 12px 48px;
          overflow-x: auto;
          scroll-behavior: smooth;
          scrollbar-width: none;
        }

        .filmstrip::-webkit-scrollbar {
          display: none;
        }

        .filmstrip-inner {
          display: flex;
          align-items: center;
          gap: 6px;
          width: max-content;
          margin: 0 auto;
        }

        .filmstrip-thumb {
          width: 60px;
          height: 40px;
          flex-shrink: 0;
          object-fit: cover;
          cursor: pointer;
          opacity: 0.4;
          transition: opacity 0.2s ease;
        }

        .filmstrip-thumb:hover {
          opacity: 0.8;
        }

        .filmstrip-thumb-active {
          opacity: 1;
          outline: 1px solid rgba(255,255,255,0.8);
        }

        @media (max-width: 1024px) {
          .portfolio-masonry { columns: 2; }
          .portfolio-footer { padding: 32px 40px !important; }
          .travel-albums-grid { grid-template-columns: repeat(2, 1fr); }
          .travel-album-card { height: 340px; }
        }

        @media (max-width: 640px) {
          .portfolio-masonry { columns: 1; }
          .portfolio-footer { flex-direction: column; gap: 20px; padding: 32px 24px !important; }
          .travel-albums-grid { grid-template-columns: 1fr; }
          .travel-album-card { height: 280px; }
          .filmstrip { padding: 10px 16px; }
        }
      `}</style>
    </main>
  )
}

export default function PortfolioPageWrapper() {
  return (
    <Suspense>
      <PortfolioPage />
    </Suspense>
  )
}
