const formAgendamento = document.getElementById('form-agendamento');
const listaCompromissos = document.getElementById('lista-compromissos');

let agendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

atualizarListaTela();

formAgendamento.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const sobrenome = document.getElementById('sobrenome').value.trim();
    const servico = document.getElementById('servico').value.trim();
    const data = document.getElementById('data').value;
    const hora = document.getElementById('hora').value;

    const novoAgendamento = {
        id: Date.now(),
        nome,
        sobrenome,
        servico,
        data,
        hora,
        status: 'pendente'
    };

    agendamentos.push(novoAgendamento);
    salvarNoLocalStorage();
    atualizarListaTela();
    formAgendamento.reset();
});

function atualizarListaTela() {
    if (agendamentos.length === 0) {
        listaCompromissos.innerHTML = `
            <div class="card-vazio">
                <p>Nenhum agendamento cadastrado.</p>
            </div>
        `;
        return;
    }

    listaCompromissos.innerHTML = '';
    verificarStatusTempo();

    agendamentos.forEach(agendamento => {
        const card = document.createElement('div');
        card.className = `card-compromisso ${agendamento.status}`;
        card.setAttribute('data-id', agendamento.id);

        let badgeTexto = '✅ CONFIRMADO';
        if (agendamento.status === 'atrasado') badgeTexto = '⚠️ ATRASADO';
        if (agendamento.status === 'chegando') badgeTexto = '⏰ CHEGANDO';
        if (agendamento.status === 'concluido') badgeTexto = '✔️ CONCLUÍDO';

        let botoesAcao = '';
        if (agendamento.status !== 'concluido') {
            botoesAcao = `
                <button onclick="concluirAgendamento(${agendamento.id})" class="btn-concluir-card">Concluir</button>
                <button onclick="removerAgendamento(${agendamento.id})" class="btn-excluir-card">Excluir</button>
            `;
        } else {
            botoesAcao = `
                <button onclick="removerAgendamento(${agendamento.id})" class="btn-historico-card">Remover do Histórico</button>
            `;
        }

        card.innerHTML = `
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <span class="badge-${agendamento.status}">${badgeTexto}</span>
                <span class="card-hora" style="font-weight: bold; color: #333;">${agendamento.hora}</span>
            </div>
            <div class="card-body">
                <h4>${agendamento.nome} ${agendamento.sobrenome}</h4>
                <p><strong>Serviço:</strong> ${agendamento.servico}</p>
                <p><strong>Data:</strong> ${formatarData(agendamento.data)}</p>
            </div>
            <div class="card-acoes" style="margin-top: 12px; text-align: right;">
                ${botoesAcao}
            </div>
        `;
        listaCompromissos.appendChild(card);
    });
}

function verificarStatusTempo() {
    const agora = new Date();

    agendamentos.forEach(agendamento => {
        if (agendamento.status === 'concluido') return;

        const [ano, mes, dia] = agendamento.data.split('-').map(Number);
        const [hora, min] = agendamento.hora.split(':').map(Number);

        const dataAgendada = new Date(ano, mes - 1, dia, hora, min);
        const diferencaEmMinutos = Math.floor((dataAgendada - agora) / 1000 / 60);

        if (diferencaEmMinutos < 0) {
            agendamento.status = 'atrasado';
        } 
        else if (diferencaEmMinutos >= 0 && diferencaEmMinutos <= 15) {
            agendamento.status = 'chegando';
        } 
        else {
            agendamento.status = 'pendente';
        }
    });
}

function concluirAgendamento(id) {
    agendamentos = agendamentos.map(agendamento => {
        if (agendamento.id === id) {
            agendamento.status = 'concluido';
        }
        return agendamento;
    });
    salvarNoLocalStorage();
    atualizarListaTela();
}

function removerAgendamento(id) {
    agendamentos = agendamentos.filter(agendamento => agendamento.id !== id);
    salvarNoLocalStorage();
    atualizarListaTela();
}

function formatarData(dataString) {
    const partes = dataString.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function salvarNoLocalStorage() {
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
}

setInterval(() => {
    if (agendamentos.length > 0) atualizarListaTela();
}, 10000);