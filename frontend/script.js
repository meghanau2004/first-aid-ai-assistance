// DOM Elements
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const chatContainer = document.querySelector('.chat-container');
const chatHeader = document.querySelector('.chat-header');
const chatBody = document.querySelector('.chat-body');
const minimizeBtn = document.querySelector('.minimize-chat');
const closeBtn = document.querySelector('.close-chat');
const resultsContainer = document.getElementById('resultsContainer');
const loadingIndicator = document.getElementById('loadingIndicator');

// API Configuration
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000/predict' 
    : 'https://healthai-backend-9mz8.onrender.com/predict'; // Update this after deploying backend

// Chat state
let isChatOpen = false;
let conversationHistory = [];

// Store user location
let userLocation = null;

// Initialize chat
function initChat() {
    // Welcome message is already in HTML, no need to add it again
    // Don't load previous conversation to avoid duplicate messages
    conversationHistory = [];
    
    // Request location permission on load for better doctor suggestions
    requestLocationPermission();
}

// Request location permission
async function requestLocationPermission() {
    try {
        const location = await getUserLocation();
        if (location) {
            console.log('✅ Location access granted:', location);
            // Show location indicator in chat header
            const locationIndicator = document.getElementById('locationIndicator');
            if (locationIndicator) {
                locationIndicator.style.display = 'flex';
                locationIndicator.title = `Location: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`;
            }
            // Show success message
            showLocationStatus('Location enabled for better doctor suggestions', 'success');
        } else {
            console.log('⚠️ Location access denied or unavailable');
            showLocationStatus('Enable location for nearby doctor suggestions', 'info');
        }
    } catch (error) {
        console.error('Location error:', error);
    }
}

// Show location status message
function showLocationStatus(message, type) {
    // Create a small notification
    const notification = document.createElement('div');
    notification.className = `location-notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-map-marker-alt"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #2ecc71, #27ae60)' : 'linear-gradient(135deg, #667eea, #764ba2)'};
        color: white;
        padding: 12px 20px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 0.9rem;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add message to chat
function addMessage(content, isUser = false) {
    // Add to conversation history
    conversationHistory.push({
        content,
        isUser,
        timestamp: new Date().toISOString()
    });
    
    // Don't save to localStorage to avoid duplicate messages on reload
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'} animate__animated animate__fadeIn`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    // Convert markdown-like formatting to HTML
    const formattedContent = content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
        .replace(/`(.*?)`/g, '<code>$1</code>') // Code
        .replace(/\n/g, '<br>'); // Newlines
    
    messageContent.innerHTML = formattedContent;
    messageDiv.appendChild(messageContent);
    
    // Add timestamp
    const timestamp = document.createElement('div');
    timestamp.className = 'message-timestamp';
    timestamp.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    messageDiv.appendChild(timestamp);
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
    
    return messageDiv;
}

// Add bot message with typing indicator
async function addBotMessage(content) {
    // Show typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.appendChild(typingIndicator);
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
    
    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    // Remove typing indicator and add actual message
    messageDiv.remove();
    addMessage(content, false);
}

// Render conversation history
function renderConversation() {
    chatMessages.innerHTML = '';
    conversationHistory.forEach(msg => {
        addMessage(msg.content, msg.isUser);
    });
}

// Scroll to bottom of chat
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Toggle chat window
function toggleChat() {
    isChatOpen = !isChatOpen;
    if (isChatOpen) {
        chatContainer.classList.add('active');
        userInput.focus();
    } else {
        chatContainer.classList.remove('active');
    }
}

// Minimize chat
function minimizeChat() {
    chatBody.classList.toggle('minimized');
}

// Close chat
function closeChat() {
    chatContainer.classList.remove('active');
    isChatOpen = false;
}

// Send message to API
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, true);
    userInput.value = '';
    
    try {
        // Show loading indicator
        loadingIndicator.style.display = 'block';
        
        // Send to API
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                symptoms: message,
                history: conversationHistory.slice(-5) // Send last 5 messages for context
            })
        });
        
        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }
        
        const data = await response.json();
        
        // Add bot response to chat
        if (data.prediction) {
            let responseText = `Based on your symptoms, you might be experiencing: **${data.prediction}**\n\n`;
            
            if (data.confidence) {
                responseText += `Confidence: ${Math.round(data.confidence * 100)}%\n\n`;
            }
            
            if (data.recommendations) {
                responseText += '**Recommendations:**\n';
                data.recommendations.forEach((rec, index) => {
                    responseText += `${index + 1}. ${rec}\n`;
                });
            }
            
            await addBotMessage(responseText);
            
            // Show emergency alert if condition is serious
            if (data.is_emergency) {
                showEmergencyAlert();
            }
        } else {
            await addBotMessage("I'm not sure about that. Could you please provide more details about your symptoms?");
        }
    } catch (error) {
        console.error('Error:', error);
        await addBotMessage("I'm having trouble connecting to the server. Please try again later.");
    } finally {
        loadingIndicator.style.display = 'none';
    }
}

// Show emergency alert
function showEmergencyAlert() {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'emergency-alert';
    alertDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <div class="alert-content">
            <h4>Emergency Alert</h4>
            <p>Based on your symptoms, you should seek immediate medical attention.</p>
        </div>
        <button class="close-alert">&times;</button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto-remove after 10 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 10000);
    
    // Close button
    alertDiv.querySelector('.close-alert').addEventListener('click', () => {
        alertDiv.remove();
    });
}

// Navigation functions
function navigateTo(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update active nav links
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-page') === pageId);
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // If navigating to predict page, open chat
    if (pageId === 'predict') {
        // Small delay to ensure page is visible
        setTimeout(() => {
            openChat();
        }, 100);
    } else if (isChatOpen) {
        closeChat();
    }
}

function openChat() {
    chatContainer.classList.add('active');
    isChatOpen = true;
    userInput.focus();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize chat
    initChat();
    
    // Handle navigation links
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            navigateTo(pageId);
            
            // Close mobile menu if open
            document.body.classList.remove('mobile-menu-open');
        });
    });
    
    // Handle Check Symptoms buttons
    document.querySelectorAll('.btn-check-symptoms, .btn-primary').forEach(btn => {
        if (btn.href && btn.href.includes('#predict')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                navigateTo('predict');
            });
        }
    });
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            document.body.classList.toggle('mobile-menu-open');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        const isClickInsideNav = document.querySelector('.nav-links').contains(e.target);
        const isMobileMenuBtn = mobileMenuBtn.contains(e.target);
        
        if (!isClickInsideNav && !isMobileMenuBtn) {
            document.body.classList.remove('mobile-menu-open');
        }
    });
    
    // Handle initial page load
    const hash = window.location.hash.substring(1);
    if (hash) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }
    
    // Send message on button click
    if (sendButton) {
        sendButton.addEventListener('click', sendMessage);
    }
    
    // Send message on Enter key
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Minimize chat
    if (minimizeBtn) {
        minimizeBtn.addEventListener('click', minimizeChat);
    }
    
    // Close chat
    if (closeBtn) {
        closeBtn.addEventListener('click', closeChat);
    }
    
    // Close chat when clicking outside
    document.addEventListener('click', (e) => {
        if (isChatOpen && !chatContainer.contains(e.target) && 
            !e.target.closest('.btn-check-symptoms') && 
            !e.target.closest('.btn-primary[href*="#predict"]')) {
            closeChat();
        }
    });
});

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }
});

// Show loading indicator
function showLoading(show = true) {
    if (show) {
        loadingIndicator.classList.add('active');
    } else {
        loadingIndicator.classList.remove('active');
    }
}

// Format confidence to a percentage with color
function formatConfidence(confidence) {
    let color = '#4CAF50'; // Green for high confidence
    if (confidence < 60) {
        color = '#FFC107'; // Yellow for medium confidence
    }
    if (confidence < 30) {
        color = '#F44336'; // Red for low confidence
    }
    
    return `<span style="color: ${color};">${confidence}%</span>`;
}

// Display results in the UI
function displayResults(results) {
    resultsGrid.innerHTML = '';
    
    if (!results || results.length === 0) {
        resultsContainer.style.display = 'none';
        return;
    }
    
    results.forEach(result => {
        const resultCard = document.createElement('div');
        resultCard.className = 'result-card';
        
        resultCard.innerHTML = `
            <h3>
                ${result.disease}
                <span class="confidence-badge">${formatConfidence(result.confidence)}</span>
            </h3>
            <p><strong>Symptoms:</strong></p>
            <div class="symptoms">${result.symptoms}</div>
            <p><strong>Suggested First Aid:</strong></p>
            <div class="remedy">${result.remedy}</div>
            <div class="result-card-actions">
                <button class="btn-find-doctor" onclick="findDoctor('${result.disease}')">
                    <i class="fas fa-user-md"></i>
                    Find Doctors
                </button>
                <button class="btn-learn-more" onclick="learnMore('${result.disease}')">
                    <i class="fas fa-info-circle"></i>
                    Learn More
                </button>
            </div>
        `;
        
        resultsGrid.appendChild(resultCard);
    });
    
    resultsContainer.style.display = 'block';
    
    // Smooth scroll to results
    setTimeout(() => {
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Send message to backend and get response
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, true);
    userInput.value = '';
    
    // Show loading indicator
    showLoading(true);
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                symptoms: message,
                top_k: 3
            })
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        
        if (data.status === 'success') {
            if (data.best_score >= 0.3) {
                displayResults(data.results);
            } else {
                addMessage("I'm not entirely sure about this. Could you please provide more details about your symptoms? For example, instead of 'pain', you could say 'sharp pain in the lower right abdomen'.");
                resultsContainer.style.display = 'none';
            }
        } else {
            throw new Error(data.message || 'Something went wrong');
        }
    } catch (error) {
        console.error('Error:', error);
        addMessage("I'm sorry, I encountered an error while processing your request. Please try again later.");
        resultsContainer.style.display = 'none';
    } finally {
        showLoading(false);
    }
}

// Event Listeners
sendButton.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Initial welcome message
setTimeout(() => {
    addMessage("You can describe your symptoms in natural language. For example:\n\n• 'I have a headache and fever'\n• 'My stomach hurts and I feel nauseous'\n• 'I have a sharp pain in my lower back'");
}, 1000);

// Add animation to input on focus
userInput.addEventListener('focus', () => {
    userInput.parentElement.style.boxShadow = '0 0 0 3px rgba(74, 110, 224, 0.2)';
});

userInput.addEventListener('blur', () => {
    userInput.parentElement.style.boxShadow = 'none';
});

// Get user's current location
function getUserLocation() {
    return new Promise((resolve, reject) => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    resolve(userLocation);
                },
                (error) => {
                    console.log('Location access denied or unavailable:', error);
                    resolve(null);
                }
            );
        } else {
            console.log('Geolocation not supported');
            resolve(null);
        }
    });
}

// Find Doctor function with location
async function findDoctor(disease) {
    // Try to get user location if not already obtained
    if (!userLocation) {
        await getUserLocation();
    }
    
    // Encode the disease name for URL
    const searchQuery = encodeURIComponent(`${disease} doctors`);
    
    // If we have location, use it for more accurate results
    if (userLocation) {
        const mapsUrl = `https://www.google.com/maps/search/${searchQuery}/@${userLocation.lat},${userLocation.lng},13z`;
        window.open(mapsUrl, '_blank');
    } else {
        // Fallback to "near me" search
        window.open(`https://www.google.com/maps/search/${searchQuery}+near+me`, '_blank');
    }
}

// Learn More function
function learnMore(disease) {
    // Encode the disease name for URL
    const searchQuery = encodeURIComponent(`${disease} symptoms treatment`);
    
    // Open Google search in new tab
    window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank');
}
