import Hero from '../components/ui/Hero.jsx'
import Logo from '../components/ui/Logo.jsx'
import HomeIcons from '../components/HomeIcons.jsx'

// Home façon MAD : wordmark massif + 4 icônes, rien d'autre
export default function Home() {
  return (
    <div className="home-min">
      <Hero
        withLogo
        title={<><Logo className="hero-logo" /><span>Le Label<br />Records</span></>}
      />
      <HomeIcons />
    </div>
  )
}
