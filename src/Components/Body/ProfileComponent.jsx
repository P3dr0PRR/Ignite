import { Mail, Phone, MapPin } from "lucide-react";

export function ProfileComponent() {
  return (
    <aside className="w-full h-fit overflow-hidden bg-zinc-900 text-white shadow-xl border-2 border-zinc-800 rounded-2xl cursor-default">
      <div className="h-20 bg-gradient-to-r from-emerald-500 to-emerald-700" />

      <div className="px-6 pb-6 -mt-6">
        <div className="w-20 h-20 rounded-2xl bg-zinc-800 border border-zinc-700 grid place-items-center hover:scale-105 transition-transform duration-300">
          <img
            src="https://avatars.githubusercontent.com/u/171452344?v=4"
            className="rounded-2xl"
          ></img>
        </div>

        <h2 className="mt-3 font-bold text-xl leading-tight">Pedro Paulo</h2>

        <span className="mt-2 inline-flex w-fit rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-3 py-1 text-sm hover:scale-105 transition-transform duration-300">
          Frontend Developer
        </span>

        <div className="mt-5 rounded-xl bg-zinc-800/60 border border-zinc-700 p-4 space-y-3">
          <div className="flex items-start gap-3">
            <Mail size={18} className="shrink-0 text-zinc-300 mt-0.5" />
            <p className="text-sm text-zinc-100 break-all">
              pedropaulo@interlinksistemas.com.br
            </p>
          </div>

          <div className="flex items-start gap-3">
            <Phone size={18} className="shrink-0 text-zinc-300 mt-0.5" />
            <p className="text-sm text-zinc-100 break-words">
              +55 34 99796-7512
            </p>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={18} className="shrink-0 text-zinc-300 mt-0.5" />
            <p className="text-sm text-zinc-100 break-words">
              Uberlândia, MG, Brazil
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
