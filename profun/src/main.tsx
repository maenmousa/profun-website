import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { loadAndApplyCms } from './cms'
import { setLocalWp } from '../../shared/wp'

// Old links (…/index.html#/about) move to the real page address (/profun/about)
{
  const { pathname, hash, search } = window.location
  const fromHash = hash.startsWith('#/')
  const path = fromHash ? '/profun' + hash.slice(1) : pathname.replace(/\/index\.html$/, '/')
  if (fromHash || path !== pathname) history.replaceState(null, '', fromHash ? path : path + search + hash)
}
import wpFiles from './wp-manifest.json'

// Old profun.com images already copied into this site are served from here
setLocalWp(wpFiles as string[], './wp/')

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
