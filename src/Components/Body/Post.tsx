import { useState } from "react";
import { Comments } from "./comments";
import { Author, Content } from "../../types";

interface PostProps {
  author: Author;
  content: Content[];
  publishedAt: Date;
}

export function Post({ author, content, publishedAt }: PostProps) {
  const publishedDateTimeFormat = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(publishedAt);

  const [comments, setcomments] = useState(["Post muito bacana, hein?!"]);

  const [newCommentText, setNewCommentText] = useState("");

  const isNewCommentEmpty = newCommentText.length === 0;
  console.log(newCommentText);

  function handleNewCommentChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setNewCommentText(event.target.value);
  }

  function handleCreateNewComment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newCommentText = event.target.comment.value;

    setcomments([...comments, newCommentText]);
    setNewCommentText("");

    event.target.comment.value = "";
  }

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

        <time
          className="text-gray-400 mb-4 text-sm"
          title={publishedDateTimeFormat}
          dateTime={publishedDateTimeFormat}
        >
          {publishedDateTimeFormat}
        </time>
      </header>

      <div className="text-zinc-100 gap-4 flex flex-col items-start">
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
                className="inline-block text-blue-400 font-semibold hover:underline px-2 py-1"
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

      <form className="group block mt-6" onSubmit={handleCreateNewComment}>
        <h1 className="mb-4 font-bold text-white">Deixe seu feedback</h1>

        <textarea
          name="comment"
          value={newCommentText}
          onChange={handleNewCommentChange}
          required
          placeholder="Deixe seu comentário"
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-4 text-gray-100 resize-none focus:border-emerald-400 focus:ring-emerald-400 focus:outline-none"
        />

        <footer className="hidden group-focus-within:block">
          <button
            disabled={isNewCommentEmpty}
            type="submit"
            className="mt-4 bg-emerald-600 text-gray-100 font-semibold px-4 py-2 rounded-lg hover:bg-emerald-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Publicar
          </button>
        </footer>
      </form>

      <div>
        {comments.map((comment, index) => {
          return (
            <Comments
              key={index}
              comment={comment}
              commentedAt={new Date()}
              setcomments={setcomments}
              index={index}
            />
          );
        })}
      </div>
    </article>
  );
}
