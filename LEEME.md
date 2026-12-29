# Sitio web KAIZEN AI Argentina

Sitio estático (HTML, CSS y JavaScript). No necesita base de datos.
El sitio está en la carpeta `docs/`; es lo único que se publica.

## Ver el sitio
Abrir `docs/index.html` con doble clic.

## Cargar el contenido
Editar `docs/js/datos.js`. Lo que está entre [corchetes] es de ejemplo y no se muestra en el sitio.
Un desarrollo, curso o charla aparece cuando tiene título y texto sin corchetes (investigación: solo título).
Una sección sin nada completo muestra "Próximamente".

- Fotos: copiarlas en `docs/img/` y poner la ruta en `foto`, ej. `"img/ariel.jpg"`.
- CV: crear la carpeta `docs/cv/`, copiar el PDF y poner la ruta en `cv`, ej. `"cv/ariel.pdf"`.
  Usar una versión sin DNI, domicilio ni teléfono personal.
- Desarrollos: para mostrar una captura, copiarla en `docs/img/` y poner la ruta en `imagen`.
  La captura no debe mostrar datos de causas ni de personas.
- Cursos: pegar el enlace de Google Classroom en `classroom`. También admiten `imagenes`,
  una lista de rutas; con dos o más pasan solas, en el orden escrito.
  Antes de publicarlas, quitar de las capturas las caras y nombres de asistentes.
  Si un curso tiene varias presentaciones, usar `presentaciones`: cada una con `titulo`, `texto` e `imagenes`.
- Charlas: pegar el enlace del video en `youtube`.
- Logos de instituciones: solo con autorización escrita. Copiar la imagen a `docs/img/` y agregarla en `logos`.
- Respetar mayúsculas y minúsculas en los nombres de archivo: en el hosting importan.
- Logo: el sitio usa `logo-horizontal-fondo-oscuro.svg` (barra), `logo-simbolo-animado.svg` (portada)
  y `logo-icono.svg` (pestaña), en `docs/img/`. El resto de las versiones está en `propuestas-logo/`.
  La animación está dentro de `logo-simbolo-animado.svg` (bloque `<style>`); para quitarla, borrar ese bloque.

## Publicar gratis

**Netlify (lo más rápido):** entrar a https://app.netlify.com/drop y arrastrar la carpeta `docs`.
Para conservar y actualizar el sitio hay que crear una cuenta.

**GitHub Pages:**
1. Crear un repositorio público y subir la carpeta `docs`. No hace falta subir `.claude` ni `CLAUDE.md`.
2. En el repositorio: Settings > Pages > Deploy from a branch > `main` / `/docs`.

## Antes de publicar
- Revisar qué secciones siguen en "Próximamente".
- Revisar el contacto en `docs/js/datos.js`.
- Tener el acuerdo de cada profesor para publicar su nombre, foto y reseña.
- No publicar datos ni capturas de causas reales en la ficha del buscador.
