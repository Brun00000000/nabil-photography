'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'

const ease = [0.25, 0.1, 0.25, 1]
const sociais = ['FACEBOOK', 'TWITTER', 'LINKEDIN', 'INSTAGRAM']

export default function ContatoPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  return (
    <main style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ padding: '160px 80px 80px', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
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
            CONTATO
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(72px, 10vw, 140px)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#fff',
              lineHeight: 1,
              margin: 0,
            }}
          >
            Let&apos;s connect
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{
              width: '1px',
              height: '80px',
              background: 'rgba(255,255,255,0.15)',
              margin: '48px auto',
            }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.8,
              maxWidth: '400px',
              margin: '0 auto',
            }}
          >
            Disponível para retratos, trabalhos de viagem e colaborações criativas.
          </motion.p>
        </div>
      </section>

      {/* ── SEÇÃO PRINCIPAL ──────────────────────────────────── */}
      <section style={{ padding: '100px 80px' }}>
        <div className="contato-grid">

          {/* Coluna esquerda — informações */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="info-tag">INFORMAÇÕES</p>

            {/* Localização */}
            <div className="info-item">
              <p className="info-label">LOCALIZAÇÃO</p>
              <p className="info-value">Brasil</p>
              <div className="info-divider" />
            </div>

            {/* Email */}
            <div className="info-item">
              <p className="info-label">EMAIL</p>
              <a
                href="mailto:nabilsamiphotography@gmail.com"
                className="info-value info-link"
              >
                nabilsamiphotography@gmail.com
              </a>
              <div className="info-divider" />
            </div>

            {/* Redes sociais */}
            <div className="info-item">
              <p className="info-label">REDES SOCIAIS</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                {sociais.map(rede => (
                  <a
                    key={rede}
                    href="#"
                    className="social-link"
                  >
                    {rede}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Coluna direita — formulário */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="info-tag">ENVIAR MENSAGEM</p>

            <form
              onSubmit={e => e.preventDefault()}
              style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}
            >
              {[
                { label: 'NOME COMPLETO', name: 'name', type: 'text' },
                { label: 'EMAIL', name: 'email', type: 'email' },
                { label: 'ASSUNTO', name: 'subject', type: 'text' },
              ].map(({ label, name, type }) => (
                <div key={name}>
                  <label className="field-label">{label}</label>
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
              ))}

              <div>
                <label className="field-label">MENSAGEM</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="field-input field-textarea"
                />
              </div>

              <div>
                <button type="submit" className="submit-btn">
                  ENVIAR MENSAGEM
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="contato-footer">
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
          {['INSTAGRAM', 'TWITTER', 'FACEBOOK'].map(rede => (
            <a
              key={rede}
              href="#"
              className="footer-social"
            >
              {rede}
            </a>
          ))}
        </div>
      </footer>

      <style>{`
        .contato-grid {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: 80px;
          align-items: start;
        }

        .info-tag {
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.4em;
          color: rgba(255,255,255,0.4);
          margin-bottom: 40px;
        }

        .info-item {
          margin-bottom: 32px;
        }

        .info-label {
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.3);
          margin-bottom: 8px;
        }

        .info-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 300;
          font-style: italic;
          color: #fff;
          text-decoration: none;
        }

        .info-link {
          transition: color 0.3s ease;
        }

        .info-link:hover {
          color: rgba(255,255,255,0.6);
        }

        .info-divider {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin-top: 24px;
        }

        .social-link {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 400;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .social-link:hover { color: #fff; }

        .field-label {
          display: block;
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.15em;
          color: rgba(255,255,255,0.4);
          margin-bottom: 8px;
        }

        .field-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.15);
          color: #fff;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          padding: 12px 0;
          outline: none;
          border-radius: 0;
          transition: border-bottom-color 0.3s ease;
        }

        .field-input:focus {
          border-bottom-color: rgba(255,255,255,0.6);
        }

        .field-textarea {
          min-height: 120px;
          resize: none;
        }

        .submit-btn {
          background: #fff;
          color: #0a0a0a;
          border: none;
          padding: 16px 48px;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 0.2em;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .submit-btn:hover { background: rgba(255,255,255,0.85); }

        .contato-footer {
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 32px 80px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-social {
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.3);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-social:hover { color: #fff; }

        @media (max-width: 1024px) {
          .contato-grid { grid-template-columns: 1fr; gap: 60px; }
        }

        @media (max-width: 768px) {
          section { padding: 80px 24px !important; }
          .contato-footer { flex-direction: column; gap: 20px; padding: 32px 24px; }
        }
      `}</style>
    </main>
  )
}
