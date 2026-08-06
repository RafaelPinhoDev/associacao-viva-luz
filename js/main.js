document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 0. SISTEMA DE SCROLLSPY PERSONALIZADO (ROBUST)
    // ==========================================
    const sections = document.querySelectorAll('main > section, main > article');
    const navLinks = document.querySelectorAll('.custom-navbar .navbar-nav .nav-link');

    function highlightNav() {
        let scrollPosition = window.scrollY || document.documentElement.scrollTop;
        const offset = window.innerWidth < 992 ? 120 : 160; // Altura da navbar + folga de detecção (dinâmico mobile vs desktop)

        sections.forEach(section => {
            const sectionTop = section.offsetTop - offset;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    window.addEventListener('resize', highlightNav);
    highlightNav(); // Executa ao carregar a página

    // ==========================================
    // 1. LÓGICA DE COPIAR CHAVE PIX COM TOAST
    // ==========================================
    const btnCopiarPix = document.getElementById('btn-copiar-pix');
    const pixTextElement = document.getElementById('pix-key');
    const toastElement = document.getElementById('pixToast');

    if (btnCopiarPix && pixTextElement) {
        btnCopiarPix.addEventListener('click', () => {
            const pixKey = pixTextElement.textContent.trim();
            
            navigator.clipboard.writeText(pixKey).then(() => {
                // Feedback visual no botão
                const originalText = btnCopiarPix.innerHTML;
                btnCopiarPix.classList.remove('btn-primary-custom');
                btnCopiarPix.classList.add('btn-success');
                btnCopiarPix.innerHTML = '<i class="bi bi-check2"></i> Copiado!';
                
                // Dispara o Toast do Bootstrap
                if (toastElement) {
                    const toast = new bootstrap.Toast(toastElement, { delay: 3000 });
                    toast.show();
                }
                
                setTimeout(() => {
                    btnCopiarPix.classList.remove('btn-success');
                    btnCopiarPix.classList.add('btn-primary-custom');
                    btnCopiarPix.innerHTML = originalText;
                }, 2000);
            }).catch(err => {
                console.error('Erro ao copiar chave PIX: ', err);
                alert('Não foi possível copiar automaticamente. Por favor, copie o código manualmente.');
            });
        });
    }

    // ==========================================
    // 2. PAINEL DE ACESSIBILIDADE
    // ==========================================
    // A. Tamanho de Fonte (A+, A-, A)
    let currentFontSize = 100; // percentual padrão
    const htmlElement = document.documentElement;

    const btnFontDec = document.getElementById('btn-font-dec');
    const btnFontReset = document.getElementById('btn-font-reset');
    const btnFontInc = document.getElementById('btn-font-inc');

    if (btnFontDec && btnFontReset && btnFontInc) {
        btnFontDec.addEventListener('click', () => {
            if (currentFontSize > 80) {
                currentFontSize -= 10;
                htmlElement.style.fontSize = `${currentFontSize}%`;
            }
        });

        btnFontInc.addEventListener('click', () => {
            if (currentFontSize < 130) {
                currentFontSize += 10;
                htmlElement.style.fontSize = `${currentFontSize}%`;
            }
        });

        btnFontReset.addEventListener('click', () => {
            currentFontSize = 100;
            htmlElement.style.fontSize = '100%';
        });
    }

    // B. Alto Contraste
    const btnContrast = document.getElementById('btn-contrast');
    
    if (btnContrast) {
        btnContrast.addEventListener('click', () => {
            htmlElement.classList.toggle('contrast-theme');
            const isContrastEnabled = htmlElement.classList.contains('contrast-theme');
            localStorage.setItem('contrast-avl', isContrastEnabled ? 'enabled' : 'disabled');
        });

        // Carrega a preferência salva no carregamento
        if (localStorage.getItem('contrast-avl') === 'enabled') {
            htmlElement.classList.add('contrast-theme');
        }
    }

    // ==========================================
    // 3. ANIMAÇÃO DE SCROLL (REVEAL EFFECT)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Executa apenas uma vez por elemento
                }
            });
        }, {
            threshold: 0.15, // ativa quando 15% do elemento estiver visível
            rootMargin: '0px 0px -50px 0px' // compensação de margem
        });

        revealElements.forEach(element => {
            // A seção home deve aparecer de imediato
            if (element.classList.contains('section-home')) {
                element.classList.add('active');
            } else {
                revealObserver.observe(element);
            }
        });
    } else {
        // Fallback caso o navegador não suporte IntersectionObserver
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    }

    // ==========================================
    // 4. FECHAMENTO AUTOMÁTICO DO MENU NO CELULAR
    // ==========================================
    const navbarCollapse = document.getElementById('navbarNav');
    if (navbarCollapse) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    bsCollapse.hide();
                }
            });
        });
    }
});
