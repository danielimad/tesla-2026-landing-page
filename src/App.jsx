import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Specs from './components/Specs.jsx'
import Signup from './components/Signup.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <div className="relative min-h-screen bg-tesla-black text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Specs />
        <Signup />
      </main>
      <Footer />
    </div>
  )
}
