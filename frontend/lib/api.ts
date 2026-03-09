const API_URL = "http://127.0.0.1:8000/api/todos";

export async function getTodos() {
    const res = await fetch(API_URL);
    return res.json();
}

export async function createTodo(title: string) {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type":"application/json"
        },
        body: JSON.stringify({title}),
    });
    return res.json();
}

export async function deleteTodo(id: number) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });
}

export async function updateTodo(id: number, title: string) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type":"application/json",
        },
        body: JSON.stringify({title}),
    });
    return res.json();
}