import { Trash2, ThumbsUp } from "lucide-react";
import { useState } from "react";

interface CommentsProps {
  commentedAt: Date;
  comment: string;
  setcomments: React.Dispatch<React.SetStateAction<string[]>>;
  index: number;
}

export function Comments({ commentedAt, comment, setcomments, index }: CommentsProps) {
  const ComentedDateTimeFormat = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(commentedAt);

  function handleDeleteComment() {
    setcomments((prevComments) => prevComments.filter((_, i) => i !== index));
  }

  const [likeCount, setLikeCount] = useState(0);

  function addLike() {
    setLikeCount((state) => {
      return state + 1;
    });
    setClapped(true);
  }

  const [clapped, setClapped] = useState(false);

  return (
    <div className="my-4 ">
      <div className="flex ">
        <img
          src="https://avatars.githubusercontent.com/u/171452344?v=4"
          alt="Avatar do usuário"
          className="h-10 w-10 rounded-xl"
        />
        <header className="ml-4 flex flex-col w-full bg-gray-700 p-2 rounded-lg">
          <div className="flex">
            <div className="flex flex-col ">
              {" "}
              <strong className="font-bold text-white">Pedro Paulo</strong>
              <time
                className="text-sm text-zinc-400"
                title={ComentedDateTimeFormat}
                dateTime={ComentedDateTimeFormat}
              >
                {ComentedDateTimeFormat}
              </time>
            </div>
            <button
              onClick={handleDeleteComment}
              className="ml-auto text-zinc-400 hover:text-red-500"
            >
              <Trash2 size={20} />
            </button>
          </div>
          <p className="mt-4 text-gray-300 text-center md:text-left">
            {comment}
          </p>

          <div className="my-4 flex justify-center items-center md:justify-start md:items-start text-zinc-100 gap-2">
            <button
              className={`flex gap-2 hover:text-emerald-400 ${clapped ? "text-emerald-400" : ""}`}
              onClick={addLike}
            >
              <ThumbsUp size={20} /> Aplaudir
            </button>

            <span className="text-sm text-zinc-400 before:mx-1 gap-2">
              {likeCount && (
                <span className="before:content-['•'] before:mr-2">
                  {likeCount} <span className="">👏</span>{" "}
                </span>
              )}
            </span>
          </div>
        </header>
      </div>
    </div>
  );
}
