import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Link href="/SumaSalario">Valor Total por Tipo de Producto</Link>
      <Link href="/CantidadJob">Valor Promedio por Categoria</Link>
      <Link href="/SalarioMaximo">Valor Maximo por PlannerCode</Link>
    </div>
  );
}