interface AvatarProps {
  src: string;
}

export function Avatar({ src }: AvatarProps) {
  return (
    <div className="w-20 h-20 rounded-2xl bg-zinc-800 border border-zinc-700 grid place-items-center hover:scale-105 transition-transform duration-300">
      <img src={src} className="rounded-2xl" alt="Avatar" />
    </div>
  );
}
