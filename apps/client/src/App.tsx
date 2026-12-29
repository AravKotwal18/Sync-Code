import { APP_NAME } from '@sync-code/shared';

export function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold tracking-tight">{APP_NAME}</h1>
      <p className="mt-2 text-sm text-slate-400">
        Real-time collaborative code editor — Milestone 1 scaffold.
      </p>
    </main>
  );
}
