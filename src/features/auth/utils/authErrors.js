const mensajes = {
    'auth/invalid-credential': 'El email o la contraseña no son correctos.',
    'auth/invalid-email': 'El email no tiene un formato válido.',
    'auth/email-already-in-use': 'Ya existe una cuenta con ese email.',
    'auth/weak-password':
        'La contraseña tiene que tener al menos 6 caracteres.',
    'auth/missing-password': 'Ingresá una contraseña.',
    'auth/too-many-requests':
        'Demasiados intentos. Esperá unos minutos y probá de nuevo.',
    'auth/network-request-failed': 'No hay conexión. Revisá tu internet.',
};

export const getAuthErrorMessage = (error) =>
    mensajes[error.code] ?? 'Ocurrió un error inesperado. Intentá de nuevo.';
