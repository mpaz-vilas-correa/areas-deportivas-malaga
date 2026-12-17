const inputBuscador = document.getElementById("buscador");
const checkAccesible = document.getElementById("filtro-accesible");
const checkPiscina = document.getElementById("filtro-piscina");
const checkCubierto = document.getElementById("filtro-cubierto");
const tarjetas = document.querySelectorAll(".tarjeta");

function filtrar() {
  const texto = inputBuscador.value.toLowerCase();
  const soloAccesible = checkAccesible.checked;
  const soloPiscina = checkPiscina.checked;
  const soloCubierto = checkCubierto.checked;

  tarjetas.forEach((tarjeta) => {
    const contenido = tarjeta.textContent.toLowerCase();
    const coincideTexto = contenido.includes(texto);

    const cumpleAccesible =
      !soloAccesible || tarjeta.dataset.accesible === "si";
    const cumplePiscina = !soloPiscina || tarjeta.dataset.piscina === "si";
    const cumpleCubierto = !soloCubierto || tarjeta.dataset.cubierto === "si";

    if (coincideTexto && cumpleAccesible && cumplePiscina && cumpleCubierto) {
      tarjeta.style.display = "block";
    } else {
      tarjeta.style.display = "none";
    }
  });
}

inputBuscador.addEventListener("input", filtrar);
checkAccesible.addEventListener("change", filtrar);
checkPiscina.addEventListener("change", filtrar);
checkCubierto.addEventListener("change", filtrar);
