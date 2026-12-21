# Agentes de Claude Code (tomados de ECC)

Estos 7 archivos son subagentes de Claude Code copiados sin cambios de
[affaan-m/ECC](https://github.com/affaan-m/ECC) (commit 2cf567c, licencia MIT, ver `ECC-LICENSE.txt`).
No se ejecutó el instalador de ECC: no hay hooks, comandos, MCP ni dependencias nuevas.
Son herramientas para quien trabaja en el código; no afectan al sitio publicado.

| Agente | Para qué sirve en este sitio |
|---|---|
| `code-reviewer` | Revisar cada cambio antes de publicarlo |
| `security-reviewer` | Buscar secretos, XSS y problemas en el formulario |
| `silent-failure-hunter` | Detectar errores que se ocultan (por ejemplo, el formulario que dice "enviado" sin enviar nada) |
| `seo-specialist` | Títulos, meta descripciones, JSON-LD, sitemap y robots |
| `a11y-architect` | Accesibilidad WCAG 2.2: contraste, etiquetas, teclado |
| `performance-optimizer` | Velocidad de carga, imágenes y Core Web Vitals |
| `marketing-agent` | Textos de landing, correos y redes |

Uso: en Claude Code, dentro de este repositorio, pide por ejemplo
"usa el agente seo-specialist para auditar nerdy-academy-site/index.html".

Nota: algunos agentes citan skills de ECC (`security-review`, `skills/seo`, `accessibility`,
`marketing-campaign`, etc.) que no se instalaron. Funcionan igual sin ellas.
