/* 
   Billion Realtors - Main JavaScript
   Author: Senior Web Designer (10 Years Experience)
*/

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // This is a simple toggle, in a real project we'd use a more robust mobile menu
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            }
        });
    }

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // WhatsApp Form Submission Redirect
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const type = document.getElementById('inquiryType').value;
            const budget = document.getElementById('budget').value;
            const message = document.getElementById('message').value;
            
            const whatsappNumber = '60122281248';
            const text = `Hello Billion Realtors, I'm interested in ${type}.%0A%0A` +
                         `Name: ${name}%0A` +
                         `Phone: ${phone}%0A` +
                         `Email: ${email}%0A` +
                         `Budget: ${budget}%0A` +
                         `Message: ${message}`;
            
            window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
        });
    }
});
