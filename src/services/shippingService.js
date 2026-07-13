export async function getProvincias() {
  const response = await fetch(
    "https://apis.datos.gob.ar/georef/api/provincias?campos=id,nombre"
  );

  const data = await response.json();

  return data.provincias.sort((a, b) =>
    a.nombre.localeCompare(b.nombre)
  );
}

export async function getLocalidades(provincia) {
  const response = await fetch(
    `https://apis.datos.gob.ar/georef/api/localidades?provincia=${provincia}&campos=id,nombre&max=1000`
  );

  const data = await response.json();

  return data.localidades.sort((a, b) =>
    a.nombre.localeCompare(b.nombre)
  );
}

export function calcularCostoEnvio(provincia) {
  if (!provincia) return 0;

  if (provincia.toLowerCase() === "buenos aires") {
    return 2500;
  }

  return 5500;
}