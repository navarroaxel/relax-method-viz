import "katex/dist/katex.min.css";

/** Las notas están siempre en español, aunque la interfaz esté en inglés. */
export default function NotesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div lang="es">{children}</div>;
}
