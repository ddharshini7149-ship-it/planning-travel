/**
 * TravelMate AI Trip Planner Module
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements and State
    let currentItinerary = null;

    const durationInput = document.querySelector('input[type="range"]');
    const durationLabel = document.querySelector('#planner label.duration-label') || document.querySelector('label[class*="Duration"]') || Array.from(document.querySelectorAll('#planner label')).find(el => el.textContent.includes('Duration'));
    const plannerForm = document.querySelector('#planner form') || document.querySelector('#planner .glass-card button').closest('div');
    const generateBtn = document.querySelector('#planner button[class*="primary-gradient"]');
    const itineraryPreviewContainer = document.querySelector('#planner .relative > .glass-card');

    // Create and insert duration display text next to the slider label
    if (durationInput && durationLabel) {
        const valueDisplay = document.createElement('span');
        valueDisplay.className = 'font-bold text-primary dark:text-primary-fixed-dim ml-2';
        valueDisplay.id = 'duration-value';
        valueDisplay.innerText = `${durationInput.value} Days`;
        durationLabel.appendChild(valueDisplay);

        durationInput.addEventListener('input', (e) => {
            valueDisplay.innerText = `${e.target.value} Day${e.target.value > 1 ? 's' : ''}`;
        });
    }

    // Custom Detailed Itinerary Database
    const itineraryDatabase = {
        bali: {
            title: "Bali Getaway",
            tagline: "Tropical Paradise & Culture",
            matchRate: "98%",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJEnZ9_IPuryvulcMQqqWyWigmCsBnH8vnmRkCHE6Lcma4oe2SKUNOjpKkpt00Y9Ke2NWMisOskjNrNmiMEHxO0vi3OwEgJIq7xEyp_PMLk5blAKKmZsn-Cv8S2TS_ablj8VSq9CO0DdvDg9MQF7kY4QtxdR0KUIcLfwDiD67n9_IwKn29Y_uXfITS1CqPA5OE0yNRQRBM1NCedcqO4bcR75FuCnHpWByKcrtDQIOTiQ8M5lKOAEybzzaacnq2rBDBoTWyiil0OvA",
            days: [
                { title: "Arrival & Ubud Zen", desc: "Welcome to Bali! Arrive in Denpasar and transfer to Ubud. Check into your glassmorphic forest resort. Enjoy a sunset yoga session at The Yoga Barn, followed by an organic gourmet dinner at Locavore." },
                { title: "Temple Whispers & Terraces", desc: "Rise early for a spiritual purification ritual at Tirta Empul Temple. Explore the towering emerald green Tegalalang Rice Terraces and swing over the valleys. Lunch with Mount Batur volcano views." },
                { title: "Coastal Seminyak Vibes", desc: "Travel to Seminyak. Spend the day browsing local artisan boutiques and relaxing on white-sand beaches. Capture an unforgettable sunset at Potato Head Beach Club with local organic cocktails." },
                { title: "Uluwatu Cliffs & Kechak Dance", desc: "Visit the cliffside Uluwatu Temple, perched 70 meters above the roaring Indian Ocean. Watch the dramatic Kechak Dance performance at sunset. Indulge in a beachside seafood BBQ feast at Jimbaran Bay." },
                { title: "Nusa Penida & Departure", desc: "Take a speed boat to Nusa Penida to hike down to the iconic T-Rex shaped Kelingking Beach. Snorkel with majestic Manta Rays before heading to the airport for your departure flight." }
            ]
        },
        zermatt: {
            title: "Zermatt Alpine Discovery",
            tagline: "Majestic Peaks & Luxury Cozy Chalets",
            matchRate: "97%",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBA5GdIXHoNZkdzUdInYAQ4LgXkMOhlHIYkQNBrPCAaSwTc-jF7w3YPJeYnEkoTCuc1KdRqFw1KzXXCJsppA-yP9JWWxCPehyeoMPRR5OAXImmje-hIeMcSbckXDM1lKR1wCwNTUcnGdp6k1EK42rLS_LqCx81TnZeokyyVAtgHc31qWIH9gR_KRX8j_NUz-qkGt5oumnTAvp7jN64mjG22MyWnKOLNVttzuZgqANlUpdZYRurOTjkOL98q-Njn4D0nbx2eTa4BXxc",
            days: [
                { title: "Alpine Arrival & Twilight Walk", desc: "Arrive in car-free Zermatt via scenic cogwheel railway. Check into your cozy alpine chalet. Stroll the romantic Kirchstrasse as the twilight blue hour lights up the majestic Matterhorn peak." },
                { title: "Gornergrat Panorama & Glacier Palace", desc: "Ride Europe's highest open-air cogwheel railway up to Gornergrat (3,089m) for stunning panoramas of 29 peaks. Descend into the mysterious underground Glacier Palace." },
                { title: "Five Lakes Hike & Chalet Spa", desc: "Embark on the legendary 5-Lake Trail (5-Seenweg), reflecting the Matterhorn in three crystal lakes. Pamper yourself with an evening herbal sauna and hot stone massage at your resort." },
                { title: "Glacier Paradise & Ice Sculpting", desc: "Ascend to Matterhorn Glacier Paradise, the highest cable car station in Europe. Experience the snow tubing park and marvel at carved ice sculptures inside deep glacial crevasses." },
                { title: "Swiss Delicacies & Fondue Farewell", desc: "Explore local boutiques on Bahnhofstrasse. Learn the art of Swiss chocolate making. Complete your adventure with a traditional, rich cheese fondue dinner at a historic tavern." }
            ]
        },
        male: {
            title: "Maldives Ultra-Luxe Escape",
            tagline: "Overwater Bungalows & Turquoise Reefs",
            matchRate: "99%",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuOxpheCNNTctYLXJT7PXy-QS3Z7SHh1RKMkBQ61-JJgSdi7CyFo2JFfp2OMzNnSExrTabLaEcmAH7QNAIZ3UAo78khniYqs2H2G4QMau6Wuxo5sAd3jvhtOFmLAkdtq1GwS50GPJWdCVrxkeLgN9fRdFUHlMRfkyEKUp8LhDGBjaiQNjfp4bgSgZLcoy9s5e6w7OfbpdkppewHOJbyF2J0ErRUxAqaEk-HMdz9yciP1jkHeeMshYaMCx1uugKkzSSWqZ6BHMwoHg",
            days: [
                { title: "Seaplane Flight & Water Villa", desc: "Board a seaplane for a scenic flight over ring-shaped coral atolls. Step directly into your private glass-floored overwater villa. Take a cooling dip in your personal infinity pool." },
                { title: "Coral Snorkeling & Turtle Safari", desc: "Snorkel in the crystal-clear house reef right off your deck. Join a marine biologist for a guided sea turtle conservation safari. Evening sunset dolphin yacht cruise." },
                { title: "Sandbar Picnic & Underwater Dining", desc: "Travel by speedboat to a deserted sandbar for a private butler-served lunch. Dine 5 meters below the sea surface at the world's most premium glass underwater restaurant." },
                { title: "Spa Over Water & Paddleboarding", desc: "Indulge in a signature massage inside a glass-floored treatment pavilion. Spend the afternoon stand-up paddleboarding across the calm, transparent lagoon." },
                { title: "Floating Breakfast & Departure", desc: "Enjoy a luxurious floating breakfast tray in your private pool. Soak in the final sun rays before taking a seaplane transfer back to Male for your journey home." }
            ]
        }
    };

    // Generic Itinerary Generator for fallbacks
    function generateDynamicItinerary(destination, budget, duration, travelType) {
        const normalizedDest = destination.trim() || "Global Exploration";
        const typeLabels = {
            "Solo": "Solo Wanderer",
            "Couple": "Romantic Escape",
            "Family": "Family Adventure",
            "Friends": "Group Expedition"
        };
        const label = typeLabels[travelType] || "Curated Trip";
        
        // Define lists of dynamic travel activities based on travel type
        const activities = [
            "Explore historic downtown alleys and locally-renowned culinary hotspots.",
            "Embark on a guided eco-trek to discover panoramic valley views and hidden waterfalls.",
            "Visit prestigious cultural museums and modern art galleries featuring local creators.",
            "Take part in a traditional local cooking workshop to master authentic regional recipes.",
            "Relax at a premium wellness spa followed by a sunset cruise along the harbor.",
            "Settle into a cozy local cafe to plan and journal today's unexpected discoveries.",
            "Set off on a day-trip to a nearby historic village or scenic reservation.",
            "Indulge in a fine-dining culinary showcase with organic wine pairings.",
            "Browse local artisan markets for unique handcrafted items and street food.",
            "Climb to a famous architectural landmark or panoramic lookout for sunset photography."
        ];

        // Shuffle activities
        const shuffled = [...activities].sort(() => 0.5 - Math.random());
        const days = [];
        
        for (let i = 1; i <= duration; i++) {
            const act1 = shuffled[(i - 1) % shuffled.length];
            const act2 = shuffled[i % shuffled.length];
            days.push({
                title: `Day ${i}: ${i === 1 ? 'Arrival & Orientation' : i == duration ? 'Highlights & Departure' : 'Immersive Discovery'}`,
                desc: `${act1} Later, ${act2.toLowerCase().replace(/^\w/, (c) => c.toLowerCase())}`
            });
        }

        return {
            title: `${duration}-Day ${normalizedDest} Experience`,
            tagline: `${label} • $${budget ? budget + ' budget' : 'Flexible Budget'}`,
            matchRate: `${Math.floor(Math.random() * 5) + 95}% Match`,
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
            days: days
        };
    }

    // Trigger AI itinerary generation with loading effect
    if (generateBtn) {
        generateBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // Fetch inputs
            const destinationInput = document.querySelector('#planner input[placeholder="Where to?"]');
            const budgetInput = document.querySelector('#planner input[placeholder="Max budget"]');
            const travelTypeSelect = document.querySelector('#planner select');
            
            const destination = destinationInput ? destinationInput.value : "";
            const budget = budgetInput ? budgetInput.value : "";
            const duration = parseInt(durationInput ? durationInput.value : "5");
            const travelType = travelTypeSelect ? travelTypeSelect.value : "Solo";

            // Scroll down a bit to show the preview card clearly on mobile
            if (window.innerWidth < 1024) {
                itineraryPreviewContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            // Set loading state in the preview container
            itineraryPreviewContainer.innerHTML = `
                <div class="flex flex-col items-center justify-center py-20 space-y-6 animate-pulse-glow">
                    <div class="relative w-20 h-20">
                        <div class="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
                        <div class="absolute inset-2 rounded-full border-4 border-teal-accent/20 border-b-teal-accent animate-spin" style="animation-duration: 1.5s; animation-direction: reverse;"></div>
                    </div>
                    <div class="text-center space-y-2">
                        <h4 class="font-bold text-headline-md text-primary dark:text-primary-fixed-dim">Consulting TravelMate AI...</h4>
                        <p class="text-body-md text-on-surface-variant max-w-sm">
                            Mapping custom routes, fetching local hidden gems, and optimizing within budget.
                        </p>
                    </div>
                </div>
            `;

            // Simulate AI delay
            setTimeout(() => {
                let itinerary;
                const searchKey = destination.toLowerCase().trim();

                if (searchKey.includes("bali")) {
                    itinerary = itineraryDatabase.bali;
                } else if (searchKey.includes("switzerland") || searchKey.includes("zermatt") || searchKey.includes("swiss")) {
                    itinerary = itineraryDatabase.zermatt;
                } else if (searchKey.includes("maldives") || searchKey.includes("male")) {
                    itinerary = itineraryDatabase.male;
                } else {
                    itinerary = generateDynamicItinerary(destination, budget, duration, travelType);
                }

                // Render Itinerary details
                let daysHtml = "";
                // Cut or extend days based on user input duration
                const renderDays = itinerary.days.slice(0, duration);
                // If requested duration is larger than available custom days, generate extra days
                while (renderDays.length < duration) {
                    const extraDayIndex = renderDays.length + 1;
                    renderDays.push({
                        title: `Day ${extraDayIndex}: Extended Exploration`,
                        desc: `Discover local art galleries, hidden scenic overlooks, and indulge in regional street food specialties under the stars.`
                    });
                }

                // Store current itinerary state
                currentItinerary = {
                    title: itinerary.title,
                    tagline: itinerary.tagline || (`${duration} Days • ${travelType}`),
                    matchRate: itinerary.matchRate,
                    image: itinerary.image,
                    days: renderDays
                };

                renderDays.forEach((day, index) => {
                    const isFirst = index === 0;
                    const circleColor = isFirst ? 'bg-primary' : 'bg-outline';
                    daysHtml += `
                        <div class="flex gap-4 border-l-2 border-primary/20 pl-4 relative pb-4 last:pb-0">
                            <div class="w-3 h-3 rounded-full ${circleColor} absolute -left-[7px] top-1.5 transition-transform hover:scale-125 cursor-pointer"></div>
                            <div class="flex-1 space-y-1">
                                <p class="text-label-sm font-bold ${isFirst ? 'text-primary dark:text-primary-fixed-dim' : 'text-on-surface'}">${day.title}</p>
                                <p class="text-body-md text-on-surface-variant leading-relaxed">${day.desc}</p>
                            </div>
                        </div>
                    `;
                });

                // Update the preview card content with premium layout
                itineraryPreviewContainer.className = "glass-card p-8 rounded-3xl shadow-2xl border-2 border-primary/10 transition-all duration-500 hover:border-primary/25";
                itineraryPreviewContainer.innerHTML = `
                    <div class="flex justify-between items-start flex-wrap gap-4 mb-6 border-b border-glass-border pb-4">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-glow">
                                <span class="material-symbols-outlined text-primary text-2xl" data-icon="auto_awesome">auto_awesome</span>
                            </div>
                            <div>
                                <h4 class="font-bold text-headline-md text-on-surface">${itinerary.title}</h4>
                                <p class="text-label-sm text-on-surface-variant font-medium">${itinerary.tagline || (duration + ' Days • ' + travelType)}</p>
                            </div>
                        </div>
                        <span class="bg-teal-accent/15 text-teal-accent px-4 py-1.5 rounded-full text-label-sm font-bold shadow-sm">${itinerary.matchRate} Match</span>
                    </div>
                    <div class="space-y-6 max-h-[480px] overflow-y-auto pr-2">
                        ${daysHtml}
                    </div>
                    <div class="mt-6 pt-4 border-t border-glass-border flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-sunset-orange text-2xl" data-icon="cloud">cloud</span>
                            <span class="text-label-sm font-semibold text-on-surface-variant">Weather Forecast: 27°C, Sunny</span>
                        </div>
                        <div class="flex gap-2 w-full sm:w-auto">
                            <button onclick="window.print()" class="flex-1 sm:flex-initial text-label-sm font-bold px-4 py-2 border border-primary/20 rounded-xl hover:bg-primary/5 transition-all flex items-center justify-center gap-1"><span class="material-symbols-outlined text-sm" data-icon="download">download</span> Export PDF</button>
                            <button class="flex-1 sm:flex-initial text-label-sm font-bold px-5 py-2.5 primary-gradient text-white rounded-xl hover-glow transition-all flex items-center justify-center gap-1" id="btn-save-itinerary"><span class="material-symbols-outlined text-sm" data-icon="bookmark">bookmark</span> Save to Profile</button>
                        </div>
                    </div>
                `;

                // Add bookmark functionality
                const bookmarkBtn = itineraryPreviewContainer.querySelector('#btn-save-itinerary');
                if (bookmarkBtn) {
                    bookmarkBtn.addEventListener('click', () => {
                        const isLoggedIn = typeof auth !== 'undefined' && auth.currentUser !== null;
                        if (!isLoggedIn) {
                            alert('Please login first to save this itinerary to your profile!');
                            if (typeof window.openLoginModal === 'function') {
                                window.openLoginModal(() => {
                                    saveCurrentItinerary(bookmarkBtn);
                                });
                            }
                            return;
                        }
                        saveCurrentItinerary(bookmarkBtn);
                    });
                }
            }, 1800);
        });
    }

    function saveCurrentItinerary(btn) {
        if (!currentItinerary) return;
        
        function saveLocally() {
            const savedItineraries = JSON.parse(localStorage.getItem('tm_saved_itineraries') || '[]');
            const exists = savedItineraries.some(item => item.title === currentItinerary.title && item.days.length === currentItinerary.days.length);
            if (!exists) {
                savedItineraries.push(currentItinerary);
                localStorage.setItem('tm_saved_itineraries', JSON.stringify(savedItineraries));
            }
            
            btn.disabled = false;
            btn.innerHTML = `<span class="material-symbols-outlined text-sm" data-icon="check">check</span> Saved Offline!`;
            btn.classList.remove('primary-gradient');
            btn.classList.add('bg-teal-accent', 'text-white');
            
            setTimeout(() => {
                btn.innerHTML = `<span class="material-symbols-outlined text-sm" data-icon="bookmark">bookmark</span> Save to Profile`;
                btn.classList.add('primary-gradient');
                btn.classList.remove('bg-teal-accent');
            }, 2500);
        }

        // If logged in, save to Firestore
        if (typeof auth !== 'undefined' && auth.currentUser && typeof db !== 'undefined') {
            btn.disabled = true;
            btn.innerHTML = `<span class="spinner w-4 h-4 border-white border-t-transparent mr-1"></span> Saving...`;

            // Create a timeout promise to prevent hanging on network/config issues
            const timeoutPromise = new Promise((_, reject) => {
                setTimeout(() => reject(new Error("Timeout")), 4000);
            });

            const firestorePromise = db.collection('users').doc(auth.currentUser.uid).collection('itineraries').add({
                title: currentItinerary.title,
                tagline: currentItinerary.tagline,
                matchRate: currentItinerary.matchRate,
                image: currentItinerary.image,
                days: currentItinerary.days,
                savedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            Promise.race([firestorePromise, timeoutPromise])
            .then(() => {
                btn.disabled = false;
                btn.innerHTML = `<span class="material-symbols-outlined text-sm" data-icon="check">check</span> Saved!`;
                btn.classList.remove('primary-gradient');
                btn.classList.add('bg-teal-accent', 'text-white');
                
                setTimeout(() => {
                    btn.innerHTML = `<span class="material-symbols-outlined text-sm" data-icon="bookmark">bookmark</span> Save to Profile`;
                    btn.classList.add('primary-gradient');
                    btn.classList.remove('bg-teal-accent');
                }, 2500);
            })
            .catch(err => {
                console.warn("Firestore save failed, falling back to local storage:", err);
                saveLocally();
            });
        } else {
            saveLocally();
        }
    }

    // Expose dynamic loading function to window object so My Profile modal can trigger it
    window.loadItineraryIntoPreview = function(itinerary) {
        currentItinerary = itinerary;
        
        let daysHtml = "";
        itinerary.days.forEach((day, index) => {
            const isFirst = index === 0;
            const circleColor = isFirst ? 'bg-primary' : 'bg-outline';
            daysHtml += `
                <div class="flex gap-4 border-l-2 border-primary/20 pl-4 relative pb-4 last:pb-0">
                    <div class="w-3 h-3 rounded-full ${circleColor} absolute -left-[7px] top-1.5 transition-transform hover:scale-125 cursor-pointer"></div>
                    <div class="flex-1 space-y-1">
                        <p class="text-label-sm font-bold ${isFirst ? 'text-primary dark:text-primary-fixed-dim' : 'text-on-surface'}">${day.title}</p>
                        <p class="text-body-md text-on-surface-variant leading-relaxed">${day.desc}</p>
                    </div>
                </div>
            `;
        });

        itineraryPreviewContainer.className = "glass-card p-8 rounded-3xl shadow-2xl border-2 border-primary/10 transition-all duration-500 hover:border-primary/25";
        itineraryPreviewContainer.innerHTML = `
            <div class="flex justify-between items-start flex-wrap gap-4 mb-6 border-b border-glass-border pb-4">
                <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-glow">
                        <span class="material-symbols-outlined text-primary text-2xl" data-icon="auto_awesome">auto_awesome</span>
                    </div>
                    <div>
                        <h4 class="font-bold text-on-surface">${itinerary.title}</h4>
                        <p class="text-label-sm text-on-surface-variant font-medium">${itinerary.tagline}</p>
                    </div>
                </div>
                <span class="bg-teal-accent/15 text-teal-accent px-4 py-1.5 rounded-full text-label-sm font-bold shadow-sm">${itinerary.matchRate} Match</span>
            </div>
            <div class="space-y-6 max-h-[480px] overflow-y-auto pr-2">
                ${daysHtml}
            </div>
            <div class="mt-6 pt-4 border-t border-glass-border flex flex-col sm:flex-row items-center justify-between gap-4">
                <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-sunset-orange text-2xl" data-icon="cloud">cloud</span>
                    <span class="text-label-sm font-semibold text-on-surface-variant">Weather Forecast: 27°C, Sunny</span>
                </div>
                <div class="flex gap-2 w-full sm:w-auto">
                    <button onclick="window.print()" class="flex-1 sm:flex-initial text-label-sm font-bold px-4 py-2 border border-primary/20 rounded-xl hover:bg-primary/5 transition-all flex items-center justify-center gap-1"><span class="material-symbols-outlined text-sm" data-icon="download">download</span> Export PDF</button>
                    <button class="flex-1 sm:flex-initial text-label-sm font-bold px-5 py-2.5 primary-gradient text-white rounded-xl hover-glow transition-all flex items-center justify-center gap-1" id="btn-save-itinerary"><span class="material-symbols-outlined text-sm" data-icon="bookmark">bookmark</span> Save to Profile</button>
                </div>
            </div>
        `;

        const bookmarkBtn = itineraryPreviewContainer.querySelector('#btn-save-itinerary');
        if (bookmarkBtn) {
            // Check if already saved in Firestore or localStorage
            let isSavedPromise;
            if (typeof auth !== 'undefined' && auth.currentUser && typeof db !== 'undefined') {
                isSavedPromise = db.collection('users').doc(auth.currentUser.uid).collection('itineraries')
                    .where('title', '==', itinerary.title).get()
                    .then(snapshot => !snapshot.empty);
            } else {
                const saved = JSON.parse(localStorage.getItem('tm_saved_itineraries') || '[]');
                isSavedPromise = Promise.resolve(saved.some(item => item.title === itinerary.title && item.days.length === itinerary.days.length));
            }

            isSavedPromise.then(isSaved => {
                if (isSaved) {
                    bookmarkBtn.innerHTML = `<span class="material-symbols-outlined text-sm" data-icon="check">check</span> Saved!`;
                    bookmarkBtn.classList.remove('primary-gradient');
                    bookmarkBtn.classList.add('bg-teal-accent', 'text-white');
                }
            });
            
            bookmarkBtn.addEventListener('click', () => {
                const isLoggedIn = typeof auth !== 'undefined' && auth.currentUser !== null;
                if (!isLoggedIn) {
                    alert('Please login first to save this itinerary to your profile!');
                    if (typeof window.openLoginModal === 'function') {
                        window.openLoginModal(() => {
                            saveCurrentItinerary(bookmarkBtn);
                        });
                    }
                    return;
                }
                saveCurrentItinerary(bookmarkBtn);
            });
        }
    };
});

