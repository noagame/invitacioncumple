function verMapa() {
    // Dirección formateada para Google Maps
    const direccion = "Luis Durand 03057, Temuco, Chile";
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`;
    window.open(url, '_blank');
}