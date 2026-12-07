# Guaraní Padel V2 — Entrega de implementación

- Branch: `codex/website-padel-v2`
- Commit enviado: `6ebc782d418ff4fd3012efa882e04b297c15cc38` (`feat: evolui site e landing de padel`)
- Preview local: `http://localhost:3000/padel`
- Sitio oficial: `https://github.com/igordscode/guarani-performance`
- Vercel: preview automático pendiente de aparecer para este SHA; el último chequeo no encontró deployment.

## Cambios

- Home multivertical y navegación compartida con la marca oficial.
- Landing `/padel` con narrativa, ciclo previsto, materiales, comparación de tres planes, FAQ y orientador comercial.
- Precios mostrados como prueba futura; pagos online y captura automatizada de datos siguen desactivados. Los enlaces de WhatsApp preparan una consulta de contacto y requieren que la persona revise y envíe el mensaje.
- Integrados el wordmark horizontal y la fotografía Padel proporcionados en la carpeta de identidad, optimizados para web.
- Gym y Academy siguen accesibles como verticales en desarrollo; Football y Combat no se presentan como disponibles.

## Verificación ejecutada

- `npm run typecheck`: correcto.
- `npm run build`: correcto; las 19 páginas estáticas se generaron.
- Inspección visual en Chrome: desktop y viewport móvil. El flujo, la jerarquía, la oferta, la navegación y el selector se inspeccionaron. Las capturas persistentes se deben adjuntar cuando el preview de Vercel esté disponible.
- GitHub: push confirmado; branch remota creada y limpia.

## Pendientes/gates

- Lista de interés: sin destino/backend confirmado; el sitio explica que no recopila datos. No se finge un formulario.
- Profesional: formación, habilitación y alcance permanecen por verificar.
- Material del programa sujeto a revisión; no se publican documentos pagos.
- Falta confirmar deployment Vercel, inspección del preview remoto y actualizar GPL-OPS con su URL definitiva.
- No se realizó merge a producción, no se publicó ningún pago ni se inició cobro.

## Refinamiento visual posterior

- Se reemplazaron ornamentos geométricos por fotografías de Padel, Gym y Combat provenientes de la carpeta de identidad existente.
- Las verticales destacadas ahora son Padel, Gym y Combat; Academy tiene una página y un espacio propios con estado “Próximamente”.
- Se retiraron aros, marcadores circulares y otros motivos sin función de contenido.
