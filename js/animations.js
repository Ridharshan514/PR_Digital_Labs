// js/animations.js
document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // 1. PRELOADER EXIT
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      gsap.to(preloader, {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
          document.body.style.overflow = "auto";
          initScrollAnimations();
        }
      });
    } else {
       initScrollAnimations();
    }
  }, 2800);

  // Lock body overflow initially
  document.body.style.overflow = "hidden";

  function initScrollAnimations() {
    
    // 2. SCROLL PROGRESS BAR
    window.addEventListener("scroll", () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
      document.getElementById("scroll-progress").style.width = scrolled;
    });

    // 3. NAVBAR SCROLL
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('navbar');
      if(nav) {
        if (window.scrollY > 30) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      }
    });

    // 4. HERO CONTENT STAGGER
    const heroContent = document.querySelectorAll("#hero .section-overline, #hero h1, #hero .section-subtitle, #hero .btn-primary, #hero .btn-outline");
    if(heroContent.length > 0) {
      gsap.fromTo(heroContent, 
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: "power3.out" }
      );
    }

    // 5. SECTION HEADINGS
    const headings = document.querySelectorAll(".section-overline:not(#hero .section-overline), .section-title:not(#hero h1)");
    headings.forEach(heading => {
      gsap.fromTo(heading, 
        { opacity: 0, y: 40 },
        { 
          opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%"
          }
        }
      );
    });

    // 6. SERVICE CARDS
    const serviceCards = document.querySelectorAll('.service-card');
    if(serviceCards.length > 0) {
      gsap.fromTo(serviceCards,
        { opacity: 0, y: 60 },
        { 
          opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power2.out",
          scrollTrigger: {
            trigger: "#services",
            start: "top 70%"
          }
        }
      );
    }

    // 7. STATS COUNTER
    const statsSection = document.getElementById("stats");
    if (statsSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const counters = document.querySelectorAll(".counter");
            counters.forEach(counter => {
              const target = +counter.getAttribute('data-target');
              let count = 0;
              const updateCount = () => {
                const inc = target / 120; // roughly 2s at 60fps
                if(count < target) {
                  count += inc;
                  counter.innerText = Math.ceil(count);
                  requestAnimationFrame(updateCount);
                } else {
                  counter.innerText = target;
                }
              };
              updateCount();
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.5 });
      observer.observe(statsSection);
    }

    // 8. HORIZONTAL PROCESS SCROLL
    const processSection = document.getElementById("process-section");
    const processTrack = document.querySelector(".process-track");
    if (processSection && processTrack) {
        // Horizontal scroll on desktop; mobile uses native swipe in CSS
        let mm = gsap.matchMedia();
        mm.add("(min-width: 769px)", () => {
            let totalWidth = processTrack.scrollWidth;
            let viewportWidth = window.innerWidth;
            
            gsap.to(processTrack, {
                x: -(totalWidth - viewportWidth),
                ease: "none",
                scrollTrigger: {
                    trigger: processSection,
                    pin: true,
                    scrub: 1,
                    start: "center center",
                    end: () => "+=" + (totalWidth - viewportWidth)
                }
            });
        });
    }

    // 10. CTA SECTION
    const cta = document.getElementById("cta");
    if(cta) {
      gsap.fromTo(cta,
        { scale: 0.92, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1, ease: "power2.out",
          scrollTrigger: {
            trigger: cta,
            start: "top 80%"
          }
        }
      );
    }

    // 11. CONTACT FORM
    const contactFormItems = document.querySelectorAll(".contact-field-stagger");
    if(contactFormItems.length > 0) {
       gsap.fromTo(contactFormItems,
        { x: 40, opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power2.out",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 75%"
          }
        }
      );
    }

    // 12. GLITCH EFFECT
    const glitchWord = document.querySelector(".glitch-text");
    if(glitchWord) {
        setInterval(() => {
            glitchWord.classList.add("glitch");
            setTimeout(() => {
                glitchWord.classList.remove("glitch");
            }, 300);
        }, 4000);
    }
    // 13. HERO SCROLL DEPTH INDICATOR
    if (window.ScrollTrigger) {
        ScrollTrigger.create({
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
                const dot = document.getElementById("hero-depth-dot");
                if (dot) {
                    dot.style.top = (self.progress * 100) + "%";
                }
            }
        });
    }

    // 14. 3D PORTFOLIO CARDS STAGGER
    const portfolioCards = document.querySelectorAll('.portfolio-card-hud');
    if (portfolioCards.length > 0) {
        gsap.fromTo(portfolioCards,
            { y: 100, rotateX: -30, opacity: 0 },
            {
                y: 0, rotateX: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "back.out(1.5)", transformOrigin: "center bottom",
                scrollTrigger: {
                    trigger: ".portfolio-3d-grid",
                    start: "top 80%"
                }
            }
        );
    }
  }
});
