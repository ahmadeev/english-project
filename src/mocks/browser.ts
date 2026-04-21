import { setupWorker } from 'msw/browser'
import { handlers } from './handlers/index.ts'

const worker = setupWorker(...handlers)

export async function enableMocking() {
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: '/mockServiceWorker.js',
    },
  })
}
