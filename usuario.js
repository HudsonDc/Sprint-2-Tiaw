// URL base do seu servidor no Replit
const SERVER_URL = 'https://5a19bf56-d6fa-4300-8ecf-b40c5e6440dc-00-3a9pa51s6jkwx.worf.replit.dev:8080';

// Variável global para armazenar os dados do usuário
let userData = {};

// Elementos do Modal
const modal = document.getElementById('modal-editar');
const btnEditar = document.getElementById('btn-editar-perfil');
const btnFechar = document.querySelector('.close');
const btnCancelar = document.getElementById('btn-cancelar');
const formEditar = document.getElementById('form-editar-perfil');

// Função para carregar os dados do servidor
async function loadUserData() {
    try {
        console.log('Carregando dados do usuário...');
        
        // Carrega os dados do servidor
        const response = await fetch(`${SERVER_URL}/usuarios/1`);
        
        if (!response.ok) {
            throw new Error('Erro ao carregar dados do servidor: ' + response.status);
        }
        
        userData = await response.json();
        console.log('Dados carregados do servidor:', userData);
        
        // Atualizar a interface com os dados
        updateUserInterface();
        
    } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
        // Caso haja erro, mostra mensagem
        document.getElementById('usuario-nome').textContent = 'Erro ao carregar perfil';
        document.getElementById('usuario-bio').textContent = 'Não foi possível carregar os dados do servidor.';
    }
}

// Função para atualizar a interface com os dados do usuário
function updateUserInterface() {
    // Informações básicas
    document.getElementById('usuario-nome').textContent = userData.nome;
    document.getElementById('usuario-titulo').textContent = userData.titulo;
    document.getElementById('usuario-localizacao').textContent = userData.localizacao;
    document.getElementById('usuario-bio').textContent = userData.bio;
    document.getElementById('usuario-email').textContent = userData.email;
    document.getElementById('usuario-telefone').textContent = userData.telefone;
    
    // Estatísticas (APENAS LEITURA)
    document.getElementById('posts-count').textContent = userData.status.posts;
    document.getElementById('seguidores-count').textContent = userData.status.seguidores;
    document.getElementById('seguindo-count').textContent = userData.status.seguindo;
    
    // Imagens
    document.getElementById('imagem-perfil').src = userData.imagemPerfil;
    document.getElementById('imagem-banner').src = userData.imagemBanner;
    
    // Habilidades
    updateHabilidades();
}

// Função para atualizar as habilidades na interface
function updateHabilidades() {
    const skillsContainer = document.getElementById('habilidades-container');
    skillsContainer.innerHTML = '';
    
    userData.habilidades.forEach(habilidade => {
        const skillElement = document.createElement('div');
        skillElement.className = 'tag-habilidade';
        skillElement.textContent = habilidade;
        skillsContainer.appendChild(skillElement);
    });
}

// Função para abrir o modal de edição
function openEditModal() {
    console.log('Abrindo modal de edição...');
    
    // Preencher o formulário com os dados atuais (APENAS CAMPOS EDITÁVEIS)
    document.getElementById('edit-nome').value = userData.nome || '';
    document.getElementById('edit-titulo').value = userData.titulo || '';
    document.getElementById('edit-localizacao').value = userData.localizacao || '';
    document.getElementById('edit-bio').value = userData.bio || '';
    document.getElementById('edit-email').value = userData.email || '';
    document.getElementById('edit-telefone').value = userData.telefone || '';
    document.getElementById('edit-habilidades').value = userData.habilidades?.join(', ') || '';
    document.getElementById('edit-imagem-perfil').value = userData.imagemPerfil || '';
    document.getElementById('edit-imagem-banner').value = userData.imagemBanner || '';
    
    // Atualizar a seção de estatísticas (APENAS VISUALIZAÇÃO)
    updateStatsDisplay();
    
    // Mostrar o modal
    modal.style.display = 'block';
}

// Função para atualizar a exibição das estatísticas no modal
function updateStatsDisplay() {
    const statsDisplay = document.querySelector('.stats-display');
    if (statsDisplay) {
        statsDisplay.innerHTML = `
            <div class="stat-item">
                <div class="stat-value">${userData.status?.posts || 0}</div>
                <div class="stat-label">Publicações</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${userData.status?.seguidores || 0}</div>
                <div class="stat-label">Seguidores</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${userData.status?.seguindo || 0}</div>
                <div class="stat-label">Seguindo</div>
            </div>
        `;
    }
}

// Função para fechar o modal
function closeEditModal() {
    modal.style.display = 'none';
}

// Função para salvar as alterações (APENAS CAMPOS EDITÁVEIS)
async function saveProfileChanges(formData) {
    try {
        console.log('Salvando alterações...', formData);
        
        // Atualizar os dados locais (APENAS CAMPOS EDITÁVEIS)
        userData = {
            ...userData,
            nome: formData.nome,
            titulo: formData.titulo,
            localizacao: formData.localizacao,
            bio: formData.bio,
            email: formData.email,
            telefone: formData.telefone,
            // status NÃO é editável - mantém os valores originais
            habilidades: formData.habilidades ? formData.habilidades.split(',').map(s => s.trim()).filter(s => s !== '') : [],
            imagemPerfil: formData.imagemPerfil || userData.imagemPerfil,
            imagemBanner: formData.imagemBanner || userData.imagemBanner
        };
        
        // Atualizar a interface
        updateUserInterface();
        
        // Fechar o modal
        closeEditModal();
        
        // Mostrar mensagem de sucesso
        showNotification('Perfil atualizado com sucesso!', 'success');
        
    } catch (error) {
        console.error('Erro ao salvar alterações:', error);
        showNotification('Erro ao salvar alterações', 'error');
    }
}

// Função para mostrar notificações
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        border-radius: 5px;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Função para alterar imagem (banner ou perfil)
function alterarImagem(tipo) {
    const url = prompt(`Cole a URL da nova imagem de ${tipo}:`);
    if (url) {
        if (tipo === 'perfil') {
            userData.imagemPerfil = url;
            document.getElementById('imagem-perfil').src = url;
        } else if (tipo === 'banner') {
            userData.imagemBanner = url;
            document.getElementById('imagem-banner').src = url;
        }
        showNotification(`Imagem de ${tipo} atualizada!`, 'success');
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Botão editar perfil
    btnEditar.addEventListener('click', openEditModal);
    
    // Fechar modal
    btnFechar.addEventListener('click', closeEditModal);
    btnCancelar.addEventListener('click', closeEditModal);
    
    // Fechar modal clicando fora
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeEditModal();
        }
    });
    
    // Submissão do formulário
    formEditar.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Coletar dados do formulário (APENAS CAMPOS EDITÁVEIS)
        const formData = {
            nome: document.getElementById('edit-nome').value,
            titulo: document.getElementById('edit-titulo').value,
            localizacao: document.getElementById('edit-localizacao').value,
            bio: document.getElementById('edit-bio').value,
            email: document.getElementById('edit-email').value,
            telefone: document.getElementById('edit-telefone').value,
            habilidades: document.getElementById('edit-habilidades').value,
            imagemPerfil: document.getElementById('edit-imagem-perfil').value,
            imagemBanner: document.getElementById('edit-imagem-banner').value
        };
        
        // Salvar alterações
        saveProfileChanges(formData);
    });
}

// Inicializar a página quando carregar
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada, iniciando aplicação...');
    
    // Configurar event listeners
    setupEventListeners();
    
    // Carregar dados do usuário
    loadUserData();
});