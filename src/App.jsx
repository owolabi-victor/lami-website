import { BrowserRouter } from 'react-router-dom'
import Router from './router'
import { CartProvider } from './contexts/CartContext'
import { ToastProvider } from './contexts/ToastContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { UserProvider } from './contexts/UserContext'
import MainLayout from './components/layouts/MainLayout'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ThemeProvider>
          <UserProvider>
            <CartProvider>
              <ToastProvider>
                <MainLayout>
                  <Router />
                </MainLayout>
              </ToastProvider>
            </CartProvider>
          </UserProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App
