const API = 'http://localhost:3000/api/tools';

const form = document.getElementById('toolForm');
const list = document.getElementById('toolList');

form.addEventListener('submit', async e => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const quantity = document.getElementById('quantity').value;

    if (name.trim() === '' || quantity <= 0) {
        alert('Datos inválidos');
        return;
    }

    await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, quantity })
    });

    loadTools();
});

async function loadTools() {
    const res = await fetch(API);
    const tools = await res.json();

    list.innerHTML = '';

    tools.forEach(t => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = `${t.name} (${t.quantity})`;

        const edit = document.createElement('button');
        edit.textContent = 'Editar';

        edit.onclick = async () => {
            const q = prompt('Nueva cantidad:', t.quantity);
            if (!q) return;

            await fetch(`${API}/${t.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ quantity: q })
            });

            loadTools();
        };

        const del = document.createElement('button');
        del.textContent = 'Eliminar';

        del.onclick = async () => {
            await fetch(`${API}/${t.id}`, { method: 'DELETE' });
            loadTools();
        };

        li.appendChild(span);
        li.appendChild(edit);
        li.appendChild(del);

        list.appendChild(li);
    });
}

loadTools();