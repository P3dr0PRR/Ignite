import { Comments } from "./comments";

export function Post({ author, role, assunt, content, hashtags }) {
  return (
    <article className="my-2 border-b border-gray-700 pb-6 ">
      <header className="flex flex-col-reverse md:flex-row justify-between md:items-center cursor-default mb-2">
        <div className="flex">
          <img
            src="https://avatars.githubusercontent.com/u/171452344?v=4"
            className="rounded-2xl h-16 w-16 ring ring-emerald-400 p-1 mr-4 "
          ></img>
          <div>
            <h2 className="font-bold text-white text-xl">{author}</h2>
            <span className="text-gray-400">{role}</span>
          </div>
        </div>
        <time
          className="text-gray-400 mb-6 text-sm md:text-md flex justify-end items-start w-full md:w-auto"
          title="16 de Janeiro as 11:40"
          dateTime="2026-01-16T11:05"
        >
          Publicado há 1h
        </time>
      </header>

      <div className="text-zinc-100 gap-6 flex flex-col">
        <p className="text-lg">{assunt}</p>
        <p>{content}</p>

        <p className="text-emerald-400 font-semibold">{hashtags}</p>
      </div>

      <form className="group block">
        <h1 className="mt-6 mb-4 font-bold text-white">Deixe seu feedback</h1>
        <textarea
          placeholder="Deixe seu comentário"
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-4 text-gray-100 resize-none focus:border-emerald-400 focus:ring-emerald-400 focus:outline-none"
        ></textarea>

        <footer className="hidden group-focus-within:block">
          <button
            type="submit"
            className="mt-4 bg-emerald-400 text-gray-100 font-semibold px-4 py-2 rounded-lg hover:bg-emerald-500 hover:scale-105 transition-all duration-300 "
          >
            Publicar
          </button>
        </footer>
      </form>

      <div>
        <Comments />
      </div>
    </article>
  );
}
