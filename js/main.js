console.log('FUSE Engenharia loaded');

// Carousel Logic
const slides = document.querySelectorAll('.carousel-slide');
let currentSlide = 0;
const slideInterval = 5000; // 5 seconds

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, slideInterval);

// Header Transparency and Scroll Reveal Logic
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    const scrollReveals = document.querySelectorAll('.scroll-reveal');

    // Initial Check for Header
    if (window.scrollY === 0) {
        header.classList.add('transparent');
    }

    // Scroll Event Listener
    window.addEventListener('scroll', () => {
        // Header Transparency
        if (window.scrollY > 50) {
            header.classList.remove('transparent');
        } else {
            header.classList.add('transparent');
        }

        // Scroll Reveal Animation
        scrollReveals.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight * 0.85) { // Trigger when element is 85% into viewport
                el.classList.add('visible');
            }
        });
    });

    // Trigger initial reveal check
    window.dispatchEvent(new Event('scroll'));
});

// Modal Logic
const modal = document.getElementById('service-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalIcon = document.getElementById('modal-icon');
const modalFeatures = document.getElementById('modal-features');

const servicesData = {
    'extensao': {
        title: 'Extensão de Rede Elétrica',
        desc: 'Execução especializada de obras de infraestrutura elétrica de média e baixa tensão. Conectamos seu loteamento, indústria ou condomínio à rede da concessionária com agilidade e total conformidade técnica. Cuidamos de todo o processo, desde a instalação de postes e transformadores até a aprovação final.',
        icon: 'ph-broadcast',
        features: [
            'Redes de Distribuição Aérea e Subterrânea',
            'Instalação de Postes e Transformadores',
            'Projetos aprovados na Concessionária',
            'Instalação de muflas e para-raios',
            'Tensões de 13.8kV e 34.5kV',
            'Infraestrutura para iluminação viária'
        ]
    },
    'iluminacao': {
        title: 'Iluminação Pública e Viária',
        desc: 'Projetos luminotécnicos eficientes para vias públicas, praças, condomínios e áreas externas industriais. Utilizamos tecnologia LED de ponta para garantir máxima eficiência energética, segurança visual e valorização dos espaços urbanos. Atuamos com foco na sustentabilidade e redução de custos operacionais.',
        icon: 'ph-lightbulb',
        features: [
            'Luminárias LED de alta eficiência',
            'Estudos luminotécnicos avançados (Dialux)',
            'Automação e Telegestão (Smart City)',
            'Iluminação ornamental e de destaque',
            'Manutenção de parque de iluminação',
            'Adequação integral à NBR-5101'
        ]
    },
    'solar': {
        title: 'Energia Solar Fotovoltaica',
        desc: 'Soluções completas (Turnkey) em energia solar para gerar sua própria energia limpa e reduzir sua conta de luz em até 95%. Atuamos desde o estudo de viabilidade e projeto de engenharia até a instalação, homologação junto à concessionária e monitoramento pós-obra. Invista em sustentabilidade com retorno garantido.',
        icon: 'ph-sun',
        features: [
            'Sistemas On-Grid, Off-Grid e Híbridos',
            'Estruturas de fixação certificadas',
            'Inversores de marcas líderes mundiais',
            'Monitoramento em tempo real via App',
            'Homologação completa na concessionária',
            'Limpeza e manutenção de usinas'
        ]
    },
    'acionamento': {
        title: 'Painéis de Acionamento',
        desc: 'Montamos painéis elétricos personalizados para acionamento de bombas, motores e equipamentos industriais. QGBT (Quadro Geral de Baixa Tensão), QTA (Quadro de Transferência Automatico), QDFL (Quadro de Distribuição de Força e Luz), QDAC (Quadro de Distribuição de Ar Condicionado) e outras configurações customizadas conforme especificações técnicas fornecidas. Garantimos eficiência e durabilidade para sua operação.',
        icon: 'ph-lightning',
        features: [
            'Montagem conforme especificações técnicas',
            'Adequação ao espaço disponível',
            'Seleção de componentes específicos',
            'Certificação TTA/PTTA quando aplicável',
            'Documentação técnica completa (unifilar)',
            'Barramento em cobre dimensionado',
            'Disjuntores caixa aberta e moldada'
        ]
    },
    'motores': {
        title: 'Painéis de Partida de Motores',
        desc: 'Soluções robustas e confiáveis para o acionamento e proteção de motores elétricos. Especialistas em partidas diretas, estrela-triângulo, compensadoras e soft-starters. Nossos painéis são projetados para minimizar o estresse mecânico e elétrico, prolongando a vida útil dos equipamentos e garantindo a continuidade operacional da sua indústria.',
        icon: 'ph-engine',
        features: [
            'Partida Suave (Soft-Starter) e Inversores',
            'Proteção inteligente contra sobrecarga',
            'Sinalização e comando local/remoto',
            'Coordenação de proteção Tipo 1 e Tipo 2',
            'Integração com redes industriais',
            'Componentes de alta performance (Siemens/WEG)'
        ]
    },
    'automacao': {
        title: 'Painéis com Automação',
        desc: 'Integração inteligente de processos industriais utilizando CLPs e IHMs de última geração. Desenvolvemos a lógica de controle, telas supervisórias e sistemas de aquisição de dados para otimizar sua produção. Transforme sua indústria com soluções que oferecem controle preciso, monitoramento em tempo real e eficiência energética.',
        icon: 'ph-cpu',
        features: [
            'Programação de CLPs e IHMs',
            'Desenvolvimento de sistemas supervisórios',
            'Redes industriais (Profinet, Modbus)',
            'Acesso remoto seguro para telemetria',
            'Controle PID e malhas complexas',
            'Adequação aos conceitos da Indústria 4.0'
        ]
    },
    'residenciais': {
        title: 'Painéis Residenciais',
        desc: 'Montagem de quadros de distribuição para residências de alto padrão e condomínios, focando na segurança absoluta dos moradores e na estética impecável da instalação. Seguimos rigorosamente a NBR-5410, garantindo proteção contra choques elétricos e surtos, além de organizar os circuitos para facilitar manutenções futuras.',
        icon: 'ph-house',
        features: [
            'Quadros de Distribuição (QDC) organizados',
            'Proteção DR contra choques elétricos',
            'DPS contra surtos atmosféricos',
            'Identificação clara de todos os circuitos',
            'Balanceamento de fases eficiente',
            'Acabamento premium e estético'
        ]
    },
    'reforma': {
        title: 'Reforma e Adequação (Retrofit)',
        desc: 'Modernização completa de painéis elétricos antigos e obsoletos. Substituímos componentes desgastados, reorganizamos a fiação e adequamos o quadro às normas de segurança vigentes (NR-10 e NR-12). A reforma aumenta a segurança, reduz paradas não programadas e melhora a eficiência do seu sistema elétrico.',
        icon: 'ph-wrench',
        features: [
            'Substituição de componentes obsoletos',
            'Organização de cabos e canaletas',
            'Adequação à NR-10 e NR-12',
            'Atualização de diagramas elétricos',
            'Limpeza técnica detalhada e reaperto',
            'Emissão de laudo de conformidade técnica'
        ]
    }
};

function openModal(serviceId) {
    const data = servicesData[serviceId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalIcon.className = `ph ${data.icon}`;

    // Clear features
    modalFeatures.innerHTML = '';

    // Add features
    data.features.forEach(feature => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="ph ph-check-circle"></i> ${feature}`;
        modalFeatures.appendChild(li);
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

// Expose functions to global scope for HTML onclick attributes
window.openModal = openModal;
window.closeModal = closeModal;

// Close modal when clicking outside content
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Services Carousel Navigation
let servicesScrollPosition = 0;

function nextService() {
    const carousel = document.querySelector('.services-carousel');
    const cardWidth = 350 + 32; // card width + gap

    // Check if we are at the end (with a small tolerance)
    if (carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 10) {
        // If at end, loop back to start smoothly
        carousel.scrollTo({
            left: 0,
            behavior: 'smooth'
        });
    } else {
        // Otherwise scroll next
        carousel.scrollBy({
            left: cardWidth,
            behavior: 'smooth'
        });
    }
}

function prevService() {
    const carousel = document.querySelector('.services-carousel');
    const cardWidth = 350 + 32; // card width + gap

    // Check if we are at the start
    if (carousel.scrollLeft <= 0) {
        // If at start, loop to end smoothly
        carousel.scrollTo({
            left: carousel.scrollWidth,
            behavior: 'smooth'
        });
    } else {
        // Otherwise scroll prev
        carousel.scrollBy({
            left: -cardWidth,
            behavior: 'smooth'
        });
    }
}

// Expose navigation functions to global scope
window.nextService = nextService;
window.prevService = prevService;

// Contact Section Animation (Staggered Slide-in)
const contactSection = document.querySelector('.contact-section-v2');
if (contactSection) {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% visible
    };

    const contactObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = document.querySelectorAll('.contact-sidebar .contact-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('slide-in');
                    }, index * 200); // 200ms delay between each card
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    contactObserver.observe(contactSection);
}
