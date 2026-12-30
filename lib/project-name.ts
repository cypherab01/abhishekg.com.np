/**
 * Project names are stored as "Pasal24: End-to-End E-commerce Platform". The
 * part before the colon is the name; the rest is a description.
 */
export function splitProjectName(full: string): {
  name: string;
  descriptor: string | null;
} {
  const at = full.indexOf(": ");
  if (at === -1) return { name: full, descriptor: null };
  return { name: full.slice(0, at), descriptor: full.slice(at + 2) };
}
