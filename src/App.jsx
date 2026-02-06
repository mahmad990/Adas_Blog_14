import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import PostPage from './pages/PostPage'
import CategoryPage from './pages/CategoryPage'
import './styles/App.css'

function App() {
  return (
    <div className="app" dir="rtl">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:slug" element={<PostPage />} />
        <Route path="/category/:name" element={<CategoryPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
