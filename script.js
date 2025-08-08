document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    window.addEventListener('load', function() {
        const preloader = document.querySelector('.preloader');
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            if (this.checkValidity()) {
                // Simulate form submission
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.disabled = true;
                submitButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Enviando...';
                
                // Simulate AJAX request
                setTimeout(() => {
                    submitButton.textContent = 'Mensaje Enviado';
                    submitButton.classList.remove('btn-primary');
                    submitButton.classList.add('btn-success');
                    
                    // Reset form
                    setTimeout(() => {
                        contactForm.reset();
                        contactForm.classList.remove('was-validated');
                        submitButton.disabled = false;
                        submitButton.textContent = originalText;
                        submitButton.classList.remove('btn-success');
                        submitButton.classList.add('btn-primary');
                        
                        // Show success message
                        alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
                    }, 2000);
                }, 1500);
            }
            
            this.classList.add('was-validated');
        }, false);
    }

    // WhatsApp button hover effect
    const whatsappButton = document.querySelector('.whatsapp-button');
    if (whatsappButton) {
        whatsappButton.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        whatsappButton.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    // Chatbot functionality
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const closeChatbot = document.getElementById('closeChatbot');
    const sendMessage = document.getElementById('sendMessage');
    const userMessage = document.getElementById('userMessage');
    const chatbotMessages = document.getElementById('chatbotMessages');
    
    if (chatbotButton && chatbotContainer) {
        // Toggle chatbot visibility
        chatbotButton.addEventListener('click', function() {
            if (chatbotContainer.style.display === 'flex') {
                chatbotContainer.style.display = 'none';
            } else {
                chatbotContainer.style.display = 'flex';
            }
        });
        
        // Close chatbot
        closeChatbot.addEventListener('click', function() {
            chatbotContainer.style.display = 'none';
        });
        
        // Send message
        function sendUserMessage() {
            const message = userMessage.value.trim();
            if (message) {
                // Add user message to chat
                const userMsgElement = document.createElement('div');
                userMsgElement.className = 'chatbot-message chatbot-user';
                userMsgElement.innerHTML = `<p>${message}</p>`;
                chatbotMessages.appendChild(userMsgElement);
                
                // Clear input
                userMessage.value = '';
                
                // Scroll to bottom
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                
                // Simulate bot response
                setTimeout(() => {
                    const botResponse = getBotResponse(message);
                    const botMsgElement = document.createElement('div');
                    botMsgElement.className = 'chatbot-message chatbot-response';
                    botMsgElement.innerHTML = `<p>${botResponse}</p>`;
                    chatbotMessages.appendChild(botMsgElement);
                    
                    // Scroll to bottom
                    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                }, 1000);
            }
        }
        
        // Send message on button click
        sendMessage.addEventListener('click', sendUserMessage);
        
        // Send message on Enter key
        userMessage.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendUserMessage();
            }
        });
        
        // Simple chatbot responses
        function getBotResponse(message) {
            const lowerMsg = message.toLowerCase();
            
            if (lowerMsg.includes('hola') || lowerMsg.includes('buenos días') || lowerMsg.includes('buenas tardes')) {
                return '¡Hola! ¿En qué puedo ayudarte hoy?';
            } else if (lowerMsg.includes('producto') || lowerMsg.includes('equipo')) {
                return 'Tenemos una amplia gama de productos electrónicos, educativos y médicos. ¿Te gustaría información sobre alguna categoría en particular?';
            } else if (lowerMsg.includes('precio') || lowerMsg.includes('cost')) {
                return 'Los precios varían según el producto. Por favor indícame qué producto te interesa para darte más detalles.';
            } else if (lowerMsg.includes('horario') || lowerMsg.includes('atención')) {
                return 'Nuestro horario de atención es de Lunes a Viernes de 8:00 AM a 5:00 PM.';
            } else if (lowerMsg.includes('ubicación') || lowerMsg.includes('dirección')) {
                return 'Estamos ubicados en Col. El Prado, Contiguo al CNE, Tegucigalpa. También puedes ver nuestra ubicación en el mapa en la sección de contacto.';
            } else if (lowerMsg.includes('contacto') || lowerMsg.includes('teléfono')) {
                return 'Puedes contactarnos al teléfono +504-22392424 o al celular 31538031. También estamos disponibles por WhatsApp.';
            } else {
                return 'Gracias por tu mensaje. Para una atención más personalizada, te recomiendo contactarnos por teléfono o WhatsApp. ¿Hay algo más en lo que pueda ayudarte?';
            }
        }
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});