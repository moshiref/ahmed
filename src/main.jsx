import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Note: StrictMode is intentionally not used here. The opening cinematic
// (Gate) and the background wedding-song playback are one-time, stateful,
// imperative sequences (GSAP timeline + <audio>) — StrictMode's dev-only
// double-invoking of effects would visibly replay the gate/audio twice on
// load, which is misleading during development even though it's harmless
// in production. Standard React best-practices still apply everywhere else.
createRoot(document.getElementById('root')).render(<App />)
