'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* Imagem de fundo */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image
          src="https://www.nabilsami.com/img/s/v-10/p23489369-5.jpg"
          alt="Nabil Sami Photography"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
        />
      </div>

      {/* Overlay gradiente */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.1) 40%, rgba(10,10,10,0.6) 100%)',
        }}
      />

      {/* Conteúdo centralizado */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 0,
        }}
      >
        {/* Tag com linhas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '28px',
          }}
        >
          <span
            style={{
              display: 'block',
              width: '40px',
              height: '1px',
              background: 'rgba(255,255,255,0.4)',
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.4em',
              color: 'rgba(255,255,255,0.6)',
              whiteSpace: 'nowrap',
            }}
          >
            PHOTOGRAPHER &amp; VISUAL STORYTELLER
          </span>
          <span
            style={{
              display: 'block',
              width: '40px',
              height: '1px',
              background: 'rgba(255,255,255,0.4)',
            }}
          />
        </motion.div>

        {/* Nome principal */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(64px, 10vw, 140px)',
            fontWeight: 300,
            fontStyle: 'italic',
            letterSpacing: '-0.02em',
            color: '#fff',
            lineHeight: 1,
            margin: 0,
          }}
        >
          Nabil Sami
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            fontWeight: 400,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.5)',
            marginTop: '24px',
          }}
        >
          Capturing moments that last forever
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '9px',
            fontWeight: 400,
            letterSpacing: '0.4em',
            color: 'rgba(255,255,255,0.4)',
          }}
        >
          SCROLL
        </span>
        <div
          style={{
            position: 'relative',
            width: '1px',
            height: '60px',
            background: 'rgba(255,255,255,0.15)',
            overflow: 'hidden',
          }}
        >
          <div className="scroll-line-inner" />
        </div>
      </div>

      {/* Fade para o preto na base */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '200px',
          background: 'linear-gradient(to bottom, transparent 0%, #0a0a0a 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      <style>{`
        @media (max-width: 768px) {
          section { padding: 0 !important; }
        }

        .scroll-line-inner {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.6);
          transform-origin: top center;
          animation: scrollLine 1.8s ease-in-out infinite;
        }

        @keyframes scrollLine {
          0%   { transform: scaleY(0) translateY(0%);   opacity: 1; }
          50%  { transform: scaleY(1) translateY(0%);   opacity: 1; }
          100% { transform: scaleY(1) translateY(100%); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
