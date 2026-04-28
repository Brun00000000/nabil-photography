import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Portfolio from '@/components/Portfolio'
import Sobre from '@/components/Sobre'
import BlogPreview from '@/components/BlogPreview'
import Contato from '@/components/Contato'

export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <Portfolio />
      <Sobre />
      <BlogPreview />
      <Contato />
    </>
  )
}
