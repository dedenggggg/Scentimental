// Main JavaScript for Scentimental Perfume Website

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('#mainNav a').forEach(link => {
        link.addEventListener('click', function() {
            mainNav.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
            }
        });
    });
    
    // Update active nav link based on current page
    updateActiveNavLink();
    
    // Smooth scrolling for anchor links
    initSmoothScrolling();
    
    // Initialize FAQ accordion
    initFAQAccordion();
    
    // Initialize form steps for customization page
    if (window.location.pathname.includes('customize.html')) {
        initCustomizationForm();
    }
    
    // Initialize shop filters
    if (window.location.pathname.includes('shop.html')) {
        initShopFilters();
    }
    
    // Add to cart functionality
    initAddToCart();
    
    // Initialize product quick view
    initQuickView();
    
    // Newsletter form submission
    initNewsletterForm();
});

// Update active navigation link based on current page
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('#mainNav a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or links to a different page
            if (href === '#' || href.includes('.html')) return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without page reload
                history.pushState(null, null, href);
            }
        });
    });
}

// FAQ Accordion
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current FAQ item
            item.classList.toggle('active');
        });
    });
}

// Customization Form Steps
function initCustomizationForm() {
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    const form = document.getElementById('customScentForm');
    
    // Show first step
    if (formSteps.length > 0) {
        formSteps[0].classList.add('active');
    }
    
    // Next button functionality
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const nextStepId = this.getAttribute('data-next');
            const nextStep = document.getElementById(nextStepId);
            
            if (currentStep && nextStep) {
                currentStep.classList.remove('active');
                nextStep.classList.add('active');
                
                // Update process steps visualization
                updateProcessSteps(nextStepId);
                
                // Update review section if we're going to step 3
                if (nextStepId === 'step3') {
                    updateReviewSummary();
                }
            }
        });
    });
    
    // Previous button functionality
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const prevStepId = this.getAttribute('data-prev');
            const prevStep = document.getElementById(prevStepId);
            
            if (currentStep && prevStep) {
                currentStep.classList.remove('active');
                prevStep.classList.add('active');
                
                // Update process steps visualization
                updateProcessSteps(prevStepId);
            }
        });
    });
    
    // Form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real application, you would submit the form data to a server
            // For now, we'll just show a success message
            
            const formData = new FormData(form);
            const scentName = document.getElementById('scent-name').value || 'Your Custom Scent';
            
            // Show success message
            const successMessage = `
                <div class="success-message" style="background: linear-gradient(135deg, var(--light-pink), var(--light-blue)); padding: 40px; border-radius: 15px; text-align: center;">
                    <h2 style="color: var(--chocolate); margin-bottom: 20px;">Your Custom Scent is Being Created!</h2>
                    <p style="color: var(--brown); font-size: 1.2rem; margin-bottom: 20px;">Thank you for creating <strong>"${scentName}"</strong>. Our master perfumers will begin crafting your unique fragrance.</p>
                    <p style="color: var(--brown); margin-bottom: 30px;">You will receive a confirmation email with your order details and estimated delivery date.</p>
                    <a href="shop.html" class="btn btn-primary" style="margin-right: 15px;">Continue Shopping</a>
                    <a href="index.html" class="btn btn-secondary">Return Home</a>
                </div>
            `;
            
            form.innerHTML = successMessage;
            
            // In a real application, you would send the form data to your server here
            console.log('Form submitted with data:', Object.fromEntries(formData));
        });
    }
    
    // Real-time updates for note selection
    const noteOptions = document.querySelectorAll('.note-option input');
    noteOptions.forEach(option => {
        option.addEventListener('change', function() {
            updateSelectedNotes();
        });
    });
}

// Update process steps visualization
function updateProcessSteps(activeStepId) {
    const processSteps = document.querySelectorAll('.process-step');
    
    processSteps.forEach(step => {
        step.classList.remove('active');
    });
    
    // Map step IDs to step numbers
    const stepMap = {
        'step1': 0,
        'step2': 1,
        'step3': 2
    };
    
    if (stepMap[activeStepId] !== undefined) {
        processSteps[stepMap[activeStepId]].classList.add('active');
    }
}

// Update selected notes in sidebar
function updateSelectedNotes() {
    const topNotes = Array.from(document.querySelectorAll('input[name="top-notes"]:checked'))
        .map(input => input.value)
        .map(note => capitalizeFirstLetter(note));
    
    const heartNotes = Array.from(document.querySelectorAll('input[name="heart-notes"]:checked'))
        .map(input => input.value)
        .map(note => capitalizeFirstLetter(note));
    
    const baseNotes = Array.from(document.querySelectorAll('input[name="base-notes"]:checked'))
        .map(input => input.value)
        .map(note => capitalizeFirstLetter(note));
    
    // Update the note tags in the sidebar
    updateNoteTags('top', topNotes);
    updateNoteTags('heart', heartNotes);
    updateNoteTags('base', baseNotes);
    
    // Update price based on number of notes selected
    updatePrice(topNotes.length + heartNotes.length + baseNotes.length);
}

// Update note tags in sidebar
function updateNoteTags(category, notes) {
    const container = document.querySelector(`.note-category:nth-child(${getCategoryIndex(category)}) .note-tags`);
    
    if (container) {
        container.innerHTML = '';
        
        if (notes.length === 0) {
            container.innerHTML = '<span class="note-tag">None selected</span>';
        } else {
            notes.forEach(note => {
                const tag = document.createElement('span');
                tag.className = 'note-tag';
                tag.textContent = note;
                container.appendChild(tag);
            });
        }
    }
}

// Get category index for DOM traversal
function getCategoryIndex(category) {
    const categoryMap = {
        'top': 1,
        'heart': 2,
        'base': 3
    };
    return categoryMap[category] || 1;
}

// Update price based on number of notes
function updatePrice(noteCount) {
    const basePrice = 2000;
    const notePrice = 100;
    const bottlePrice = 499;
    
    const totalPrice = basePrice + (noteCount * notePrice) + bottlePrice;
    
    const priceElement = document.querySelector('.total-price .price');
    if (priceElement) {
        priceElement.textContent = `₱${totalPrice.toLocaleString()}`;
    }
}

// Update review summary
function updateReviewSummary() {
    // Update inspiration
    const inspirationText = document.getElementById('inspiration').value;
    const reviewInspiration = document.getElementById('review-inspiration');
    if (reviewInspiration && inspirationText) {
        reviewInspiration.textContent = inspirationText;
    }
    
    // Update notes in review
    updateReviewNotes();
    
    // Update occasion
    const occasionSelect = document.getElementById('occasion');
    const occasionValue = occasionSelect.options[occasionSelect.selectedIndex].text;
    const occasionElement = document.querySelector('.review-details .detail-item:nth-child(3) .detail-value');
    if (occasionElement) {
        occasionElement.textContent = occasionValue || 'Not specified';
    }
    
    // Update scent name if provided
    const scentNameInput = document.getElementById('scent-name');
    if (scentNameInput && scentNameInput.value) {
        // This would be used in the success message
    }
}

// Update review notes section
function updateReviewNotes() {
    const topNotes = Array.from(document.querySelectorAll('input[name="top-notes"]:checked'))
        .map(input => input.value)
        .map(note => capitalizeFirstLetter(note));
    
    const heartNotes = Array.from(document.querySelectorAll('input[name="heart-notes"]:checked'))
        .map(input => input.value)
        .map(note => capitalizeFirstLetter(note));
    
    const baseNotes = Array.from(document.querySelectorAll('input[name="base-notes"]:checked'))
        .map(input => input.value)
        .map(note => capitalizeFirstLetter(note));
    
    // Update review section
    const topNotesElement = document.querySelector('.review-note-category:nth-child(1) .note-list');
    const heartNotesElement = document.querySelector('.review-note-category:nth-child(2) .note-list');
    const baseNotesElement = document.querySelector('.review-note-category:nth-child(3) .note-list');
    
    if (topNotesElement) {
        topNotesElement.textContent = topNotes.length > 0 ? topNotes.join(', ') : 'None selected';
    }
    
    if (heartNotesElement) {
        heartNotesElement.textContent = heartNotes.length > 0 ? heartNotes.join(', ') : 'None selected';
    }
    
    if (baseNotesElement) {
        baseNotesElement.textContent = baseNotes.length > 0 ? baseNotes.join(', ') : 'None selected';
    }
}

// Shop Filters
function initShopFilters() {
    const filterLinks = document.querySelectorAll('.filter-list a');
    const applyFiltersBtn = document.querySelector('.apply-filters');
    const resetFiltersBtn = document.querySelector('.reset-filters');
    const sortSelect = document.getElementById('sort');
    const priceSlider = document.querySelector('.price-slider');
    const priceValues = document.querySelector('.price-values');
    
    // Filter link click events
    filterLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links in this filter group
            const filterGroup = this.closest('.filter-group');
            const groupLinks = filterGroup.querySelectorAll('a');
            groupLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
    
    // Apply filters button
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            // In a real application, this would filter products
            // For now, we'll just show a message
            showNotification('Filters applied successfully!');
        });
    }
    
    // Reset filters button
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', function() {
            // Reset all filter links
            filterLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Reset sort select
            if (sortSelect) {
                sortSelect.value = 'featured';
            }
            
            // Reset price slider
            if (priceSlider) {
                priceSlider.value = 2500;
                updatePriceSliderDisplay();
            }
            
            showNotification('Filters reset successfully!');
        });
    }
    
    // Sort select change event
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            // In a real application, this would sort products
            showNotification(`Sorted by: ${this.options[this.selectedIndex].text}`);
        });
    }
    
    // Price slider events
    if (priceSlider) {
        priceSlider.addEventListener('input', updatePriceSliderDisplay);
        updatePriceSliderDisplay();
    }
}

// Update price slider display
function updatePriceSliderDisplay() {
    const priceSlider = document.querySelector('.price-slider');
    const priceValues = document.querySelector('.price-values');
    
    if (priceSlider && priceValues) {
        const value = parseInt(priceSlider.value);
        const min = parseInt(priceSlider.min);
        const max = parseInt(priceSlider.max);
        
        // Update middle value
        const middleSpan = priceValues.children[1];
        if (middleSpan) {
            middleSpan.textContent = `₱${value.toLocaleString()}`;
        }
    }
}

// Add to cart functionality
function initAddToCart() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            // Add to cart logic
            addToCart(productName, productPrice);
            
            // Update cart count
            updateCartCount();
            
            // Show notification
            showNotification(`${productName} added to cart!`);
        });
    });
}

// Add item to cart (simulated)
function addToCart(productName, productPrice) {
    // In a real application, this would update a cart in local storage or make an API call
    console.log(`Added to cart: ${productName} - ${productPrice}`);
    
    // For demo purposes, we'll just increment a counter
    let cartCount = parseInt(localStorage.getItem('scentimentalCartCount') || '3');
    cartCount++;
    localStorage.setItem('scentimentalCartCount', cartCount.toString());
}

// Update cart count display
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const cartCount = parseInt(localStorage.getItem('scentimentalCartCount') || '3');
    
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
    });
}

// Quick view functionality
function initQuickView() {
    const quickViewButtons = document.querySelectorAll('.quick-view-btn');
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real application, this would open a modal with product details
            // For now, we'll just navigate to the product detail page
            const url = this.getAttribute('href');
            if (url) {
                window.location.href = url;
            }
        });
    });
}

// Newsletter form
function initNewsletterForm() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email && validateEmail(email)) {
                // In a real application, this would submit to a newsletter service
                showNotification('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    });
}

// Utility functions
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, var(--gold), var(--rich-gold))' : 'var(--danger)'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 9999;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 600;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

// Additional JavaScript for blog, about, and contact pages

// Blog page functionality
function initBlogPage() {
    // Search functionality
    const searchBox = document.querySelector('.search-box');
    if (searchBox) {
        const searchInput = searchBox.querySelector('input');
        const searchButton = searchBox.querySelector('button');
        
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            performSearch(searchInput.value);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch(this.value);
            }
        });
    }
    
    // Category filtering
    const categoryLinks = document.querySelectorAll('.category-list a');
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            categoryLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // In a real application, this would filter blog posts
            const category = this.textContent.split(' ')[0];
            showNotification(`Showing articles in: ${category}`);
        });
    });
    
    // Read more functionality
    const readMoreLinks = document.querySelectorAll('.read-more, .read-more-btn');
    readMoreLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (!this.getAttribute('href') || this.getAttribute('href') === '#') {
                e.preventDefault();
                // In a real application, this would load the full article
                const postTitle = this.closest('article').querySelector('h2, h3').textContent;
                showNotification(`Loading article: ${postTitle}`);
            }
        });
    });
}

// Contact page form validation
function initContactPage() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateContactForm()) {
                // Show success message
                showNotification('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
                
                // Reset form
                contactForm.reset();
            }
        });
    }
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    }
}

// Validate contact form
function validateContactForm() {
    const requiredFields = document.querySelectorAll('#contactForm [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'var(--danger)';
            isValid = false;
        } else {
            field.style.borderColor = '';
        }
    });
    
    // Validate email
    const emailField = document.getElementById('email');
    if (emailField && emailField.value) {
        if (!validateEmail(emailField.value)) {
            emailField.style.borderColor = 'var(--danger)';
            showNotification('Please enter a valid email address.', 'error');
            isValid = false;
        }
    }
    
    return isValid;
}

// Format phone number
function formatPhoneNumber(input) {
    // Remove all non-digits
    let value = input.value.replace(/\D/g, '');
    
    // Format based on length
    if (value.length <= 4) {
        value = value;
    } else if (value.length <= 7) {
        value = value.slice(0, 4) + ' ' + value.slice(4);
    } else if (value.length <= 10) {
        value = value.slice(0, 4) + ' ' + value.slice(4, 7) + ' ' + value.slice(7);
    } else {
        value = value.slice(0, 4) + ' ' + value.slice(4, 7) + ' ' + value.slice(7, 11);
    }
    
    input.value = value;
}

// Search functionality for blog
function performSearch(query) {
    if (!query.trim()) {
        showNotification('Please enter a search term.', 'warning');
        return;
    }
    
    // In a real application, this would make an API call to search articles
    console.log(`Searching for: ${query}`);
    showNotification(`Searching for "${query}"...`);
    
    // Simulate search results
    setTimeout(() => {
        showNotification(`Found 5 articles matching "${query}"`, 'success');
    }, 1000);
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'blog.html' || currentPage.includes('blog')) {
        initBlogPage();
    }
    
    if (currentPage === 'contact.html' || currentPage.includes('contact')) {
        initContactPage();
    }
    
    if (currentPage === 'about.html' || currentPage.includes('about')) {
        initAboutPage();
    }
});

// About page functionality
function initAboutPage() {
    // Timeline animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    // Add intersection observer for timeline items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.5
    });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
    
    // Team member hover effects
    const teamCards = document.querySelectorAll('.team-member-card');
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize all pages when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Common initialization
    updateActiveNavLink();
    initSmoothScrolling();
    updateCartCount();
    
    // Page-specific initialization
    const page = window.location.pathname.split('/').pop();
    
    switch(page) {
        case 'blog.html':
            initBlogPage();
            break;
        case 'about.html':
            initAboutPage();
            break;
        case 'contact.html':
            initContactPage();
            break;
        case 'customize.html':
            initCustomizationForm();
            break;
        case 'shop.html':
            initShopFilters();
            break;
    }
    
    // Initialize FAQ accordion on all pages
    initFAQAccordion();
    
    // Initialize add to cart on all pages
    initAddToCart();
    
    // Initialize newsletter forms on all pages
    initNewsletterForm();
});