import { Mail, Phone, MapPin } from "lucide-react";
import { Avatar } from "./Avatar";
import { Author } from "../../types";

interface ProfileComponentProps {
  author: Author;
}

export function ProfileComponent({ author }: ProfileComponentProps) {
  return (
    <aside className="w-full h-fit overflow-hidden bg-zinc-900 text-white shadow-xl border-2 border-zinc-800 rounded-2xl cursor-default">
      <div className="h-20 bg-gradient-to-r from-emerald-500 to-emerald-700" />

      <div className="px-6 pb-6 -mt-6">
        <div>
          <Avatar src={author.avatar_url} />
        </div>

        <h2 className="mt-3 font-bold text-xl leading-tight">{author.name}</h2>

        <span className="mt-2 inline-flex w-fit rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-3 py-1 text-sm hover:scale-105 transition-transform duration-300">
          {author.role}
        </span>

        <div className="mt-5 rounded-xl bg-zinc-800/60 border border-zinc-700 p-4 space-y-3">
          <div className="flex items-start gap-3">
            <Mail size={18} className="shrink-0 text-zinc-300 mt-0.5" />
            <p className="text-xs text-zinc-100 break-all">
              {author.email || "Email não fornecido"}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <Phone size={18} className="shrink-0 text-zinc-300 mt-0.5" />
            <p className="text-sm text-zinc-100 break-words">
              {author.phone || "Telefone não fornecido"}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={18} className="shrink-0 text-zinc-300 mt-0.5" />
            <p className="text-sm text-zinc-100 break-words">
              {author.location || "Localização não fornecida"}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
