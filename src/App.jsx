import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import DevNav from './components/DevNav.jsx'
import Home from './pages/Home.jsx'
import Games from './pages/Games.jsx'
import Support from './pages/Support.jsx'
import DeveloperHome from './pages/DeveloperHome.jsx'
import Projects from './pages/Projects.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'
import RollingHome from './pages/projects/RollingHome.jsx'
import D3Companion from './pages/projects/D3Companion.jsx'
import Prism from './pages/projects/Prism.jsx'
import SvgConverter from './pages/projects/SvgConverter.jsx'
import GaiaPlantCare from './pages/projects/GaiaPlantCare.jsx'
import InteractiveStories from './pages/projects/InteractiveStories.jsx'
import Miranor from './pages/projects/Miranor.jsx'

function App() {
  return (
    <>
      <Nav />
      <DevNav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/support" element={<Support />} />
          {/* The developer's own work, behind the footer's link; the old addresses all still work */}
          <Route path="/developer" element={<DeveloperHome />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects/rolling-home" element={<RollingHome />} />
          <Route path="/projects/d3-companion" element={<D3Companion />} />
          <Route path="/projects/prism" element={<Prism />} />
          <Route path="/projects/svg-converter" element={<SvgConverter />} />
          <Route path="/projects/gaia-plant-care" element={<GaiaPlantCare />} />
          <Route path="/projects/interactive-stories" element={<InteractiveStories />} />
          <Route path="/projects/miranor" element={<Miranor />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
