// Cart functionality
let cart = [];
let cartTotal = 0;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    setupModalListeners();
    setupVerificationInputs();
    setupPaymentOptions();
});

// Scroll to products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Add item to cart
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showNotification(`${name} added to cart!`);
}

// Remove item from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartDisplay();
    updateCartModal();
}

// Update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Calculate total
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Show cart modal
function showCart() {
    updateCartModal();
    document.getElementById('cart-modal').style.display = 'block';
}

// Update cart modal content
function updateCartModal() {
    const cartItems = document.getElementById('cart-items');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const bnplAmount = document.getElementById('bnpl-amount');
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p class="item-price">$${item.price.toFixed(2)} x ${item.quantity}</p>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            `;
            cartItems.appendChild(itemElement);
        });
    }
    
    cartSubtotal.textContent = cartTotal.toFixed(2);
    bnplAmount.textContent = (cartTotal / 4).toFixed(2);
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    closeModal('cart-modal');
    showCheckout();
}

// Show checkout modal
function showCheckout() {
    const checkoutBnplAmount = document.getElementById('checkout-bnpl-amount');
    checkoutBnplAmount.textContent = (cartTotal / 4).toFixed(2);
    
    // Update payment schedule
    const paymentAmounts = document.querySelectorAll('.payment-amount');
    paymentAmounts.forEach(amount => {
        amount.textContent = (cartTotal / 4).toFixed(2);
    });
    
    document.getElementById('checkout-modal').style.display = 'block';
    
    // Reset to first step
    showStep(1);
}

// Navigate between checkout steps
function nextStep(stepNumber) {
    showStep(stepNumber);
}

function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Hide all step indicators
    document.querySelectorAll('.step-item').forEach(step => {
        step.classList.remove('active', 'completed');
    });
    
    // Show current step
    document.getElementById(`${getStepName(stepNumber)}-step`).classList.add('active');
    
    // Update step indicators
    for (let i = 1; i <= stepNumber; i++) {
        const stepItem = document.querySelector(`[data-step="${i}"]`);
        if (i === stepNumber) {
            stepItem.classList.add('active');
        } else if (i < stepNumber) {
            stepItem.classList.add('completed');
        }
    }
}

function getStepName(stepNumber) {
    const stepNames = ['', 'shipping', 'payment', 'confirmation'];
    return stepNames[stepNumber];
}

// Process BNPL payment
function processBNPL() {
    closeModal('checkout-modal');
    showBNPLModal();
}

// Show BNPL provider modal
function showBNPLModal() {
    document.getElementById('bnpl-modal').style.display = 'block';
    showBNPLStep(1);
}

// Navigate between BNPL steps
function showBNPLStep(stepNumber) {
    document.querySelectorAll('.bnpl-step').forEach(step => {
        step.classList.remove('active');
    });
    
    document.getElementById(`bnpl-step-${stepNumber}`).classList.add('active');
}

// Verify phone number (simulate SMS)
function verifyPhone() {
    showNotification('Verification code sent to your phone!');
    showBNPLStep(2);
}

// Verify SMS code
function verifyCode() {
    const codeInputs = document.querySelectorAll('.code-input');
    let code = '';
    
    codeInputs.forEach(input => {
        code += input.value;
    });
    
    if (code.length === 6) {
        showNotification('Phone number verified successfully!');
        
        // Update purchase amount in approval step
        document.getElementById('bnpl-purchase-amount').textContent = cartTotal.toFixed(2);
        document.getElementById('bnpl-first-payment').textContent = (cartTotal / 4).toFixed(2);
        
        showBNPLStep(3);
    } else {
        showNotification('Please enter a 6-digit code');
    }
}

// Resend verification code
function resendCode() {
    showNotification('New verification code sent!');
    
    // Clear inputs
    document.querySelectorAll('.code-input').forEach(input => {
        input.value = '';
    });
}

// Complete BNPL process
function completeBNPL() {
    closeModal('bnpl-modal');
    
    // Generate order number
    const orderNumber = 'EV' + Math.random().toString(36).substr(2, 9).toUpperCase();
    document.getElementById('order-number').textContent = orderNumber;
    
    // Set next payment date (2 weeks from now)
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + 14);
    document.getElementById('next-payment-date').textContent = nextDate.toLocaleDateString();
    
    // Show confirmation step in checkout
    document.getElementById('checkout-modal').style.display = 'block';
    showStep(3);
    
    // Clear cart
    cart = [];
    updateCartDisplay();
    
    showNotification('Order placed successfully!');
}

// Close checkout and return to shopping
function closeCheckout() {
    closeModal('checkout-modal');
}

// Setup modal event listeners
function setupModalListeners() {
    // Cart icon click
    document.querySelector('.cart-icon').addEventListener('click', function(e) {
        e.preventDefault();
        showCart();
    });
    
    // Close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            closeModal(this.closest('.modal').id);
        });
    });
    
    // Click outside modal to close
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Setup verification code inputs
function setupVerificationInputs() {
    const codeInputs = document.querySelectorAll('.code-input');
    
    codeInputs.forEach((input, index) => {
        input.addEventListener('input', function() {
            // Only allow numbers
            this.value = this.value.replace(/[^0-9]/g, '');
            
            // Move to next input
            if (this.value.length === 1 && index < codeInputs.length - 1) {
                codeInputs[index + 1].focus();
            }
        });
        
        input.addEventListener('keydown', function(e) {
            // Allow backspace to go to previous input
            if (e.key === 'Backspace' && this.value === '' && index > 0) {
                codeInputs[index - 1].focus();
            }
        });
    });
}

// Setup payment options
function setupPaymentOptions() {
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    
    paymentOptions.forEach(option => {
        option.addEventListener('change', function() {
            // Update UI based on selected payment method
            if (this.value === 'bnpl') {
                document.getElementById('bnpl-details').classList.add('active');
            } else {
                document.getElementById('bnpl-details').classList.remove('active');
            }
        });
    });
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add some demo data on load for testing
window.addEventListener('load', function() {
    // Add a subtle loading effect
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add to cart animation
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    
    // Add animation to cart icon
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.animation = 'bounce 0.5s ease';
    setTimeout(() => {
        cartIcon.style.animation = '';
    }, 500);
    
    showNotification(`${name} added to cart!`);
}

// Add bounce animation to CSS via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-10px); }
        60% { transform: translateY(-5px); }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(100px); }
    }
`;
document.head.appendChild(style);

// Enhanced BNPL demo features
function simulateRealTimeApproval() {
    return new Promise((resolve) => {
        // Simulate API call delay
        setTimeout(() => {
            // 95% approval rate for demo
            const approved = Math.random() > 0.05;
            resolve(approved);
        }, 2000);
    });
}

// Add demo instructions
function showDemoInstructions() {
    const instructions = `
        <div style="background: #f0f9ff; border: 1px solid #0ea5e9; border-radius: 8px; padding: 1rem; margin: 1rem 0;">
            <h4 style="color: #0369a1; margin-bottom: 0.5rem;">🔍 Demo Instructions</h4>
            <ul style="color: #0369a1; font-size: 0.9rem; margin-left: 1rem;">
                <li>Add products to cart and proceed to checkout</li>
                <li>Select "Pay in 4 installments" option</li>
                <li>Enter any 6 digits for SMS verification</li>
                <li>Experience the complete BNPL user journey</li>
            </ul>
        </div>
    `;
    
    // Add instructions to hero section
    const heroContent = document.querySelector('.hero-content');
    heroContent.insertAdjacentHTML('beforeend', instructions);
}

// Call demo instructions on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(showDemoInstructions, 1000);
});
