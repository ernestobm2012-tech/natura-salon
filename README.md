# Natura Salón · Peluquería y barbería

Web pública y panel del salón Natura Salón (Madrid, @naturasalonmadrid). Parte de la web de reservas de EBM Agencia IA (la misma base que la demo de Henko). HTML, CSS y JS sin compilación, publicada con GitHub Pages.

- `index.html`: web pública. Lee servicios, equipo, fotos y textos de la base de EBM (función `reservas`, negocio `natura-salon`) y hace la reserva paso a paso con los huecos libres reales.
- `cita.html?t=…`: el cliente ve o anula su cita con el enlace que recibe al reservar.
- `baja.html?t=…`: baja de los correos de ofertas.
- `admin.html`: panel del salón (agenda por persona, clientes, servicios y precios, equipo y horarios, fotos y textos de la web, cupones y tarjetas regalo, números, avisos al móvil). Entra con el usuario del panel de EBM.
- `assets/js/config.js`: datos del proyecto (clave pública de Supabase y negocio).
- `assets/img/logo-fuente.svg`: logo redibujado en vector (versión B: «Salón» y «Barbería» en dos líneas, elegida por Fer); los PNG salen de ahí.

Las fuentes están dentro de la web (`assets/fonts`), sin llamadas a Google Fonts.
