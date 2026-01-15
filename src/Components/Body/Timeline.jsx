import { Post } from "./Post";

export function Timeline() {
  return (
    <div>
      <Post author="Jon doe" content="This is a sample post content." />
      <Post author="Jane smith" content="Another example of a post." />
      <Post author="Alice Johnson" content="Yet another interesting post!" />
    </div>
  );
}
