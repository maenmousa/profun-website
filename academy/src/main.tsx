import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// Old links (…/index.html#/about) move to the real page address (/academy/about)
{
  const { pathname, hash, search } = window.location
  const fromHash = hash.startsWith('#/')
  const path = fromHash ? '/academy' + hash.slice(1) : pathname.replace(/\/index\.html$/, '/')
  if (fromHash || path !== pathname) history.replaceState(null, '', fromHash ? path : path + search + hash)
}
import { loadAndApplyCms } from './cms'

/* Load the dashboard content first (max 1.5s), then start the site with it */
loadAndApplyCms()
  .catch(() => {})
  .finally(() =>
    import('./App').then(({ default: App }) =>
      ReactDOM.createRoot(document.getElementById('root')!).render(
        <React.StrictMode>
          <App />
        </React.StrictMode>,
      ),
    ),
  )
