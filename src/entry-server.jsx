// Render del lado del servidor, usado solo en el build (scripts/prerender.js)
// para que el HTML publicado ya traiga el texto de la página y Google y las IAs lo lean sin ejecutar JavaScript.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/* eslint-disable react-refresh/only-export-components -- este archivo solo se usa en el build, no en el navegador */

// Lo usa scripts/prerender.js para armar el FAQPage (datos estructurados para Google)
export { FAQ_ITEMS } from './contenido.js'

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
