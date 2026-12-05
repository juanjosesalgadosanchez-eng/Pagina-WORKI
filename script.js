// El script se carga al final del <body>, así que el HTML ya existe.

const COLORES = {
  azul: "#1560ff",
  azulOscuro: "#0e45c7",
  amarillo: "#ffb800",
  marino: "#0f1d40",
  blanco: "#ffffff",
};

// Cambia el color al pasar el mouse y lo restaura al salir
function colorAlPasar(selector, fondo, texto) {
  document.querySelectorAll(selector).forEach((el) => {
    const pintar = () => {
      el.style.background = fondo;
      el.style.color = texto;
      el.style.borderColor = fondo;
    };
    const limpiar = () => {
      el.style.background = "";
      el.style.color = "";
      el.style.borderColor = "";
    };
    el.addEventListener("mouseenter", pintar);
    el.addEventListener("mouseleave", limpiar);
    el.addEventListener("focus", pintar);
    el.addEventListener("blur", limpiar);
  });
}

/* 1. BOTONES */
colorAlPasar(".Botones_header button", COLORES.amarillo, COLORES.marino);
colorAlPasar(".Barra_de_busqueda button", COLORES.amarillo, COLORES.marino);
colorAlPasar(".Btn_ver_empleos", COLORES.azul, COLORES.blanco);
colorAlPasar(".Btn_publicar", COLORES.amarillo, COLORES.marino);
colorAlPasar(".Flecha_carrusel", COLORES.azul, COLORES.blanco);
colorAlPasar(".Footer_redes a", COLORES.amarillo, COLORES.marino);

// Efecto de "hundirse" al hacer clic
document.querySelectorAll("button, .Btn_ver_empleos, .Btn_publicar").forEach((boton) => {
  boton.addEventListener("mousedown", () => (boton.style.transform = "scale(0.94)"));
  boton.addEventListener("mouseup", () => (boton.style.transform = ""));
  boton.addEventListener("mouseleave", () => (boton.style.transform = ""));
});

/* 2. MENÚ: marca el enlace seleccionado */
const enlaces = document.querySelectorAll(".Navegacion_superior a");
enlaces.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    enlaces.forEach((e) => e.classList.remove("activo"));
    enlace.classList.add("activo");
  });
});

/* 3. TARJETAS DE CATEGORÍAS: la elegida queda en azul */
const tarjetas = document.querySelectorAll(".Tarjeta_categoria");
tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener("click", (evento) => {
    evento.preventDefault();
    tarjetas.forEach((t) => t.classList.remove("seleccionada"));
    tarjeta.classList.add("seleccionada");
  });
});

/* 4. BUSCADOR */
const formulario = document.querySelector(".Barra_de_busqueda");
if (formulario) {
  const [trabajo, ciudad] = formulario.querySelectorAll("input");
  const mensaje = document.createElement("p");
  mensaje.className = "Mensaje_busqueda";
  mensaje.setAttribute("aria-live", "polite");
  formulario.insertAdjacentElement("afterend", mensaje);

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const que = trabajo.value.trim();
    const donde = ciudad.value.trim();

    if (!que && !donde) {
      mensaje.textContent = "Escribe un trabajo o una ciudad.";
      mensaje.classList.add("error");
      trabajo.focus();
      return;
    }

    mensaje.textContent = `Buscando ${que || "empleos"}${donde ? " en " + donde : ""}...`;
    mensaje.classList.remove("error");
  });
}

/* 5. CARRUSEL DE TESTIMONIOS */
const tarjetaTestimonio = document.querySelector(".Tarjeta_testimonio");
if (tarjetaTestimonio) {
  const texto = tarjetaTestimonio.querySelector(".Texto_testimonio p");
  const autor = tarjetaTestimonio.querySelector(".Texto_testimonio span");
  const avatar = tarjetaTestimonio.querySelector(".Avatar_testimonio");
  const puntos = document.querySelectorAll(".Punto");
  const [anterior, siguiente] = document.querySelectorAll(".Flecha_carrusel");

  // El primero es el de tu HTML. Reemplaza los demás con testimonios reales.
  const testimonios = [
    { texto: texto.textContent, autor: autor.textContent, foto: true },
    { texto: "Testimonio de ejemplo 2", autor: "Nombre · Ocupación", foto: false },
    { texto: "Testimonio de ejemplo 3", autor: "Nombre · Ocupación", foto: false },
    { texto: "Testimonio de ejemplo 4", autor: "Nombre · Ocupación", foto: false },
  ];
  let actual = 0;

  function mostrar(indice) {
    actual = (indice + testimonios.length) % testimonios.length;
    texto.textContent = testimonios[actual].texto;
    autor.textContent = testimonios[actual].autor;
    avatar.style.visibility = testimonios[actual].foto ? "visible" : "hidden";

    puntos.forEach((punto, i) => punto.classList.toggle("activo", i === actual));
  }

  anterior.addEventListener("click", () => mostrar(actual - 1));
  siguiente.addEventListener("click", () => mostrar(actual + 1));
  puntos.forEach((punto, i) => punto.addEventListener("click", () => mostrar(i)));

  mostrar(0);
}
