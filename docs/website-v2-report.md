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
- Se conservaron las fotografías de identidad que ya estaban en el proyecto; no se generaron imágenes nuevas en este refinamiento.
- Los pagos online y el almacenamiento automático de contactos siguen desactivados.

## Verificación realizada

- `npm run typecheck`: correcto.
- `npm run build`: correcto; 37 rutas estáticas.
- Inspección visual local: Home, Combat, Academy y detalle de programa en desktop; Padel y detalle de programa en móvil a 390 px.
- `git diff --check`: correcto antes del commit.

## Alcance y límites

- Los CTA de WhatsApp abren una consulta preescrita, no envían el mensaje automáticamente ni registran a la persona en una lista.
- Compra y cobro web permanecen deshabilitados.
- El contenido de entrenamiento sigue sujeto a revisión profesional antes de abrir inscripciones.
- Las fotografías podrán renovarse en una etapa posterior con los nuevos materiales visuales.
