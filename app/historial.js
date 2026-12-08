const historial = [];

export function guardarOperacion(registro) {
    historial.push(registro);
    return historial;
}

export function obtenerHistorial() {
    return [...historial];
}