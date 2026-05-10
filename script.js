window.addEventListener("load", () => {
    const tl = gsap.timeline();

    // 1. Logo fades in & moves up slightly
    tl.fromTo(".preloader .logo", 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
    )
    // 2. Line expands
    .to(".loader-line", { width: "200px", duration: 1, ease: "power2.inOut" })
    // 3. Slide preloader up and out
    .to(".preloader", { yPercent: -100, duration: 0.8, ease: "power3.inOut", delay: 0.2 })
    // 4. Reveal hero section elements (left and right)
    .fromTo(".hero-left", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.4"
    )
    .fromTo(".hero-right", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.7"
    );
});

document.addEventListener("DOMContentLoaded", () => {
    // Only initialize custom cursor on non-touch devices
    if (window.matchMedia("(pointer: fine)").matches) {
        const cursor = document.querySelector(".cursor");
        const follower = document.querySelector(".cursor-follower");

        // Initial hide until mouse moves to prevent weird positioning at 0,0
        gsap.set(cursor, { opacity: 0 });
        gsap.set(follower, { opacity: 0 });

        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Fade in cursors on first movement
            if (cursor.style.opacity === "0") {
                gsap.to([cursor, follower], { opacity: 1, duration: 0.3 });
            }

            // Move the small dot instantly
            gsap.to(cursor, {
                x: mouseX - 4, // center it (width is 8px)
                y: mouseY - 4,
                duration: 0,
                ease: "none"
            });

            // Move the larger ring with a slight delay using gsap
            gsap.to(follower, {
                x: mouseX - 20, // center it (width is 40px)
                y: mouseY - 20,
                duration: 0.4,
                ease: "power2.out"
            });
        });

        // Add hover effects for interactive elements
        const interactiveElements = document.querySelectorAll("a, button, .skill-badge, .timeline-item, .flex-card");

        interactiveElements.forEach((el) => {
            el.addEventListener("mouseenter", () => {
                follower.classList.add("active");
                gsap.to(cursor, { scale: 0, duration: 0.2 }); // hide inner dot on hover
            });

            el.addEventListener("mouseleave", () => {
                follower.classList.remove("active");
                gsap.to(cursor, { scale: 1, duration: 0.2 }); // restore inner dot
            });
        });
    }

    // Hamburger Menu Logic
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const icon = hamburger.querySelector('i');
            if(navLinks.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
});
