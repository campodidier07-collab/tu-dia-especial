# Regalo Interactivo de Cumpleaños ✨

Experiencia web interactiva de 8 pantallas en paleta **negro obsidiana, azul zafiro y lila luminoso**, 100% en español y pensada para celebrar el cumpleaños de una amiga.

## Flujo de pantallas
1. **Cuenta regresiva bloqueada** (*Tu Día Especial Ya Casi Llega*): se desbloquea automáticamente al llegar a `00:00:00:00`.
2. **Caja de regalo interactiva**: al hacer clic se abre con destellos lila/azul y comienza la música de fondo.
3. **Portada con Polaroids flotantes**: título editorial + 6 fotos alrededor + reproductor flotante en la esquina inferior derecha.
4. **Carta animada**: efecto máquina de escribir con auto-scroll suave (y botón `Ver completa`).
5. **Nuestros Recuerdos**: galería Polaroid interactiva con vista ampliada (lightbox) al hacer clic.
6. **Un Momento Para Ti**: reproductor de video personalizado (o reel automático de vista previa mientras no pongas un MP4).
7. **Deseos de Cumpleaños**: tarjeta translúcida con mensaje final.
8. **Cierre cinético**: título animado rotativo + botón `Volver a empezar`.

---

## Cómo probarlo ahora mismo

```bash
npm install
npm run dev
```

- **Sitio en vivo:** `http://localhost:5173/` (permanece bloqueado hasta la fecha y hora exacta configurada en `countdown.targetDateIso`).

---

## Cómo personalizar todo (sin tocar la lógica)

Edita un solo archivo: [`src/config/birthday.ts`](src/config/birthday.ts).

1. **Fecha y hora del cumpleaños:** cambia `countdown.targetDateIso` (actualmente `'2026-11-28T00:00:00-05:00'`).
2. **Textos (carta, deseos, frases finales):** modifica `letter.paragraphs`, `wishes.body` y `finale.rotatingTitles`.
3. **Fotos reales:**
   - Copia tus fotos en `public/media/photos/` (por ejemplo `foto-01.jpg`, `foto-02.jpg`, etc.).
   - Actualiza las rutas en `hero.floatingPhotos` y `memories.photos` dentro de `src/config/birthday.ts`.
4. **Música de fondo:**
   - Copia tu canción MP3 en `public/media/music.mp3`.
   - En `src/config/birthday.ts`, cambia `music.src` a `'/media/music.mp3'`.
   - *(Mientras esté vacío, reproduce una melodía suave generada automáticamente).*
5. **Video especial:**
   - Copia tu video en `public/media/video.mp4`.
   - En `src/config/birthday.ts`, cambia `video.src` a `'/media/video.mp4'`.
   - Si prefieres no incluir sección de video, cambia `video.enabled` a `false`.

---

## Cómo publicarlo gratis en 2 minutos
1. Genera el build de producción: `npm run build`
2. Sube el proyecto a GitHub e impórtalo en **Vercel** o **Netlify** (detectan Vite automáticamente con build `npm run build` y salida `dist/`), o sube la carpeta `dist/` directo en Netlify Drop.
