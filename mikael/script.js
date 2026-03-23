(function() {
            // 1) SISTEMA DE ABAS 
            const botoesAba = document.querySelectorAll('[data-aba]');
            const conteudosAbas = {
                sobre: document.getElementById('aba-sobre'),
                formacao: document.getElementById('aba-formacao'),
                portfolio: document.getElementById('aba-portfolio'),
                contato: document.getElementById('aba-contato')
            };

            function alternarAba(abaId) {
                // Esconde todas as abas
                Object.values(conteudosAbas).forEach(conteudo => {
                    if (conteudo) conteudo.classList.remove('ativa');
                });
                
                // Remove classe ativo de todos os botões
                botoesAba.forEach(botao => {
                    botao.classList.remove('ativo');
                });
                
                // Mostra a aba selecionada
                if (conteudosAbas[abaId]) {
                    conteudosAbas[abaId].classList.add('ativa');
                }
                
                // Adiciona classe ativo ao botão clicado
                const botaoAtivo = Array.from(botoesAba).find(botao => botao.dataset.aba === abaId);
                if (botaoAtivo) {
                    botaoAtivo.classList.add('ativo');
                }
            }

            // Adiciona evento de clique em cada botão do menu
            botoesAba.forEach(botao => {
                botao.addEventListener('click', function(e) {
                    e.preventDefault();
                    const abaId = this.dataset.aba;
                    alternarAba(abaId);
                    
                    // Fecha o menu mobile após clicar (se estiver aberto)
                    const menuNav = document.getElementById('menuNav');
                    if (menuNav && menuNav.classList.contains('ativo')) {
                        menuNav.classList.remove('ativo');
                    }
                });
            });

            // 2) TEMA CLARO/ESCURO
            const botaoTema = document.getElementById('botaoAlternarTema');
            const temaAtual = localStorage.getItem('tema');
            
            // Aplica tema salvo ou verifica preferência do sistema
            if (temaAtual === 'escuro') {
                document.body.classList.add('escuro');
                botaoTema.textContent = '☀️';
            } else if (temaAtual === 'claro') {
                document.body.classList.remove('escuro');
                botaoTema.textContent = '🌙';
            } else {
                const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (prefereEscuro) {
                    document.body.classList.add('escuro');
                    botaoTema.textContent = '☀️';
                    localStorage.setItem('tema', 'escuro');
                } else {
                    document.body.classList.remove('escuro');
                    botaoTema.textContent = '🌙';
                    localStorage.setItem('tema', 'claro');
                }
            }
            
            function alternarTema() {
                if (document.body.classList.contains('escuro')) {
                    document.body.classList.remove('escuro');
                    botaoTema.textContent = '🌙';
                    localStorage.setItem('tema', 'claro');
                } else {
                    document.body.classList.add('escuro');
                    botaoTema.textContent = '☀️';
                    localStorage.setItem('tema', 'escuro');
                }
            }
            
            if (botaoTema) {
                botaoTema.addEventListener('click', alternarTema);
            }
            
            // 3) MENU RESPONSIVO (HAMBURGUER)
            const botaoMenu = document.getElementById('botaoMenu');
            const menuNav = document.getElementById('menuNav');
            
            if (botaoMenu && menuNav) {
                botaoMenu.addEventListener('click', () => {
                    menuNav.classList.toggle('ativo');
                });
            }
            
            // 4) VALIDAÇÃO DE FORMULÁRIO COM SIMULAÇÃO DE ENVIO E MODAL
            const formulario = document.getElementById('formularioContato');
            const campoNome = document.getElementById('campoNome');
            const campoEmail = document.getElementById('campoEmail');
            const campoMensagem = document.getElementById('campoMensagem');
            
            const erroNome = document.getElementById('erroNome');
            const erroEmail = document.getElementById('erroEmail');
            const erroMensagem = document.getElementById('erroMensagem');
            
            function emailValido(email) {
                const regexEmail = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
                return regexEmail.test(email);
            }
            
            function validarFormulario() {
                let valido = true;
                
                if (campoNome.value.trim() === '') {
                    erroNome.style.display = 'block';
                    valido = false;
                } else {
                    erroNome.style.display = 'none';
                }
                
                const valorEmail = campoEmail.value.trim();
                if (valorEmail === '' || !emailValido(valorEmail)) {
                    erroEmail.style.display = 'block';
                    valido = false;
                } else {
                    erroEmail.style.display = 'none';
                }
                
                if (campoMensagem.value.trim() === '') {
                    erroMensagem.style.display = 'block';
                    valido = false;
                } else {
                    erroMensagem.style.display = 'none';
                }
                
                return valido;
            }
            
            function limparFormulario() {
                campoNome.value = '';
                campoEmail.value = '';
                campoMensagem.value = '';
                erroNome.style.display = 'none';
                erroEmail.style.display = 'none';
                erroMensagem.style.display = 'none';
            }
            
            function mostrarModalSucesso() {
                // Cria overlay
                const overlay = document.createElement('div');
                overlay.className = 'overlay-modal';
                
                // Cria modal
                const modal = document.createElement('div');
                modal.className = 'modal-sucesso';
                modal.innerHTML = `
                    <p>✅ <strong>Mensagem enviada com sucesso!</strong></p>
                    <p>Obrigado pelo contato, ${campoNome.value.split(' ')[0]}! Em breve retornarei.</p>
                    <button id="fecharModal">Fechar</button>
                `;
                
                document.body.appendChild(overlay);
                document.body.appendChild(modal);
                
                const fecharModal = () => {
                    overlay.remove();
                    modal.remove();
                };
                
                document.getElementById('fecharModal').addEventListener('click', fecharModal);
                overlay.addEventListener('click', fecharModal);
            }
            
            if (formulario) {
                formulario.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    if (validarFormulario()) {
                        mostrarModalSucesso();
                        limparFormulario();
                    } else {
                        alert('❌ Por favor, preencha todos os campos corretamente antes de enviar.');
                    }
                });
            }
            
            // Validação em tempo real
            if (campoNome) {
                campoNome.addEventListener('input', () => {
                    if (campoNome.value.trim() !== '') erroNome.style.display = 'none';
                });
            }
            if (campoEmail) {
                campoEmail.addEventListener('input', () => {
                    if (campoEmail.value.trim() !== '' && emailValido(campoEmail.value.trim())) {
                        erroEmail.style.display = 'none';
                    }
                });
            }
            if (campoMensagem) {
                campoMensagem.addEventListener('input', () => {
                    if (campoMensagem.value.trim() !== '') erroMensagem.style.display = 'none';
                });
            }
        })();