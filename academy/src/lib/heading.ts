import { useLocation } from 'react-router-dom'

/* The page's main title is an h1 on its own page and an h2 when the same section sits on Home */
export const usePageHeading = () => (useLocation().pathname === '/' ? 'h2' : 'h1') as 'h1' | 'h2'
