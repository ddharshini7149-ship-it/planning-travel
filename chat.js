/**
 * TravelMate AI Concierge Chatbot Module
 */

document.addEventListener('DOMContentLoaded', () => {
    // Inject Chat Drawer Markup into DOM
    const chatDrawer = document.createElement('div');
    chatDrawer.id = 'chat-drawer';
    chatDrawer.className = 'fixed top-0 right-0 h-full w-full sm:w-[450px] bg-glass-fill dark:bg-surface-dim/95 backdrop-blur-xl border-l border-glass-border shadow-2xl z-[999] transform translate-x-full transition-transform duration-500 ease-out flex flex-col hidden';
    
    chatDrawer.innerHTML = `
        <!-- Chat Header -->
        <div class="p-6 border-b border-glass-border flex justify-between items-center bg-primary/5 dark:bg-white/5">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-glow">
                    <span class="material-symbols-outlined text-primary text-2xl" data-icon="smart_toy">smart_toy</span>
                </div>
                <div>
                    <h3 class="font-bold text-on-surface text-body-lg">AI Concierge</h3>
                    <p class="text-label-sm text-teal-accent flex items-center gap-1 font-semibold">
                        <span class="w-2 h-2 rounded-full bg-teal-accent animate-ping"></span> Online Assistant
                    </p>
                </div>
            </div>
            <button id="close-chat" class="material-symbols-outlined text-on-surface-variant hover:bg-glass-fill/80 p-2 rounded-full transition-all" data-icon="close">close</button>
        </div>

        <!-- Message History -->
        <div id="chat-messages" class="flex-1 p-6 overflow-y-auto space-y-4 no-scrollbar">
            <!-- Welcome Message -->
            <div class="flex gap-3">
                <div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-primary text-lg" data-icon="smart_toy">smart_toy</span>
                </div>
                <div class="glass-card p-4 rounded-2xl rounded-tl-none max-w-[80%]">
                    <p class="text-body-md text-on-surface leading-relaxed">
                        Hello! I am your <strong>TravelMate AI Concierge</strong>. 🌴 <br><br>
                        Tell me about your dream getaway, or ask me about weather, secret local spots, or budget optimization tips. Where are we heading next?
                    </p>
                </div>
            </div>
        </div>

        <!-- Quick Prompts Panel -->
        <div class="px-6 py-3 border-t border-glass-border overflow-x-auto flex gap-2 no-scrollbar bg-black/5 dark:bg-white/5">
            <button class="quick-prompt shrink-0 text-label-sm font-semibold bg-white dark:bg-neutral-800 text-primary dark:text-primary-fixed-dim px-3 py-1.5 rounded-full border border-glass-border hover:bg-primary/5 transition-all shadow-sm">🏖️ Beach recommendations?</button>
            <button class="quick-prompt shrink-0 text-label-sm font-semibold bg-white dark:bg-neutral-800 text-primary dark:text-primary-fixed-dim px-3 py-1.5 rounded-full border border-glass-border hover:bg-primary/5 transition-all shadow-sm">💰 How does budget tracking work?</button>
            <button class="quick-prompt shrink-0 text-label-sm font-semibold bg-white dark:bg-neutral-800 text-primary dark:text-primary-fixed-dim px-3 py-1.5 rounded-full border border-glass-border hover:bg-primary/5 transition-all shadow-sm">📶 Can I use this offline?</button>
        </div>

        <!-- Chat Input Form -->
        <form id="chat-input-form" class="p-6 border-t border-glass-border bg-primary/5 dark:bg-white/5 flex gap-3 items-center">
            <input id="chat-input" type="text" placeholder="Ask anything about your trip..." class="flex-1 bg-white/60 dark:bg-neutral-900/60 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 text-body-md text-on-surface outline-none transition-all placeholder:text-outline" required />
            <button type="submit" class="w-12 h-12 primary-gradient text-white rounded-xl hover-glow transition-all flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined" data-icon="send">send</span>
            </button>
        </form>
    `;

    document.body.appendChild(chatDrawer);

    // Grab elements
    const openChatBtn = document.getElementById('chat-toggle-btn') || document.querySelector('button[class*="fixed bottom-8 right-8"]');
    const closeChatBtn = document.getElementById('close-chat');
    const chatMessages = document.getElementById('chat-messages');
    const chatInputForm = document.getElementById('chat-input-form');
    const chatInput = document.getElementById('chat-input');
    const quickPromptBtns = document.querySelectorAll('.quick-prompt');

    // Bot Response Library
    const responseLibrary = {
        beach: `For a dream beach escape, I highly recommend **Malé, Maldives** or **Ubud & Seminyak, Bali**. 
        <br><br>
        • **Maldives**: Best for ultra-luxury water villas, underwater dining, and snorkeling with manta rays. Ideal budget is $3,000+.
        <br>
        • **Bali**: Best for a cultural blend of rainforest yoga temples, lush rice terraces, and gorgeous cliff sunsets. Budget starts at $1,200+.
        <br><br>
        Which aesthetic appeals to you more? I can draft a detailed cost breakdown.`,
        
        budget: `Our built-in **Budget Optimization engine** uses machine learning to analyze global hotel, flight, and dining listings. 
        <br><br>
        It automatically finds peak savings and suggests structural itinerary shifts (like changing a flight by a single day or choosing premium-boutique hotels over mass luxury) to **save you up to 30%** without compromising on comfort. 
        <br><br>
        Would you like to run a mock budget simulation for your upcoming trip?`,
        
        offline: `Yes, absolutely! With a **TravelMate Premium or Luxury** subscription, you get full access to **Offline Maps & Guides** inside our mobile application. 
        <br><br>
        Your entire AI-generated itinerary, local tickets, reservation barcodes, and emergency contacts are securely cached on your phone, meaning you can navigate high alpine peaks in Switzerland or remote islands in Indonesia with **zero cellular data required**.`,
        
        default: (msg) => `That sounds like an amazing journey! I have parsed your destination ideas and matched them with our deep travel index. 
        <br><br>
        Our live database registers optimal weather windows, local hidden treasures, and dynamic flight routes for your interest. 
        <br><br>
        Would you like me to automatically pre-populate a customized **5-Day Itinerary** in the Planner section for you?`
    };

    // Show/Hide Logic
    function openChat() {
        chatDrawer.classList.remove('hidden');
        setTimeout(() => {
            chatDrawer.classList.remove('translate-x-full');
        }, 10);
    }

    function closeChat() {
        chatDrawer.classList.add('translate-x-full');
        setTimeout(() => {
            chatDrawer.classList.add('hidden');
        }, 500);
    }

    if (openChatBtn) {
        openChatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openChat();
        });
    }

    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', closeChat);
    }

    // Message Rendering Helpers
    function appendMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `flex gap-3 ${isUser ? 'justify-end' : ''}`;
        
        const avatarHtml = isUser ? '' : `
            <div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-primary text-lg" data-icon="smart_toy">smart_toy</span>
            </div>
        `;
        
        const cardStyle = isUser 
            ? 'primary-gradient text-white rounded-br-none' 
            : 'glass-card text-on-surface rounded-tl-none';

        msgDiv.innerHTML = `
            ${avatarHtml}
            <div class="${cardStyle} p-4 rounded-2xl max-w-[85%] animate-fade-in shadow-sm">
                <p class="text-body-md leading-relaxed">${text}</p>
            </div>
        `;
        
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Typing Loader Helper
    let typingLoader = null;
    
    function showTypingLoader() {
        typingLoader = document.createElement('div');
        typingLoader.className = 'flex gap-3 typing-indicator-wrapper';
        typingLoader.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-primary text-lg" data-icon="smart_toy">smart_toy</span>
            </div>
            <div class="glass-card p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
                <span class="w-2 h-2 rounded-full bg-primary/40 animate-bounce"></span>
                <span class="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style="animation-delay: 0.2s"></span>
                <span class="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style="animation-delay: 0.4s"></span>
            </div>
        `;
        chatMessages.appendChild(typingLoader);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingLoader() {
        if (typingLoader) {
            typingLoader.remove();
            typingLoader = null;
        }
    }

    // Handle bot response simulation
    function handleBotReply(message) {
        showTypingLoader();
        
        // Pick appropriate response
        let replyText = "";
        const lowerMsg = message.toLowerCase();

        if (lowerMsg.includes('beach') || lowerMsg.includes('bali') || lowerMsg.includes('maldives')) {
            replyText = responseLibrary.beach;
        } else if (lowerMsg.includes('budget') || lowerMsg.includes('cost') || lowerMsg.includes('save')) {
            replyText = responseLibrary.budget;
        } else if (lowerMsg.includes('offline') || lowerMsg.includes('internet') || lowerMsg.includes('app')) {
            replyText = responseLibrary.offline;
        } else {
            replyText = responseLibrary.default(message);
        }

        // Simulate typing latency
        setTimeout(() => {
            removeTypingLoader();
            appendMessage(replyText, false);
        }, 1500);
    }

    // Form submission
    if (chatInputForm) {
        chatInputForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;
            
            appendMessage(text, true);
            chatInput.value = "";
            
            handleBotReply(text);
        });
    }

    // Handle Quick Prompts
    quickPromptBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const promptText = btn.innerText.replace(/^[^\w\s]*/, '').trim(); // Remove emoji
            appendMessage(btn.innerText, true);
            handleBotReply(promptText);
        });
    });
});
