/*
  MAIN: the very first file that runs.
  You will rarely need to change this file.

  What it does:
    1. Finds <div id="root"> in index.html
    2. Puts the whole app inside it
    3. Wraps the app in two helpers:
       - HashRouter: lets the app switch screens (the address after the # sign)
       - StoreProvider: gives every screen access to tasks and settings
*/
import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { StoreProvider } from './data/store'
import App from './App'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </HashRouter>
  </React.StrictMode>
)

// Lets people install the app on their phone's home screen.
// Only switched on in the finished version (npm run build), not while you code.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register('./sw.js')
}
