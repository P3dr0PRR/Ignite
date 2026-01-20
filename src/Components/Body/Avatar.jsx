export function Avatar(props) {
  return (
    <div className="w-20 h-20 rounded-2xl bg-zinc-800 border border-zinc-700 grid place-items-center hover:scale-105 transition-transform duration-300">
      <img src={props.src} className="rounded-2xl"></img>
    </div>
  );
}
