// Mismas reglas que el backend (app/schemas/textos.py): letras con acentos y ñ, dígitos,
// espacios y puntuación común. Sin < > { } \, emojis, caracteres de control ni invisibles.
const PUNTUACION = ".,;:'\"()&\\-_/#°ºª!¡?¿%+@*$‘’“”";

export const SAFE_TEXT = new RegExp(`^[\\p{L}\\p{M}\\p{N} ${PUNTUACION}]*$`, "u");
export const SAFE_MULTILINE = new RegExp(`^[\\p{L}\\p{M}\\p{N} \\n\\r\\t${PUNTUACION}]*$`, "u");
export const SAFE_TEXT_MSG = "Usa letras, números y signos comunes; sin < > { } ni emojis";
