import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="text-center">
        <h1 className="mb-4 font-bold text-4xl text-white">
          Learning Language
        </h1>
        <p className="text-gray-400">
          Edit{" "}
          <code className="rounded bg-slate-700 px-2 py-1 text-cyan-400">
            src/routes/index.tsx
          </code>{" "}
          to get started.
        </p>
      </div>
    </div>
  );
}
