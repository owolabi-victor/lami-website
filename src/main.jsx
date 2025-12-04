import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/globals.css'

console.log('🚀 App is initializing...')

const rootElement = document.getElementById('root')
if (!rootElement) {
  console.error('❌ Root element not found!')
  document.body.innerHTML = '<h1 style="color: red; padding: 50px;">Error: Root element not found!</h1>'
} else {
  try {
    const root = ReactDOM.createRoot(rootElement)
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    )
    console.log('✅ App rendered successfully')
  } catch (error) {
    console.error('❌ Error rendering app:', error)
    rootElement.innerHTML = `
      <div style="padding: 50px; color: red; font-family: sans-serif;">
        <h1>Error Rendering App</h1>
        <pre style="background: #f5f5f5; padding: 20px; border-radius: 4px; overflow: auto;">${error.toString()}</pre>
        <pre style="background: #f5f5f5; padding: 20px; border-radius: 4px; overflow: auto;">${error.stack}</pre>
      </div>
    `
  }
}
