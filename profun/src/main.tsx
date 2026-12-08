import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { loadAndApplyCms } from './cms'
import { setLocalWp } from '../../shared/wp'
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
