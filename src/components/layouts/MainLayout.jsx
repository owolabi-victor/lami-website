import Header from '../organisms/Header/Header'
import Footer from '../organisms/Footer/Footer'
import TopBanner from '../organisms/TopBanner/TopBanner'

/**
 * Main layout component that wraps all pages
 * @param {object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBanner />
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  )
}

export default MainLayout
