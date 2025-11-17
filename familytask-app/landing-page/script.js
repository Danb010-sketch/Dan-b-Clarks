// ============================================
// FamilyTask Landing Page JavaScript
// ============================================

// Storage keys
const STORAGE_KEYS = {
    SAVED_EMAILS: 'familytask_saved_emails',
    REMEMBERED_USER: 'familytask_remembered_user',
    CURRENT_USER: 'familytask_current_user'
};

// Common subjects for children
const COMMON_SUBJECTS = [
    'Math', 'Reading', 'Science', 'History', 'Art', 'Music',
    'Physical Education', 'Foreign Language', 'Computer Science', 'Other'
];

// ============================================
// Utility Functions
// ============================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function getSavedEmails() {
    const saved = localStorage.getItem(STORAGE_KEYS.SAVED_EMAILS);
    return saved ? JSON.parse(saved) : [];
}

function saveEmail(email) {
    if (!validateEmail(email)) return;
    const emails = getSavedEmails();
    if (!emails.includes(email)) {
        emails.push(email);
        localStorage.setItem(STORAGE_KEYS.SAVED_EMAILS, JSON.stringify(emails));
    }
}

function getRememberedUser() {
    const saved = localStorage.getItem(STORAGE_KEYS.REMEMBERED_USER);
    return saved ? JSON.parse(saved) : null;
}

function saveRememberedUser(user) {
    localStorage.setItem(STORAGE_KEYS.REMEMBERED_USER, JSON.stringify(user));
}

function clearRememberedUser() {
    localStorage.removeItem(STORAGE_KEYS.REMEMBERED_USER);
}

function setCurrentUser(user) {
    if (user) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
}

function getCurrentUser() {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return saved ? JSON.parse(saved) : null;
}

// ============================================
// Modal Management
// ============================================

const signInModal = document.getElementById('signInModal');
const signUpModal = document.getElementById('signUpModal');
const signInBtn = document.getElementById('signInBtn');
const signUpBtn = document.getElementById('signUpBtn');
const closeModals = document.querySelectorAll('.close-modal');

function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Open modals
if (signInBtn) {
    signInBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(signInModal);
        loadSavedEmails();
        loadRememberedUser();
    });
}

if (signUpBtn) {
    signUpBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(signUpModal);
        resetSignUpForm();
    });
}

// Close modals
closeModals.forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        const modal = closeBtn.closest('.modal');
        closeModal(modal);
    });
});

// Close on outside click
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target);
    }
});

// Switch between sign in and sign up
const switchToSignUp = document.getElementById('switchToSignUp');
if (switchToSignUp) {
    switchToSignUp.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(signInModal);
        openModal(signUpModal);
        resetSignUpForm();
    });
}

// ============================================
// Sign In Functionality
// ============================================

function loadSavedEmails() {
    const savedEmails = getSavedEmails();
    const savedEmailsContainer = document.getElementById('savedEmails');
    
    if (savedEmailsContainer && savedEmails.length > 0) {
        savedEmailsContainer.innerHTML = savedEmails.map(email => 
            `<span class="saved-email" data-email="${email}">${email}</span>`
        ).join('');
        
        // Add click handlers
        savedEmailsContainer.querySelectorAll('.saved-email').forEach(el => {
            el.addEventListener('click', () => {
                document.getElementById('signInEmail').value = el.dataset.email;
            });
        });
    }
}

function loadRememberedUser() {
    const remembered = getRememberedUser();
    if (remembered) {
        document.getElementById('signInEmail').value = remembered.email || '';
        document.getElementById('rememberMe').checked = true;
    }
}

const signInForm = document.getElementById('signInForm');
if (signInForm) {
    signInForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('signInEmail').value;
        const password = document.getElementById('signInPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        // Validate
        if (!validateEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Simulate API call
        const loadingBtn = signInForm.querySelector('button[type="submit"]');
        const originalText = loadingBtn.innerHTML;
        loadingBtn.innerHTML = 'Signing in...';
        loadingBtn.disabled = true;
        
        // Simulate API delay
        setTimeout(() => {
            // Save email to saved emails
            saveEmail(email);
            
            // Save remembered user if checkbox is checked
            if (rememberMe) {
                saveRememberedUser({ email, password: '***' }); // Don't save actual password
            } else {
                clearRememberedUser();
            }
            
            // Set current user
            const user = {
                name: email.split('@')[0],
                email: email,
                role: 'parent'
            };
            setCurrentUser(user);
            
            // Close modal and show account page
            closeModal(signInModal);
            showAccountPage(user);
            
            loadingBtn.innerHTML = originalText;
            loadingBtn.disabled = false;
        }, 1000);
    });
}

// ============================================
// Sign Up Functionality
// ============================================

let currentStep = 1;
let signUpData = {};

function resetSignUpForm() {
    currentStep = 1;
    signUpData = {};
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    document.querySelector('.form-step[data-step="1"]').classList.add('active');
    document.getElementById('signUpForm').reset();
    document.getElementById('childrenDetails').innerHTML = '';
}

function showStep(stepNumber) {
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    const step = document.querySelector(`.form-step[data-step="${stepNumber}"]`);
    if (step) {
        step.classList.add('active');
        currentStep = stepNumber;
    }
}

// Step 1: Account Information
const nextStep1 = document.getElementById('nextStep1');
if (nextStep1) {
    nextStep1.addEventListener('click', () => {
        const name = document.getElementById('signUpName').value;
        const email = document.getElementById('signUpEmail').value;
        const password = document.getElementById('signUpPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;
        
        // Validation
        if (!name || !email || !password || !confirmPassword) {
            alert('Please fill in all fields');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        if (password.length < 8) {
            alert('Password must be at least 8 characters');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        if (!agreeTerms) {
            alert('Please agree to the Terms of Service and Privacy Policy');
            return;
        }
        
        signUpData = { name, email, password };
        showStep(2);
        generateChildrenForms();
    });
}

// Step 2: Family Information
function generateChildrenForms() {
    const childrenCount = parseInt(document.getElementById('childrenCount').value) || 1;
    const childrenDetails = document.getElementById('childrenDetails');
    
    childrenDetails.innerHTML = '';
    
    for (let i = 1; i <= childrenCount; i++) {
        const childForm = document.createElement('div');
        childForm.className = 'child-form';
        childForm.innerHTML = `
            <h4>Child ${i}</h4>
            <div class="form-group">
                <label>Child Name</label>
                <input type="text" name="childName_${i}" required placeholder="Child ${i} Name">
            </div>
            <div class="form-group">
                <label>Age</label>
                <input type="number" name="childAge_${i}" min="3" max="18" required placeholder="Age">
            </div>
            <div class="form-group">
                <label>Subjects</label>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; margin-top: 0.5rem;">
                    ${COMMON_SUBJECTS.map(subject => `
                        <label style="display: flex; align-items: center; gap: 0.5rem; font-weight: normal;">
                            <input type="checkbox" name="childSubjects_${i}" value="${subject}">
                            <span>${subject}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
        childrenDetails.appendChild(childForm);
    }
}

const childrenCountInput = document.getElementById('childrenCount');
if (childrenCountInput) {
    childrenCountInput.addEventListener('change', generateChildrenForms);
}

const backStep1 = document.getElementById('backStep1');
if (backStep1) {
    backStep1.addEventListener('click', () => showStep(1));
}

const nextStep2 = document.getElementById('nextStep2');
if (nextStep2) {
    nextStep2.addEventListener('click', () => {
        const role = document.getElementById('userRole').value;
        const childrenCount = parseInt(document.getElementById('childrenCount').value) || 1;
        
        if (!role) {
            alert('Please select your role');
            return;
        }
        
        // Collect children data
        const children = [];
        for (let i = 1; i <= childrenCount; i++) {
            const name = document.querySelector(`input[name="childName_${i}"]`)?.value;
            const age = document.querySelector(`input[name="childAge_${i}"]`)?.value;
            const subjectCheckboxes = document.querySelectorAll(`input[name="childSubjects_${i}"]:checked`);
            const subjects = Array.from(subjectCheckboxes).map(cb => cb.value);
            
            if (name && age) {
                children.push({ name, age, subjects });
            }
        }
        
        signUpData.role = role;
        signUpData.children = children;
        signUpData.childrenCount = childrenCount;
        
        // Show verification step
        document.getElementById('verificationEmail').textContent = signUpData.email;
        showStep(3);
        
        // Simulate sending verification email
        console.log('Verification email sent to:', signUpData.email);
    });
}

// Step 3: Email Verification
const backStep2 = document.getElementById('backStep2');
if (backStep2) {
    backStep2.addEventListener('click', () => showStep(2));
}

const resendCode = document.getElementById('resendCode');
if (resendCode) {
    resendCode.addEventListener('click', () => {
        alert('Verification code resent to ' + signUpData.email);
    });
}

const signUpForm = document.getElementById('signUpForm');
if (signUpForm) {
    signUpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const verificationCode = document.getElementById('verificationCode').value;
        
        // Simulate verification
        const loadingBtn = document.getElementById('verifyAndComplete');
        const originalText = loadingBtn.innerHTML;
        loadingBtn.innerHTML = 'Verifying...';
        loadingBtn.disabled = true;
        
        setTimeout(() => {
            // Save user
            const user = {
                name: signUpData.name,
                email: signUpData.email,
                role: signUpData.role,
                children: signUpData.children || [],
                verified: true
            };
            
            setCurrentUser(user);
            saveEmail(signUpData.email);
            
            // Close modal and show account page
            closeModal(signUpModal);
            showAccountPage(user);
            
            loadingBtn.innerHTML = originalText;
            loadingBtn.disabled = false;
        }, 1500);
    });
}

// ============================================
// Account Page
// ============================================

const accountPage = document.getElementById('accountPage');
const mainContent = document.querySelector('body > .container, body > section');

function showAccountPage(user) {
    // Hide main content
    document.querySelectorAll('section, footer').forEach(el => {
        el.style.display = 'none';
    });
    document.querySelector('.navbar').style.display = 'none';
    
    // Show account page
    accountPage.style.display = 'block';
    
    // Update user info
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('familyMembersCount').textContent = (user.children?.length || 0) + 1;
    document.getElementById('activeTasksCount').textContent = '0';
    document.getElementById('subscriptionPlan').textContent = 'Free';
    
    // Load family list
    if (user.children && user.children.length > 0) {
        const familyList = document.getElementById('familyList');
        familyList.innerHTML = user.children.map((child, index) => `
            <div class="stat-card" style="text-align: left; margin-bottom: 1rem;">
                <h3>${child.name}</h3>
                <p>Age: ${child.age}</p>
                <p>Subjects: ${child.subjects?.join(', ') || 'None'}</p>
            </div>
        `).join('');
    }
}

function hideAccountPage() {
    accountPage.style.display = 'none';
    document.querySelectorAll('section, footer').forEach(el => {
        el.style.display = '';
    });
    document.querySelector('.navbar').style.display = '';
}

// Account navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.dataset.section;
        
        // Update active nav
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Show corresponding section
        document.querySelectorAll('.account-section').forEach(sec => sec.classList.remove('active'));
        document.getElementById(section + 'Section').classList.add('active');
    });
});

// Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        setCurrentUser(null);
        hideAccountPage();
    });
}

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', () => {
    const currentUser = getCurrentUser();
    if (currentUser) {
        showAccountPage(currentUser);
    }
});

// ============================================
// Animated Showcase Video Functionality
// ============================================

const TOTAL_DURATION = 30; // 30 seconds
const SCENE_COUNT = 7;
const SCENE_DURATION = TOTAL_DURATION / SCENE_COUNT; // ~4.3 seconds per scene

let showcaseInterval = null;
let currentTime = 0;
let isPlaying = false;
let currentSceneIndex = 0;

const showcase = document.getElementById('animatedShowcase');
const scenes = document.querySelectorAll('.showcase-scene');
const playPauseBtn = document.getElementById('playPauseBtn');
const replayBtn = document.getElementById('replayBtn');
const progressFill = document.getElementById('progressFill');
const currentTimeDisplay = document.getElementById('currentTime');
const totalTimeDisplay = document.getElementById('totalTime');
const progressBar = document.getElementById('showcaseProgress');

// Initialize
if (showcase && scenes.length > 0) {
    totalTimeDisplay.textContent = formatTime(TOTAL_DURATION);
    updateScene(0);
    
    // Auto-play on load
    setTimeout(() => {
        startShowcase();
    }, 1000);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updateScene(index) {
    scenes.forEach((scene, i) => {
        scene.classList.toggle('active', i === index);
    });
    currentSceneIndex = index;
}

function updateProgress() {
    const progress = (currentTime / TOTAL_DURATION) * 100;
    progressFill.style.width = `${progress}%`;
    currentTimeDisplay.textContent = formatTime(currentTime);
    
    // Update scene based on progress
    const newSceneIndex = Math.min(
        Math.floor((currentTime / TOTAL_DURATION) * SCENE_COUNT),
        SCENE_COUNT - 1
    );
    
    if (newSceneIndex !== currentSceneIndex) {
        updateScene(newSceneIndex);
    }
}

function startShowcase() {
    if (isPlaying) return;
    
    isPlaying = true;
    playPauseBtn.querySelector('.play-icon').style.display = 'none';
    playPauseBtn.querySelector('.pause-icon').style.display = 'inline';
    
    showcaseInterval = setInterval(() => {
        currentTime += 0.1;
        updateProgress();
        
        if (currentTime >= TOTAL_DURATION) {
            stopShowcase();
        }
    }, 100);
}

function stopShowcase() {
    if (!isPlaying) return;
    
    isPlaying = false;
    clearInterval(showcaseInterval);
    playPauseBtn.querySelector('.play-icon').style.display = 'inline';
    playPauseBtn.querySelector('.pause-icon').style.display = 'none';
}

function togglePlayPause() {
    if (isPlaying) {
        stopShowcase();
    } else {
        if (currentTime >= TOTAL_DURATION) {
            // Replay from beginning
            currentTime = 0;
            updateScene(0);
        }
        startShowcase();
    }
}

function replay() {
    stopShowcase();
    currentTime = 0;
    updateScene(0);
    updateProgress();
    setTimeout(() => startShowcase(), 300);
}

// Play/Pause button
if (playPauseBtn) {
    playPauseBtn.addEventListener('click', togglePlayPause);
}

// Replay button
if (replayBtn) {
    replayBtn.addEventListener('click', replay);
}

// Progress bar click to seek
if (progressBar) {
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percentage = clickX / rect.width;
        currentTime = percentage * TOTAL_DURATION;
        updateProgress();
        updateScene(Math.floor((currentTime / TOTAL_DURATION) * SCENE_COUNT));
    });
}

// Pause on hover (optional)
if (showcase) {
    showcase.addEventListener('mouseenter', () => {
        if (isPlaying) {
            // Optional: pause on hover
            // stopShowcase();
        }
    });
}

// ============================================
// Enhanced Animations
// ============================================

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate-on-scroll');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, observerOptions);

// Animate elements on scroll
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.feature-card, .pricing-card, .testimonial-card, .step, .payment-card'
    );
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add floating animation to hero phone mockup
    const phoneMockup = document.querySelector('.phone-mockup');
    if (phoneMockup) {
        phoneMockup.style.animation = 'float 3s ease-in-out infinite';
    }
});

// ============================================
// Mobile Menu
// ============================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// ============================================
// Smooth Scrolling
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#contact') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// Navbar Scroll Effect
// ============================================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// Dynamic Pricing Calculation
// ============================================

const pricingDuration = document.getElementById('pricingDuration');
const discountRates = {
    1: 0,      // Monthly - no discount
    3: 0.10,   // 3 months - 10% discount
    6: 0.20,   // 6 months - 20% discount
    12: 0.30,  // 12 months - 30% discount
    120: 0.50  // 10 years - 50% discount
};

function calculatePricing() {
    if (!pricingDuration) return;
    
    const duration = parseInt(pricingDuration.value);
    const discount = discountRates[duration] || 0;
    
    document.querySelectorAll('.pricing-card').forEach(card => {
        const monthlyPrice = parseFloat(card.dataset.monthly);
        const plan = card.dataset.plan;
        
        // Calculate discounted monthly price
        const discountedMonthly = monthlyPrice * (1 - discount);
        
        // Calculate total price
        const totalPrice = discountedMonthly * duration;
        
        // Update price display
        const priceAmount = card.querySelector('.price-amount');
        const priceTotal = card.querySelector('.price-total');
        
        if (priceAmount) {
            priceAmount.textContent = `$${discountedMonthly.toFixed(2)}`;
        }
        
        if (priceTotal) {
            const savings = discount > 0 ? ` (Save ${(discount * 100).toFixed(0)}%)` : '';
            priceTotal.textContent = `Total: $${totalPrice.toFixed(2)}${savings}`;
        }
    });
}

if (pricingDuration) {
    pricingDuration.addEventListener('change', calculatePricing);
    // Calculate initial pricing
    calculatePricing();
}

// Plan selection buttons
document.querySelectorAll('.select-plan-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const plan = btn.dataset.plan;
        const duration = parseInt(pricingDuration.value);
        
        // Open sign up modal with selected plan
        openModal(signUpModal);
        resetSignUpForm();
        
        // Store selected plan info (can be used in signup)
        console.log(`Selected plan: ${plan}, Duration: ${duration} months`);
    });
});

// ============================================
// Feature Popup Functionality
// ============================================

const featurePopup = document.getElementById('featurePopup');
const popupIcon = document.getElementById('popupIcon');
const popupTitle = document.getElementById('popupTitle');
const popupContent = document.getElementById('popupContent');
const closeFeaturePopup = document.querySelector('.close-feature-popup');

const featureDetails = {
    gamified: {
        icon: '🎮',
        title: 'Gamified Tasks',
        content: `
            <p>Transform everyday chores into exciting quests that kids actually want to complete!</p>
            <ul>
                <li>XP (Experience Points) system rewards task completion</li>
                <li>Unlock badges and achievements for milestones</li>
                <li>Level up system keeps kids motivated</li>
                <li>Streak tracking encourages consistency</li>
                <li>Customizable rewards based on family preferences</li>
                <li>Visual progress bars show advancement</li>
            </ul>
            <p>Watch your children's enthusiasm grow as they earn points and unlock new achievements!</p>
        `
    },
    routines: {
        icon: '📅',
        title: 'Daily Routines',
        content: `
            <p>Build consistent habits with customizable routines for different times of day.</p>
            <ul>
                <li>Morning routines to start the day right</li>
                <li>Afternoon routines for homework and activities</li>
                <li>Evening routines for winding down</li>
                <li>Customizable task lists for each routine</li>
                <li>Automatic reminders at scheduled times</li>
                <li>Track completion rates over time</li>
            </ul>
            <p>Create structure and consistency that works for your unique family schedule.</p>
        `
    },
    screentime: {
        icon: '⏱️',
        title: 'Screen Time Control',
        content: `
            <p>Reduce device usage with engaging challenges and screen-free activities.</p>
            <ul>
                <li>Screen-free challenges with XP rewards</li>
                <li>Track daily screen time limits</li>
                <li>Alternative activity suggestions</li>
                <li>Family challenges to reduce device usage together</li>
                <li>Progress tracking and reports</li>
                <li>Customizable screen time goals</li>
            </ul>
            <p>Help your family find balance between technology and real-world activities.</p>
        `
    },
    engagement: {
        icon: '👨‍👩‍👧‍👦',
        title: 'Family Engagement',
        content: `
            <p>Strengthen family bonds with shared goals, challenges, and celebration moments.</p>
            <ul>
                <li>Family leaderboard for friendly competition</li>
                <li>Shared family challenges and goals</li>
                <li>Celebration moments for achievements</li>
                <li>Family chat and messaging features</li>
                <li>Weekly family activity suggestions</li>
                <li>Progress sharing and encouragement</li>
            </ul>
            <p>Bring your family together through shared accomplishments and fun activities.</p>
        `
    },
    tracking: {
        icon: '📊',
        title: 'Progress Tracking',
        content: `
            <p>Visualize achievements with detailed analytics and progress reports.</p>
            <ul>
                <li>Comprehensive task completion statistics</li>
                <li>Weekly and monthly progress reports</li>
                <li>Individual and family analytics</li>
                <li>Trend analysis and improvement tracking</li>
                <li>Exportable reports for parents</li>
                <li>Visual charts and graphs</li>
            </ul>
            <p>See how your family's habits improve over time with detailed insights.</p>
        `
    },
    reminders: {
        icon: '🔔',
        title: 'Smart Reminders',
        content: `
            <p>Never miss a task with intelligent notifications and calendar integration.</p>
            <ul>
                <li>Customizable reminder schedules</li>
                <li>Push notifications for upcoming tasks</li>
                <li>Calendar integration (Google, Apple)</li>
                <li>Email reminders for parents</li>
                <li>Smart timing based on routines</li>
                <li>Flexible notification preferences</li>
            </ul>
            <p>Stay on top of tasks and routines with intelligent reminders that work for your family.</p>
        `
    }
};

function showFeaturePopup(featureKey) {
    const feature = featureDetails[featureKey];
    if (!feature) return;
    
    popupIcon.textContent = feature.icon;
    popupTitle.textContent = feature.title;
    popupContent.innerHTML = feature.content;
    
    featurePopup.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeFeaturePopupFunc() {
    featurePopup.classList.remove('active');
    document.body.style.overflow = '';
}

// Feature card clicks
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('click', () => {
        const featureKey = card.dataset.feature;
        if (featureKey) {
            showFeaturePopup(featureKey);
        }
    });
});

// Close popup
if (closeFeaturePopup) {
    closeFeaturePopup.addEventListener('click', closeFeaturePopupFunc);
}

// Close on outside click
if (featurePopup) {
    featurePopup.addEventListener('click', (e) => {
        if (e.target === featurePopup) {
            closeFeaturePopupFunc();
        }
    });
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && featurePopup.classList.contains('active')) {
        closeFeaturePopupFunc();
    }
});

// ============================================
// Console Welcome
// ============================================

console.log('%c🎯 FamilyTask', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cWelcome to FamilyTask! Building stronger families, one task at a time.', 'color: #6b7280;');
