const equiposInformaticos = [
  {
    id: 1,
    nombre: "Laptop Intel® Core™ Ultra 7",
    categoria: "laptop",
    specs: "16 GB RAM LPDDR5X · 512 GB SSD NVMe · Pantalla 15.6\" FHD",
    precio: 3450000,
    imagen: "img/core i7.jfif"
  },
  {
    id: 2,
    nombre: "PC Escritorio Torre Core™ i7",
    categoria: "desktop",
    specs: "32 GB RAM DDR5 · 1 TB SSD NVMe · Fuente 750W 80+ Gold",
    precio: 4200000,
    imagen: "img/torre.jfif"
  },
  {
    id: 3,
    nombre: "Workstation Diseño y CAD",
    categoria: "workstation",
    specs: "64 GB RAM DDR5 · 2 TB NVMe Gen4 · GPU Dedicada 12 GB",
    precio: 6850000,
    imagen: "img/Cad.jfif"
  },
  {
    id: 4,
    nombre: "Laptop Estudiantil Core™ i5",
    categoria: "laptop",
    specs: "16 GB RAM · 512 GB SSD · Batería de larga duración",
    precio: 2390000,
    imagen: "img/Hp.jfif"
  },
  {
    id: 5,
    nombre: "PC Oficina y Programación",
    categoria: "desktop",
    specs: "16 GB RAM · 512 GB SSD · Teclado y Mouse incluidos",
    precio: 2150000,
    imagen: "img/Programacion.jfif"
  },
  {
    id: 6,
    nombre: "Monitor IPS 24\" 100Hz + Kit",
    categoria: "accesorios",
    specs: "Panel Full HD · HDMI / DisplayPort · Teclado y Mouse",
    precio: 780000,
    imagen: "img/MM.jfif"
  }
];

let categoriaActiva = "todos";
let carrito = [];

const productsGrid = document.getElementById("productsGrid");
const catButtons = document.getElementById("catButtons");
const productSearch = document.getElementById("productSearch");

function formatoCOP(valor) {
  return "$" + valor.toLocaleString("es-CO") + " COP";
}

function renderProductos() {
  const texto = productSearch.value.toLowerCase().trim();

  const filtrados = equiposInformaticos.filter((item) => {
    const pasaCat = categoriaActiva === "todos" || item.categoria === categoriaActiva;
    const pasaTexto =
      item.nombre.toLowerCase().includes(texto) ||
      item.specs.toLowerCase().includes(texto);
    return pasaCat && pasaTexto;
  });

  productsGrid.innerHTML = "";

  if (filtrados.length === 0) {
    productsGrid.innerHTML = `<p>No hay equipos que coincidan con la búsqueda.</p>`;
    return;
  }

  filtrados.forEach((prod) => {
    const card = document.createElement("article");
    card.className = "prod-card";
    card.innerHTML = `
      <div>
        <div class="img-frame prod-frame">
          <img src="${prod.imagen}" alt="${prod.nombre}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="img-fallback">
            <span class="mono-code">[${prod.imagen}]</span>
            <p>Agrega la foto de este equipo</p>
          </div>
        </div>
        <div class="prod-body">
          <span class="prod-cat">${prod.categoria}</span>
          <h3>${prod.nombre}</h3>
          <p class="prod-specs">${prod.specs}</p>
        </div>
      </div>
      <div class="prod-footer">
        <span class="prod-price">${formatoCOP(prod.precio)}</span>
        <button class="add-btn" onclick="agregarAlCarrito(${prod.id})">+ Agregar</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

window.agregarAlCarrito = function (id) {
  const encontrado = equiposInformaticos.find((p) => p.id === id);
  if (!encontrado) return;
  carrito.push(encontrado);
  actualizarCarrito();
};

function actualizarCarrito() {
  const totalUnidades = carrito.length;
  const sumaTotal = carrito.reduce((acc, item) => acc + item.precio, 0);

  document.querySelector("#cartCounter strong").textContent = totalUnidades;
  document.getElementById("cartTotal").textContent = formatoCOP(sumaTotal);

  const listaEl = document.getElementById("cartItemsList");
  if (totalUnidades === 0) {
    listaEl.textContent = "Aún no has agregado equipos a tu lista.";
  } else {
    listaEl.textContent = carrito.map((item) => item.nombre).join(" · ");
  }
}

catButtons.addEventListener("click", (e) => {
  if (!e.target.classList.contains("cat-btn")) return;
  document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active");
  categoriaActiva = e.target.dataset.cat;
  renderProductos();
});

productSearch.addEventListener("input", renderProductos);

// MENÚ INTERACTIVO SUPERIOR
const navTabs = document.querySelectorAll(".nav-tab");
const navMenu = document.getElementById("navMenu");
const mobileBtn = document.getElementById("mobileBtn");

function irASeccion(nombreSeccion) {
  navTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.section === nombreSeccion);
  });
  const destino = document.getElementById("sec-" + nombreSeccion) || document.getElementById(nombreSeccion);
  if (destino) {
    destino.scrollIntoView({ behavior: "smooth" });
  }
  navMenu.classList.remove("show");
}

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => irASeccion(tab.dataset.section));
});

document.getElementById("goProductosBtn").addEventListener("click", () => irASeccion("productos"));
document.getElementById("goGaleriaBtn").addEventListener("click", () => irASeccion("galeria"));

const goFrameworksBtn = document.getElementById("goFrameworksBtn");
if (goFrameworksBtn) {
  goFrameworksBtn.addEventListener("click", () => irASeccion("frameworks"));
}

mobileBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

// GENERAR PEDIDO
document.getElementById("checkoutBtn").addEventListener("click", () => {
  const msg = document.getElementById("orderMsg");
  if (carrito.length === 0) {
    msg.textContent = "Selecciona al menos un equipo antes de generar el pedido.";
    return;
  }
  const total = carrito.reduce((acc, item) => acc + item.precio, 0);
  msg.textContent = `✓ Cotización generada por ${carrito.length} equipo(s) — Total: ${formatoCOP(total)}.`;
});

// FORMULARIO DE CONTACTO
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("cliNombre").value;
  document.getElementById("formStatus").textContent = `✓ Gracias ${nombre}, tu solicitud fue enviada.`;
  e.target.reset();
});

// ================= DEMOSTRACIÓN BOOTSTRAP 5 & MATERIALIZE CSS =================
const fwSwitchBtns = document.querySelectorAll(".fw-switch-btn");
const panelBootstrap = document.getElementById("panel-bootstrap");
const panelMaterialize = document.getElementById("panel-materialize");

fwSwitchBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    fwSwitchBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const seleccionado = btn.dataset.fw;
    panelBootstrap.classList.toggle("active", seleccionado === "bootstrap");
    panelMaterialize.classList.toggle("active", seleccionado === "materialize");
  });
});

const bsGuardarBtn = document.getElementById("bsGuardarBtn");
const bsEnviarBtn = document.getElementById("bsEnviarBtn");
const bsAlertBox = document.getElementById("bsAlertBox");

if (bsGuardarBtn && bsAlertBox) {
  bsGuardarBtn.addEventListener("click", () => {
    bsAlertBox.className = "alert alert-success py-2 px-3 mb-0 small";
    bsAlertBox.textContent = "Bootstrap 5: Acción 'Guardar' ejecutada correctamente.";
  });
}

if (bsEnviarBtn && bsAlertBox) {
  bsEnviarBtn.addEventListener("click", () => {
    bsAlertBox.className = "alert alert-primary py-2 px-3 mb-0 small";
    bsAlertBox.textContent = "Bootstrap 5: Acción 'Enviar' lista para demostración.";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.M && typeof window.M.Modal !== "undefined") {
    const mzModals = document.querySelectorAll("#panel-materialize .modal");
    window.M.Modal.init(mzModals);
  }
});

const mzActionBtn = document.getElementById("mzActionBtn");
const mzWaveStatus = document.getElementById("mzWaveStatus");
if (mzActionBtn && mzWaveStatus) {
  mzActionBtn.addEventListener("click", (e) => {
    e.preventDefault();
    mzWaveStatus.textContent = "Efecto waves-effect activado";
  });
}

renderProductos();

// ================= CARRUSEL AUTOMÁTICO E INTERACTIVO =================
const sliderTrack = document.getElementById("sliderTrack");
const slides = document.querySelectorAll(".slide-item");
const dots = document.querySelectorAll(".dot");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");

let slideActual = 0;
const totalSlides = slides.length;

function moverCarrusel(indice) {
  if (totalSlides === 0) return;
  slideActual = (indice + totalSlides) % totalSlides;
  sliderTrack.style.transform = `translateX(-${slideActual * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === slideActual);
  });
}

// Avance automático cada 4 segundos
let intervaloCarrusel = setInterval(() => {
  moverCarrusel(slideActual + 1);
}, 4000);

function reiniciarTiempo() {
  clearInterval(intervaloCarrusel);
  intervaloCarrusel = setInterval(() => {
    moverCarrusel(slideActual + 1);
  }, 4000);
}

prevSlideBtn.addEventListener("click", () => {
  moverCarrusel(slideActual - 1);
  reiniciarTiempo();
});

nextSlideBtn.addEventListener("click", () => {
  moverCarrusel(slideActual + 1);
  reiniciarTiempo();
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    moverCarrusel(Number(dot.dataset.index));
    reiniciarTiempo();
  });
});