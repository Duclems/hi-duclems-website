import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { LanguageProvider } from './i18n/LanguageContext'

export async function render(url: string) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <LanguageProvider>
        <AppRoutes />
      </LanguageProvider>
    </StaticRouter>,
  )

  return await new Response(prelude).text()
}
