import { http, HttpResponse } from 'msw';

const fakeJwt = (userId: string) =>
  `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ sub: userId, exp: Date.now() / 1000 + 3600 }))}.signature`;

interface MockTodo {
  id: string;
  title: string;
  description: string;
  priority: string;
  dueDate: string | null;
  tags: string[];
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

const todosStore: MockTodo[] = [];

export const handlers = [
  http.post('/auth/login', async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = body?.email ?? '';
    const password = body?.password ?? '';
    if (!email || !password) {
      return HttpResponse.json({ message: 'Email and password required' }, { status: 400 });
    }
    const id = `user-${Date.now()}`;
    return HttpResponse.json({
      accessToken: fakeJwt(id),
      user: { id, email, name: email.split('@')[0] ?? 'User' },
    });
  }),

  http.post('/auth/register', async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string; name?: string };
    const email = body?.email ?? '';
    const password = body?.password ?? '';
    if (!email || !password) {
      return HttpResponse.json({ message: 'Email and password required' }, { status: 400 });
    }
    const id = `user-${Date.now()}`;
    return HttpResponse.json({
      accessToken: fakeJwt(id),
      user: { id, email, name: body?.name ?? email.split('@')[0] ?? 'User' },
    });
  }),

  http.get('/todos', ({ request }) => {
    const url = new URL(request.url);
    const page = Math.max(0, parseInt(url.searchParams.get('page') ?? '0', 10));
    const pageSize = Math.min(100, Math.max(1, parseInt(url.searchParams.get('pageSize') ?? '10', 10)));
    const search = url.searchParams.get('search') ?? '';
    const priority = url.searchParams.get('priority') ?? '';
    const completedParam = url.searchParams.get('completed');
    let items = [...todosStore];
    if (search) {
      const s = search.toLowerCase();
      items = items.filter((t) => t.title.toLowerCase().includes(s) || t.description.toLowerCase().includes(s));
    }
    if (priority) items = items.filter((t) => t.priority === priority);
    if (completedParam === 'true') items = items.filter((t) => t.completed);
    if (completedParam === 'false') items = items.filter((t) => !t.completed);
    const total = items.length;
    const sortBy = url.searchParams.get('sortBy') ?? 'createdAt';
    const sortOrder = url.searchParams.get('sortOrder') ?? 'desc';
    items.sort((a, b) => {
      const aVal = a[sortBy as keyof MockTodo];
      const bVal = b[sortBy as keyof MockTodo];
      const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
      return sortOrder === 'desc' ? -cmp : cmp;
    });
    const start = page * pageSize;
    const pageItems = items.slice(start, start + pageSize);
    return HttpResponse.json({ items: pageItems, total, page, pageSize });
  }),

  http.post('/todos', async ({ request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    const now = new Date().toISOString();
    const todo: MockTodo = {
      id: `todo-${Date.now()}`,
      title: (body?.title as string) ?? '',
      description: (body?.description as string) ?? '',
      priority: (body?.priority as string) ?? 'medium',
      dueDate: (body?.dueDate as string | null) ?? null,
      tags: Array.isArray(body?.tags) ? (body.tags as string[]) : [],
      completed: (body?.completed as boolean) ?? false,
      createdAt: now,
      updatedAt: now,
    };
    todosStore.push(todo);
    return HttpResponse.json(todo);
  }),

  http.get('/todos/:id', ({ params }) => {
    const todo = todosStore.find((t) => t.id === params.id);
    if (!todo) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    return HttpResponse.json(todo);
  }),

  http.patch('/todos/:id', async ({ request, params }) => {
    const body = (await request.json()) as Record<string, unknown>;
    const idx = todosStore.findIndex((t) => t.id === params.id);
    if (idx === -1) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const updated = { ...todosStore[idx], ...body, updatedAt: new Date().toISOString() };
    todosStore[idx] = updated as MockTodo;
    return HttpResponse.json(updated);
  }),

  http.delete('/todos/:id', ({ params }) => {
    const idx = todosStore.findIndex((t) => t.id === params.id);
    if (idx !== -1) todosStore.splice(idx, 1);
    return new HttpResponse(null, { status: 204 });
  }),
];
