import './index.css'
import './App.css';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Features } from './components/Features';
import { Testimonals } from './components/Testimonal';
import { Navbar } from './components/Navbar';
import { Blog } from './components/Blog';

export const App = () => {
  return (
    <>
      <Navbar />
      <Home />
      <Features />
      <Blog />
      <Testimonals />
      <Footer />
    </>
  )
}

export default App;
