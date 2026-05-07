import { AppRouter } from "@/app/router/AppRouter";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-5xl px-6 py-10">
        <AppRouter />
      </main>
    </div>
  );
}

export default App;
