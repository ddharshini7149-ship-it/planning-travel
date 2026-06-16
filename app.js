/**
 * TravelMate AI Core Application Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. LIGHT/DARK THEME TOGGLE
    const themeToggleBtn = document.querySelector('[data-icon="dark_mode"]') || document.querySelector('button[class*="dark_mode"]');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
        updateThemeIcon(true);
    } else {
        document.documentElement.classList.remove('dark');
        updateThemeIcon(false);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcon(isDark);
        });
    }

    function updateThemeIcon(isDark) {
        if (!themeToggleBtn) return;
        themeToggleBtn.innerText = isDark ? 'light_mode' : 'dark_mode';
        themeToggleBtn.setAttribute('data-icon', isDark ? 'light_mode' : 'dark_mode');
    }

    // 2. SCROLL EVENTS & SCROLL-SPY NAVIGATION
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('header nav a[href^="#"]');
    const sections = document.querySelectorAll('main > section, header, footer, [id]');

    window.addEventListener('scroll', () => {
        // Sticky header styling
        if (window.scrollY > 40) {
            header.classList.add('py-2', 'shadow-md', 'bg-white/80', 'dark:bg-neutral-950/80');
            header.classList.remove('py-4', 'shadow-sm', 'bg-glass-fill', 'dark:bg-surface-dim/70');
        } else {
            header.classList.add('py-4', 'shadow-sm', 'bg-glass-fill', 'dark:bg-surface-dim/70');
            header.classList.remove('py-2', 'shadow-md', 'bg-white/80', 'dark:bg-neutral-950/80');
        }

        // Scroll Spy active navigation highlight
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 120; // offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (id && scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = id;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'pb-1', 'active-nav');
            link.classList.add('text-on-surface-variant');
            
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'pb-1', 'active-nav');
                link.classList.remove('text-on-surface-variant');
            }
        });
    });

    // 3. TRENDING DESTINATIONS CAROUSEL SLIDER
    const carousel = document.querySelector('#destinations .flex.gap-gutter');
    const prevBtn = document.querySelector('#destinations button.prev-btn') || document.querySelector('#destinations button[class*="chevron_left"]');
    const nextBtn = document.querySelector('#destinations button.next-btn') || document.querySelector('#destinations button[class*="chevron_right"]');

    if (carousel && prevBtn && nextBtn) {
        const scrollAmount = 390; // Approx card width + gap

        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Touch/Mouse Drag Scroll functionality
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.classList.add('active');
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.classList.remove('active');
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.classList.remove('active');
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 1.5; // scroll-speed
            carousel.scrollLeft = scrollLeft - walk;
        });
    }

    // 4. INTERACTIVE GLOBAL ADVENTURE MAP PINS
    const mapSection = document.querySelector('section:has([data-location="World"])') || document.getElementById('map-section');
    const mapContainer = document.querySelector('.relative.w-full.aspect-\\[21\\/9\\]');

    if (mapContainer) {
        // Clear old absolute pings
        const oldPings = mapContainer.querySelectorAll('.animate-ping');
        oldPings.forEach(p => p.remove());

        // Custom coordinates and details for Map Pins
        const mapPins = [
            { id: 'paris', name: 'Paris, France', x: '49%', y: '33%', status: '7,482 active', weather: '21°C' },
            { id: 'tokyo', name: 'Tokyo, Japan', x: '82%', y: '40%', status: '5,302 active', weather: '24°C' },
            { id: 'bali', name: 'Bali, Indonesia', x: '78%', y: '68%', status: '9,892 active', weather: '27°C' },
            { id: 'zermatt', name: 'Zermatt, Switzerland', x: '49.5%', y: '36%', status: '4,102 active', weather: '14°C' },
            { id: 'maldives', name: 'Malé, Maldives', x: '68%', y: '58%', status: '3,892 active', weather: '28°C' },
            { id: 'nyc', name: 'New York, USA', x: '25%', y: '38%', status: '6,491 active', weather: '19°C' }
        ];

        // Inject pins with pulse waves
        mapPins.forEach(pin => {
            const pinEl = document.createElement('div');
            pinEl.className = 'absolute cursor-pointer group z-20';
            pinEl.style.left = pin.x;
            pinEl.style.top = pin.y;
            pinEl.style.transform = 'translate(-50%, -50%)';

            pinEl.innerHTML = `
                <!-- Pulse Rings -->
                <div class="pulse-ring bg-primary opacity-75"></div>
                <!-- Pin dot -->
                <div class="w-3.5 h-3.5 bg-primary rounded-full border-2 border-white dark:border-neutral-900 shadow-md relative z-30 transition-transform group-hover:scale-125"></div>
                
                <!-- Hover popup card -->
                <div class="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 bg-glass-fill dark:bg-neutral-950/95 backdrop-blur-md p-3.5 rounded-xl border border-glass-border shadow-xl opacity-0 scale-90 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 z-40">
                    <h5 class="font-bold text-on-surface text-label-sm">${pin.name}</h5>
                    <div class="flex justify-between items-center mt-2 text-[10px] text-on-surface-variant font-semibold">
                        <span class="flex items-center gap-1"><span class="w-1.5 h-1.5 bg-teal-accent rounded-full animate-pulse"></span> ${pin.status}</span>
                        <span class="flex items-center gap-0.5"><span class="material-symbols-outlined text-[10px]" data-icon="cloud">cloud</span> ${pin.weather}</span>
                    </div>
                </div>
            `;

            // Click listener to update stats board
            pinEl.addEventListener('click', () => {
                const liveCount = document.querySelector('.bottom-8.left-1/2 .text-teal-accent');
                const routeCount = document.querySelector('.bottom-8.left-1/2 .text-headline-md.font-bold:not(.text-teal-accent)');
                
                if (liveCount && routeCount) {
                    // Temporarily fade out and count up
                    liveCount.classList.add('scale-95', 'opacity-50');
                    setTimeout(() => {
                        liveCount.innerText = parseInt(pin.status.replace(/,/g, '')).toLocaleString();
                        liveCount.classList.remove('scale-95', 'opacity-50');
                    }, 250);
                }
            });

            mapContainer.appendChild(pinEl);
        });
    }

    // 5. UNIFIED MODALS SYSTEM (LOGINS, PACKAGES, CONTACT SUCCESS)
    // Create Modal Element in DOM
    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'tm-modal';
    modalOverlay.className = 'fixed inset-0 bg-neutral-950/40 dark:bg-neutral-950/60 backdrop-blur-md z-[9999] flex items-center justify-center p-4 opacity-0 pointer-events-none transition-opacity duration-300';
    modalOverlay.innerHTML = `
        <div id="modal-card" class="bg-glass-fill dark:bg-neutral-900/95 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-glass-border shadow-2xl w-full max-w-md animate-fade-in relative">
            <button id="modal-close-btn" class="material-symbols-outlined absolute top-6 right-6 text-on-surface-variant hover:bg-glass-fill/80 p-2 rounded-full transition-all" data-icon="close">close</button>
            <div id="modal-content" class="space-y-6"></div>
        </div>
    `;
    document.body.appendChild(modalOverlay);

    const closeBtn = document.getElementById('modal-close-btn');

    function openModal(contentHtml) {
        const contentContainer = document.getElementById('modal-content');
        contentContainer.innerHTML = contentHtml;
        modalOverlay.classList.remove('pointer-events-none', 'opacity-0');
        modalOverlay.classList.add('opacity-100');
    }

    function closeModal() {
        modalOverlay.classList.add('opacity-0', 'pointer-events-none');
        modalOverlay.classList.remove('opacity-100');
    }

    // Expose modal helpers globally so they can be triggered from other JS scripts
    window.openModal = openModal;
    window.closeModal = closeModal;

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Authentication & Profile Modal Management
    function updateHeaderAuthUI(user) {
        const loginBtn = document.getElementById('nav-login-btn') || document.querySelector('button[class*="Login"]');
        const signupBtn = document.getElementById('nav-signup-btn');
        if (!loginBtn) return;
        
        if (user) {
            loginBtn.innerText = 'My Profile';
            loginBtn.classList.remove('text-on-surface-variant', 'dark:text-gray-300');
            loginBtn.classList.add('text-primary', 'dark:text-primary-fixed-dim', 'font-bold');
            if (signupBtn) signupBtn.classList.add('hidden');
        } else {
            loginBtn.innerText = 'Login';
            loginBtn.classList.remove('text-primary', 'dark:text-primary-fixed-dim');
            loginBtn.classList.add('text-on-surface-variant', 'dark:text-gray-300');
            if (signupBtn) signupBtn.classList.remove('hidden');
        }
    }
    window.updateHeaderAuthUI = updateHeaderAuthUI;

    // Run Auth UI check immediately and observe auth changes
    if (typeof auth !== 'undefined') {
        auth.onAuthStateChanged((user) => {
            updateHeaderAuthUI(user);
        });
    }

    function openLoginModal(redirectAction = null) {
        openModal(`
            <div class="text-center space-y-2">
                <h3 class="text-headline-md font-bold text-on-surface">Welcome Back</h3>
                <p class="text-body-md text-on-surface-variant">Access your personalized AI itineraries.</p>
            </div>
            <div id="login-error" class="hidden alert-box error text-center my-3"></div>
            <form class="space-y-4 pt-2" id="login-form">
                <div class="space-y-1">
                    <label class="text-label-sm font-semibold text-on-surface-variant block">Email Address</label>
                    <input type="email" id="login-email" placeholder="name@domain.com" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                </div>
                <div class="space-y-1">
                    <label class="text-label-sm font-semibold text-on-surface-variant block">Password</label>
                    <input type="password" id="login-password" placeholder="••••••••" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                </div>
                <button type="submit" id="login-submit-btn" class="w-full primary-gradient text-white py-3.5 rounded-xl font-bold hover-glow transition-all flex items-center justify-center gap-2">Sign In</button>
            </form>
            <p class="text-center text-label-sm text-on-surface-variant">Don't have an account? <span id="switch-to-signup" class="text-primary dark:text-primary-fixed-dim font-bold cursor-pointer hover:underline">Sign up</span></p>
        `);

        // Switch to signup handler
        const switchToSignup = document.getElementById('switch-to-signup');
        if (switchToSignup) {
            switchToSignup.addEventListener('click', () => {
                openSignupModal(redirectAction);
            });
        }

        const loginForm = document.getElementById('login-form');
        const loginError = document.getElementById('login-error');
        const submitBtn = document.getElementById('login-submit-btn');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value.trim();
                const password = document.getElementById('login-password').value;

                if (!email || !password) {
                    loginError.innerText = "Please fill in all fields.";
                    loginError.classList.remove('hidden');
                    return;
                }

                // Show loading spinner
                submitBtn.disabled = true;
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = `<span class="spinner"></span> Signing In...`;
                loginError.classList.add('hidden');

                auth.signInWithEmailAndPassword(email, password)
                    .then((userCredential) => {
                        // Open dynamic login success view
                        openModal(`
                            <div class="text-center py-6 space-y-4">
                                <div class="w-16 h-16 bg-teal-accent/15 text-teal-accent rounded-full flex items-center justify-center mx-auto animate-bounce">
                                    <span class="material-symbols-outlined text-4xl" data-icon="check_circle">check_circle</span>
                                </div>
                                <div class="space-y-2">
                                    <h3 class="text-headline-md font-bold text-on-surface">Signed In Successfully!</h3>
                                    <p class="text-body-md text-on-surface-variant">Welcome back to TravelMate AI. Your profile is ready.</p>
                                </div>
                                <button id="login-success-btn" class="primary-gradient text-white px-8 py-3 rounded-xl font-bold hover-glow transition-all">Continue</button>
                            </div>
                        `);

                        const successBtn = document.getElementById('login-success-btn');
                        if (successBtn) {
                            successBtn.addEventListener('click', () => {
                                closeModal();
                                if (typeof redirectAction === 'function') {
                                    redirectAction();
                                }
                            });
                        }
                    })
                    .catch((error) => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                        console.error("Login Error:", error);
                        
                        let errorMessage = "An error occurred. Please try again.";
                        if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
                            errorMessage = "Invalid email or password.";
                        } else if (error.code === 'auth/invalid-email') {
                            errorMessage = "Please enter a valid email address.";
                        } else if (error.code === 'auth/user-disabled') {
                            errorMessage = "This user account has been disabled.";
                        }
                        
                        loginError.innerText = errorMessage;
                        loginError.classList.remove('hidden');
                    });
            });
        }
    }
    window.openLoginModal = openLoginModal;

    function openSignupModal(redirectAction = null) {
        openModal(`
            <div class="text-center space-y-2">
                <h3 class="text-headline-md font-bold text-on-surface">Create an Account</h3>
                <p class="text-body-md text-on-surface-variant">Join TravelMate AI to save and optimize your trips.</p>
            </div>
            <div id="signup-error" class="hidden alert-box error text-center my-3"></div>
            <form class="space-y-4 pt-2" id="signup-form">
                <div class="space-y-1">
                    <label class="text-label-sm font-semibold text-on-surface-variant block">Full Name</label>
                    <input type="text" id="signup-name" placeholder="John Doe" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                </div>
                <div class="space-y-1">
                    <label class="text-label-sm font-semibold text-on-surface-variant block">Email Address</label>
                    <input type="email" id="signup-email" placeholder="name@domain.com" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                </div>
                <div class="space-y-1">
                    <label class="text-label-sm font-semibold text-on-surface-variant block">Password</label>
                    <input type="password" id="signup-password" placeholder="•••••••• (Min 6 chars)" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                </div>
                <div class="space-y-1">
                    <label class="text-label-sm font-semibold text-on-surface-variant block">Confirm Password</label>
                    <input type="password" id="signup-confirm-password" placeholder="••••••••" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                </div>
                <button type="submit" id="signup-submit-btn" class="w-full primary-gradient text-white py-3.5 rounded-xl font-bold hover-glow transition-all flex items-center justify-center gap-2">Sign Up</button>
            </form>
            <p class="text-center text-label-sm text-on-surface-variant">Already have an account? <span id="switch-to-login" class="text-primary dark:text-primary-fixed-dim font-bold cursor-pointer hover:underline">Login</span></p>
        `);

        // Switch to login handler
        const switchToLogin = document.getElementById('switch-to-login');
        if (switchToLogin) {
            switchToLogin.addEventListener('click', () => {
                openLoginModal(redirectAction);
            });
        }

        const signupForm = document.getElementById('signup-form');
        const signupError = document.getElementById('signup-error');
        const submitBtn = document.getElementById('signup-submit-btn');

        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('signup-name').value.trim();
                const email = document.getElementById('signup-email').value.trim();
                const password = document.getElementById('signup-password').value;
                const confirmPassword = document.getElementById('signup-confirm-password').value;

                if (!name || !email || !password || !confirmPassword) {
                    signupError.innerText = "Please fill in all fields.";
                    signupError.classList.remove('hidden');
                    return;
                }

                if (password.length < 6) {
                    signupError.innerText = "Password must be at least 6 characters long.";
                    signupError.classList.remove('hidden');
                    return;
                }

                if (password !== confirmPassword) {
                    signupError.innerText = "Passwords do not match.";
                    signupError.classList.remove('hidden');
                    return;
                }

                // Show loading spinner
                submitBtn.disabled = true;
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = `<span class="spinner"></span> Signing Up...`;
                signupError.classList.add('hidden');

                auth.createUserWithEmailAndPassword(email, password)
                    .then((userCredential) => {
                        const user = userCredential.user;
                        return user.updateProfile({
                            displayName: name
                        }).then(() => {
                            // Open success view
                            openModal(`
                                <div class="text-center py-6 space-y-4">
                                    <div class="w-16 h-16 bg-teal-accent/15 text-teal-accent rounded-full flex items-center justify-center mx-auto animate-bounce">
                                        <span class="material-symbols-outlined text-4xl" data-icon="check_circle">check_circle</span>
                                    </div>
                                    <div class="space-y-2">
                                        <h3 class="text-headline-md font-bold text-on-surface">Registered Successfully!</h3>
                                        <p class="text-body-md text-on-surface-variant">Welcome to TravelMate AI, ${name}. Your account is ready.</p>
                                    </div>
                                    <button id="signup-success-btn" class="primary-gradient text-white px-8 py-3 rounded-xl font-bold hover-glow transition-all">Continue</button>
                                </div>
                            `);

                            const successBtn = document.getElementById('signup-success-btn');
                            if (successBtn) {
                                successBtn.addEventListener('click', () => {
                                    closeModal();
                                    if (typeof redirectAction === 'function') {
                                        redirectAction();
                                    }
                                });
                            }
                        });
                    })
                    .catch((error) => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                        console.error("Signup Error:", error);

                        let errorMessage = "An error occurred. Please try again.";
                        if (error.code === 'auth/email-already-in-use') {
                            errorMessage = "This email address is already registered.";
                        } else if (error.code === 'auth/invalid-email') {
                            errorMessage = "Please enter a valid email address.";
                        } else if (error.code === 'auth/weak-password') {
                            errorMessage = "The password is too weak. Must be at least 6 characters.";
                        }

                        signupError.innerText = errorMessage;
                        signupError.classList.remove('hidden');
                    });
            });
        }
    }
    window.openSignupModal = openSignupModal;

    function openProfileModal() {
        const user = auth.currentUser;
        if (!user) {
            openLoginModal();
            return;
        }

        const email = user.email || 'explorer@travelmate.ai';
        const name = user.displayName || 'Traveler';

        // Saved list layout with asynchronous Firestore sync
        let savedListHtml = `
            <div id="itineraries-loading" class="text-center py-8">
                <span class="spinner border-primary border-t-transparent w-8 h-8"></span>
                <p class="text-label-sm text-on-surface-variant mt-2">Loading saved itineraries...</p>
            </div>
            <div id="itineraries-list" class="space-y-2 max-h-[250px] overflow-y-auto pr-1 hidden"></div>
        `;

        openModal(`
            <div class="space-y-6">
                <div class="text-center space-y-2 border-b border-glass-border pb-4">
                    <div class="w-16 h-16 bg-primary/10 text-primary dark:text-primary-fixed-dim rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                        ${name.charAt(0).toUpperCase()}
                    </div>
                    <h3 class="text-headline-md font-bold text-on-surface">My Travel Profile</h3>
                    <p class="text-body-md font-bold text-on-surface">${name}</p>
                    <p class="text-label-sm text-on-surface-variant">${email}</p>
                    <button id="logout-btn" class="text-label-sm text-error font-bold hover:underline">Sign Out</button>
                </div>
                <div class="space-y-4">
                    <h4 class="font-bold text-on-surface text-body-lg flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary" data-icon="bookmarks">bookmarks</span> Saved Itineraries
                    </h4>
                    ${savedListHtml}
                </div>
            </div>
        `);

        // Logout handler
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                auth.signOut().then(() => {
                    closeModal();
                });
            });
        }

        // Fetch itineraries from Firestore
        const loadingEl = document.getElementById('itimeraries-loading') || document.getElementById('itineraries-loading');
        const listEl = document.getElementById('itineraries-list');

        function renderLocalItineraries() {
            const saved = JSON.parse(localStorage.getItem('tm_saved_itineraries') || '[]');
            let html = '';
            if (saved.length === 0) {
                html = `
                    <div class="text-center py-8 text-on-surface-variant">
                        <span class="material-symbols-outlined text-4xl opacity-40 block mb-2" data-icon="bookmark_border">bookmark_border</span>
                        <p class="text-body-md">No saved itineraries yet.</p>
                        <p class="text-label-sm opacity-70">Generate and save a trip in the Planner!</p>
                    </div>
                `;
            } else {
                saved.forEach((item, index) => {
                    html += `
                        <div class="flex justify-between items-center p-4 bg-white/40 dark:bg-neutral-800/40 border border-glass-border rounded-2xl shadow-sm hover:bg-white/60 dark:hover:bg-neutral-850 transition-all gap-4">
                            <div class="flex-1 min-w-0">
                                <h4 class="font-bold text-on-surface text-body-md truncate">${item.title}</h4>
                                <p class="text-label-sm text-on-surface-variant truncate">${item.tagline}</p>
                            </div>
                            <div class="flex gap-2 shrink-0">
                                <button class="load-trip-btn bg-primary/10 text-primary dark:text-primary-fixed-dim p-2 rounded-xl hover:bg-primary/20 transition-all flex items-center justify-center" data-index="${index}" title="Load Itinerary">
                                    <span class="material-symbols-outlined text-lg" data-icon="open_in_new">open_in_new</span>
                                </button>
                                <button class="delete-trip-btn bg-error/10 text-error p-2 rounded-xl hover:bg-error/20 transition-all flex items-center justify-center" data-index="${index}" title="Delete Itinerary">
                                    <span class="material-symbols-outlined text-lg" data-icon="delete">delete</span>
                                </button>
                            </div>
                        </div>
                    `;
                });
            }

            if (loadingEl) loadingEl.classList.add('hidden');
            if (listEl) {
                listEl.innerHTML = html;
                listEl.classList.remove('hidden');

                // Load trip handlers
                const loadBtns = listEl.querySelectorAll('.load-trip-btn');
                loadBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const index = parseInt(btn.getAttribute('data-index'));
                        const trip = saved[index];
                        if (trip && typeof window.loadItineraryIntoPreview === 'function') {
                            window.loadItineraryIntoPreview(trip);
                            closeModal();
                            const plannerSection = document.getElementById('planner');
                            if (plannerSection) {
                                plannerSection.scrollIntoView({ behavior: 'smooth' });
                            }
                        }
                    });
                });

                // Delete trip handlers
                const deleteBtns = listEl.querySelectorAll('.delete-trip-btn');
                deleteBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const index = parseInt(btn.getAttribute('data-index'));
                        saved.splice(index, 1);
                        localStorage.setItem('tm_saved_itineraries', JSON.stringify(saved));
                        renderLocalItineraries();
                    });
                });
            }
        }

        if (typeof db !== 'undefined') {
            // Create a timeout promise to prevent hanging on network/config issues
            const timeoutPromise = new Promise((_, reject) => {
                setTimeout(() => reject(new Error("Timeout")), 4000);
            });

            const firestorePromise = db.collection('users').doc(user.uid).collection('itineraries').orderBy('savedAt', 'desc').get();

            Promise.race([firestorePromise, timeoutPromise])
                .then((querySnapshot) => {
                    let html = '';
                    const saved = [];

                    querySnapshot.forEach((doc) => {
                        const data = doc.data();
                        saved.push({ id: doc.id, ...data });
                    });

                    if (saved.length === 0) {
                        html = `
                            <div class="text-center py-8 text-on-surface-variant">
                                <span class="material-symbols-outlined text-4xl opacity-40 block mb-2" data-icon="bookmark_border">bookmark_border</span>
                                <p class="text-body-md">No saved itineraries yet.</p>
                                <p class="text-label-sm opacity-70">Generate and save a trip in the Planner!</p>
                            </div>
                        `;
                    } else {
                        saved.forEach((item, index) => {
                            html += `
                                <div class="flex justify-between items-center p-4 bg-white/40 dark:bg-neutral-800/40 border border-glass-border rounded-2xl shadow-sm hover:bg-white/60 dark:hover:bg-neutral-850 transition-all gap-4">
                                    <div class="flex-1 min-w-0">
                                        <h4 class="font-bold text-on-surface text-body-md truncate">${item.title}</h4>
                                        <p class="text-label-sm text-on-surface-variant truncate">${item.tagline}</p>
                                    </div>
                                    <div class="flex gap-2 shrink-0">
                                        <button class="load-trip-btn bg-primary/10 text-primary dark:text-primary-fixed-dim p-2 rounded-xl hover:bg-primary/20 transition-all flex items-center justify-center" data-index="${index}" title="Load Itinerary">
                                            <span class="material-symbols-outlined text-lg" data-icon="open_in_new">open_in_new</span>
                                        </button>
                                        <button class="delete-trip-btn bg-error/10 text-error p-2 rounded-xl hover:bg-error/20 transition-all flex items-center justify-center" data-doc-id="${item.id}" title="Delete Itinerary">
                                            <span class="material-symbols-outlined text-lg" data-icon="delete">delete</span>
                                        </button>
                                    </div>
                                </div>
                            `;
                        });
                    }

                    if (loadingEl) loadingEl.classList.add('hidden');
                    if (listEl) {
                        listEl.innerHTML = html;
                        listEl.classList.remove('hidden');

                        // Load trip handlers
                        const loadBtns = listEl.querySelectorAll('.load-trip-btn');
                        loadBtns.forEach(btn => {
                            btn.addEventListener('click', () => {
                                const index = parseInt(btn.getAttribute('data-index'));
                                const trip = saved[index];
                                if (trip && typeof window.loadItineraryIntoPreview === 'function') {
                                    window.loadItineraryIntoPreview(trip);
                                    closeModal();
                                    const plannerSection = document.getElementById('planner');
                                    if (plannerSection) {
                                        plannerSection.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }
                            });
                        });

                        // Delete trip handlers
                        const deleteBtns = listEl.querySelectorAll('.delete-trip-btn');
                        deleteBtns.forEach(btn => {
                            btn.addEventListener('click', () => {
                                const docId = btn.getAttribute('data-doc-id');
                                btn.disabled = true;
                                btn.innerHTML = `<span class="spinner border-error border-t-transparent w-4 h-4"></span>`;

                                db.collection('users').doc(user.uid).collection('itineraries').doc(docId).delete()
                                    .then(() => {
                                        openProfileModal();
                                    })
                                    .catch(err => {
                                        console.error("Error deleting itinerary:", err);
                                        btn.disabled = false;
                                        btn.innerHTML = `<span class="material-symbols-outlined text-lg" data-icon="delete">delete</span>`;
                                    });
                            });
                        });
                    }
                })
                .catch((err) => {
                    console.warn("Firestore itineraries fetch failed, falling back to local storage:", err);
                    renderLocalItineraries();
                });
        } else {
            renderLocalItineraries();
        }
    }
    window.openProfileModal = openProfileModal;

    // Hook up Login & Signup Header Buttons
    const loginBtn = document.getElementById('nav-login-btn') || document.querySelector('button[class*="Login"]');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const isLoggedIn = typeof auth !== 'undefined' && auth.currentUser !== null;
            if (isLoggedIn) {
                openProfileModal();
            } else {
                openLoginModal();
            }
        });
    }

    const signupBtn = document.getElementById('nav-signup-btn');
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            const isLoggedIn = typeof auth !== 'undefined' && auth.currentUser !== null;
            if (isLoggedIn) {
                openProfileModal();
            } else {
                openSignupModal();
            }
        });
    }

    // Packages Checkout Modals Triggers
    const packageTiers = {
        basic: { name: "The Explorer (Basic)", price: "$0/mo" },
        premium: { name: "The Jetsetter (Premium)", price: "$19/mo" },
        luxury: { name: "The Connoisseur (Luxury)", price: "$49/mo" }
    };

    const packageBtns = document.querySelectorAll('#packages button');
    packageBtns.forEach((btn, index) => {
        let tier = "basic";
        if (index === 1) tier = "premium";
        if (index === 2) tier = "luxury";

        btn.addEventListener('click', () => {
            const data = packageTiers[tier];
            openModal(`
                <div class="text-center space-y-2">
                    <span class="text-label-sm font-bold text-primary dark:text-primary-fixed-dim uppercase tracking-wider">Checkout</span>
                    <h3 class="text-headline-md font-bold text-on-surface">${data.name}</h3>
                    <p class="text-body-lg font-bold text-primary dark:text-primary-fixed-dim">${data.price}</p>
                </div>
                <form class="space-y-4 pt-2" id="checkout-form">
                    <div class="space-y-1">
                        <label class="text-label-sm font-semibold text-on-surface-variant block">Cardholder Name</label>
                        <input type="text" placeholder="John Doe" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                    </div>
                    <div class="space-y-1">
                        <label class="text-label-sm font-semibold text-on-surface-variant block">Card Number</label>
                        <input type="text" placeholder="4111 2222 3333 4444" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="space-y-1">
                            <label class="text-label-sm font-semibold text-on-surface-variant block">Expiry Date</label>
                            <input type="text" placeholder="MM/YY" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                        </div>
                        <div class="space-y-1">
                            <label class="text-label-sm font-semibold text-on-surface-variant block">CVV</label>
                            <input type="password" placeholder="•••" class="w-full bg-white/50 dark:bg-neutral-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" required />
                        </div>
                    </div>
                    <button type="submit" class="w-full primary-gradient text-white py-3.5 rounded-xl font-bold hover-glow transition-all">Complete Upgrade</button>
                </form>
            `);

            const checkoutForm = document.getElementById('checkout-form');
            if (checkoutForm) {
                checkoutForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    // Show success
                    openModal(`
                        <div class="text-center py-6 space-y-4">
                            <div class="w-16 h-16 bg-teal-accent/15 text-teal-accent rounded-full flex items-center justify-center mx-auto animate-bounce">
                                <span class="material-symbols-outlined text-4xl" data-icon="check_circle">check_circle</span>
                            </div>
                            <div class="space-y-2">
                                <h3 class="text-headline-md font-bold text-on-surface">Payment Successful!</h3>
                                <p class="text-body-md text-on-surface-variant">Welcome to your upgraded travel experience. Your premium features are now unlocked.</p>
                            </div>
                            <button onclick="window.closeModal();" class="primary-gradient text-white px-8 py-3 rounded-xl font-bold hover-glow transition-all">Start Exploring</button>
                        </div>
                    `);
                });
            }
        });
    });

    // Toast Notification System
    function showToast(message, type = 'success') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        const isSuccess = type === 'success';
        const borderColor = isSuccess ? 'border-teal-accent/30' : 'border-error/30';
        const icon = isSuccess ? 'check_circle' : 'error';
        const iconColor = isSuccess ? 'text-teal-accent' : 'text-error';

        toast.className = `glass-card pointer-events-auto flex items-center gap-3 p-4 rounded-2xl border ${borderColor} shadow-xl transition-all duration-300 transform translate-x-12 opacity-0 select-none`;
        toast.innerHTML = `
            <span class="material-symbols-outlined ${iconColor} shrink-0" data-icon="${icon}">${icon}</span>
            <p class="text-body-md font-semibold text-on-surface dark:text-white flex-1">${message}</p>
            <button class="material-symbols-outlined text-on-surface-variant hover:text-on-surface text-lg cursor-pointer shrink-0 ml-2" data-icon="close">close</button>
        `;

        container.appendChild(toast);

        // Trigger animate-in
        setTimeout(() => {
            toast.classList.remove('translate-x-12', 'opacity-0');
            toast.classList.add('translate-x-0', 'opacity-100');
        }, 10);

        // Close on click
        const closeBtn = toast.querySelector('button');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => removeToast(toast));
        }

        // Auto-remove after 4 seconds
        const timer = setTimeout(() => {
            removeToast(toast);
        }, 4000);

        function removeToast(el) {
            el.classList.remove('translate-x-0', 'opacity-100');
            el.classList.add('translate-x-12', 'opacity-0');
            setTimeout(() => {
                el.remove();
                if (container.children.length === 0) {
                    container.remove();
                }
            }, 300);
        }
    }
    window.showToast = showToast;

    // 6. CONTACT FORM SUBMISSION TO FIRESTORE WITH VALIDATION
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('contact-name');
            const emailInput = document.getElementById('contact-email');
            const messageInput = document.getElementById('contact-message');
            const submitBtn = document.getElementById('contact-submit-btn');

            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const message = messageInput ? messageInput.value.trim() : '';

            // Strict Validation
            if (!name || !email || !message) {
                showToast("Please fill in all fields.", "error");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showToast("Please enter a valid email address.", "error");
                return;
            }

            // Check Firebase initialization before submitting
            if (typeof firebase === 'undefined' || !firebase.apps || firebase.apps.length === 0 || typeof db === 'undefined') {
                showToast("Firebase is not initialized. Please configure connection.", "error");
                return;
            }

            const originalText = submitBtn.innerHTML;
            
            // Show loading only during submission
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="spinner mr-2"></span> Sending Message...`;

            // Create a timeout promise to prevent hanging on network/config issues
            const timeoutPromise = new Promise((_, reject) => {
                setTimeout(() => reject(new Error("Timeout")), 4000);
            });

            try {
                // Race the Firestore write against a 4-second timeout
                await Promise.race([
                    db.collection('contacts').add({
                        name: name,
                        email: email,
                        message: message,
                        createdAt: firebase.firestore.FieldValue.serverTimestamp()
                    }),
                    timeoutPromise
                ]);

                // Clear form after successful submission
                contactForm.reset();

                // Show success toast after save
                showToast("Message sent successfully!", "success");

                // Open elegant premium success modal (preserves existing design UI)
                openModal(`
                    <div class="text-center py-6 space-y-4">
                        <div class="w-16 h-16 bg-primary/15 text-primary rounded-full flex items-center justify-center mx-auto animate-bounce">
                            <span class="material-symbols-outlined text-4xl text-primary" data-icon="mark_email_read">mark_email_read</span>
                        </div>
                        <div class="space-y-2">
                            <h3 class="text-headline-md font-bold text-on-surface">Message Received!</h3>
                            <p class="text-body-md text-on-surface-variant">
                                Thank you for reaching out. One of our AI agents and human travel specialists will get back to you within 2 hours.
                            </p>
                        </div>
                        <button onclick="window.closeModal();" class="primary-gradient text-white px-8 py-3 rounded-xl font-bold hover-glow transition-all">Close</button>
                    </div>
                `);
            } catch (error) {
                console.error("Firestore submit error:", error);
                
                // Fallback to local storage if Firestore write fails or times out
                try {
                    const localMessages = JSON.parse(localStorage.getItem('tm_contact_messages') || '[]');
                    localMessages.push({
                        name: name,
                        email: email,
                        message: message,
                        createdAt: new Date().toISOString(),
                        synced: false
                    });
                    localStorage.setItem('tm_contact_messages', JSON.stringify(localMessages));
                    
                    // Clear form after fallback submission
                    contactForm.reset();
                    
                    showToast("Message saved locally (offline mode)!", "success");
                    
                    // Open modal explaining it is saved locally
                    openModal(`
                        <div class="text-center py-6 space-y-4">
                            <div class="w-16 h-16 bg-teal-accent/15 text-teal-accent rounded-full flex items-center justify-center mx-auto animate-bounce">
                                <span class="material-symbols-outlined text-4xl text-teal-accent" data-icon="cloud_off">cloud_off</span>
                            </div>
                            <div class="space-y-2">
                                <h3 class="text-headline-md font-bold text-on-surface">Saved Offline!</h3>
                                <p class="text-body-md text-on-surface-variant">
                                    We couldn't connect to the server, but your message has been saved locally on your device. We'll attempt to sync it next time.
                                </p>
                            </div>
                            <button onclick="window.closeModal();" class="primary-gradient text-white px-8 py-3 rounded-xl font-bold hover-glow transition-all">Close</button>
                        </div>
                    `);
                } catch (fallbackError) {
                    showToast("Failed to send message. Please check connection.", "error");
                }
            } finally {
                // Always stop loading in finally block
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }
});

