/* ============================================================
   CONFIG: datos de contacto, GitHub y Canva.
   El texto del portafolio (en EN / ES / PT) está en content.js.
   ============================================================ */
(function () {
  var L = window.PF.L;
  window.CONFIG = {
    correo: "laura.patinoj@gmail.com",
    linkedin: "https://co.linkedin.com/in/laura-pati%C3%B1o-jimenez",

    // Al publicar en GitHub Pages, la sección GitHub se llena sola con estos repos públicos.
    githubUser: "laurapatinoj-learning",
    // Repos que NO quieres mostrar (por nombre exacto o fragmento). Útil para trabajo confidencial.
    ocultarRepos: ["kms"],
    repos: [
      {
        nombre: "mapa-alejandra",
        descripcion: L("Interactive résumé as a game, published with GitHub Pages.", "Hoja de vida interactiva en formato de juego, publicada con GitHub Pages.", "Currículo interativo em formato de jogo, publicado com GitHub Pages."),
        url: "https://github.com/laurapatinoj-learning/mapa-alejandra",
        demo: "https://laurapatinoj-learning.github.io/mapa-alejandra/",
        lenguaje: "HTML · CSS · JS"
      }
    ],

    // Colección de Postman de la guía (archivo dentro del repositorio).
    postman: "assets/downloads/stripe-payments-guide.postman_collection.json",

    // Diseños de Canva. "thumb" es la miniatura; si no carga se muestra un recuadro de color.
    canva: [
      { t: "Brand guidelines", d: L("Visual identity, palette and logo", "Identidad visual, paleta y logo", "Identidade visual, paleta e logo"), url: "https://derecho-unal.my.canva.site/bait-guidelines/", color: "#e8c35a", thumb: "" },
      { t: "Tierra y Norma", d: L("Logo for a legal podcast", "Logo de un podcast jurídico", "Logo de um podcast jurídico"), url: "https://www.canva.com/d/woCG6qp-Rvwmvu8", color: "#bfe8d3", thumb: "assets/img/canva/tierra-y-norma.png" },
      { t: "Caja Trópico AURA", d: L("Packaging, 4 pages", "Empaque, 4 páginas", "Embalagem, 4 páginas"), url: "https://www.canva.com/d/5kaAPPahM7LJfO0", color: "#f2a272", thumb: "assets/img/canva/caja-tropico.jpg" },
      { t: "Caja Aura Art Déco", d: L("Packaging, 4 pages", "Empaque, 4 páginas", "Embalagem, 4 páginas"), url: "https://www.canva.com/d/8tL9IPqeSv3RIia", color: "#cd686c", thumb: "assets/img/canva/caja-art-deco.jpg" },
      { t: "Caja Jardín Botánico", d: L("Packaging, 4 pages", "Empaque, 4 páginas", "Embalagem, 4 páginas"), url: "https://www.canva.com/d/WCbHI02cYdjaMas", color: "#a9d9b8", thumb: "assets/img/canva/caja-jardin.jpg" },
      { t: "Caja Y2K Candy Gloss", d: L("Packaging, 4 pages", "Empaque, 4 páginas", "Embalagem, 4 páginas"), url: "https://www.canva.com/d/8DVpich_83krhpI", color: "#f5b6d0", thumb: "assets/img/canva/caja-y2k.jpg" }
    ]
  };
})();
