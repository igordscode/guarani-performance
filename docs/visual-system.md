# Guaraní Performance Lab — Sistema visual V2

## Fundamento

- Marca: Guaraní Performance Lab.
- Firma: **Tu potencial. En evolución.**
- Pilares: **Entrenamiento. Ciencia. Rendimiento.**
- Dirección creativa: **The Art of Performance.**
- Idiomas: español de Paraguay, con voseo natural, y portugués brasileño (`/pt-br`).

## Tokens de color

| Token | Valor | Uso |
| --- | --- | --- |
| Carbon Black | `#080B08` | Fondo y base de alto contraste. |
| Performance Gold | `#DDB54C` | Firma, énfasis y llamadas principales. |
| Pure White | `#F5F5F5` | Texto y superficies oscuras. |
| Deep Green | `#09271F` | Secciones institucionales y narrativa. |
| Electric Lime | `#B5FF00` | Foco visible accesible; no se usa como decoración. |
| Editorial Paper | `#E9E7DF` | Superficie del selector para contraste de lectura. |

Los tokens oficiales solicitados están declarados en `app/globals.css`. El color de papel es un apoyo editorial, no reemplaza la paleta principal. Tipografía: display condensada de sistema con alternativas nativas; texto corrido Arial/Helvetica. No se incorporaron fuentes externas ni licencias adicionales.

## Marca y activos

| Archivo público | Origen | Uso |
| --- | --- | --- |
| `public/images/guarani-wordmark.webp` | `Identidade visual/Logo Dourado Guaraní Performance Lab-1.png` del workspace proporcionado por Igor. | Wordmark oficial horizontal en navegación; conserva la forma del raster maestro. |
| `public/images/padel-focus.webp` | `Identidade visual/Posts/Padel Athlete’s Pre-Match Focus-2.png` del workspace proporcionado por Igor. | Fotografía de portada en Home y Padel; optimizada a WebP para web. |

Los originales permanecen en la carpeta de identidad. El wordmark de origen tiene fondo negro, integrado visualmente con `mix-blend-mode: screen`; no se redibujó la marca. El repositorio no contiene todavía la familia completa de fotos aprobadas del Build Pack. No se usan imágenes externas, mockups ni documentos del paquete pago.

## Componentes editoriales

- Firma común y navegación: `app/layout.tsx` y `components/SiteChrome.tsx`.
- Home multivertical: `components/HomeLanding.tsx`.
- Landing Padel: `components/PadelLanding.tsx`.
- Orientador comercial: `components/ProgramSelector.tsx`.
- Fichas y estados de productos conservan las rutas existentes `/programas/[slug]`.
- Las verticales Gym y Academy permanecen separadas como secciones en desarrollo; Football y Combat se identifican como futuras, sin prometer disponibilidad.

La composición utiliza márgenes amplios, títulos editoriales, líneas de navegación y divisiones funcionales. El verde eléctrico queda reservado al foco visible. Movimiento discreto; `prefers-reduced-motion` desactiva animaciones y desplazamiento suave.

## Límites de publicación

Los precios se muestran como valores aprobados para una prueba futura, no como evidencia de demanda. No hay checkout. Los CTA de WhatsApp abren mensajes prellenados para consultar por un plan o expresar interés en el lanzamiento; el sitio no conserva los datos ni agrega automáticamente a una lista. El paquete de entrenamiento y las credenciales siguen en revisión; no se ofrecen materiales pagos.

## Refinamiento de verticales

- La página principal destaca Padel, Gym y Combat con fotografías recortadas desde la carpeta de identidad entregada por el propietario del proyecto.
- Academy tiene una sección independiente de próxima apertura; no se presenta como una vertical de entrenamiento disponible.
- Las páginas Gym y Combat utilizan sus fotografías correspondientes. Combat ahora muestra una sección de lanzamiento en preparación en lugar de un catálogo vacío.
- La propuesta no muestra como pendiente la cualificación personal del responsable; mantiene claros el estado de preparación, la revisión pendiente del programa y sus límites.
- La página Academy organiza los avisos generales y el contacto de WhatsApp en un bloque informativo al pie de la biblioteca.
- Las rutas de Home, Padel, Gym, Combat, Academy, programas, experiencia y calendario de entrenamiento tienen una versión en portugués brasileño.
- Combat y Academy aparecen en la navegación compartida.
