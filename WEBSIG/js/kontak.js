// ============================================
// KONTAK PAGE - FORM HANDLING
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    // Form Submit Handler
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                nama: document.getElementById('nama').value,
                email: document.getElementById('email').value,
                telepon: document.getElementById('telepon').value,
                subjek: document.getElementById('subjek').value,
                pesan: document.getElementById('pesan').value
            };

            // Validate form
            if (validateForm(formData)) {
                // Show success message
                showSuccessMessage();

                // Reset form
                contactForm.reset();

                // Log form data (in production, send to server)
                console.log('Form submitted:', formData);

                // Hide success message after 5 seconds
                setTimeout(hideSuccessMessage, 5000);
            }
        });
    }

    // Form Validation
    function validateForm(data) {
        if (!data.nama || data.nama.trim() === '') {
            alert('Nama lengkap harus diisi!');
            return false;
        }

        if (!data.email || !isValidEmail(data.email)) {
            alert('Email tidak valid!');
            return false;
        }

        if (!data.subjek || data.subjek === '') {
            alert('Silakan pilih subjek!');
            return false;
        }

        if (!data.pesan || data.pesan.trim() === '') {
            alert('Pesan tidak boleh kosong!');
            return false;
        }

        return true;
    }

    // Email Validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show Success Message
    function showSuccessMessage() {
        if (successMessage) {
            successMessage.classList.add('show');
            
            // Scroll to success message
            successMessage.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'nearest' 
            });
        }
    }

    // Hide Success Message
    function hideSuccessMessage() {
        if (successMessage) {
            successMessage.classList.remove('show');
        }
    }

    // Input Animation on Focus
    const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });

    // Character Counter for Textarea
    const pesanTextarea = document.getElementById('pesan');
    if (pesanTextarea) {
        const maxLength = 500;
        
        // Create counter element
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.style.cssText = 'text-align: right; color: #999; font-size: 0.85rem; margin-top: 5px;';
        pesanTextarea.parentElement.appendChild(counter);

        // Update counter
        pesanTextarea.addEventListener('input', function() {
            const remaining = maxLength - this.value.length;
            counter.textContent = `${this.value.length} / ${maxLength} karakter`;
            
            if (remaining < 50) {
                counter.style.color = '#eb3349';
            } else {
                counter.style.color = '#999';
            }
        });

        // Initial counter value
        counter.textContent = `0 / ${maxLength} karakter`;
    }

    // Social Media Click Handler
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.classList[1]; // facebook, twitter, etc.
            console.log(`Opening ${platform}...`);
            // In production, add actual social media links
            alert(`Fitur ${platform} akan segera hadir!`);
        });
    });

    // FAQ Card Expand Animation
    const faqCards = document.querySelectorAll('.faq-card');
    faqCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'translateY(-3px)';
            }, 200);
        });
    });

    // Smooth Scroll for Form Validation Errors
    function scrollToElement(element) {
        element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }

    // Auto-format Phone Number
    const teleponInput = document.getElementById('telepon');
    if (teleponInput) {
        teleponInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
            
            // Format: +62 812-3456-7890
            if (value.startsWith('0')) {
                value = '62' + value.substring(1);
            }
            
            if (value.length > 0) {
                if (value.length <= 2) {
                    e.target.value = '+' + value;
                } else if (value.length <= 5) {
                    e.target.value = '+' + value.slice(0, 2) + ' ' + value.slice(2);
                } else if (value.length <= 9) {
                    e.target.value = '+' + value.slice(0, 2) + ' ' + value.slice(2, 5) + '-' + value.slice(5);
                } else {
                    e.target.value = '+' + value.slice(0, 2) + ' ' + value.slice(2, 5) + '-' + value.slice(5, 9) + '-' + value.slice(9, 13);
                }
            }
        });
    }

    // Print form data to console (for debugging)
    console.log('Kontak page loaded successfully!');
});