# Café Molienda | PA4 Grupo 1

Sitio web de una cafetería ficticia, hecho en equipo para el curso **Diseño y Desarrollo Web** (NRC 4597, ISIL 2026-20).

- **Sitio publicado:** (completar con el enlace de Netlify)
- **Repositorio:** https://github.com/andreavasquezj/PA4-Grupo-1

## Integrantes

| Integrante | Página | Rama |
|---|---|---|
| Andy Lescano Espino | Reservas (`pages/reservas.html`) | `pagina-reservas`, `revision-final` |
| (completar) | Inicio (`index.html`) | `pagina-inicio` |
| (completar) | Carta con Bootstrap (`pages/carta.html`) | `pagina-carta` |

## Estructura

```
index.html              Inicio: portada, slider con bxSlider, Nosotros y video
pages/carta.html        Carta: maquetada con Bootstrap 5.3 (la única página con Bootstrap)
pages/reservas.html     Reservas: formulario, horarios y mapa
css/estilos.css         Estilos comunes: colores, fuentes, cabecera, menú y pie
css/inicio.css          Estilos solo del inicio
css/carta.css           Estilos solo de la carta (incluye correcciones a Bootstrap)
css/reservas.css        Estilos solo de reservas
js/main.js              Activación del plugin de jQuery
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
