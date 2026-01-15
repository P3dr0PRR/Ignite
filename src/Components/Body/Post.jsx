export function Post({ author, content }) {
  return (
    <div>
      <h2 className="font-bold">{author}</h2>
      <p>{content}</p>
    </div>
  );
}
