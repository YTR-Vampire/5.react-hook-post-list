import { useEffect, useState } from "react";

type Post = Readonly<{ id: number; title: string; body: string }>;

export function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-500 p-4">Loading...</p>;

  return (
    // 'list-none' removes the dots, 'text-left' fixes the centering
    <ul className="list-none space-y-4 p-4 max-w-2xl mx-auto text-left">
      {posts.map((p) => (
        <li key={p.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <span className="text-blue-600 font-bold text-xs uppercase">Post #{p.id}</span>
          <h3 className="font-bold text-gray-900 text-lg mt-1">{p.title}</h3>
          <p className="text-gray-500 text-sm mt-2">{p.body}</p>
        </li>
      ))}
    </ul>
  );
}