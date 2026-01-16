import ConectWave from "../Images/ConectWave.svg";

export function Header() {
  return (
    <div className="w-full p-5 flex items-center justify-center gap-3 bg-gray-800 text-white mb-6 cursor-default">
      <img src={ConectWave} alt="Ignite Logo" className="h-20" />
      <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
        ConnectWave
      </h1>
    </div>
  );
}
