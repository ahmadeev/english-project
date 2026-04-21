import { setupWorker } from 'msw/browser'
import { handlers } from './handlers/index.ts'

const worker = setupWorker(...handlers)

export async function enableMocking() {
  const workerUrl = new URL(
    `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    window.location.href,
  )

  await worker.start({
    onUnhandledRequest: 'bypass',
    findWorker(scriptUrl) {
      return scriptUrl === workerUrl.href
    },
    serviceWorker: {
      url: workerUrl.href,
    },
  })
}
