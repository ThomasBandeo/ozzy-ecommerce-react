export function formatUserName(name) {
  if (!name) return "";

  return name
    .replace(/[-.]/g, " ") 
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Mantiene las mayusculas en cada palabra
}