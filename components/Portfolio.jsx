'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const photos = [
  { src: 'https://www.nabilsami.com/img/s/v-10/p1605534462-5.jpg', category: 'PORTRAITS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p2835747979-5.jpg', category: 'PORTRAITS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p1605537176-5.jpg', category: 'PORTRAITS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p1605540872-5.jpg', category: 'PORTRAITS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p1595195386-5.jpg', category: 'PORTRAITS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p1606439102-5.jpg', category: 'PORTRAITS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p4023782569-5.jpg', category: 'TRAVELS AND LANDSCAPE' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p4023817142-5.jpg', category: 'TRAVELS AND LANDSCAPE' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p4023738936-5.jpg', category: 'TRAVELS AND LANDSCAPE' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p1595193560-5.jpg', category: 'TRAVELS AND LANDSCAPE' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p55799302-5.jpg',   category: 'TRAVELS AND LANDSCAPE' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p814707392-5.jpg',  category: 'TRAVELS AND LANDSCAPE' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p1911006575-5.jpg', category: 'CLIENT ACCESS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p4023769461-5.jpg', category: 'CLIENT ACCESS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p4023817561-5.jpg', category: 'CLIENT ACCESS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p4023838508-5.jpg', category: 'CLIENT ACCESS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p415626370-5.jpg',  category: 'CLIENT ACCESS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p4023780583-5.jpg', category: 'CLIENT ACCESS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p2313011954-5.jpg', category: 'PHOTOSHOOTS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p2313014759-5.jpg', category: 'PHOTOSHOOTS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p2313015321-5.jpg', category: 'PHOTOSHOOTS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p2313017825-5.jpg', category: 'PHOTOSHOOTS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p2313017139-5.jpg', category: 'PHOTOSHOOTS' },
  { src: 'https://www.nabilsami.com/img/s/v-10/p2313016762-5.jpg', category: 'PHOTOSHOOTS' },
]

const tabs = ['TODOS', 'PORTRAITS', 'TRAVELS AND LANDSCAPE', 'CLIENT ACCESS', 'PHOTOSHOOTS']

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('TODOS')

  const filteredPhotos = activeTab === 'TODOS' ? photos : photos.filter(p => p.category === activeTab)

  return (
    <section
      id="portfolio"
      style={{ position: 'relative', padding: '80px 80px 120px', background: '#0a0a0a' }}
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
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '10px',
          fontWeight: 400,
          letterSpacing: '0.4em',
          color: 'rgba(255,255,255,0.4)',
          textAlign: 'center',
          marginBottom: '48px',
        }}
      >
        PORTFOLIO
      </p>

      {/* Tabs */}
      <div className="portfolio-tabs-scroll">
      <div
        className="portfolio-tabs"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          marginBottom: '80px',
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0 0 8px 0',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: activeTab === tab ? '#fff' : 'rgba(255,255,255,0.4)',
              borderBottom: activeTab === tab ? '1px solid #fff' : '1px solid transparent',
              transition: 'color 0.3s ease, border-color 0.3s ease',
            }}
            onMouseEnter={e => {
              if (tab !== activeTab) e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
            }}
            onMouseLeave={e => {
              if (tab !== activeTab) e.currentTarget.style.color = 'rgba(255,255,255,0.4)'
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      </div>

      {/* Masonry grid com fade e CTA */}
      <div style={{ position: 'relative' }}>
        <div className="grid-clipped">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="masonry-grid"
        >
          {filteredPhotos.map((photo, i) => (
            <motion.div
              key={photo.src}
              className="masonry-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ position: 'relative', overflow: 'hidden', borderRadius: '2px' }}
                className="portfolio-item"
              >
                <Image
                  src={photo.src}
                  width={800}
                  height={600}
                  alt=""
                  style={{ display: 'block', width: '100%', height: 'auto' }}
                />
                <div className="overlay">
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '10px',
                      fontWeight: 400,
                      letterSpacing: '0.3em',
                      color: '#fff',
                      position: 'absolute',
                      bottom: '20px',
                      left: '20px',
                    }}
                  >
                    {photo.category}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

          {/* Fade out base do grid */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '300px',
              background: 'linear-gradient(to bottom, transparent 0%, #0a0a0a 100%)',
              pointerEvents: 'none',
              zIndex: 10,
            }}
          />
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ textAlign: 'center', marginTop: '64px' }}
        >
          <Link
            href="/portfolio"
            style={{
              display: 'inline-block',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '16px 48px',
              textDecoration: 'none',
              transition: 'border-color 0.3s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
          >
            VER PORTFOLIO COMPLETO
          </Link>
        </motion.div>
      </div>

      <style>{`
        .grid-clipped {
          position: relative;
          max-height: 1400px;
          overflow: hidden;
        }

        .masonry-grid {
          columns: 3;
          column-gap: 16px;
        }

        .masonry-item {
          break-inside: avoid;
          margin-bottom: 16px;
        }

        .portfolio-item .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .portfolio-item:hover .overlay {
          opacity: 1;
        }

        .portfolio-tabs-scroll {
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .portfolio-tabs-scroll::-webkit-scrollbar { display: none; }

        @media (max-width: 1024px) {
          .masonry-grid { columns: 2; }
          section#portfolio { padding: 80px 40px; }
        }

        @media (max-width: 640px) {
          .masonry-grid { columns: 1; }
          section#portfolio { padding: 80px 24px; }
          .portfolio-tabs { justify-content: flex-start !important; margin-bottom: 48px !important; padding: 0 24px; }
        }
      `}</style>
    </section>
  )
}
