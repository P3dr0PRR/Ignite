import { Comments } from "./comments";

export function Post({ author, content, publishedAt }) {
  const publishedDateTimeFormat = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(publishedAt);

  return (
    <article className="my-2 border-b border-gray-700 pb-6">
      <header className="flex flex-col-reverse md:flex-row justify-between md:items-center mb-2">
        <div className="flex">
          <img
            src={author.avatar_url}
            alt={author.name}
            className="rounded-2xl h-16 w-16 ring ring-emerald-400 p-1 mr-4"
          />
          <div>
            <h2 className="font-bold text-white text-xl">{author.name}</h2>
            <span className="text-gray-400">{author.role}</span>
          </div>
        </div>

        {/*AQUI*/}
        <time
          className="text-gray-400 mb-4 text-sm"
          title={publishedDateTimeFormat}
          dateTime={publishedDateTimeFormat}
        >
          {publishedDateTimeFormat}
        </time>
      </header>

      <div className="text-zinc-100 gap-4 flex flex-col">
        {content.map((item, index) => {
          if (item.type === "paragraph") {
            return <p key={index}>{item.content}</p>;
          }

          if (item.type === "link") {
            return (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 font-semibold hover:underline"
              >
                {item.content}
              </a>
            );
          }

          if (item.type === "hashtags") {
            return (
              <p key={index} className="text-emerald-400 font-semibold">
                {item.content}
              </p>
            );
          }

          return null;
        })}
      </div>

      <form className="group block mt-6">
        <h1 className="mb-4 font-bold text-white">Deixe seu feedback</h1>

        <textarea
          placeholder="Deixe seu comentário"
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-4 text-gray-100 resize-none focus:border-emerald-400 focus:ring-emerald-400 focus:outline-none"
        />

        <footer className="hidden group-focus-within:block">
          <button
            type="submit"
            className="mt-4 bg-emerald-600 text-gray-100 font-semibold px-4 py-2 rounded-lg hover:bg-emerald-500 transition-all"
          >
            Publicar
          </button>
        </footer>
      </form>

      <Comments comentedAt={new Date()} />
    </article>
  );
}
