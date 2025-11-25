// Advanced Typewriter Effect with Multiple Texts and Delete Animation
const texts = [
    "BSc IT Undergraduate",
    "Full-Stack Developer",
    "UI/UX Designer",
    "Software Developer",
    "Web Designer",
    "Tech Enthusiast"
];
const typewriterElement = document.querySelector('.typewriter-text');
const cursorElement = document.querySelector('.typewriter label'); // Assuming the <label>|</label> is the cursor
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;
let deletingSpeed = 50;
let pauseDuration = 2000; // Pause before deleting

function typeWriter() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        // Deleting phase
        if (charIndex > 0) {
            typewriterElement.innerHTML = currentText.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(typeWriter, deletingSpeed);
        } else {
            // Move to next text after deleting
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(typeWriter, typingSpeed);
        }
    } else {
        // Typing phase
        if (charIndex < currentText.length) {
            typewriterElement.innerHTML = currentText.substring(0, charIndex + 1);
            charIndex++;
            setTimeout(typeWriter, typingSpeed);
        } else {
            // Pause after typing, then start deleting
            setTimeout(() => {
                isDeleting = true;
                setTimeout(typeWriter, deletingSpeed);
            }, pauseDuration);
        }
    }
    
    // Blink the cursor
    cursorElement.style.animation = 'blink 0.7s infinite';
}

// Add CSS for blinking cursor if not already present
const style = document.createElement('style');
style.innerHTML = `
@keyframes blink {
    0% { opacity: 1; }
    50% { opacity: 0; }
    100% { opacity: 1; }
}
`;
document.head.appendChild(style);

// Start the typewriter effect
typeWriter();

// Mobile Menu Toggle
function toggleMenu() {
    const dropdown = document.getElementById('dropdown');
    dropdown.classList.toggle('active');
}

// Scroll to lecture function
function scrollToLecture(id) {
    const element = document.getElementById(id);
    if (element) {
        const navHeight = document.querySelector('nav').offsetHeight || 0;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - navHeight;
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Image viewer functions
function openImageViewer(src) {
    if (!src) return;
    const viewer = document.getElementById('imageViewer');
    const img = document.getElementById('viewedImage');
    if (viewer && img) {
        img.src = src;
        viewer.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeImageViewer() {
    const viewer = document.getElementById('imageViewer');
    if (viewer) {
        viewer.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Typewriter
    typeWriter();

    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('nav').offsetHeight || 0;
                const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - navHeight;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Image viewer setup
    const closeViewer = document.getElementById('closeViewer');
    const imageViewer = document.getElementById('imageViewer');
    if (closeViewer) {
        closeViewer.addEventListener('click', closeImageViewer);
    }
    if (imageViewer) {
        imageViewer.addEventListener('click', function(e) {
            if (e.target === this) {
                closeImageViewer();
            }
        });
    }
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeImageViewer();
        }
    });
});