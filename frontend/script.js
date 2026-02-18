// Toggle tema
const toggleBtn = document.querySelector('.theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggleBtn.textContent = document.body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
});

// Form e backend
const form = document.getElementById('agendamentoForm');
const tableBody = document.getElementById('agendamentosTable');

async function fetchAgendamentos() {
    try {
        const res = await fetch('http://localhost:8080/agendamentos');
        const data = await res.json();
        tableBody.innerHTML = '';
        data.forEach(a => {
            tableBody.innerHTML += `<tr>
        <td>${a.data}</td>
        <td>${a.hora}</td>
        <td>${a.nome}</td>
        <td>${a.servico}</td>
      </tr>`;
        });
    } catch (err) {
        console.error('Erro ao carregar agendamentos', err);
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const agendamento = {
        nome: document.getElementById('nome').value,
        data: document.getElementById('data').value,
        hora: document.getElementById('hora').value,
        servico: document.getElementById('servico').value
    };

    try {
        const res = await fetch('http://localhost:8080/agendamentos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(agendamento)
        });

        if (res.ok) {
            form.reset();
            fetchAgendamentos();
        } else {
            const error = await res.json();
            alert(error.message || 'Erro ao agendar');
        }
    } catch (err) {
        console.error('Erro no envio', err);
    }
});

// Inicializa tabela
fetchAgendamentos();
