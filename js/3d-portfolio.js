// js/3d-portfolio.js
document.addEventListener("DOMContentLoaded", () => {
    
    // ─── Project Specifications Database ─────────────────────────────────────
    const projectData = {
        1: {
            title: "Pro Realtors Sri Lanka",
            category: "Real Estate",
            img: "images/portfolio_1.jpg?v=6.0",
            challenge: "Client needed a high-performance real estate brokerage portal covering Colombo's 18 districts, with searchable listings for houses, apartments, lands, and commercial properties, based at Fife Road, Colombo 05.",
            solution: "We developed a responsive React SPA featuring custom search queries, optimized real estate directory filters, and direct WhatsApp integrations to connect users to brokers.",
            metricNum: "18 Dist.",
            metricLabel: "Active Colombo Districts<br>Fully Covered",
            gaugeFill: "100%",
            url: "https://prorealtors.lk",
            btnText: "VISIT LIVE WEBSITE ↗"
        },
        2: {
            title: "VP Properties Pvt Ltd",
            category: "Real Estate",
            img: "images/portfolio_2.jpg?v=6.0",
            challenge: "VP Properties required a premium portal showcasing buying, selling, and rental services, full-service property management (tenant coordination, rent collection), and data-driven investment advice, based at Nawala Road, Nugegoda.",
            solution: "We engineered a clean React application integrated with Google Tag Manager event tracking, Google Maps API, and direct agent inquiry chat loops.",
            metricNum: "2025",
            metricLabel: "Platform Launched<br>& Fully Synchronized",
            gaugeFill: "95%",
            url: "https://vpproperties.lk",
            btnText: "VISIT LIVE WEBSITE ↗"
        },
        3: {
            title: "SobhaPro",
            category: "Corporate / Real Estate",
            img: "images/portfolio_3.jpg?v=6.0",
            challenge: "Client wanted a professional cross-border property advisory portal for strategic investment guidance, compliance, and legal support between Sri Lanka and the UAE (Dubai) on an advisory-only model.",
            solution: "We launched an advisory hub integrated with Google Tag Manager, custom legal guides, and currency compliance telemetry blocks.",
            metricNum: "SL-UAE",
            metricLabel: "Cross-Border Investment<br>Advisory Network",
            gaugeFill: "90%",
            url: "https://www.sobhapro.com",
            btnText: "VISIT LIVE WEBSITE ↗"
        },
        4: {
            title: "Pro Realtors Academy",
            category: "Education",
            img: "images/portfolio_4.jpg?v=6.0",
            challenge: "The academy needed to digitize their TVEC-approved real estate courses in Sri Lanka, offering a 10-module, 60-day curriculum through 100% live interactive online classes.",
            solution: "We built an educational onboarding portal equipped with Meta Pixel tracking, course registration forms, and training module guides.",
            metricNum: "800+",
            metricLabel: "TVEC Government Certified<br>Graduates Enrolled",
            gaugeFill: "95%",
            url: "https://www.prorealtorsacademy.com",
            btnText: "VISIT LIVE WEBSITE ↗"
        }
    };

    let activeProjectId = null;

    // ─── 3D Tilt & Interactive Shine Effect ─────────────────────────────────
    const hudCards = document.querySelectorAll('.portfolio-card-hud');
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) {
        hudCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const cx = rect.width / 2;
                const cy = rect.height / 2;
                
                const rx = -((y - cy) / cy) * 8;
                const ry = ((x - cx) / cx) * 8;
                
                card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
                
                const glow = card.querySelector('.card-glow');
                if (glow) {
                    glow.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
                    glow.style.setProperty('--my', `${(y / rect.height) * 100}%`);
                }
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
                card.style.transition = 'transform 0.5s ease';
            });
            
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'transform 0.15s ease';
            });
        });
    }

    // ─── Category Filter Logic ───────────────────────────────────────────────
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cardHideTimers = new WeakMap();

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            hudCards.forEach(card => {
                const pendingTimer = cardHideTimers.get(card);
                if (pendingTimer) {
                    clearTimeout(pendingTimer);
                    cardHideTimers.delete(card);
                }

                const categoryAttr = card.getAttribute('data-category') || '';
                const categories = categoryAttr.split(' ');

                if (filter === 'all' || categories.includes(filter)) {
                    card.hidden = false;
                    card.style.display = '';
                    requestAnimationFrame(() => {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.95) translateY(20px)';
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        requestAnimationFrame(() => {
                            card.style.opacity = '1';
                            card.style.transform = '';
                        });
                    });
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9) translateY(10px)';
                    card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
                    const timerId = setTimeout(() => {
                        card.style.display = 'none';
                        card.hidden = true;
                        cardHideTimers.delete(card);
                    }, 250);
                    cardHideTimers.set(card, timerId);
                }
            });
        });
    });

    // ─── Modal Elements (matching actual HTML IDs) ───────────────────────────
    const projectModal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalProjectImg = document.getElementById('modal-project-img');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalChallenge = document.getElementById('modal-challenge');
    const modalSolution = document.getElementById('modal-solution');
    const modalMetricNum = document.getElementById('modal-metric-num');
    const modalMetricLabel = document.getElementById('modal-metric-label');
    const modalGaugeFill = document.getElementById('modal-gauge-fill');
    const modalLaunchBtn = document.getElementById('modal-launch-btn');
    const modalHudTitle = document.getElementById('modal-hud-title');

    // ─── Open Modal ──────────────────────────────────────────────────────────
    const openModal = (projId) => {
        const data = projectData[projId];
        if (!data || !projectModal) return;

        activeProjectId = parseInt(projId);

        // Populate fields
        if (modalProjectImg) { modalProjectImg.src = data.img; modalProjectImg.alt = data.title; }
        if (modalCategory) modalCategory.textContent = data.category;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalHudTitle) modalHudTitle.textContent = 'CASE_STUDY // ' + data.title.toUpperCase();
        if (modalChallenge) modalChallenge.textContent = data.challenge;
        if (modalSolution) modalSolution.textContent = data.solution;
        if (modalMetricNum) modalMetricNum.textContent = data.metricNum;
        if (modalMetricLabel) modalMetricLabel.innerHTML = data.metricLabel;
        if (modalLaunchBtn) { modalLaunchBtn.textContent = data.btnText; modalLaunchBtn.href = data.url; }

        // Reset gauge then animate
        if (modalGaugeFill) {
            modalGaugeFill.style.width = '0%';
            setTimeout(() => { modalGaugeFill.style.width = data.gaugeFill; }, 300);
        }

        // Show modal (toggle .open to match .modal-overlay.open in css/global.css)
        projectModal.style.display = 'flex';
        projectModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        
        // Prevent animation replay on re-open
        projectModal.style.animation = 'none';
        projectModal.offsetHeight; // reflow
        projectModal.style.animation = '';
    };

    // ─── Close Modal ─────────────────────────────────────────────────────────
    const closeModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove('open');
        projectModal.style.display = 'none';
        document.body.style.overflow = '';
        activeProjectId = null;
    };

    // ─── Attach card buttons ──────────────────────────────────────────────────
    hudCards.forEach(card => {
        const projId = card.getAttribute('data-project-id');
        const loadBtn = card.querySelector('.load-case-study-btn');
        
        if (loadBtn) {
            loadBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openModal(projId);
            });
        }

        // Mobile: tap anywhere on card
        card.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                if (!loadBtn || !loadBtn.contains(e.target)) {
                    openModal(projId);
                }
            }
        });
    });

    // Close button
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    // Click outside modal to close
    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) closeModal();
        });
    }

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal && projectModal.classList.contains('open')) {
            closeModal();
        }
    });

    // Contact submission is handled exclusively by the Web3Forms flow in index.html.

    // ─── Newsletter Form Handler ─────────────────────────────────────────────
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            if (btn) {
                btn.textContent = 'SUBSCRIBED ✓';
                btn.style.background = '#27C93F';
                setTimeout(() => {
                    btn.textContent = 'SUBSCRIBE';
                    btn.style.background = '';
                    newsletterForm.reset();
                }, 3000);
            }
        });
    }

    // ─── Pricing toggle (if present) ─────────────────────────────────────────
    const pricingToggleBtns = document.querySelectorAll('.pricing-toggle-btn');
    pricingToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            pricingToggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // ─── Services card tilt ──────────────────────────────────────────────────
    if (!isTouchDevice) {
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const shine = card.querySelector('.card-shine');
                if (shine) {
                    shine.style.background = `radial-gradient(circle at ${(x/rect.width)*100}% ${(y/rect.height)*100}%, rgba(255,255,255,0.06) 0%, transparent 60%)`;
                }
            });
            card.addEventListener('mouseleave', (e) => {
                const shine = card.querySelector('.card-shine');
                if (shine) shine.style.background = '';
            });
        });
    }

});
