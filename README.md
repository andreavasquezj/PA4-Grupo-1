# Café Molienda | PA4 Grupo 1

Sitio web de una cafetería ficticia, hecho en equipo para el curso **Diseño y Desarrollo Web** (NRC 4597, ISIL 2026-20).

- **Sitio publicado:** (completar con el enlace de Netlify)
- **Repositorio:** https://github.com/andreavasquezj/PA4-Grupo-1

## Integrantes

| Integrante (orden por apellido paterno) | Aporte | Ramas |
|---|---|---|
| Lescano Espino, Andy Alexandre | Estructura base, inicio con el slider de bxSlider, carta con Bootstrap, reservas y revisión final | `estructura-base`, `pagina-inicio`, `pagina-carta`, `pagina-reservas`, `revision-final` |
| Solis Elogio, David Ronald | Carta: etiquetas "Favorito de la casa" y "Nuevo", y sección Combos con cards y list-group de Bootstrap | `combos-carta` |
| Vásquez Jaramillo, Andrea Fiorela | Repositorio del grupo e inicio: quinta imagen del slider y sección "De la finca a tu taza" | `seccion-proceso` |

## Estructura

```
index.html              Inicio: portada, slider con bxSlider, Nosotros y De la finca a tu taza
pages/carta.html        Carta: maquetada con Bootstrap 5.3 (la única página con Bootstrap)
pages/reservas.html     Reservas: formulario, horarios y mapa
pages/gracias.html      Confirmación que aparece al enviar la reserva
css/estilos.css         Estilos comunes: colores, fuentes, cabecera, menú y pie
css/inicio.css          Estilos solo del inicio
css/carta.css           Estilos solo de la carta (incluye correcciones a Bootstrap)
css/reservas.css        Estilos solo de reservas
css/libs/               CSS de bxSlider y de Bootstrap
js/main.js              Activación del plugin bxSlider dentro de $(document).ready()
js/libs/                jQuery, bxSlider y el JavaScript de Bootstrap
media/                  Favicon e imágenes (img/)
```

## Reglas del grupo

1. Nadie trabaja directamente en `main`: cada uno en su rama.
2. Cada uno edita **solo sus archivos**. La cabecera, el menú y el pie ya están listos y no se tocan.
3. Las imágenes van en `media/img/` con el prefijo de su página: `inicio-`, `carta-`, `reservas-`. Nombres en minúsculas, sin espacios ni tildes, y livianas (menos de 300 KB).
4. Commits pequeños con mensajes claros, por ejemplo: `Agrega slider de productos con bxSlider`.
5. Si una imagen o un texto viene de otra fuente, se cita en APA.

## Comandos

Configurar la identidad (una vez, con el mismo correo de la cuenta de GitHub):

```bash
git config --global user.name "Nombre Apellido"
git config --global user.email "correo@de-github.com"
```

Descargar el proyecto y crear la rama propia:

```bash
git clone https://github.com/andreavasquezj/PA4-Grupo-1.git
cd PA4-Grupo-1
git switch -c pagina-inicio        # o pagina-carta / pagina-reservas
```

Guardar y subir la rama:

```bash
git add .
git commit -m "Mensaje claro de lo que cambió"
git push -u origin pagina-inicio
```

Unir la rama a `main` (en local, de uno en uno) y subir `main`:

```bash
git switch main
git pull
git merge --no-ff pagina-inicio -m "Une la rama pagina-inicio a main"
git push
```

## Publicación en Netlify

En netlify.com: **Add new site → Import an existing project → GitHub**, elegir este repositorio, la rama `main` y la carpeta de publicación `/`, sin comando de build. Cada push a `main` actualiza el sitio.

## Referencias

- Fonticons. (2024). *Font Awesome* (versión 6.5.2) [Biblioteca de íconos]. https://fontawesome.com/
- Google. (s. f.). *Google Fonts: Fraunces y Work Sans* [Tipografías]. https://fonts.google.com/
- OpenJS Foundation. (2023). *jQuery* (versión 3.7.1) [Biblioteca de JavaScript]. https://jquery.com/
- The Bootstrap Authors. (2024). *Bootstrap* (versión 5.3.3) [Framework CSS]. https://getbootstrap.com/
- Wanderski, S. (2017). *bxSlider* (versión 4.2.17) [Plugin de jQuery]. https://bxslider.com/
