// Enhanced Background: Floating Particles Animation
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
let particleCount = 100;
let width, height;

class Particle {
    constructor(x, y, radius, speedX, speedY, opacity, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.speedX = speedX;
        this.speedY = speedY;
        this.opacity = opacity;
        this.color = color;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around edges
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
        ctx.fill();
        
        // Add glow effect
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(255, 255, 255, 0.5)`;
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

function initParticles() {
    particles = [];
    const colors = [
        '255, 216, 155', // gold
        '255, 255, 255', // white
        '102, 126, 234', // purple
        '236, 72, 153'   // pink
    ];
    
    for (let i = 0; i < particleCount; i++) {
        const radius = Math.random() * 3 + 1;
        const x = Math.random() * width;
        const y = Math.random() * height;
        const speedX = (Math.random() - 0.5) * 0.6;
        const speedY = (Math.random() - 0.5) * 0.6;
        const opacity = Math.random() * 0.5 + 0.2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        particles.push(new Particle(x, y, radius, speedX, speedY, opacity, color));
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    
    for (let particle of particles) {
        particle.update();
        particle.draw();
    }
    
    // Draw connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.hypot(dx, dy);
            
            if (distance < 120) {
                const opacity = (1 - distance / 120) * 0.3;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
    
    requestAnimationFrame(animateParticles);
}

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initParticles();
}

// Initialize particles
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateParticles();

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !message) {
            formFeedback.innerHTML = '<span style="color: #ffd89b;">⚠️ Please fill in all fields.</span>';
            return;
        }
        
        if (!email.includes('@') || !email.includes('.')) {
            formFeedback.innerHTML = '<span style="color: #ffd89b;">⚠️ Please enter a valid email address.</span>';
            return;
        }
        
        // Simulate form submission
        formFeedback.innerHTML = '<span style="color: #90ff90;">✅ Thank you! Your message has been sent.</span>';
        contactForm.reset();
        
        setTimeout(() => {
            formFeedback.innerHTML = '';
        }, 5000);
    });
}

// Resume Download Handler
const resumeBtn = document.getElementById('resumeBtn');
if (resumeBtn) {
    resumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('📄 Resume download: Nidhisha_Resume.pdf would be downloaded here.');
    });
}

// Active nav link highlighting on scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// Add a small parallax effect on mousemove
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    // Subtle movement to particles based on mouse
    particles.forEach((particle, index) => {
        if (index % 5 === 0) {
            // This creates a gentle interaction without breaking the animation
            const targetSpeedX = (mouseX - 0.5) * 0.2;
            const targetSpeedY = (mouseY - 0.5) * 0.2;
            particle.speedX = particle.speedX * 0.98 + targetSpeedX * 0.02;
            particle.speedY = particle.speedY * 0.98 + targetSpeedY * 0.02;
        }
    });
});

// GitHub link confirmation (optional - you can remove this if you want direct navigation)
const projectLinks = document.querySelectorAll('.project-link');
projectLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // This is optional - if you want to show a message before redirecting
        // Uncomment the lines below if you want a confirmation dialog
        // e.preventDefault();
        // const userConfirmed = confirm('This will open the GitHub repository. Continue?');
        // if (userConfirmed) {
        //     window.open(this.href, '_blank');
        // }
        
        // Current behavior: Direct redirect without confirmation
        // The target="_blank" in HTML handles opening in new tab
        console.log(`Redirecting to: ${this.href}`);
    });
});

console.log('✨ Portfolio loaded with GitHub integration!');