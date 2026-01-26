import { ProfileComponent } from "./ProfileComponent";
import { Post } from "./Post";
import { Post as PostType } from "../../types";

interface BodyProps {
  posts: PostType[];
}

export function Body({ posts }: BodyProps) {
  return (
    <div className="flex gap-8 mt-6 mx-12 items-start">
      <aside className="bg-gray-800 rounded-2xl hidden md:flex justify-center items-start h-fit hover:scale-105 transition-transform duration-300 w-1/4">
        <ProfileComponent author={posts[0].author} />
      </aside>

      <main className="flex-1">
        {posts.map((post) => (
          <Post
            key={post.id}
            author={post.author}
            content={post.content}
            publishedAt={post.publishedAt}
          />
        ))}
      </main>
    </div>
  );
}
