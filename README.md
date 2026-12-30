# Academia — 03.03.03: DEMO y encabezado compartido

## Cambios
- Actualización visual de la pantalla inicial DEMO: presentación compacta, cuatro módulos originales (3 bloques, 3 audios, 3 exámenes y 3 ejercicios), mismos destinos y CTA de planes.
- HeaderAcademia: selector de tema conectado al mismo ThemeContext de la portada, colores de academyUI, menú adaptable a distintas pantallas. Se mantienen los elementos originales del menú, el perfil, cierre de sesión y enlaces a PRO.
- Corrección de márgenes simétricos de la portada pública.
- Sin cambios en la navegación configurada, layouts, guards, Firebase, Stripe, backend, contenido de las lecciones ni progreso. No se toca el índice de /academia ni el aula PRO (salvo su encabezado compartido).

## Instalación
Requiere que esté aplicada la base 03.03.01 COMPLETO y la portada 03.03.02.
Descomprimir el ZIP en Descargas y ejecutar desde la raíz del frontend:
```bash
node "$HOME/Downloads/Academia_03_03_03_DEMO/aplicar.mjs"
npm run build
```
El instalador verifica los hashes del archivo completo (normalizando CRLF), valida todos los destinos antes de escribir, guarda originales en Descargas y detiene la instalación si difieren de los revisados. No realiza deploy, commits ni modifica otros archivos. En caso de error durante la escritura, intenta restaurar los originales.

## Verificación local posterior
- Abrir / y /academia/demo; comprobar márgenes y tarjetas.
- Probar claro, oscuro y sistema desde la portada y desde la DEMO; la preferencia debe conservarse al navegar y recargar.
- Pulsar los cuatro módulos, volver a inicio y comprobar el acceso a planes (sin completar una compra).
- Comprobar menú de perfil, desplegable móvil, y si ya se dispone de una sesión PRO de prueba, confirmar su encabezado. No realizar pagos ni despliegues.
- En móvil/PWA, confirmar que el encabezado respeta el área segura, que no hay desplazamiento horizontal y que el menú se puede recorrer.
