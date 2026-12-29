// Datos de conexión. La llave es la pública (publishable), no la secreta.
window.PAUSI = {
  url: 'https://uutbpzcxihcsbmcrgjxx.supabase.co',
  llave: 'sb_publishable_EmOxCGvSNLHbdIzMuXYfIA_CpOcEexi',
  googleId: '53943895886-3fs7l0c0rhj1efjou4lukjeqgoc0d94f.apps.googleusercontent.com',         // Client ID de Google (es público). Vacío = sin botón de Google
  links: { valoracion: 'https://checkout.wompi.co/l/Q9wv6d', grupo: 'https://checkout.wompi.co/l/pAHvMh' }, // links de Wompi: $250.000 y $90.000
  grupoHorario: 'lunes, 6:00 p. m.', // Vacío = lista de espera, sin cobro. El tope de 15 cupos está en la base de datos
  grupoTentativo: false, // true = avisa que el día puede cambiar
  grupoGuia: 'la psicóloga Daniela Núñez',
  prueba: true,         // todo el camino abierto y sin cobros
  privacidad: '',       // enlace a la política de datos aprobada
  version: '2026-12'    // versión del texto de autorización
};
