import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import About from './pages/About'
import Auth from './pages/Auth'
import Mag from './pages/Mag'
import Assemble from './pages/Assemble'
import NotFound from './pages/NotFound'
import Dashboard from './pages/Dashboard'
import { useAuth } from './context/AuthContext'

function DashboardRoute() {
  const { user } = useAuth()
  return user ? <Dashboard /> : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:slug" element={<Product />} />
        <Route path="cart" element={<Cart />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route path="mag" element={<Mag />} />
        <Route path="assemble" element={<Assemble />} />
        <Route path="dashboard" element={<DashboardRoute />} />
        <Route path="login" element={<Auth mode="login" />} />
        <Route path="register" element={<Auth mode="register" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
