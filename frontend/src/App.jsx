import { useState } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { AdminProvider } from './context/AdminProvider'
import { AuthProvider } from './context/AuthProvider'
import { CustomerProvider } from './context/CustomerProvider'
import { ProviderProvider } from './context/ProviderProvider'
import { ThemeProvider } from './context/ThemeProvider'
import Home from './pages/Home'
import Login from './pages/Login'
import AdminApprovals from './pages/admin/AdminApprovals'
import AdminCategories from './pages/admin/AdminCategories'
import AdminComplaints from './pages/admin/AdminComplaints'
import AdminCustomers from './pages/admin/AdminCustomers'
import AdminLayout from './pages/admin/AdminLayout'
import AdminNotifications from './pages/admin/AdminNotifications'
import AdminOverview from './pages/admin/AdminOverview'
import AdminProfile from './pages/admin/AdminProfile'
import AdminProviders from './pages/admin/AdminProviders'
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
import ProviderAvailability from './pages/provider/ProviderAvailability'
import ProviderLayout from './pages/provider/ProviderLayout'
import ProviderNotifications from './pages/provider/ProviderNotifications'
import ProviderOverview from './pages/provider/ProviderOverview'
import ProviderProfile from './pages/provider/ProviderProfile'
import ProviderRequests from './pages/provider/ProviderRequests'
import ProviderReviews from './pages/provider/ProviderReviews'
import ProviderServices from './pages/provider/ProviderServices'

function PublicLayout({ onSelectCategory }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink-900">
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
    <ThemeProvider>
      <AuthProvider>
        <CustomerProvider>
          <ProviderProvider>
            <AdminProvider>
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

                <Route path="/provider" element={<ProviderLayout />}>
                  <Route index element={<ProviderOverview />} />
                  <Route path="services" element={<ProviderServices />} />
                  <Route path="requests" element={<ProviderRequests />} />
                  <Route path="availability" element={<ProviderAvailability />} />
                  <Route path="reviews" element={<ProviderReviews />} />
                  <Route path="notifications" element={<ProviderNotifications />} />
                  <Route path="profile" element={<ProviderProfile />} />
                </Route>

                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminOverview />} />
                  <Route path="customers" element={<AdminCustomers />} />
                  <Route path="providers" element={<AdminProviders />} />
                  <Route path="approvals" element={<AdminApprovals />} />
                  <Route path="categories" element={<AdminCategories />} />
                  <Route path="complaints" element={<AdminComplaints />} />
                  <Route path="notifications" element={<AdminNotifications />} />
                  <Route path="profile" element={<AdminProfile />} />
                </Route>
              </Routes>
            </AdminProvider>
          </ProviderProvider>
        </CustomerProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
