import { TodoList } from "@/components/TodoList";
import { GroupBanner } from "@/components/GroupBanner";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const rows = await prisma.todo.findMany({
    orderBy: [{ completed: "asc" }, { createdAt: "desc" }],
    take: 100,
  });

  const initialTodos = rows.map((r) => ({
    id: r.id,
    title: r.title,
    completed: r.completed,
    createdAt: r.createdAt.toISOString(),
  }));

  const done = initialTodos.filter((t) => t.completed).length;
  const total = initialTodos.length;

  return (
    <div className="page-bg">
      <div className="page-glow" aria-hidden />
      <main className="main">
        <header className="header">
          <GroupBanner />
          <div className="header-text">
            <div className="eyebrow">CMP6210 · Cloud Computing</div>
            <h1>Todo list</h1>
            <p className="lede">
              Simple tasks in the browser, stored in MySQL. Same app will run on EC2 with RDS for D2.
            </p>
            {total > 0 ? (
              <p className="stats-pill" aria-live="polite">
                <span className="stats-num">{total - done}</span> active
                <span className="stats-dot" aria-hidden />
                <span className="stats-num">{done}</span> done
              </p>
            ) : null}
          </div>
        </header>
        <TodoList initialTodos={initialTodos} />
        <footer className="footer-note">
          <span>Next.js App Router</span>
          <span className="footer-sep" aria-hidden>
            ·
          </span>
          <span>REST API</span>
          <span className="footer-sep" aria-hidden>
            ·
          </span>
          <span>Prisma + MySQL</span>
        </footer>
      </main>
    </div>
  );
}
