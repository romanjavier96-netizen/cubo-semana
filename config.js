/* =========================================================
   CONFIGURACIÓN DE CUBO CREATIVO — edita SOLO este archivo
   (precios, WhatsApp, cupos y enlaces de la página de oferta)
   ========================================================= */
window.CUBO_CONFIG = {
  marca: "Cubo Creativo",
  lema: "Marketing para negocios que se mueven",
  ciudadBase: "Teloloapan, Guerrero",
  region: "Teloloapan y el Norte de Guerrero",

  /* WhatsApp de contacto: SOLO dígitos con lada de país, ej. "5217331234567".
     Déjalo vacío ("") hasta que pongas tu número real: el botón mostrará un aviso. */
  whatsapp: "527361068691",

  /* Enlaces opcionales (déjalos "" si no los tienes) */
  sitio: "https://romanjavier96-netizen.github.io/cubo-semana/", // dirección pública de la app (para los enlaces del Plan de Publicidad)
  facebook: "",      // ej. "https://www.facebook.com/tu-pagina"
  instagram: "",     // ej. "https://www.instagram.com/tu-cuenta"
  mercadoPago: "",   // enlace de suscripción/cobro de Mercado Pago, si ya lo tienes

  /* PRECIOS — son PRECIOS DE LANZAMIENTO TENTATIVOS. Cámbialos aquí cuando los decidas. */
  precios: {
    sistema: { lanzamiento: "$299", normal: "$499", periodo: "MXN al mes", nota: "Precio de lanzamiento tentativo" },
    agencia: { lanzamiento: "", normal: "", periodo: "MXN al mes", nota: "Precio a cotizar según tu negocio" }
  },

  /* Qué incluye y qué NO incluye cada plan (edítalo libremente) */
  planes: {
    sistema: {
      nombre: "Plan Sistema", subtitulo: "Tú publicas, con nuestro sistema",
      incluye: [
        "App «Mi Semana de Contenido»: tu semana de lunes a domingo en minutos",
        "Las 10 plantillas de IA de Cubo Creativo (funcionan con versiones gratis)",
        "Grupo de WhatsApp de apoyo para dudas",
        "Revisión semanal de 1 publicación tuya con sugerencias",
        "Calendario de fechas que venden en México y en tu ciudad"
      ],
      noIncluye: [
        "No grabamos, diseñamos ni publicamos por ti",
        "No incluye presupuesto de anuncios pagados",
        "No incluye manejo de tus mensajes ni ventas"
      ]
    },
    agencia: {
      nombre: "Plan Agencia", subtitulo: "Cubo Creativo lo hace por ti",
      incluye: [
        "Estrategia y calendario mensual para tu negocio",
        "Guiones, diseño de carruseles e historias",
        "Grabación y edición de Reels (visitas según el plan acordado)",
        "Programación y publicación en tus redes",
        "Reporte mensual sencillo: qué funcionó y qué sigue",
        "Todo lo del Plan Sistema"
      ],
      noIncluye: [
        "El presupuesto de anuncios pagados va aparte (lo pagas tú directo a la plataforma)",
        "No contestamos tus ventas ni pedidos por ti",
        "No garantizamos un número de ventas o seguidores"
      ]
    }
  },

  /* Reto 7 días (piloto) */
  reto: { cupos: 5, precio: "Sin costo", nota: "Solo para negocios de la región, cupo limitado" },

  /* Mensaje que se precarga en WhatsApp al tocar los botones de la oferta */
  mensajes: {
    reto: "¡Hola Cubo Creativo! Quiero apuntar mi negocio al Reto 7 días de contenido. Mi negocio es: ",
    sistema: "¡Hola Cubo Creativo! Me interesa el plan Sistema (yo publico con su app). Mi negocio es: ",
    agencia: "¡Hola Cubo Creativo! Me interesa el plan Agencia (ustedes me hacen el contenido). Mi negocio es: "
  }
};
