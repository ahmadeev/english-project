import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { AppProviders } from './app/providers/AppProviders.tsx'
import './index.css'

function shouldEnableMocking() {
  return true;
  // return import.meta.env.DEV && import.meta.env.VITE_USE_MSW !== 'false'
}

async function bootstrap() {
  if (shouldEnableMocking()) {
    const { enableMocking } = await import('./mocks/browser.ts')

    await enableMocking()
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppProviders>
        <App />
      </AppProviders>
    </StrictMode>,
  )
}

void bootstrap()
