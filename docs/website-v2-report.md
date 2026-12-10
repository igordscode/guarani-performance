# Guaraní Performance Lab — refinamiento del sitio

- Rama de trabajo: `codex/website-padel-v2`.
- Repositorio: `https://github.com/igordscode/guarani-performance`.
- Sitio: `https://guaraniperformance.idsflows.com/`.
- Los cambios enviados a `main` activan la publicación automática en Vercel.

## Cambios entregados

- Navegación y páginas con selector entre español y portugués brasileño. La versión PT-BR vive bajo `/pt-br`; las rutas existentes mantienen el español.
- Secciones de Padel, Gym, Combat y Academy localizadas. Combat explica que la propuesta sigue en preparación y permite iniciar una consulta por WhatsApp.
- La página de Padel y los detalles de los programas tienen textos y CTA localizados. Los botones de consulta muestran texto legible con contraste alto y preparan un mensaje para que la persona lo revise y envíe.
- Las listas de entregables ya no usan el símbolo “+”, que podía sugerir que eran controles expandibles.
- En Academy, el aviso educativo y de privacidad quedó en un bloque informativo al pie de la biblioteca de cursos.
- Se retiró de la experiencia pública el texto personal sobre la verificación de credenciales. El programa sigue identificado como propuesta en preparación.
- Se integraron derivados WebP ligeros de los originales de GPL-DAM v1.1. Las imágenes nuevas usan ubicaciones distintas por sección, conservando la fotografía original en Downloads.
- Los pagos online y el almacenamiento automático de contactos siguen desactivados.

## Verificación realizada

- `npm run typecheck`: correcto.
- `npm run build`: correcto; 37 rutas estáticas.
- Inspección visual local: Home, Padel, Gym, Combat y Academy en desktop; Home, Padel, Gym, Combat y Academy en móvil a 390 px. Sin desbordamiento horizontal en las páginas revisadas.
- `git diff --check`: correcto antes del commit.

## Integración GPL-DAM v1.1 — 7 de diciembre de 2026

La fuente de verdad sigue siendo el Asset Registry acumulativo en Notion, con sus 24 activos y metadatos. El mapa de uso en la aplicación está en `lib/dam-assets.ts`; cada foto renderizada expone también su `data-asset-id`. Los archivos WebP siguientes se derivaron de los originales locales de Downloads, sin alterar los originales.

| Asset ID | Aplicación en el sitio | Estado / restricción aplicada |
| --- | --- | --- |
| GPL-DAM-013 | Home hero | Primary; ilustrativo, no representa cliente ni instrucción técnica |
| GPL-DAM-022 | Tarjeta Padel en Home | Primary; imagen ilustrativa, no implica producto físico en venta |
| GPL-DAM-019 | Tarjeta Gym en Home | Complementary; no se presentan como propias las instalaciones ni como válidos los pesos marcados |
| GPL-DAM-021 | Tarjeta Combat en Home | Complementary; imagen de equipo editorial, no de una instalación propia |
| GPL-DAM-003 | Tarjeta Academy en Home | Complementary; visual editorial de hábitos, sin prescripción nutricional |
| GPL-DAM-012 | Hero de la página Padel | Complementary; acción secundaria ilustrativa |
| GPL-DAM-023 | Sección “Entre partidos” en Padel | Primary; la imagen no se presenta como tutorial de grip |
| GPL-DAM-014 | Hero de Gym | Primary; no valida técnica ni carga |
| GPL-DAM-018 | Editorial de fuerza en Gym | Complementary; la numeración visible no se usa como carga recomendada |
| GPL-DAM-024 | Editorial Upper Lower en Gym | Complementary; imagen ilustrativa, no demostración técnica validada |
| GPL-DAM-017 | Hero de Combat | Primary; no se infiere que el espacio fotografiado pertenezca a Guaraní |
| GPL-DAM-020 | Preparación en Combat | Primary; escena editorial, no tutorial de vendaje o golpe |
| GPL-DAM-001 | Hero de Academy | Primary; movilidad ilustrativa, no instrucción técnica |
| GPL-DAM-002 | Curso de nutrición de Academy | Primary; contenido educativo general, no plan alimentario |
| GPL-DAM-004 | Curso de suplementación de Academy | Primary; la escena no acredita producto, dosis ni evidencia científica |
| GPL-DAM-015 | Curso de preparación y recuperación de Academy | Complementary; escena editorial, no instrucción de foam roller |

En la integración GPL-DAM v1.1 inicial no se integraron activos `Needs Refinement` ni se reutilizó la galería como imagen de producción. Sus 16 derivaciones WebP pesan 1.389.366 bytes en conjunto; sus originales locales correspondientes suman 23.800.714 bytes, una reducción de alrededor del 94% para esos recursos visuales. Se conservaron las dimensiones originales hasta 2.048 px de ancho. Typecheck y build de Next.js correctos; el build estático generó las 37 rutas del sitio.

## Website Visual Asset Map — adenda selectiva GPL-DAM V2

Aplicación limitada a los tres recursos seleccionados por Igor. Las demás fotografías, heroes, textos, layout, CTAs y ofertas permanecen sin cambios.

| Asset ID | Única ubicación | Tratamiento y comprobación |
| --- | --- | --- |
| GPL-DAM-009 V2 | Hero de `/programas/padel-program` | Mockup conceptual de la propuesta digital. Los nombres START, TRAIN, MOVE, RECOVER y TRACK corresponden respectivamente al manual, calendario, fichas, guía de preparación/recuperación y registro de los PDFs v0.4 en `C:\\Users\\TestP\\IFBB\\Guarani_Padel_v0.4\\PDF`. `06_Revision_y_prontitud.pdf` es un registro interno de revisión profesional, no una entrega de atleta, y por eso no aparece. La imagen no debe interpretarse como libros físicos incluidos. La contratación sigue desactivada y todos los PDFs continúan marcados como borrador para revisión profesional. |
| GPL-DAM-006 V2 | Tarjeta Academy de la Homepage | Reemplaza únicamente la imagen de esa tarjeta. Incluye atlas anatómico, tablet con silueta, material de notas y raqueta. El emblema de la raqueta es visualmente compatible con el símbolo oficial de alas; a este tamaño no es posible afirmar coincidencia pixel a pixel. Notas y diagramas son cenográficos: la tarjeta no los presenta como clase, método propio ni contenido final. |
| GPL-DAM-005 V2 | Tarjeta “Suplementación: evidencia y seguridad” en Academy | Recipiente sin marca, agua, dosificador y cuaderno. Los trazos del cuaderno son cenográficos, no evidencia ni recomendación. No se cambió el copy ni se sugiere producto o dosis. |

Los tres originales fueron contrastados por SHA-256 con las entradas GPL-DAM-009 V2, 006 V2 y 005 V2 del Registry y permanecen intactos. Solo se generaron derivados WebP a las dimensiones originales: 009 V2 (89.966 bytes), 006 V2 (70.954 bytes) y 005 V2 (57.090 bytes). La implementación está mapeada en `lib/dam-assets.ts`. Se conserva el estado editorial preexistente del Registry y se documenta esta selección y sus límites de uso.

## Alcance y límites

- Los CTA de WhatsApp abren una consulta preescrita, no envían el mensaje automáticamente ni registran a la persona en una lista.
- Compra y cobro web permanecen deshabilitados.
- El contenido de entrenamiento sigue sujeto a revisión profesional antes de abrir inscripciones.
- Las fotografías podrán renovarse en una etapa posterior con los nuevos materiales visuales.

## Academy hero — actualización selectiva GPL-DAM (07/12/2026)

Se creó el registro GPL-DAM-025 para la fotografía `Athlete_studying_sports_anatomy_…_1c1b35a5.jpg` (1376×768, JPEG, 877.079 bytes; SHA-256 `F0EF814FE0086571891942E42C92216D96949C981E71BE4685645AA0EF387CA7`). El original permanece intacto en Downloads y también fue adjuntado al Asset Registry de Notion. Su derivado WebP `GPL-DAM-025_academy-study-hero.webp` conserva las dimensiones originales y pesa 59.168 bytes.

El mapa de implementación asigna GPL-DAM-025 exclusivamente a `/academy`. La versión `/pt-br/academy` mantiene GPL-DAM-001 y su fotografía anterior. El encuadre `background-position: 52% center` fue revisado en el viewport desktop predeterminado y a 390×844: se mantienen visibles el rostro, ambas manos y el libro abierto, sin alterar el layout, copy, CTAs, tarjetas o cualquier otra fotografía. Igor aprobó visualmente esta aplicación el 07/12/2026; el mapeo quedó LOCKED y se incluye en el siguiente despliegue de producción.

La segunda fotografía, `Man_studying_sports_anatomy_book_921bec54.jpg` (1376×768, JPEG, 762.489 bytes; SHA-256 `EF50349F5F9C1DDB229A440B9FBE9BDD87C6FD0FC7F505EFFB86A454686E3238`), queda en Notion como GPL-DAM-026, estado Complementary / AVAILABLE. No se genera derivado web ni se asigna a un componente.

## Copy — Gym e faixa de Padel (07/12/2026)

Retiradas as frases de ressalva editorial do cabeçalho de imagens do Gym em espanhol e português, e a faixa “PRE-LANZAMIENTO / SIN COBROS” (PT: “PRÉ-LANÇAMENTO / SEM COBRANÇA”) da faixa-resumo do Padel. Nenhuma oferta, CTA, preço ou recurso comercial foi habilitado ou alterado.

## Homepage hero — GPL-DAM-027

A imagem fornecida Guaraní Performance Arena Collage.png foi registrada como GPL-DAM-027 (1672×941 PNG; SHA-256 644206bb3c35dfe3de36fbeab388530e76c0818f42ff21589b7a4e17a76ab44). O derivado GPL-DAM-027_home-performance-arena.webp preserva as dimensões e pesa 86.842 bytes. Aplicação exclusiva no hero da Homepage, com enquadramento à direita para acomodar o foco das modalidades; alt text e legenda agora descrevem a composição multivertical. Nenhuma outra imagem foi substituída. O asset é editorial e não deve ser interpretado como prova de instalações, atletas contratados ou resultados.
