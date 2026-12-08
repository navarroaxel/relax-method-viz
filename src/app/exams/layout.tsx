/** Exámenes y teoría están siempre en español, aunque la interfaz esté en inglés. */
export default function ExamsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div lang="es">{children}</div>;
}
