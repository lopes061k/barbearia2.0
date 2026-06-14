// ============================================
// BIGODE GROSSO - BARBearia Premium
// JavaScript Principal - Funcionalidades Completas
// ============================================

// ============================================
// ESTADO DA APLICAÇÃO
// ============================================
const AppState = {
    currentUser: null,
    agendamentos: [],
    users: [],
    currentStep: 1,
    agendamentoData: {
        servico: null,
        profissional: null,
        data: null,
        horario: null,
        preco: 0
    },
    calendarDate: new Date(),
    selectedDate: null
};

// ============================================
// DADOS INICIAIS
// ============================================
const SERVICOS = {
    corte: { nome: 'Corte de Cabelo', preco: 45, duracao: 30 },
    barba: { nome: 'Barba', preco: 35, duracao: 20 },
    sombrancelhas: { nome: 'Sombrancelhas', preco: 20, duracao: 15 },
    progressiva: { nome: 'Progressiva', preco: 120, duracao: 90 },
    luzes: { nome: 'Luzes', preco: 80, duracao: 60 },
    combo: { nome: 'Combo Completo', preco: 90, duracao: 60 }
};

const PROFISSIONAIS = {
    carlos: { nome: 'Valdemar', role: 'Barbeiro Master' },
    marcos: { nome: 'Cristiano', role: 'Especialista em Fade' },
    andre: { nome: 'Popó', role: 'Colorista' },
    pedro: { nome: 'Adelson', role: 'Barbeiro Júnior' }
};

const HORARIOS = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00'
];

// ============================================
// INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    loadData();
    setupEventListeners();
    setupScrollEffects();
    setupNavigation();
    updateAuthUI();
    renderCalendar();
}

// ============================================
// CARREGAMENTO E PERSISTÊNCIA DE DADOS
// ============================================
function loadData() {
    const savedUsers = localStorage.getItem('bg_users');
    const savedAgendamentos = localStorage.getItem('bg_agendamentos');
    const savedUser = localStorage.getItem('bg_currentUser');

    if (savedUsers) {
        AppState.users = JSON.parse(savedUsers);
    } else {
        // Usuários padrão
        AppState.users = [
            { id: 1, nome: 'Administrador', email: 'admin@bigodegrosso.com', telefone: '(11) 99999-9999', senha: 'admin123', tipo: 'admin' },
            { id: 2, nome: 'Popó', email: 'popo@bigodegrosso.com', telefone: '(11) 98888-8888', senha: 'popo123', tipo: 'funcionario' },
            { id: 3, nome: 'Vadim', email: 'vadim@bigodegrosso.com', telefone: '(11) 97777-7777', senha: 'vadim123', tipo: 'funcionario' },
            { id: 4, nome: 'Cristiano', email: 'cristiano@bigodegrosso.com', telefone: '(11) 96666-6666', senha: 'cristiano123', tipo: 'funcionario' },
            { id: 5, nome: 'Adelson', email: 'adelson@bigodegrosso.com', telefone: '(11) 95555-5555', senha: 'adelson123', tipo: 'funcionario' }
        ];
        saveUsers();
    }

    if (savedAgendamentos) {
        AppState.agendamentos = JSON.parse(savedAgendamentos);
    } else {
        // Agendamentos de exemplo
        AppState.agendamentos = generateSampleAgendamentos();
        saveAgendamentos();
    }

    if (savedUser) {
        AppState.currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
}

function saveUsers() {
    localStorage.setItem('bg_users', JSON.stringify(AppState.users));
}

function saveAgendamentos() {
    localStorage.setItem('bg_agendamentos', JSON.stringify(AppState.agendamentos));
}

function saveCurrentUser() {
    if (AppState.currentUser) {
        localStorage.setItem('bg_currentUser', JSON.stringify(AppState.currentUser));
    } else {
        localStorage.removeItem('bg_currentUser');
    }
}

function generateSampleAgendamentos() {
    const sampleData = [];
    const today = new Date();
    const clientes = ['João Silva', 'Pedro Santos', 'Maria Oliveira', 'Ana Costa', 'Lucas Ferreira', 'Gabriel Lima', 'Rafael Souza', 'Matheus Almeida'];
    const servicosList = Object.keys(SERVICOS);
    const profissionaisList = Object.keys(PROFISSIONAIS);

    for (let i = 0; i < 20; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - 5 + i);

        sampleData.push({
            id: i + 1,
            cliente: clientes[Math.floor(Math.random() * clientes.length)],
            email: `cliente${i}@email.com`,
            telefone: `(11) 9${Math.floor(Math.random() * 9000 + 1000)}-${Math.floor(Math.random() * 9000 + 1000)}`,
            servico: servicosList[Math.floor(Math.random() * servicosList.length)],
            profissional: profissionaisList[Math.floor(Math.random() * profissionaisList.length)],
            data: date.toISOString().split('T')[0],
            horario: HORARIOS[Math.floor(Math.random() * HORARIOS.length)],
            valor: 0,
            status: i < 5 ? 'concluido' : (i < 10 ? 'confirmado' : 'pendente')
        });
    }

    // Calcular valores
    sampleData.forEach(ag => {
        ag.valor = SERVICOS[ag.servico].preco;
    });

    return sampleData;
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Login form
    document.getElementById('login-form').addEventListener('submit', handleLogin);

    // Register form
    document.getElementById('register-form').addEventListener('submit', handleRegister);

    // Contato form
    document.getElementById('contato-form').addEventListener('submit', handleContato);

    // Serviço selection
    document.querySelectorAll('.servico-option').forEach(option => {
        option.addEventListener('click', () => selectServico(option));
    });

    // Profissional selection
    document.querySelectorAll('.profissional-option').forEach(option => {
        option.addEventListener('click', () => selectProfissional(option));
    });

    // Fechar modal ao clicar fora
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scroll para links de navegação
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });

                // Fechar menu mobile
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');

                // Atualizar active link
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// SCROLL EFFECTS
// ============================================
function setupScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

// ============================================
// NAVEGAÇÃO
// ============================================
function setupNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// MODAIS
// ============================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function switchModal(fromId, toId) {
    closeModal(fromId);
    setTimeout(() => openModal(toId), 300);
}

// ============================================
// AUTENTICAÇÃO
// ============================================
function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;

    const user = AppState.users.find(u => u.email === email && u.senha === senha);

    if (user) {
        AppState.currentUser = user;
        saveCurrentUser();
        updateAuthUI();
        closeModal('login-modal');
        showToast(`Bem-vindo, ${user.nome}!`);
        document.getElementById('login-form').reset();
    } else {
        showToast('Email ou senha incorretos!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();

    const nome = document.getElementById('reg-nome').value;
    const email = document.getElementById('reg-email').value;
    const telefone = document.getElementById('reg-telefone').value;
    const senha = document.getElementById('reg-senha').value;
    const confirmaSenha = document.getElementById('reg-confirma-senha').value;

    if (senha !== confirmaSenha) {
        showToast('As senhas não coincidem!', 'error');
        return;
    }

    if (senha.length < 6) {
        showToast('A senha deve ter pelo menos 6 caracteres!', 'error');
        return;
    }

    if (AppState.users.find(u => u.email === email)) {
        showToast('Este email já está cadastrado!', 'error');
        return;
    }

    const newUser = {
        id: Date.now(),
        nome,
        email,
        telefone,
        senha,
        tipo: 'cliente'
    };

    AppState.users.push(newUser);
    saveUsers();

    AppState.currentUser = newUser;
    saveCurrentUser();
    updateAuthUI();

    closeModal('register-modal');
    showToast('Cadastro realizado com sucesso!');
    document.getElementById('register-form').reset();
}

function logout() {
    AppState.currentUser = null;
    saveCurrentUser();
    updateAuthUI();
    showToast('Você saiu da sua conta.');
}

function updateAuthUI() {
    // Desktop elements
    const btnLogin = document.getElementById('btn-login');
    const btnRegister = document.getElementById('btn-register');
    const userMenu = document.getElementById('user-menu');
    const userName = document.getElementById('user-name');
    const btnDashboard = document.getElementById('btn-dashboard');

    // Mobile elements
    const mobileAuthButtons = document.getElementById('mobile-auth-buttons');
    const mobileUserMenu = document.getElementById('mobile-user-menu');
    const mobileUserName = document.getElementById('mobile-user-name');
    const mobileBtnDashboard = document.getElementById('mobile-btn-dashboard');

    if (AppState.currentUser) {
        // Desktop - logged in
        if (btnLogin) btnLogin.classList.add('hidden');
        if (btnRegister) btnRegister.classList.add('hidden');
        if (userMenu) userMenu.classList.remove('hidden');
        if (userName) userName.textContent = AppState.currentUser.nome;

        // Desktop - Meus Agendamentos (apenas para clientes)
        const btnMeusAgendamentos = document.getElementById('btn-meus-agendamentos');
        if (btnMeusAgendamentos) {
            if (AppState.currentUser.tipo === 'cliente') {
                btnMeusAgendamentos.classList.remove('hidden');
            } else {
                btnMeusAgendamentos.classList.add('hidden');
            }
        }

        // Desktop - dashboard button (apenas para admin/funcionario)
        if (btnDashboard) {
            if (AppState.currentUser.tipo === 'admin' || AppState.currentUser.tipo === 'funcionario') {
                btnDashboard.classList.remove('hidden');
            } else {
                btnDashboard.classList.add('hidden');
            }
        }

        // Mobile - hide login/register buttons, show user menu
        if (mobileAuthButtons) mobileAuthButtons.classList.add('hidden');
        if (mobileUserMenu) {
            mobileUserMenu.classList.remove('hidden');
            if (mobileUserName) mobileUserName.textContent = AppState.currentUser.nome;

            // Mobile - Meus Agendamentos (apenas para clientes)
            const mobileBtnMeusAgendamentos = document.getElementById('mobile-btn-meus-agendamentos');
            if (mobileBtnMeusAgendamentos) {
                if (AppState.currentUser.tipo === 'cliente') {
                    mobileBtnMeusAgendamentos.classList.remove('hidden');
                } else {
                    mobileBtnMeusAgendamentos.classList.add('hidden');
                }
            }

            // Mobile - dashboard button
            if (mobileBtnDashboard) {
                if (AppState.currentUser.tipo === 'admin' || AppState.currentUser.tipo === 'funcionario') {
                    mobileBtnDashboard.classList.remove('hidden');
                } else {
                    mobileBtnDashboard.classList.add('hidden');
                }
            }
        }
    } else {
        // Desktop - logged out
        if (btnLogin) btnLogin.classList.remove('hidden');
        if (btnRegister) btnRegister.classList.remove('hidden');
        if (userMenu) userMenu.classList.add('hidden');
        if (btnDashboard) btnDashboard.classList.add('hidden');

        // Mobile - show login/register buttons, hide user menu
        if (mobileAuthButtons) mobileAuthButtons.classList.remove('hidden');
        if (mobileUserMenu) mobileUserMenu.classList.add('hidden');
        if (mobileBtnDashboard) mobileBtnDashboard.classList.add('hidden');
    }
}

// ============================================
// AGENDAMENTO - STEPS
// ============================================
function selectServico(element) {
    document.querySelectorAll('.servico-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');

    AppState.agendamentoData.servico = element.dataset.servico;
    AppState.agendamentoData.preco = parseInt(element.dataset.preco);

    document.querySelector('#form-step-1 .btn-next').disabled = false;
}

function selectProfissional(element) {
    document.querySelectorAll('.profissional-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');

    AppState.agendamentoData.profissional = element.dataset.barbeiro;

    document.querySelector('#form-step-2 .btn-next').disabled = false;
}

function nextStep(currentStep) {
    if (!AppState.currentUser) {
        showToast('Você precisa estar logado para agendar!', 'error');
        openModal('login-modal');
        return;
    }

    document.getElementById(`form-step-${currentStep}`).classList.remove('active');
    document.getElementById(`step-${currentStep}`).classList.remove('active');
    document.getElementById(`step-${currentStep}`).classList.add('completed');

    const nextStepNum = currentStep + 1;
    document.getElementById(`form-step-${nextStepNum}`).classList.add('active');
    document.getElementById(`step-${nextStepNum}`).classList.add('active');

    AppState.currentStep = nextStepNum;

    if (nextStepNum === 4) {
        updateResumo();
    }
}

function prevStep(currentStep) {
    document.getElementById(`form-step-${currentStep}`).classList.remove('active');
    document.getElementById(`step-${currentStep}`).classList.remove('active');

    const prevStepNum = currentStep - 1;
    document.getElementById(`form-step-${prevStepNum}`).classList.add('active');
    document.getElementById(`step-${prevStepNum}`).classList.add('active');
    document.getElementById(`step-${prevStepNum}`).classList.remove('completed');

    AppState.currentStep = prevStepNum;
}

// ============================================
// CALENDÁRIO
// ============================================
function renderCalendar() {
    const year = AppState.calendarDate.getFullYear();
    const month = AppState.calendarDate.getMonth();

    document.getElementById('calendar-month-year').textContent = 
        new Date(year, month).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    const calendarDays = document.getElementById('calendar-days');
    calendarDays.innerHTML = '';

    // Dias vazios
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day disabled';
        calendarDays.appendChild(emptyDay);
    }

    // Dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;

        const currentDate = new Date(year, month, day);
        const dateString = currentDate.toISOString().split('T')[0];

        // Verificar se é hoje
        if (currentDate.toDateString() === today.toDateString()) {
            dayElement.classList.add('today');
        }

        // Verificar se é passado
        if (currentDate < new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
            dayElement.classList.add('disabled');
        } else {
            dayElement.addEventListener('click', () => selectDate(dayElement, dateString));
        }

        // Verificar se está selecionado
        if (AppState.selectedDate === dateString) {
            dayElement.classList.add('selected');
        }

        calendarDays.appendChild(dayElement);
    }
}

function changeMonth(direction) {
    AppState.calendarDate.setMonth(AppState.calendarDate.getMonth() + direction);
    renderCalendar();
}

function selectDate(element, dateString) {
    document.querySelectorAll('.calendar-day').forEach(day => day.classList.remove('selected'));
    element.classList.add('selected');

    AppState.selectedDate = dateString;
    AppState.agendamentoData.data = dateString;

    renderHorarios();
    document.querySelector('#form-step-3 .btn-next').disabled = true;
}

function renderHorarios() {
    const horariosGrid = document.getElementById('horarios-grid');
    horariosGrid.innerHTML = '';

    if (!AppState.selectedDate) return;

    // Verificar horários ocupados
    const horariosOcupados = AppState.agendamentos
        .filter(ag => ag.data === AppState.selectedDate && ag.profissional === AppState.agendamentoData.profissional)
        .map(ag => ag.horario);

    HORARIOS.forEach(horario => {
        const horarioElement = document.createElement('div');
        horarioElement.className = 'horario-option';
        horarioElement.textContent = horario;

        if (horariosOcupados.includes(horario)) {
            horarioElement.classList.add('disabled');
            horarioElement.title = 'Horário indisponível';
        } else {
            horarioElement.addEventListener('click', () => selectHorario(horarioElement, horario));
        }

        horariosGrid.appendChild(horarioElement);
    });

    document.getElementById('horarios-container').style.display = 'block';
}

function selectHorario(element, horario) {
    document.querySelectorAll('.horario-option').forEach(h => h.classList.remove('selected'));
    element.classList.add('selected');

    AppState.agendamentoData.horario = horario;
    document.querySelector('#form-step-3 .btn-next').disabled = false;
}

// ============================================
// RESUMO E CONFIRMAÇÃO
// ============================================
function updateResumo() {
    const servico = SERVICOS[AppState.agendamentoData.servico];
    const profissional = PROFISSIONAIS[AppState.agendamentoData.profissional];

    document.getElementById('resumo-servico').textContent = servico.nome;
    document.getElementById('resumo-profissional').textContent = profissional.nome;
    document.getElementById('resumo-data').textContent = formatDate(AppState.agendamentoData.data);
    document.getElementById('resumo-horario').textContent = AppState.agendamentoData.horario;
    document.getElementById('resumo-valor').textContent = `R$ ${AppState.agendamentoData.preco.toFixed(2).replace('.', ',')}`;
}

function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
}

function confirmarAgendamento() {
    if (!AppState.currentUser) {
        showToast('Você precisa estar logado para agendar!', 'error');
        openModal('login-modal');
        return;
    }

    const agendamento = {
        id: Date.now(),
        cliente: AppState.currentUser.nome,
        email: AppState.currentUser.email,
        telefone: AppState.currentUser.telefone,
        servico: AppState.agendamentoData.servico,
        profissional: AppState.agendamentoData.profissional,
        data: AppState.agendamentoData.data,
        horario: AppState.agendamentoData.horario,
        valor: AppState.agendamentoData.preco,
        status: 'pendente'
    };

    AppState.agendamentos.push(agendamento);
    saveAgendamentos();

    showToast('Agendamento realizado com sucesso!');

    // Resetar formulário
    resetAgendamento();
}

function resetAgendamento() {
    AppState.currentStep = 1;
    AppState.agendamentoData = { servico: null, profissional: null, data: null, horario: null, preco: 0 };
    AppState.selectedDate = null;

    document.querySelectorAll('.form-step').forEach((step, index) => {
        step.classList.toggle('active', index === 0);
    });

    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index === 0) step.classList.add('active');
    });

    document.querySelectorAll('.servico-option').forEach(opt => opt.classList.remove('selected'));
    document.querySelectorAll('.profissional-option').forEach(opt => opt.classList.remove('selected'));
    document.querySelectorAll('.calendar-day').forEach(day => day.classList.remove('selected'));
    document.getElementById('horarios-grid').innerHTML = '';
    document.getElementById('horarios-container').style.display = 'none';

    document.querySelectorAll('.btn-next').forEach(btn => btn.disabled = true);

    renderCalendar();
}


// ============================================
// MEUS AGENDAMENTOS - CLIENTE
// ============================================
function openMeusAgendamentos() {
    if (!AppState.currentUser) {
        showToast('Você precisa estar logado!', 'error');
        openModal('login-modal');
        return;
    }

    if (AppState.currentUser.tipo !== 'cliente') {
        showToast('Esta área é exclusiva para clientes!', 'error');
        return;
    }

    openModal('meus-agendamentos-modal');
    renderMeusAgendamentos();
}

function renderMeusAgendamentos() {
    const container = document.getElementById('meus-agendamentos-lista');
    const vazio = document.getElementById('meus-agendamentos-vazio');

    // Filtrar agendamentos do cliente logado
    const meusAgendamentos = AppState.agendamentos.filter(ag => 
        ag.email === AppState.currentUser.email
    );

    // Ordenar por data (mais recente primeiro)
    meusAgendamentos.sort((a, b) => {
        const dateA = new Date(a.data + 'T' + a.horario);
        const dateB = new Date(b.data + 'T' + b.horario);
        return dateB - dateA;
    });

    if (meusAgendamentos.length === 0) {
        container.innerHTML = '';
        container.classList.add('hidden');
        vazio.classList.remove('hidden');
        return;
    }

    container.classList.remove('hidden');
    vazio.classList.add('hidden');

    let html = '';
    meusAgendamentos.forEach(ag => {
        const servico = SERVICOS[ag.servico];
        const profissional = PROFISSIONAIS[ag.profissional];
        const dataObj = new Date(ag.data + 'T00:00:00');
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        // Verificar se o agendamento é futuro (pode cancelar)
        const podeCancelar = (ag.status === 'pendente' || ag.status === 'confirmado') && dataObj >= hoje;

        const statusClass = `status-${ag.status}`;
        const statusText = formatStatus(ag.status);

        html += `
            <div class="meu-agendamento-card ${ag.status}">
                <div class="meu-agendamento-header">
                    <div class="meu-agendamento-servico">
                        <i class="fas fa-cut"></i>
                        <span>${servico.nome}</span>
                    </div>
                    <span class="meu-agendamento-status ${statusClass}">${statusText}</span>
                </div>
                <div class="meu-agendamento-info">
                    <div class="meu-agendamento-info-item">
                        <i class="fas fa-user-tie"></i>
                        <span><strong>Profissional:</strong> ${profissional.nome}</span>
                    </div>
                    <div class="meu-agendamento-info-item">
                        <i class="fas fa-calendar"></i>
                        <span><strong>Data:</strong> ${formatDate(ag.data)}</span>
                    </div>
                    <div class="meu-agendamento-info-item">
                        <i class="fas fa-clock"></i>
                        <span><strong>Horário:</strong> ${ag.horario}</span>
                    </div>
                    <div class="meu-agendamento-info-item">
                        <i class="fas fa-dollar-sign"></i>
                        <span><strong>Valor:</strong> R$ ${ag.valor.toFixed(2).replace('.', ',')}</span>
                    </div>
                </div>
                <div class="meu-agendamento-acoes">
                    ${podeCancelar ? `<button class="btn btn-cancel-agendamento" onclick="cancelarMeuAgendamento(${ag.id})">
                        <i class="fas fa-times"></i> Cancelar Agendamento
                    </button>` : ''}
                    ${ag.status === 'concluido' ? '<span class="agendamento-concluido-msg"><i class="fas fa-check-circle"></i> Serviço realizado</span>' : ''}
                    ${ag.status === 'cancelado' ? '<span class="agendamento-cancelado-msg"><i class="fas fa-ban"></i> Agendamento cancelado</span>' : ''}
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function cancelarMeuAgendamento(id) {
    if (!confirm('Tem certeza que deseja cancelar este agendamento?')) {
        return;
    }

    const agendamento = AppState.agendamentos.find(ag => ag.id === id);
    if (agendamento) {
        agendamento.status = 'cancelado';
        saveAgendamentos();
        renderMeusAgendamentos();
        showToast('Agendamento cancelado com sucesso!');
    }
}

// ============================================
// DASHBOARD
// ============================================
function openDashboard() {
    if (!AppState.currentUser || (AppState.currentUser.tipo !== 'admin' && AppState.currentUser.tipo !== 'funcionario')) {
        showToast('Acesso restrito!', 'error');
        return;
    }

    openModal('dashboard-modal');
    updateDashboard();
}

function switchTab(tabName) {
    document.querySelectorAll('.dashboard-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`tab-${tabName}`).classList.add('active');

    if (tabName === 'relatorios') {
        renderCharts();
    } else if (tabName === 'financeiro') {
        updateFinanceiro();
    }
}

function updateDashboard() {
    renderAgendamentosTable();
    updateSummaryCards();
    renderClientesTable();
}

function renderAgendamentosTable() {
    const tbody = document.getElementById('agendamentos-tbody');
    tbody.innerHTML = '';

    const filterData = document.getElementById('filter-data').value;
    const filterProfissional = document.getElementById('filter-profissional').value;
    const filterStatus = document.getElementById('filter-status').value;

    let filtered = AppState.agendamentos;

    if (filterData) filtered = filtered.filter(ag => ag.data === filterData);
    if (filterProfissional) filtered = filtered.filter(ag => ag.profissional === filterProfissional);
    if (filterStatus) filtered = filtered.filter(ag => ag.status === filterStatus);

    // Ordenar por data e horário
    filtered.sort((a, b) => {
        const dateA = new Date(a.data + 'T' + a.horario);
        const dateB = new Date(b.data + 'T' + b.horario);
        return dateB - dateA;
    });

    filtered.forEach(ag => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${ag.cliente}</td>
            <td>${SERVICOS[ag.servico].nome}</td>
            <td>${PROFISSIONAIS[ag.profissional].nome}</td>
            <td>${formatDate(ag.data)}</td>
            <td>${ag.horario}</td>
            <td>R$ ${ag.valor.toFixed(2).replace('.', ',')}</td>
            <td><span class="status-badge status-${ag.status}">${formatStatus(ag.status)}</span></td>
            <td>
                ${ag.status === 'pendente' ? `<button class="btn-action btn-confirm" onclick="updateStatus(${ag.id}, 'confirmado')">Confirmar</button>` : ''}
                ${ag.status === 'confirmado' ? `<button class="btn-action btn-complete" onclick="updateStatus(${ag.id}, 'concluido')">Concluir</button>` : ''}
                ${ag.status !== 'cancelado' ? `<button class="btn-action btn-cancel" onclick="updateStatus(${ag.id}, 'cancelado')">Cancelar</button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function formatStatus(status) {
    const statusMap = {
        'pendente': 'Pendente',
        'confirmado': 'Confirmado',
        'concluido': 'Concluído',
        'cancelado': 'Cancelado'
    };
    return statusMap[status] || status;
}

function updateStatus(id, newStatus) {
    const agendamento = AppState.agendamentos.find(ag => ag.id === id);
    if (agendamento) {
        agendamento.status = newStatus;
        saveAgendamentos();
        renderAgendamentosTable();
        updateSummaryCards();
        showToast(`Status atualizado para ${formatStatus(newStatus)}`);
    }
}

function filterAgendamentos() {
    renderAgendamentosTable();
    updateSummaryCards();
}

function updateSummaryCards() {
    const today = new Date().toISOString().split('T')[0];

    const filterData = document.getElementById('filter-data').value;
    const filterProfissional = document.getElementById('filter-profissional').value;
    const filterStatus = document.getElementById('filter-status').value;

    let filtered = AppState.agendamentos;

    if (filterData) filtered = filtered.filter(ag => ag.data === filterData);
    if (filterProfissional) filtered = filtered.filter(ag => ag.profissional === filterProfissional);
    if (filterStatus) filtered = filtered.filter(ag => ag.status === filterStatus);

    const totalAgendamentos = filtered.length;
    const agendamentosHoje = filtered.filter(ag => ag.data === today).length;
    const receitaHoje = filtered
        .filter(ag => ag.data === today && ag.status === 'concluido')
        .reduce((sum, ag) => sum + ag.valor, 0);

    document.getElementById('total-agendamentos').textContent = totalAgendamentos;
    document.getElementById('agendamentos-hoje').textContent = agendamentosHoje;
    document.getElementById('receita-hoje').textContent = `R$ ${receitaHoje.toFixed(2).replace('.', ',')}`;
}

function renderClientesTable() {
    const tbody = document.getElementById('clientes-tbody');
    tbody.innerHTML = '';

    // Agrupar agendamentos por cliente
    const clientesMap = {};

    AppState.agendamentos.forEach(ag => {
        if (!clientesMap[ag.email]) {
            clientesMap[ag.email] = {
                nome: ag.cliente,
                email: ag.email,
                telefone: ag.telefone,
                totalAgendamentos: 0,
                valorTotal: 0,
                ultimaVisita: null
            };
        }

        clientesMap[ag.email].totalAgendamentos++;
        clientesMap[ag.email].valorTotal += ag.valor;

        const agDate = new Date(ag.data + 'T' + ag.horario);
        if (!clientesMap[ag.email].ultimaVisita || agDate > new Date(clientesMap[ag.email].ultimaVisita)) {
            clientesMap[ag.email].ultimaVisita = ag.data + 'T' + ag.horario;
        }
    });

    Object.values(clientesMap).forEach(cliente => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${cliente.nome}</td>
            <td>${cliente.email}</td>
            <td>${cliente.telefone}</td>
            <td>${cliente.totalAgendamentos}</td>
            <td>${cliente.ultimaVisita ? formatDate(cliente.ultimaVisita.split('T')[0]) : 'N/A'}</td>
            <td>R$ ${cliente.valorTotal.toFixed(2).replace('.', ',')}</td>
        `;
        tbody.appendChild(tr);
    });
}

// ============================================
// RELATÓRIOS - GRÁFICOS CSS
// ============================================
function renderCharts() {
    renderServicosChart();
    renderProfissionaisChart();
    renderSemanaChart();
    renderMensalChart();
}

function renderServicosChart() {
    const container = document.getElementById('chart-servicos');

    const servicosCount = {};
    AppState.agendamentos.forEach(ag => {
        servicosCount[ag.servico] = (servicosCount[ag.servico] || 0) + 1;
    });

    const total = Object.values(servicosCount).reduce((a, b) => a + b, 0) || 1;
    const colors = ['#FFC107', '#ff8c00', '#ff6b00', '#ffa726', '#ffb74d', '#ffcc80'];

    let html = '<div class="pie-chart" style="background: conic-gradient(';
    let currentAngle = 0;
    const servicosKeys = Object.keys(servicosCount);

    servicosKeys.forEach((key, index) => {
        const angle = (servicosCount[key] / total) * 360;
        const color = colors[index % colors.length];
        html += `${color} ${currentAngle}deg ${currentAngle + angle}deg${index < servicosKeys.length - 1 ? ', ' : ''}`;
        currentAngle += angle;
    });

    html += ');"></div><div class="pie-legend">';

    servicosKeys.forEach((key, index) => {
        const color = colors[index % colors.length];
        const percentage = ((servicosCount[key] / total) * 100).toFixed(1);
        html += `
            <div class="legend-item">
                <div class="legend-color" style="background: ${color}"></div>
                <span>${SERVICOS[key].nome} (${percentage}%)</span>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
}

function renderProfissionaisChart() {
    const container = document.getElementById('chart-profissionais');

    const profissionaisCount = {};
    AppState.agendamentos.forEach(ag => {
        profissionaisCount[ag.profissional] = (profissionaisCount[ag.profissional] || 0) + 1;
    });

    const max = Math.max(...Object.values(profissionaisCount), 1);

    let html = '<div class="bar-chart">';

    Object.keys(PROFISSIONAIS).forEach(key => {
        const count = profissionaisCount[key] || 0;
        const height = (count / max) * 100;
        html += `
            <div class="bar-item">
                <div class="bar-value">${count}</div>
                <div class="bar-fill" style="height: ${height}%"></div>
                <div class="bar-label">${PROFISSIONAIS[key].nome.split(' ')[0]}</div>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
}

function renderSemanaChart() {
    const container = document.getElementById('chart-semana');

    const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const diasCount = [0, 0, 0, 0, 0, 0, 0];

    AppState.agendamentos.forEach(ag => {
        const dia = new Date(ag.data + 'T00:00:00').getDay();
        diasCount[dia]++;
    });

    const max = Math.max(...diasCount, 1);

    let html = '<div class="bar-chart">';

    diasSemana.forEach((dia, index) => {
        const count = diasCount[index];
        const height = (count / max) * 100;
        html += `
            <div class="bar-item">
                <div class="bar-value">${count}</div>
                <div class="bar-fill" style="height: ${height}%"></div>
                <div class="bar-label">${dia}</div>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
}

function renderMensalChart() {
    const container = document.getElementById('chart-mensal');

    const mesesCount = {};
    AppState.agendamentos.forEach(ag => {
        const mes = ag.data.substring(0, 7); // YYYY-MM
        mesesCount[mes] = (mesesCount[mes] || 0) + 1;
    });

    const mesesKeys = Object.keys(mesesCount).sort();
    const max = Math.max(...Object.values(mesesCount), 1);

    let html = '<div class="bar-chart">';

    mesesKeys.forEach(mes => {
        const count = mesesCount[mes];
        const height = (count / max) * 100;
        const [ano, mesNum] = mes.split('-');
        const mesNome = new Date(ano, mesNum - 1).toLocaleDateString('pt-BR', { month: 'short' });

        html += `
            <div class="bar-item">
                <div class="bar-value">${count}</div>
                <div class="bar-fill" style="height: ${height}%"></div>
                <div class="bar-label">${mesNome}</div>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
}

// ============================================
// FINANCEIRO
// ============================================
function updateFinanceiro() {
    const periodo = document.getElementById('periodo-financeiro').value;
    const today = new Date();

    let dataInicio, dataFim;

    switch(periodo) {
        case 'hoje':
            dataInicio = dataFim = today.toISOString().split('T')[0];
            break;
        case 'semana':
            const inicioSemana = new Date(today);
            inicioSemana.setDate(today.getDate() - today.getDay());
            dataInicio = inicioSemana.toISOString().split('T')[0];
            dataFim = today.toISOString().split('T')[0];
            break;
        case 'mes':
            dataInicio = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-01`;
            dataFim = today.toISOString().split('T')[0];
            break;
        case 'ano':
            dataInicio = `${today.getFullYear()}-01-01`;
            dataFim = today.toISOString().split('T')[0];
            break;
    }

    const agendamentosFiltrados = AppState.agendamentos.filter(ag => {
        return ag.data >= dataInicio && ag.data <= dataFim && ag.status === 'concluido';
    });

    const totalReceita = agendamentosFiltrados.reduce((sum, ag) => sum + ag.valor, 0);
    const totalServicos = agendamentosFiltrados.length;
    const ticketMedio = totalServicos > 0 ? totalReceita / totalServicos : 0;

    document.getElementById('total-receita').textContent = `R$ ${totalReceita.toFixed(2).replace('.', ',')}`;
    document.getElementById('total-servicos').textContent = totalServicos;
    document.getElementById('ticket-medio').textContent = `R$ ${ticketMedio.toFixed(2).replace('.', ',')}`;

    // Lucro por profissional
    const lucroProfissional = {};
    agendamentosFiltrados.forEach(ag => {
        if (!lucroProfissional[ag.profissional]) {
            lucroProfissional[ag.profissional] = { total: 0, servicos: 0 };
        }
        lucroProfissional[ag.profissional].total += ag.valor;
        lucroProfissional[ag.profissional].servicos++;
    });

    const maxLucro = Math.max(...Object.values(lucroProfissional).map(l => l.total), 1);

    const lista = document.getElementById('profissional-lucro-list');
    lista.innerHTML = '';

    Object.keys(PROFISSIONAIS).forEach(key => {
        const lucro = lucroProfissional[key] || { total: 0, servicos: 0 };
        const prof = PROFISSIONAIS[key];
        const percentage = (lucro.total / maxLucro) * 100;

        const item = document.createElement('div');
        item.className = 'profissional-lucro-item';
        item.innerHTML = `
            <div class="profissional-lucro-avatar">
                <i class="fas fa-user-tie"></i>
            </div>
            <div class="profissional-lucro-info">
                <div class="profissional-lucro-nome">${prof.nome}</div>
                <div class="profissional-lucro-servicos">${lucro.servicos} serviços realizados</div>
                <div class="profissional-lucro-bar">
                    <div class="profissional-lucro-progress" style="width: ${percentage}%"></div>
                </div>
            </div>
            <div class="profissional-lucro-valor">R$ ${lucro.total.toFixed(2).replace('.', ',')}</div>
        `;
        lista.appendChild(item);
    });
}

// ============================================
// CONTATO
// ============================================
function handleContato(e) {
    e.preventDefault();
    showToast('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    document.getElementById('contato-form').reset();
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    toastMessage.textContent = message;

    // Reset classes
    toast.className = 'toast';

    if (type === 'error') {
        toast.style.background = 'linear-gradient(135deg, #dc3545, #c82333)';
    } else if (type === 'warning') {
        toast.style.background = 'linear-gradient(135deg, #fd7e14, #e56b0a)';
    } else {
        toast.style.background = 'linear-gradient(135deg, #28a745, #1e7e34)';
    }

    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ============================================
// UTILITÁRIOS
// ============================================
function formatCurrency(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
}

// Expor funções globais
window.openModal = openModal;
window.closeModal = closeModal;
window.switchModal = switchModal;
window.logout = logout;
window.openDashboard = openDashboard;
window.openMeusAgendamentos = openMeusAgendamentos;
window.cancelarMeuAgendamento = cancelarMeuAgendamento;
window.switchTab = switchTab;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.changeMonth = changeMonth;
window.confirmarAgendamento = confirmarAgendamento;
window.updateStatus = updateStatus;
window.filterAgendamentos = filterAgendamentos;
window.updateFinanceiro = updateFinanceiro;