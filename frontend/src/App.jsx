import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  return (
    <div className="flex min-h-screen flex-col bg-surface text-navy-900">
      <Navbar onSelectCategory={setSelectedCategory} />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            }
          />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <Footer onSelectCategory={setSelectedCategory} />
    </div>
  )
}
