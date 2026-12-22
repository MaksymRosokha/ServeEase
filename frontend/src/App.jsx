import { useState } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { CustomerProvider } from './context/CustomerContext'
import Home from './pages/Home'
import Login from './pages/Login'
import CustomerBookingDetail from './pages/customer/CustomerBookingDetail'
import CustomerBookings from './pages/customer/CustomerBookings'
import CustomerBrowse from './pages/customer/CustomerBrowse'
import CustomerHistory from './pages/customer/CustomerHistory'
import CustomerLayout from './pages/customer/CustomerLayout'
import CustomerNotifications from './pages/customer/CustomerNotifications'
import CustomerOverview from './pages/customer/CustomerOverview'
import CustomerProfile from './pages/customer/CustomerProfile'
import CustomerProviders from './pages/customer/CustomerProviders'
import CustomerReviews from './pages/customer/CustomerReviews'

function PublicLayout({ onSelectCategory }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-navy-900">
      <Navbar onSelectCategory={onSelectCategory} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer onSelectCategory={onSelectCategory} />
    </div>
  )
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  return (
    <CustomerProvider>
      <Routes>
        <Route element={<PublicLayout onSelectCategory={setSelectedCategory} />}>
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
        </Route>

        <Route path="/customer" element={<CustomerLayout />}>
          <Route index element={<CustomerOverview />} />
          <Route path="browse" element={<CustomerBrowse />} />
          <Route path="providers" element={<CustomerProviders />} />
          <Route path="bookings" element={<CustomerBookings />} />
          <Route path="bookings/:id" element={<CustomerBookingDetail />} />
          <Route path="history" element={<CustomerHistory />} />
          <Route path="reviews" element={<CustomerReviews />} />
          <Route path="notifications" element={<CustomerNotifications />} />
          <Route path="profile" element={<CustomerProfile />} />
        </Route>
      </Routes>
    </CustomerProvider>
  )
}
