/* ============================================================
   EDITA AQUÍ TU CONTENIDO. Lo usan la página principal y la de precios.
   ============================================================ */
const CONFIG = {
  name: "Jose Esperandio",
  email: "joseggutierrez13@gmail.com",

  // Tu número con código de país, solo dígitos. Ejemplo: "584121234567"
  // Si lo dejas vacío, los botones abren el correo.
  whatsapp: "584121422248",
  mensaje: "Hola José, vi tu portafolio y quiero un video",

  // ig y logo son opcionales. Sin logo se muestran las iniciales.
  clients: [
    { name: "BC Staffing", role: "Empleo · Estados Unidos", logo: "bcstaffing.jpg" },
    { name: "Puvedo", role: "Logística · Estados Unidos", logo: "puvedo.jpg" },
    { name: "Solera", role: "Cervecería", ig: "solera", initials: "SO" },
    { name: "Farmatodo", role: "Farmacias", ig: "farmatodo", logo: "farmatodo.jpg" },
    { name: "Movilnet", role: "Telecomunicaciones", logo: "movilnet.jpg" },
    { name: "Da+co", role: "Electrodomésticos", initials: "D+" },
    { name: "Iprocon", role: "Pinturas", ig: "grupoiprocon", logo: "iprocon.jpg" },
    { name: "Unión K", role: "Herramientas de pintura", logo: "unionk.jpg" },
    { name: "Soc Sen", role: "Moda", logo: "socsen.jpg" },
    { name: "Kokó Sushi Bar", role: "Restaurante", logo: "koko.jpg" },
    { name: "Sake Sushi", role: "Restaurante", ig: "sakesushivcp", logo: "sakesushi.jpg" },
    { name: "Ale Parker", role: "Creadora de contenido", ig: "aleparkerr", logo: "ale.jpg" },
    { name: "Chef Rafa", role: "Chef / Creador", ig: "thechefrafa", logo: "chef.jpg" },
    { name: "Mundo Amazon", role: "Ecommerce", ig: "mundoamazon", logo: "ma.jpg" },
    { name: "Cory Ávila", role: "Creadora", ig: "soycoryavila", logo: "cory.jpg" },
    { name: "Liss Factory", role: "Marca", ig: "liss_factoryoficiall", logo: "liss.jpg" },
    { name: "Alejo Digital", role: "Marketing", ig: "alejodigital21", logo: "alejo.jpg" },
    { name: "QuickBooks Profe", role: "Finanzas", ig: "quickbooksprofe_", logo: "quickbooks.jpg" },
    { name: "Deal Oracle", role: "Ecommerce", ig: "dealoracle", logo: "dealoracle.jpg" }
  ],

  instagram: [
    "@joseesperandioo", "@aleparkerr", "@thechefrafa", "@mundoamazon", "@soycoryavila",
    "@liss_factoryoficiall", "@alejodigital21", "@sakesushivcp", "@quickbooksprofe_",
    "@dealoracle", "@solera", "@farmatodo", "@grupoiprocon"
  ],

  categorias: [
    { id: "motion", label: "Motion graphics" },
    { id: "marca", label: "Marcas" },
    { id: "creador", label: "Creadores y ads" },
    { id: "personal", label: "Personal" }
  ],

  // Cada trabajo usa tres archivos de /videos: ID.mp4, ID-previa.mp4 e ID.jpg
  // Los primeros son los que se ven antes de tocar "Ver más".
  works: [
    { id: "pu-8", title: "POV: un día de reparto", client: "Puvedo", cat: "motion" },
    { id: "daco1", title: "Red Friday", client: "Da+co", cat: "marca" },
    { id: "bc-looking", title: "¿Qué trabajo buscas?", client: "BC Staffing", cat: "motion" },
    { id: "koko", title: "Kokó al estilo GTA", client: "Kokó Sushi Bar", cat: "marca" },
    { id: "viaje", title: "Imaginando un viaje", client: "Ale Parker", cat: "creador" },
    { id: "solera", title: "Solera x Universidades", client: "Solera", cat: "marca" },
    { id: "pu-6", title: "El lenguaje de la logística", client: "Puvedo", cat: "motion" },
    { id: "uk-errores", title: "3 errores de temporada", client: "Unión K", cat: "marca" },
    { id: "joco", title: "IA TechDay", client: "Daniel Ponceleón", cat: "creador" },
    { id: "socgta", title: "La tienda al estilo GTA", client: "Soc Sen", cat: "marca" },
    { id: "bc-talent", title: "Tu empresa necesita personal", client: "BC Staffing", cat: "motion" },
    { id: "jo-v11", title: "Videos para vender", client: "Anuncio propio", cat: "personal" },
    { id: "prueba-ruben", title: "Podcast con motion graphics", client: "Proyecto personal", cat: "personal" },

    { id: "sake-sushi", title: "Sake Sushi por dentro", client: "Sake Sushi", cat: "marca" },
    { id: "instagram-herramienta", title: "Nueva herramienta de Instagram", client: "Alejo Digital", cat: "creador" },
    { id: "ip-seriado", title: "Precios de Navidad", client: "Iprocon", cat: "marca" },
    { id: "bc-apply", title: "Después de postularte", client: "BC Staffing", cat: "motion" },
    { id: "magenta", title: "+70 nuevos emprendedores", client: "Crema Helado", cat: "marca" },
    { id: "pu-b2b", title: "Tu negocio, nuestra logística", client: "Puvedo", cat: "motion" },
    { id: "alexa", title: "¿Tienes un Alexa?", client: "Movilnet", cat: "marca" },
    { id: "an-1", title: "Anuncio 1", client: "Andreu", cat: "creador" },
    { id: "bc-jobs", title: "Trabajos distintos", client: "BC Staffing", cat: "motion" },
    { id: "hair", title: "La barbería del Multiplaza", client: "Hair Zone", cat: "marca" },
    { id: "jo-begins", title: "Empezar", client: "Proyecto personal", cat: "personal" },
    { id: "pu-logo", title: "Logo animado", client: "Puvedo", cat: "motion" },
    { id: "ip-postula", title: "Postula tu proyecto", client: "Iprocon", cat: "marca" },
    { id: "mundo-amazon", title: "Vender en Amazon", client: "Mundo Amazon", cat: "creador" },
    { id: "bc-drive", title: "Solo maneja y entrega", client: "BC Staffing", cat: "motion" },
    { id: "uk-prod", title: "Producción y despacho", client: "Unión K", cat: "marca" },
    { id: "daco2", title: "Ofertas Red Friday", client: "Da+co", cat: "marca" },
    { id: "pu-7", title: "Cada milla lo hizo posible", client: "Puvedo", cat: "motion" },
    { id: "ip-3err", title: "3 errores al pintar", client: "Iprocon", cat: "marca" },
    { id: "soclugar", title: "Conoce Soc Sen", client: "Soc Sen", cat: "marca" },
    { id: "bc-activ", title: "BC Staffing contrata", client: "BC Staffing", cat: "motion" },
    { id: "an-2", title: "Anuncio 2", client: "Andreu", cat: "creador" },
    { id: "datos", title: "Datos ilimitados", client: "Movilnet", cat: "marca" },
    { id: "ip-4col", title: "4 colores para tu sala", client: "Iprocon", cat: "marca" },
    { id: "bc-meet", title: "Conoce BC Staffing", client: "BC Staffing", cat: "motion" },
    { id: "pu-2", title: "Más que un paquete", client: "Puvedo", cat: "motion" },
    { id: "uk-kits", title: "Kits de Navidad", client: "Unión K", cat: "marca" },
    { id: "jo-cap9", title: "Aprende After Effects · Día 9", client: "Serie propia", cat: "personal" },
    { id: "bc-sat", title: "San Antonio", client: "BC Staffing", cat: "motion" },
    { id: "ip-lavables", title: "Pinturas lavables", client: "Iprocon", cat: "marca" },
    { id: "pu-3", title: "Tu vehículo puede ser la clave", client: "Puvedo", cat: "motion" },
    { id: "uk-brochas", title: "Línea de brochas", client: "Unión K", cat: "marca" },
    { id: "jo-cap8", title: "Aprende After Effects · Día 8", client: "Serie propia", cat: "personal" },
    { id: "bc-fort", title: "Fort Pierce", client: "BC Staffing", cat: "motion" },
    { id: "ip-seda", title: "Colores de seda", client: "Iprocon", cat: "marca" },
    { id: "an-4", title: "Anuncio 4", client: "Andreu", cat: "creador" },
    { id: "pu-1", title: "Todo paquete tiene un destino", client: "Puvedo", cat: "motion" },
    { id: "uk-dic", title: "Dos formas de cerrar diciembre", client: "Unión K", cat: "marca" },
    { id: "bc-begin", title: "Nuevos comienzos", client: "BC Staffing", cat: "motion" },
    { id: "ip-benef", title: "Beneficios diferenciales", client: "Iprocon", cat: "marca" },
    { id: "jo-cap7", title: "Aprende After Effects · Día 7", client: "Serie propia", cat: "personal" },
    { id: "bc-okee", title: "Okeechobee", client: "BC Staffing", cat: "motion" },
    { id: "ip-navidad", title: "Navidad con Iprocon", client: "Iprocon", cat: "marca" },
    { id: "bc-lucie", title: "Port St. Lucie", client: "BC Staffing", cat: "motion" },
    { id: "ip-3cosas", title: "3 cosas que debes saber", client: "Iprocon", cat: "marca" },
    { id: "jo-cap6", title: "Aprende After Effects · Día 6", client: "Serie propia", cat: "personal" },
    { id: "ip-renueva", title: "Renueva tu casa", client: "Iprocon", cat: "marca" }
  ]
};

// Todos los enlaces con data-contacto abren WhatsApp, o el correo si no hay número.
function enlaceContacto(texto){
  const t = encodeURIComponent(texto || CONFIG.mensaje);
  return CONFIG.whatsapp
    ? "https://wa.me/" + CONFIG.whatsapp + "?text=" + t
    : "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Quiero un video") + "&body=" + t;
}
document.querySelectorAll("[data-contacto]").forEach(a => {
  a.href = enlaceContacto(a.dataset.contacto);
  if (CONFIG.whatsapp) { a.target = "_blank"; a.rel = "noopener"; }
});
document.querySelectorAll("[data-correo]").forEach(a => { a.href = "mailto:" + CONFIG.email; });
