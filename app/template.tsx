/** Remonta a cada troca de página: é o que faz a entrada suave acontecer. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pagina">{children}</div>;
}
