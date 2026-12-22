/* =====================================================================
   INSTITUTO AGROPECUARIO - CONFIGURACION DEL EMBUDO
   ---------------------------------------------------------------------
   ESTE ES EL UNICO ARCHIVO QUE HAY QUE EDITAR ANTES DE PUBLICAR.
   Todo lo que este vacio ("") sale resaltado en amarillo en la pagina
   con el texto "POR DEFINIR", para que no se publique nada a medias.
   ===================================================================== */
window.IA_CONFIG = {

  /* ---- El experto ---- */
  nombre_experto: "Eduard Burbano",
  cargo_experto: "Ingeniero Agropecuario",
  anos_experiencia: "",            // ej: "14"

  /* ---- El webinar ---- */
  fecha_webinar: "",               // ej: "Jueves 4 de septiembre"
  hora_webinar: "",                // ej: "7:00 p. m. (hora Colombia)"
  duracion_webinar: "90 minutos",
  fecha_iso_webinar: "",           // ej: "2026-09-04T19:00:00-05:00"  (para la cuenta regresiva)
  url_sala: "",                    // enlace de Zoom / YouTube en vivo (se envia por WhatsApp y correo)

  /* ---- WhatsApp ---- */
  wa_grupo_webinar: "",            // https://chat.whatsapp.com/XXXX  (grupo de los registrados)
  wa_grupo_cohorte: "",            // https://chat.whatsapp.com/XXXX  (grupo de la cohorte fundadora)
  wa_soporte: "",                  // https://wa.me/57XXXXXXXXXX     (soporte 1 a 1)

  /* ---- La oferta ---- */
  url_checkout: "",                // enlace de pago (Stripe / Hotmart / Bold)
  precio: "37",
  moneda: "USD",
  precio_cop: "",                  // ej: "150.000" (referencia informativa)
  precio_regular: "197",
  cupos_cohorte: "50",
  fecha_inicio_cohorte: "",        // ej: "Lunes 15 de septiembre"

  /* =========================================================
     VERTICAL CAFE  (seccion /cafe/  --  ver docs/BRIEF-CAFE.md)
     Si se deja vacio, sale "POR DEFINIR" en amarillo igual que arriba.
     ========================================================= */

  /* ---- Cafe: webinar ----
     Si Eduard hace UN solo webinar "Finca con Cobertura" para cafe y gallinas,
     deja estos vacios y reutiliza fecha_webinar / hora_webinar / fecha_iso_webinar. */
  cafe_fecha_webinar: "Jueves 21 de enero",   // 2026-12-22: fecha decidida por Eduard
  cafe_hora_webinar: "7:00 p. m. (hora Colombia)", // 2026-12-22: hora confirmada por Eduard
  cafe_duracion_webinar: "90 minutos",
  cafe_fecha_iso_webinar: "2027-01-21T19:00:00-05:00",       // "2026-09-11T19:00:00-05:00" (cuenta regresiva)
  cafe_url_sala: "",
  cafe_url_calendario: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Clase%20gratis%20FertiCaf%C3%A9%3A%20deja%20de%20abonar%20tu%20cafetal%20a%20ciegas&dates=20270122T000000Z%2F20270122T013000Z&ctz=America%2FBogota&details=Clase%20gratis%20en%20vivo%20con%20Eduard%20Burbano%2C%20Instituto%20Agropecuario.%20El%20enlace%20para%20entrar%20llega%20ese%20d%C3%ADa%20al%20grupo%20de%20WhatsApp%20de%20la%20clase%3A%20https%3A%2F%2Fchat.whatsapp.com%2FFYGp5QFdeuX8ID6tkOHTar%0ATen%20a%20mano%20los%20datos%20de%20tu%20lote%3A%20variedad%2C%20edad%2C%20n%C3%BAmero%20de%20matas%2C%20sombra%20y%20an%C3%A1lisis%20de%20suelo%20si%20lo%20tienes.", // 2026-12-22: Google Calendar, 21-ene-2027 7:00-8:30 p. m. COT; si cambia la fecha u hora, regenerarlo

  /* ---- Cafe: WhatsApp ---- */
  cafe_wa_grupo_webinar: "https://chat.whatsapp.com/FYGp5QFdeuX8ID6tkOHTar", // 2026-12-22: grupo "Clase FertiCafé – 21 de enero" (solo admins escriben; sin aprobación). WhatsApp Business no permitió crear Comunidad
  cafe_wa_grupo_cohorte: "",         // https://chat.whatsapp.com/XXXX
  // 2026-12-14: entrada directa a FertiCafe sin pasar por la clase (enlace discreto al final de /cafe/
  // y destino de los anuncios de mensajes de WhatsApp). Mismo bot.
  // 2026-12-14: botones de /cafe/ayuda/ (abre el bot; "hola" muestra el menu).
  cafe_wa_ayuda: "https://wa.me/15557389605?text=Hola%2C%20necesito%20ayuda",
  cafe_wa_diagnostico_directo: "https://wa.me/15557389605?text=Hola%2C%20quiero%20mi%20diagn%C3%B3stico%20gratis",
  cafe_wa_diagnostico: "15557389605", // SOLO DIGITOS del numero de WhatsApp Cloud API que da Meta,
                                     // con indicativo y sin +  (ej: "573001234567").
                                     // Es el numero al que el cafetero manda el bloque #DIAG.
                                     // Ver docs/WHATSAPP-CLOUD-API-SETUP.md

  /* ---- Cafe: diagnostico de fertilizacion (FertiCafe) ----
     Nivel 1 es GRATIS desde 2026-10-28 (no lleva precio). */
  cafe_precio_nivel2_cop: "25.000",  // decidido 2026-09-02 (ajuste con fotos, sin analisis de suelo).
                                     // El que de verdad cobra el bot es CFG_PRECIO_NIVEL2 en Render
                                     // (vacio = no cobra nada; hay que ponerlo para que coincida con
                                     // este precio). Ver docs/SISTEMA-DIAGNOSTICO-SUELOS.md.
  cafe_precio_nivel3_cop: "50.000",  // decidido 2026-09-02 (interpretacion de analisis de suelo).
                                     // El que de verdad cobra el bot de WhatsApp es CFG_PRECIO_NIVEL3
                                     // en Render (variable de entorno del servicio), no este valor.
  cafe_url_endpoint_diagnostico: "https://ferticafe.onrender.com", // URL publica del servicio ferticafe-service ya desplegado,
                                     // SIN barra final (ej: "https://ferticafe-service.onrender.com").
                                     // La landing le agrega "/registro" para guardar el lead.
                                     // Ver docs/DESPLIEGUE-SERVICIO.md

  /* ---- Cafe: Membresia FertiCafe (decidida 2026-11-14, reemplaza la cohorte y el Plan Cafetal) ---- */
  cafe_precio_membresia_cop: "50.000",            // pago mensual
  cafe_clase_horario: "primer y tercer jueves de cada mes, de 7:00 a 8:00 p. m. (hora Colombia)",
  // Botones "QUIERO SER MIEMBRO": abren el WhatsApp del bot (mismo numero que
  // cafe_wa_diagnostico) para que el pago quede amarrado al productor y la
  // membresia se active sola (decision de Eduard 2026-11-16, sin grupo).
  // El link fijo de Wompi https://checkout.wompi.co/l/jN38Lp queda solo de respaldo.
  cafe_url_checkout_membresia: "https://wa.me/15557389605?text=Hola%2C%20quiero%20la%20membres%C3%ADa%20FertiCaf%C3%A9",
  // S101 (2026-11-27): pago directo desde /cafe/oferta/. El formulario manda el WhatsApp a este
  // endpoint del servicio, que arma el checkout de Wompi amarrado a ese numero; el webhook activa
  // la membresia y Wompi devuelve al productor a /cafe/bienvenida/. El boton de arriba (WhatsApp)
  // queda como "tengo dudas".
  cafe_url_pago_membresia_web: "https://ferticafe.onrender.com/membresia/pagar",
  cafe_wa_membresia_pagada: "https://wa.me/15557389605?text=Hola%2C%20ya%20pagu%C3%A9%20mi%20membres%C3%ADa", // boton de /cafe/bienvenida/

  /* ---- Medicion (S 2026-12-18): pixeles y Clarity en TODAS las paginas ----
     Vacio = no se carga nada. Solo se pega el ID, no el codigo completo. */
  pixel_meta: "1699723488488175",  // 2026-12-22: pixel web "Instituto Agropecuario - Web" (cuenta pub. 962125120838007)
  google_tag: "G-QG02N7XSBN",      // 2026-12-22: GA4 cuenta "Instituto Agropecuario", flujo web 16606335512. Sin Google Ads aun.
  pixel_tiktok: "DCL9M8BC77U6PVDIVG40", // 2026-12-22: pixel web "Instituto Agropecuario Web" (cuenta pub. TikTok 7722149056121864213)
  clarity_id: "zx3rku6mpn",        // 2026-12-22: proyecto Clarity "Instituto Agropecuario" (cuenta Google de Eduard)

  /* ---- Legal / marca ---- */
  marca: "Instituto Agropecuario",
  dominio: "institutoagropecuario.com",
  correo_soporte: "",              // ej: "hola@institutoagropecuario.com"
  url_privacidad: "/legal/privacidad.html",
  url_terminos: "/legal/terminos.html"
};
