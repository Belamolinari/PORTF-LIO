
const themeToggle = document.getElementById('themeToggle');
const body = document.body;


const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);


function updateToggleIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}


updateToggleIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
   
   
    themeToggle.style.transform = 'scale(0.8) rotate(180deg)';
   
    setTimeout(() => {
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateToggleIcon(newTheme);
       
       
        themeToggle.style.transform = 'scale(1) rotate(0deg)';
    }, 150);
});


const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
   
    
    if (navMenu.classList.contains('active')) {
        body.style.overflow = 'hidden';
    } else {
        body.style.overflow = 'auto';
    }
});


document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        body.style.overflow = 'auto';
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillsSection = document.querySelector('.skills');
   
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width;
                });
            }
        });
    }, { threshold: 0.5 });
   
    observer.observe(skillsSection);
};


const fadeInOnScroll = () => {
    const elements = document.querySelectorAll('.skill-item, .project-card, .stat');
   
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });
   
    elements.forEach(element => {
        observer.observe(element);
    });
};


const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
   
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
   
    
    if (!name || !email || !subject || !message) {
        alert('Por favor, preencha todos os campos.');
        return;
    }
   
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um endereço de email válido.');
        return;
    }
   
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
   
    
    submitBtn.style.background = 'var(--success-color)';
   
    setTimeout(() => {
        alert('Obrigada pela sua mensagem! Entrarei em contato em breve.');
        this.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
    }, 2000);
});


const downloadResumeBtn = document.getElementById('downloadResume');
downloadResumeBtn.addEventListener('click', function(e) {
    e.preventDefault();
   
    
    const resumeContent = `
ISABELA MOLINARI - DESENVOLVEDORA WEB
==================================

INFORMAÇÕES DE CONTATO
Email: belamolinari@gmail.com
Telefone: +55 (31) 97143-0653
LinkedIn: https://www.linkedin.com/feed/?trk=guest_homepage-basic_nav-header-signin
GitHub: https://github.com/Belamolinari

RESUMO PROFISSIONAL
Desenvolvedora web apaixonada, criando
aplicações web modernas, escaláveis e responsivas usando C#, HTML, CSS e JavaScript.

OBJETIVOS:
Aprimorar o conhecimento na utilização do sistema operacional Windows
Aperfeiçoar habilidades com aplicativos Windows
Busco qualificação na área de informática para aperfeiçoamento do curso técnico

FORMAÇÃO:

2023- COLÉGIO SANTA MARIA Conclusão do Ensino Fundamental II Unidade Floresta
2024- COTEMIG – Colégio e Faculdade Técnico em Informática Unidade Floresta 1ª série manhã
2025- COTEMIG – Colégio e Faculdade Técnico em Informática Unidade Floresta 2ª série manhã – Em andamento
Previsão de Formatura – Dezembro/2026


QUALIFICAÇÕES

2020 – Number ONE, inglês intermediário nível 1
2024 – MCC, montagem e configuração de computadores
2024 – Robótica

      TRABALHOS VOLUNTÁRIOS 
2019/2025 Escoteiro
2023/2025 EAC Paróquia Santa Luzia CN



HABILIDADES TÉCNICAS
- C# (Avançado - 90%)
- HTML5 (Expert - 95%)
- CSS3 (Avançado - 88%)
- JavaScript (Avançado - 85%)
- ASP.NET Core
- React
- Bootstrap
- Git & GitHub
- SQL Server
- Visual Studio
- Metodologias Ágeis
-Operar os sistemas operacionais Windows e plataformas google
-Instalar e configurar o sistema operacional Windows
-Pacote Office (Word, Exel e Power Point)


PROJETOS PRINCIPAIS
1. Plataforma E-Commerce - Aplicação full-stack com ASP.NET Core
2. Sistema de Gerenciamento - App responsivo com atualizações em tempo real
3. Dashboard Analytics - Painel interativo de visualização de dados

IDIOMAS
- Português (Nativo)
- Inglês (Avançado)
    `;
   
    
    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Curriculo_Isabela_Molinari.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
});


let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScrollY = window.scrollY;
   
    
    if (currentScrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
   
    
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
   
    lastScrollY = currentScrollY;
});


document.addEventListener('DOMContentLoaded', () => {
    animateSkillBars();
    fadeInOnScroll();
   
    
    const heroTitle = document.querySelector('.hero-text h1');
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
   
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        }
    };
   
    setTimeout(typeWriter, 500);
   
    
    const navbar = document.querySelector('.navbar');
    navbar.style.transform = 'translateY(-100%)';
    setTimeout(() => {
        navbar.style.transform = 'translateY(0)';
    }, 300);
   
    // Adicionar partículas flutuantes
    createFloatingParticles();
});



// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
   
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Adicionar transições suaves para elementos interativos
document.querySelectorAll('.btn, .skill-item, .project-card, .stat').forEach(element => {
    element.style.transition = 'all 0.3s ease';
});

// Smooth theme transition
document.addEventListener('DOMContentLoaded', () => {
    body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
});

// Função para criar partículas flutuantes
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
   
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--primary-color);
            border-radius: 50%;
            opacity: 0.3;
            animation: floatParticle ${5 + Math.random() * 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
        hero.appendChild(particle);
    }
}

// Adicionar animação CSS para partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes floatParticle {
        0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.3;
        }
        90% {
            opacity: 0.3;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Adicionar efeito de hover melhorado para cards de projeto
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.boxShadow = 'var(--shadow-xl)';
    });
   
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'var(--shadow)';
    });
});