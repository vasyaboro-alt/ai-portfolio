import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { About } from './components/About/About'
import { Skills } from './components/Skills/Skills'
import { Gallery } from './components/Gallery/Gallery'
import { Certificates } from './components/Certificates/Certificates'
import { Projects } from './components/Projects/Projects'
import { Services } from './components/Services/Services'
import { WorkProcess } from './components/WorkProcess/WorkProcess'
import { Contacts } from './components/Contacts/Contacts'
import { Footer } from './components/Footer/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Gallery />
        <Certificates />
        <Projects />
        <Services />
        <WorkProcess />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}

export default App
