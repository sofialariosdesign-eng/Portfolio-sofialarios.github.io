/* =========================
   MAIN JS
   Lógica sencilla de la página.
========================= */


/* Selecciono elementos del HTML */
const galeriaCarrusel = document.querySelector("#galeria-carrusel");
const galeriaExtra = document.querySelector("#galeria-extra");
const botonesFiltro = document.querySelectorAll(".filter-btn");
const botonCopiarEmail = document.querySelector("#copy-email");


/* Función para crear una tarjeta de proyecto */
function crearTarjetaProyecto(proyecto) {
  const tarjeta = `
    <article class="project-card" data-categoria="${proyecto.categoria}">
      <a href="${proyecto.enlace}" class="project-link">
        <div class="project-image">
          <img src="${proyecto.imagen}" alt="Imagen del proyecto ${proyecto.titulo}">
        </div>

        <h3 class="project-title">${proyecto.titulo}</h3>
        <p class="project-subtitle">${proyecto.subtitulo}</p>
      </a>
    </article>
  `;

  return tarjeta;
}


/* Función para pintar proyectos */
function renderizarProyectos(lista) {
  if (!galeriaCarrusel || !galeriaExtra) {
    return;
  }

  galeriaCarrusel.innerHTML = "";
  galeriaExtra.innerHTML = "";

  const proyectosPrincipales = lista.filter(function(proyecto) {
    return proyecto.principal === true;
  });

  const proyectosExtra = lista.filter(function(proyecto) {
    return proyecto.principal === false;
  });

  const proyectosDuplicados = proyectosPrincipales.concat(proyectosPrincipales);

  proyectosDuplicados.forEach(function(proyecto) {
    galeriaCarrusel.insertAdjacentHTML("beforeend", crearTarjetaProyecto(proyecto));
  });

  proyectosExtra.forEach(function(proyecto) {
    galeriaExtra.insertAdjacentHTML("beforeend", crearTarjetaProyecto(proyecto));
  });
}


/* Filtros */
botonesFiltro.forEach(function(boton) {
  boton.addEventListener("click", function() {
    const filtro = boton.dataset.filter;

    botonesFiltro.forEach(function(botonActual) {
      botonActual.classList.remove("active");
    });

    boton.classList.add("active");

    if (filtro === "todos") {
      renderizarProyectos(proyectos);
    } else {
      const proyectosFiltrados = proyectos.filter(function(proyecto) {
        return proyecto.categoria === filtro;
      });

      renderizarProyectos(proyectosFiltrados);
    }
  });
});


/* Copiar email */
if (botonCopiarEmail) {
  botonCopiarEmail.addEventListener("click", function() {
    const email = "sofialarios.design@gmail.com";

    navigator.clipboard.writeText(email);

    botonCopiarEmail.textContent = "Email copiado";

    setTimeout(function() {
      botonCopiarEmail.textContent = "Copiar email";
    }, 1800);
  });
}


/* Animaciones al hacer scroll */
const secciones = document.querySelectorAll(".seccion-observable");

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.15
});

secciones.forEach(function(seccion) {
  observer.observe(seccion);
});


/* Inicio */
if (typeof proyectos !== "undefined") {
  renderizarProyectos(proyectos);
}