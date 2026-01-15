import igniteSymbol from "../Images/Ignite_symbol.svg";

export function Header() {
  return (
    <div className="w-full p-5 flex items-center justify-center gap-3 bg-gray-800 text-white">
      <img src={igniteSymbol} alt="Ignite Logo" className="h-20" />
      <h1 className="text-2xl font-semibold">Ignite Feed</h1>
    </div>
  );
}
