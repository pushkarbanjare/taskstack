const API = process.env.NEXT_PUBLIC_API_URL;

export async function getTodos() {
  const res = await fetch(`${API}/api/todos`);

  if(!res.ok) {
    return []
  }

  const data = res.json();
  return data;
}

export async function createTodo(title: string) {
  const res = await fetch(`${API}/api/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  if(!res.ok) {
    return null;
  }
  return res.json();
}

export async function deleteTodo(id: number) {
  await fetch(`${API}/api/todos/${id}`, {
    method: "DELETE",
  });
}

export async function updateTodo(id: number, title: string) {
  const res = await fetch(`${API}/api/todos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });
  return res.json();
}