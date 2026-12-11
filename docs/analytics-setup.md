# Guaraní Performance Lab | Analytics setup

## Estado actual

La integración con Google Tag Manager está implementada. Producción tiene los IDs confirmados y la activación habilitada para el sitio oficial; Preview se mantiene apagado para no mezclar visitas de prueba con la audiencia real. El código necesita estar en el despliegue de `main` para que el dominio cargue la etiqueta.

- `NEXT_PUBLIC_GTM_ID`: `GTM-KPV3J7X9`, configurado para Preview en la branch `codex/website-padel-v2`.
- Google tag dentro de ese contenedor: Measurement ID `G-8SNFMY6PB3`.
- `NEXT_PUBLIC_ANALYTICS_ENABLED`: `false` en Preview y `true` en Production. En producción queda habilitado para el sitio oficial; validar los tags en Tag Assistant y los requisitos de privacidad aplicables.

El flujo GA4 corresponde a `https://guaraniperformance.idsflows.com/` y muestra que todavía no recibió datos. El script público del contenedor referencia el Measurement ID, pero no pude confirmar que cada evento custom tenga su tag GA4 publicado: la cuenta GTM no aparece en la lista de cuentas del usuario durante la revisión. Los IDs son públicos; nunca se debe incluir una clave privada ni datos personales en el dataLayer.

## Eventos enviados al dataLayer

| Evento | Cuándo | Parámetros seguros |
| --- | --- | --- |
| `page_view` | Al entrar o navegar a otra ruta interna. | `page_path` |
| `gpl_landing_view` | Visita de una vertical: Padel, Gym, Combat o Academy. | `category` |
| `view_item` | Visita a una ficha de programa. | `product` |
| `select_item` | Click para ver el formato de un plan. | `product` |
| `gpl_recommendation_complete` | Termina el orientador de programas. | `product`; nunca se envían respuestas |
| `gpl_cta_click` | Click en CTA instrumentado (incluye verticales de Home, Padel y recomendación). | `cta` con valores de una lista fija |
| `gpl_checkout_click` / `gpl_whatsapp_click` | Solo al habilitar esos enlaces en el futuro. | `product` |

La aplicación también emite `guarani:commerce` localmente para previsualización y control; ese evento no manda información a un servicio externo. No se registran nombres, correo, teléfono, respuestas del orientador ni identificadores de visitante propios.

## Configuración sugerida en GTM / GA4

1. Crear un Google tag de GA4 con el Measurement ID propio y definir `send_page_view` como `false`; la aplicación ya emite `page_view` en cada cambio de ruta.
2. Crear triggers de tipo Custom Event para `page_view`, `gpl_landing_view`, `view_item`, `select_item`, `gpl_recommendation_complete` y `gpl_cta_click`. Mapear a parámetros de evento los campos `page_path`, `category`, `product` y `cta`.
3. Enviar `view_item` y `select_item` como eventos recomendados de GA4. Mantener `gpl_*` como eventos propios. No configurar conversiones ni ingresos hasta que exista una acción real de registro, consulta o compra.
4. Verificar navegación interna sin duplicar `page_view`; no crear otro listener de historial si se usa el evento manual de la aplicación.
5. Antes de activar medición real, documentar aviso y consentimiento según la política aprobada para el sitio y revisar las etiquetas que el contenedor dispara. El sitio no instala banner ni toma una decisión legal por el negocio.

## Atribución de campañas

Para el perfil de Instagram, llevar a la persona directamente a Padel; no añadir una página tipo Linktree como paso obligatorio mientras el objetivo principal sea ese. Usar parámetros UTM diferentes en cada canal, por ejemplo:

`/padel?utm_source=instagram&utm_medium=social&utm_campaign=padel_prelaunch`

Si luego hay varios destinos reales (Padel, Gym, Academy, WhatsApp y contenido), una página propia `/enlaces` puede servir como hub de marca. Debe mantener Padel como acción principal y sus propios eventos para medir si aporta clics útiles. No replicar el checkout allí.

`gpl_recommendation_complete` mide que se terminó la orientación, no que se compró el programa. Los clics en WhatsApp se registran como intención de contacto con el producto o vertical; el sitio abre un mensaje prellenado, pero no lo envía, no guarda contactos y no confirma ventas. El checkout y los cobros online siguen desactivados.

## Meta Pixel

- ID: `3322221171299968` (conta de anúncios "CA - Guaraní Performance Lab"). Fica como fallback em `lib/meta-pixel.ts`; `NEXT_PUBLIC_META_PIXEL_ID` na Vercel sobrescreve e o valor `off` desliga o pixel.
- Carregado direto no `app/layout.tsx` (não via GTM). Se algum dia criar uma tag de Meta no GTM, remover uma das duas para não duplicar eventos.
- Eventos: `PageView` (primeira carga e cada navegação), `Lead` (clique em qualquer CTA de WhatsApp, com `content_name` = slug do produto ou `content_category` = modalidade) e `InitiateCheckout` (clique em "Comprar online", só aparece quando `lib/commerce.ts` tiver uma oferta aprovada com URL Hotmart).
- Desligados de propósito: advanced matching, eventos automáticos (`autoConfig` false) e PageView automático por mudança de histórico (`disablePushState`).
- Nunca enviar e-mail, telefone, nome, respostas do seletor nem qualquer dado de saúde ou treino.
- Conferir: Gerenciador de Eventos → pixel → Testar eventos → abrir o site pelo link gerado.
