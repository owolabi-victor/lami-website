import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import ProductList from './pages/Products/ProductList'
import ProductDetail from './pages/Products/ProductDetail'
import Cart from './pages/Cart/Cart'
import Checkout from './pages/Checkout/Checkout'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Profile from './pages/Profile/Profile'
import NotFound from './pages/NotFound/NotFound'

// Need Help pages
import Account from './pages/Account/Account'
import Returns from './pages/Returns/Returns'
import Tracking from './pages/Tracking/Tracking'
import Orders from './pages/Orders/Orders'
import Purchase from './pages/Purchase/Purchase'
import AppDownload from './pages/App/App'
import GiftCard from './pages/GiftCard/GiftCard'
import Service from './pages/Service/Service'

// Information pages
import Support from './pages/Support/Support'
import License from './pages/License/License'
import Dispute from './pages/Dispute/Dispute'
import Locality from './pages/Locality/Locality'
import About from './pages/About/About'
import Policies from './pages/Policies/Policies'
import Terms from './pages/Terms/Terms'

// Company Details pages
import Careers from './pages/Careers/Careers'
import Blog from './pages/Blog/Blog'
import Affiliate from './pages/Affiliate/Affiliate'
import Contact from './pages/Contact/Contact'

function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      
      {/* Need Help routes */}
      <Route path="/account" element={<Account />} />
      <Route path="/returns" element={<Returns />} />
      <Route path="/tracking" element={<Tracking />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/purchase" element={<Purchase />} />
      <Route path="/app" element={<AppDownload />} />
      <Route path="/gift-card" element={<GiftCard />} />
      <Route path="/service" element={<Service />} />
      
      {/* Information routes */}
      <Route path="/support" element={<Support />} />
      <Route path="/license" element={<License />} />
      <Route path="/dispute" element={<Dispute />} />
      <Route path="/locality" element={<Locality />} />
      <Route path="/about" element={<About />} />
      <Route path="/policies" element={<Policies />} />
      <Route path="/terms" element={<Terms />} />
      
      {/* Company Details routes */}
      <Route path="/careers" element={<Careers />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/affiliate" element={<Affiliate />} />
      <Route path="/contact" element={<Contact />} />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default Router
