import { PostsList } from "./posts-list";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <header className="text-center mb-8">
        <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
          Goal
        </span>
        <h1 className="text-4xl font-bold text-gray-800 mt-2">
          A page that loads & shows posts
        </h1>
      </header>

      <main className="max-w-2xl mx-auto">
        <PostsList />
      </main>
    </div>
  );
}

export default App;