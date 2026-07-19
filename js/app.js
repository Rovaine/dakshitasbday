/**
 * DAKSHITA AND ARYAN - MAIN APPLICATION LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. INITIALIZATION & STATE
    // -------------------------------------------------------------
    let state = {
        unlocked: false,
        cart: [],
        openedEnvelopes: new Set(),
        currentTab: 'journey',
        temperLevel: 10,
        isFeeding: false,
        temperTimer: null,
        closeCountdownTimer: null
    };

    // Initialize Canvases
    new ParticleEngine('particles-canvas');
    if (typeof threeDManager !== 'undefined') {
        threeDManager.initBackground3D('three-canvas');
    }

    // -------------------------------------------------------------
    // 2. LOCK SCREEN & COUNTDOWN TIMER
    // -------------------------------------------------------------
    const lockScreen = document.getElementById('screen-lock');
    const loaderScreen = document.getElementById('screen-loader');
    const mainApp = document.getElementById('screen-main');
    const passwordInput = document.getElementById('password-input');
    const unlockBtn = document.getElementById('btn-unlock');
    const errorMsg = document.getElementById('error-msg');
    const countdownGrid = document.getElementById('lock-countdown');
    const devBadge = document.getElementById('dev-badge');

    if (CONFIG.devBypassTimer && devBadge) {
        devBadge.classList.remove('hidden');
    }

    function updateCountdown() {
        const now = new Date().getTime();
        const target = new Date(CONFIG.targetUnlockDate).getTime();
        const diff = target - now;

        if (diff <= 0 || CONFIG.devBypassTimer) {
            if (countdownGrid) countdownGrid.innerHTML = `<div class="time-box"><div class="num">🎉</div><div class="unit">Unlocked</div></div>`;
            return true;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % 1000) / 1000);

        document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
        document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
        document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');

        return false;
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    unlockBtn.addEventListener('click', handleUnlock);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUnlock();
    });

    function handleUnlock() {
        const inputVal = passwordInput.value.trim();
        const isTimeUnlocked = updateCountdown();

        if (!isTimeUnlocked && !CONFIG.devBypassTimer) {
            audioManager.playPop();
            errorMsg.textContent = "🔒 Shhh! Unlocks only at 12:00 AM Midnight!";
            return;
        }

        if (inputVal !== CONFIG.password) {
            audioManager.playPop();
            errorMsg.textContent = `❌ Incorrect password! Hint: ${CONFIG.passwordHint || 'Anniversary'}`;
            passwordInput.value = "";
            passwordInput.focus();
            return;
        }

        audioManager.playChime();
        errorMsg.textContent = "";
        startLoadingExperience();
    }

    // -------------------------------------------------------------
    // 3. CUTE ASSET LOADER & 3D CELEBRATION
    // -------------------------------------------------------------
    function startLoadingExperience() {
        lockScreen.classList.add('hidden');
        loaderScreen.classList.remove('hidden');

        const progressBar = document.getElementById('loader-progress');
        const loadingText = document.getElementById('loading-text');

        let progress = 0;
        let msgIndex = 0;

        const interval = setInterval(() => {
            progress += 5;
            if (progressBar) progressBar.style.width = `${progress}%`;

            if (progress % 15 === 0 && msgIndex < CONFIG.loadingMessages.length) {
                if (loadingText) loadingText.textContent = CONFIG.loadingMessages[msgIndex];
                msgIndex++;
            }

            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loaderScreen.classList.add('hidden');
                    
                    if (typeof threeDManager !== 'undefined') {
                        threeDManager.trigger3DBirthdayEntrance(() => {
                            mainApp.classList.remove('hidden');
                            initMainApp();
                        });
                    } else {
                        mainApp.classList.remove('hidden');
                        initMainApp();
                    }
                }, 400);
            }
        }, 120);
    }

    // -------------------------------------------------------------
    // 4. MAIN APP INITIALIZATION & NAVIGATION
    // -------------------------------------------------------------
    function initMainApp() {
        state.unlocked = true;
        audioManager.toggleBGM();

        // Audio Toggle
        const audioBtn = document.getElementById('btn-audio-toggle');
        if (audioBtn) {
            audioBtn.addEventListener('click', () => {
                const playing = audioManager.toggleBGM();
                audioBtn.innerHTML = playing ? '🎵' : '🔇';
            });
        }

        // Cart Toggle
        const cartBtn = document.getElementById('btn-cart-toggle');
        if (cartBtn) {
            cartBtn.addEventListener('click', openCartDrawer);
        }

        // Navigation Tabs + Corner Mini Widget Visibility Control
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                audioManager.playPop();
                const targetTab = btn.dataset.tab;
                state.currentTab = targetTab;
                
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                document.querySelectorAll('.tab-view').forEach(view => {
                    view.classList.add('hidden');
                });
                
                const targetView = document.getElementById(`view-${targetTab}`);
                if (targetView) targetView.classList.remove('hidden');

                // Corner Mini Widget visibility control
                const miniWidget = document.getElementById('corner-chibi-mini-widget');
                if (miniWidget) {
                    if (targetTab === 'journey') {
                        miniWidget.classList.add('hidden');
                    } else {
                        miniWidget.classList.remove('hidden');
                    }
                }

                showRandomTabToast();
            });
        });

        // Start Chibi Temper Timer (+1.5% per second)
        startTemperTimer();

        // Feed Waffle Buttons (Both main & mini corner widget)
        const feedBtnMain = document.getElementById('btn-feed-waffle-main');
        if (feedBtnMain) feedBtnMain.addEventListener('click', feedWaffleToChibi);

        const feedBtnMini = document.getElementById('btn-feed-waffle-mini');
        if (feedBtnMini) feedBtnMini.addEventListener('click', feedWaffleToChibi);

        // Component initializations
        initJourneySection();
        initEnvelopesSection();
        initOpenWhenJarSection();
        initCouponStoreSection();
        initPoemPlaylistSection();
    }

    // -------------------------------------------------------------
    // 5. REAL-TIME CHIBI TEMPER ENGINE (SYNCED MAIN & MINI WIDGET)
    // -------------------------------------------------------------
    function startTemperTimer() {
        if (state.temperTimer) clearInterval(state.temperTimer);

        state.temperTimer = setInterval(() => {
            if (!state.unlocked) return;
            
            state.temperLevel = Math.min(100, state.temperLevel + CONFIG.temperIncreasePerSecond);
            updateChibiUI();

            if (state.temperLevel >= 100) {
                clearInterval(state.temperTimer);
                triggerJaRhiHuByeClosure();
            }
        }, 1000);
    }

    function getCurrentChibiTier() {
        const val = state.temperLevel;
        if (val <= 20) return CONFIG.chibiTiers[0];
        if (val <= 45) return CONFIG.chibiTiers[1];
        if (val <= 70) return CONFIG.chibiTiers[2];
        if (val <= 88) return CONFIG.chibiTiers[3];
        if (val < 100) return CONFIG.chibiTiers[4];
        return CONFIG.chibiTiers[5];
    }

    function updateChibiUI() {
        if (state.isFeeding) return;

        const tier = getCurrentChibiTier();

        // Main Centered Card UI
        const mainImg = document.getElementById('main-chibi-img');
        const mainTitle = document.getElementById('speech-stage-title');
        const mainDialog = document.getElementById('speech-dialog-text');
        const mainFill = document.getElementById('main-temper-fill');

        if (mainImg) mainImg.src = tier.img;
        if (mainTitle) mainTitle.textContent = tier.title;
        if (mainDialog) mainDialog.textContent = tier.dialog;
        if (mainFill) mainFill.style.width = `${state.temperLevel}%`;

        // Mini Corner Widget UI
        const miniImg = document.getElementById('mini-chibi-img');
        const miniText = document.getElementById('mini-speech-text');
        const miniFill = document.getElementById('mini-temper-fill');

        if (miniImg) miniImg.src = tier.img;
        if (miniText) miniText.textContent = tier.dialog;
        if (miniFill) miniFill.style.width = `${state.temperLevel}%`;
    }

    function feedWaffleToChibi() {
        audioManager.playFanfare();
        state.isFeeding = true;

        state.temperLevel = Math.max(0, state.temperLevel - CONFIG.waffleCoolAmount);

        // Show Happy Waffle Eating Pose on both
        const mainImg = document.getElementById('main-chibi-img');
        const mainTitle = document.getElementById('speech-stage-title');
        const mainDialog = document.getElementById('speech-dialog-text');
        const mainFill = document.getElementById('main-temper-fill');

        if (mainImg) mainImg.src = 'images/chibi_char_feed.png';
        if (mainTitle) mainTitle.textContent = 'FEEDING WAFFLE! 🧇';
        if (mainDialog) mainDialog.textContent = 'Yum! Super happy! 🥰';
        if (mainFill) mainFill.style.width = `${state.temperLevel}%`;

        const miniImg = document.getElementById('mini-chibi-img');
        const miniText = document.getElementById('mini-speech-text');
        const miniFill = document.getElementById('mini-temper-fill');

        if (miniImg) miniImg.src = 'images/chibi_char_feed.png';
        if (miniText) miniText.textContent = 'Yum! Super happy! 🥰';
        if (miniFill) miniFill.style.width = `${state.temperLevel}%`;

        setTimeout(() => {
            state.isFeeding = false;
            updateChibiUI();
        }, 2200);
    }

    function triggerJaRhiHuByeClosure() {
        audioManager.playPop();

        const mainImg = document.getElementById('main-chibi-img');
        const mainTitle = document.getElementById('speech-stage-title');
        const mainDialog = document.getElementById('speech-dialog-text');
        const mainFill = document.getElementById('main-temper-fill');

        if (mainImg) mainImg.src = 'images/chibi_char_100.png';
        if (mainTitle) mainTitle.textContent = "100% I'm DONE";
        if (mainDialog) mainDialog.textContent = 'Ja rhi hu bye 😡💔';
        if (mainFill) mainFill.style.width = '100%';

        let countdownSecs = 5;

        showModal("Ja rhi hu bye 😡💔", `
            <div style="text-align: center; padding: 1rem;">
                <div style="width: 150px; height: 180px; margin: 0 auto 1.5rem auto;">
                    <img src="images/chibi_char_100.png" style="width: 100%; height: 100%; object-fit: contain;">
                </div>
                <h2 style="color: #ef4444; font-family: var(--font-serif); font-size: 2rem; margin-bottom: 0.5rem;">Ja rhi hu bye 😡💔</h2>
                <p style="color: var(--pink-soft); font-size: 1.1rem; line-height: 1.6; margin-bottom: 1rem;">
                    You made Dakshita too angry! Her short fuse blew up!
                </p>
                <div style="font-size: 1.5rem; font-weight: bold; color: var(--gold-accent); margin-bottom: 1.5rem;" id="close-countdown-num">
                    Closing webpage in ${countdownSecs}s...
                </div>
                <button id="btn-cancel-close" class="btn-primary" style="width: 100%; font-size: 1.1rem; padding: 1rem;">
                    🥺 Aryan, I'm Sorry! Give 100 Waffles & Stay
                </button>
            </div>
        `);

        state.closeCountdownTimer = setInterval(() => {
            countdownSecs--;
            const numEl = document.getElementById('close-countdown-num');
            if (numEl) numEl.textContent = `Closing webpage in ${countdownSecs}s...`;

            if (countdownSecs <= 0) {
                clearInterval(state.closeCountdownTimer);
                window.location.href = "about:blank";
                window.close();
            }
        }, 1000);

        const cancelBtn = document.getElementById('btn-cancel-close');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                if (state.closeCountdownTimer) clearInterval(state.closeCountdownTimer);
                audioManager.playFanfare();
                state.temperLevel = 0;
                document.getElementById('app-modal').classList.add('hidden');
                startTemperTimer();
                updateChibiUI();
            });
        }
    }

    function showRandomTabToast() {
        const quotes = CONFIG.tabClickQuotes;
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

        let toast = document.getElementById('app-toast-banner');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'app-toast-banner';
            toast.className = 'toast-banner';
            document.body.appendChild(toast);
        }

        toast.textContent = randomQuote;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3200);
    }

    // -------------------------------------------------------------
    // 6. TAB 1: JOURNEY & LIVE COUNTER
    // -------------------------------------------------------------
    function initJourneySection() {
        const start = new Date(CONFIG.relationshipStartDate).getTime();

        function updateLiveCounter() {
            const now = new Date().getTime();
            const diff = now - start;

            const totalSecs = Math.floor(diff / 1000);
            const totalMins = Math.floor(totalSecs / 60);
            const totalHours = Math.floor(totalMins / 60);
            const days = Math.floor(totalHours / 24);

            const hours = totalHours % 24;
            const mins = totalMins % 60;
            const secs = totalSecs % 60;

            document.getElementById('live-days').textContent = days.toLocaleString();
            document.getElementById('live-hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('live-mins').textContent = String(mins).padStart(2, '0');
            document.getElementById('live-secs').textContent = String(secs).padStart(2, '0');

            const daysStatVal = document.getElementById('stat-days-val');
            if (daysStatVal) daysStatVal.textContent = `${days.toLocaleString()} Days`;
        }

        setInterval(updateLiveCounter, 1000);
        updateLiveCounter();

        // Render Stats Grid
        const statsGrid = document.getElementById('stats-grid');
        if (statsGrid) {
            statsGrid.innerHTML = CONFIG.stats.map(s => `
                <div class="stat-card">
                    <div class="stat-icon">${s.icon}</div>
                    <div class="stat-info">
                        <div class="val" id="${s.title === 'Days Loved' ? 'stat-days-val' : ''}">${s.value}</div>
                        <div class="lbl">${s.title}</div>
                        <div class="desc">${s.desc}</div>
                    </div>
                </div>
            `).join('');
        }
    }

    // -------------------------------------------------------------
    // 7. TAB 2: 23 REASONS ENVELOPES (HANDWRITTEN PARCHMENT MODAL)
    // -------------------------------------------------------------
    function initEnvelopesSection() {
        const grid = document.getElementById('envelopes-grid');
        if (!grid) return;

        grid.innerHTML = CONFIG.reasons.map(r => `
            <div class="envelope-card ${state.openedEnvelopes.has(r.id) ? 'opened' : ''}" data-id="${r.id}">
                <div class="env-num">#${r.id}</div>
                <div class="env-icon">💌</div>
                <div class="env-title">${r.title}</div>
            </div>
        `).join('');

        grid.querySelectorAll('.envelope-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id, 10);
                const reason = CONFIG.reasons.find(item => item.id === id);
                if (reason) {
                    audioManager.playEnvelopeOpen();
                    state.openedEnvelopes.add(id);
                    card.classList.add('opened');
                    
                    showParchmentHandwrittenModal(
                        `Reason #${reason.id}: ${reason.title}`,
                        reason.text,
                        "Always & Forever, Aryan ❤️"
                    );
                }
            });
        });
    }

    // -------------------------------------------------------------
    // 8. TAB 3: CLICKABLE GLASS JAR OF OPEN WHEN LETTERS
    // -------------------------------------------------------------
    function initOpenWhenJarSection() {
        const jarEl = document.getElementById('interactive-jar');
        const lettersGrid = document.getElementById('letters-grid');

        if (jarEl) {
            jarEl.addEventListener('click', () => {
                audioManager.playPop();
                jarEl.classList.add('shake');
                setTimeout(() => jarEl.classList.remove('shake'), 500);

                const randomLetter = CONFIG.openWhenLetters[Math.floor(Math.random() * CONFIG.openWhenLetters.length)];
                openParchmentLetter(randomLetter);
            });
        }

        if (lettersGrid) {
            lettersGrid.innerHTML = CONFIG.openWhenLetters.map(l => `
                <div class="letter-card-item" data-id="${l.id}">
                    <div style="color: var(--pink-accent); font-weight: 600; font-size: 0.8rem; margin-bottom: 0.4rem;">${l.tag}</div>
                    <div style="font-family: var(--font-serif); font-size: 1.1rem; color: var(--rose-gold);">${l.title}</div>
                </div>
            `).join('');

            lettersGrid.querySelectorAll('.letter-card-item').forEach(item => {
                item.addEventListener('click', () => {
                    const id = item.dataset.id;
                    const letter = CONFIG.openWhenLetters.find(l => l.id === id);
                    if (letter) openParchmentLetter(letter);
                });
            });
        }
    }

    function openParchmentLetter(letter) {
        audioManager.playEnvelopeOpen();
        showParchmentHandwrittenModal(
            letter.title,
            letter.content,
            "Yours Always, Aryan ❤️"
        );
    }

    // AUTHENTIC HANDWRITTEN PARCHMENT MODAL
    function showParchmentHandwrittenModal(title, textContent, signatureText) {
        let modal = document.getElementById('app-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'app-modal';
            modal.className = 'modal-overlay';
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <div class="modal-content parchment-modal-content envelope-3d-unfold">
                <button class="modal-close" id="modal-close-btn">&times;</button>
                <div class="parchment-wax-seal">💌</div>
                <h2 class="parchment-letter-title">${title}</h2>
                <div class="parchment-letter-body">${textContent}</div>
                <div class="parchment-letter-signature">${signatureText}</div>
            </div>
        `;

        modal.classList.remove('hidden');

        document.getElementById('modal-close-btn').addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.add('hidden');
        });
    }

    // -------------------------------------------------------------
    // 9. TAB 4: PHYSICAL PASTEL PAPER COUPON STORE (CLEAN & HIGH CONTRAST)
    // -------------------------------------------------------------
    function initCouponStoreSection() {
        const storeGrid = document.getElementById('coupons-grid');
        if (!storeGrid) return;

        // Render clean physical pastel paper coupons
        let html = CONFIG.coupons.map(c => `
            <div class="coupon-card">
                <div class="coupon-title">${c.title}</div>
                <div class="coupon-desc">${c.description}</div>
                <div class="coupon-footer">
                    <div class="coupon-cost">${c.costHugs} Hugs + ${c.costKisses} Kisses</div>
                    <button class="btn-add-cart-pastel" data-id="${c.id}">+ Add</button>
                </div>
            </div>
        `).join('');

        // Render Custom Coupon Card as a Gold Pastel Stub
        html += `
            <div class="coupon-card custom-pastel-card" id="btn-open-custom-coupon">
                <div class="coupon-title">Create Custom Coupon</div>
                <div class="coupon-desc">Type your own custom favor or romantic wish for Aryan to fulfill!</div>
                <div class="coupon-footer">
                    <div class="coupon-cost">200 Hugs + 200 Kisses</div>
                    <button class="btn-create-custom-pastel">+ Create</button>
                </div>
            </div>
        `;

        storeGrid.innerHTML = html;

        // Add to cart click handlers
        storeGrid.querySelectorAll('.btn-add-cart-pastel').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.dataset.id;
                const coupon = CONFIG.coupons.find(c => c.id === id);
                if (coupon) {
                    audioManager.playPop();
                    state.cart.push(coupon);
                    updateCartBadge();
                    btn.textContent = "✓ Added";
                    setTimeout(() => btn.textContent = "+ Add", 1000);
                }
            });
        });

        // Open Custom Coupon Modal
        const customBtn = document.getElementById('btn-open-custom-coupon');
        if (customBtn) {
            customBtn.addEventListener('click', openCustomCouponModal);
        }
    }

    function openCustomCouponModal() {
        audioManager.playChime();
        showModal("Create Your Custom Coupon ✨", `
            <div style="display: flex; flex-direction: column; gap: 1rem; padding: 0.5rem;">
                <p style="color: var(--text-card-secondary); font-size: 0.95rem;">
                    Type your secret wish or romantic favor below! Price is fixed at <strong>200 Hugs + 200 Kisses</strong>.
                </p>
                <div>
                    <label style="font-size: 0.85rem; color: var(--rose-gold); font-weight: 600; display: block; margin-bottom: 0.4rem;">Coupon Title / Wish:</label>
                    <input type="text" id="custom-title-input" class="password-input" style="text-align: left; letter-spacing: 0;" placeholder="e.g. Treat me to my favorite dessert next week 🍨">
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--rose-gold); font-weight: 600; display: block; margin-bottom: 0.4rem;">Description / Details:</label>
                    <textarea id="custom-desc-input" class="password-input" style="text-align: left; letter-spacing: 0; min-height: 80px; resize: vertical;" placeholder="Add any specific demands or rules..."></textarea>
                </div>
                <div style="background: rgba(30,41,59,0.9); padding: 0.8rem; border-radius: 12px; text-align: center; border: 1px solid var(--gold-accent);">
                    <span style="color: var(--gold-accent); font-weight: bold;">Price: 200 Hugs + 200 Kisses</span>
                </div>
                <button class="btn-primary" id="btn-submit-custom-coupon" style="margin-top: 0.5rem;">Add Custom Coupon To Cart 🎟️</button>
            </div>
        `);

        document.getElementById('btn-submit-custom-coupon').addEventListener('click', () => {
            const titleVal = document.getElementById('custom-title-input').value.trim();
            const descVal = document.getElementById('custom-desc-input').value.trim();

            if (!titleVal) {
                alert("Please enter a title for your custom coupon!");
                return;
            }

            const customCoupon = {
                id: `custom_${Date.now()}`,
                title: `✨ Custom: ${titleVal}`,
                description: descVal || "Exclusive custom romantic wish for Aryan to fulfill!",
                costHugs: 200,
                costKisses: 200
            };

            audioManager.playFanfare();
            state.cart.push(customCoupon);
            updateCartBadge();

            document.getElementById('app-modal').classList.add('hidden');
            openCartDrawer();
        });
    }

    function updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        if (badge) badge.textContent = state.cart.length;
    }

    function openCartDrawer() {
        audioManager.playChime();
        
        if (state.cart.length === 0) {
            showModal("Your Coupon Cart", `
                <div style="text-align: center; padding: 2rem;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🛒</div>
                    <p style="color: var(--text-secondary);">Your cart is empty! Add some sweet coupons first.</p>
                </div>
            `);
            return;
        }

        const totalHugs = state.cart.reduce((sum, item) => sum + item.costHugs, 0);
        const totalKisses = state.cart.reduce((sum, item) => sum + item.costKisses, 0);

        showModal("Checkout Coupon Order 🎟️", `
            <div>
                <div style="max-height: 200px; overflow-y: auto; margin-bottom: 1.5rem;">
                    ${state.cart.map((item, idx) => `
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0; border-bottom: 1px solid rgba(226,177,177,0.1);">
                            <div>🎟️ ${item.title}</div>
                            <button style="background: none; border: none; color: #f87171; cursor: pointer; font-size: 1.1rem;" onclick="window.removeItemFromCart(${idx})">✕</button>
                        </div>
                    `).join('')}
                </div>
                <div style="background: rgba(30,41,59,0.8); padding: 1rem; border-radius: 14px; margin-bottom: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span>Total Hugs Required:</span>
                        <strong style="color: var(--pink-accent);">${totalHugs} Hugs</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span>Total Kisses Required:</span>
                        <strong style="color: var(--rose-gold);">${totalKisses} Kisses</strong>
                    </div>
                </div>
                <button class="btn-primary" style="width: 100%;" id="btn-proceed-checkout">Pay With Hugs & Redeem Pass 🎉</button>
            </div>
        `);

        document.getElementById('btn-proceed-checkout').addEventListener('click', processCheckout);
    }

    window.removeItemFromCart = function(index) {
        state.cart.splice(index, 1);
        updateCartBadge();
        openCartDrawer();
    };

    function processCheckout() {
        audioManager.playFanfare();

        const totalHugs = state.cart.reduce((sum, item) => sum + item.costHugs, 0);
        const totalKisses = state.cart.reduce((sum, item) => sum + item.costKisses, 0);
        const orderId = `BDAY-DAKSHITA-${Math.floor(1000 + Math.random() * 9000)}`;

        showModal("Order Confirmed! 💖", `
            <div>
                <div class="receipt-ticket" id="receipt-ticket">
                    <div class="receipt-header">
                        <h3>DAKSHITA COUPON PASS</h3>
                        <p>Order #${orderId}</p>
                        <p>${new Date().toLocaleDateString()}</p>
                    </div>
                    <div>
                        ${state.cart.map(i => `
                            <div class="receipt-item">
                                <span>${i.title}</span>
                                <span>1x</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="receipt-total">
                        <span>TOTAL PAID:</span>
                        <span>${totalHugs} Hugs & ${totalKisses} Kisses</span>
                    </div>
                </div>
                <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                    <button class="btn-primary" style="flex: 1;" onclick="window.print()">🖨️ Print / Save Ticket</button>
                </div>
            </div>
        `);

        state.cart = [];
        updateCartBadge();
    }

    // -------------------------------------------------------------
    // 10. TAB 5: HINDI YOUTUBE POEM PLAYLIST
    // -------------------------------------------------------------
    function initPoemPlaylistSection() {
        const poemContainer = document.getElementById('poem-lines');
        const tracksGrid = document.getElementById('tracks-grid');

        if (poemContainer) {
            poemContainer.innerHTML = CONFIG.songPoem.map(item => `
                <div class="poem-line">${item.poemLine}</div>
            `).join('');
        }

        if (tracksGrid) {
            tracksGrid.innerHTML = CONFIG.songPoem.map(item => `
                <div class="track-card" data-video="${item.videoId}" data-title="${item.title}">
                    <div class="icon">🎵</div>
                    <div class="track-info">
                        <div class="song-title">${item.title}</div>
                        <div class="song-artist">${item.artist}</div>
                    </div>
                </div>
            `).join('');

            tracksGrid.querySelectorAll('.track-card').forEach(card => {
                card.addEventListener('click', () => {
                    const videoId = card.dataset.video;
                    const title = card.dataset.title;
                    audioManager.playPop();
                    showModal(`Playing: ${title}`, `
                        <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 16px;">
                            <iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1" 
                                    style="position: absolute; top:0; left:0; width:100%; height:100%; border:0;" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowfullscreen>
                            </iframe>
                        </div>
                    `);
                });
            });
        }
    }

    // -------------------------------------------------------------
    // 11. GENERAL MODAL UTILITY
    // -------------------------------------------------------------
    function showModal(title, contentHtml) {
        let modal = document.getElementById('app-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'app-modal';
            modal.className = 'modal-overlay';
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close" id="modal-close-btn">&times;</button>
                <h2 style="font-family: var(--font-serif); color: var(--rose-gold); margin-bottom: 1rem; text-align: center;">${title}</h2>
                <div>${contentHtml}</div>
            </div>
        `;

        modal.classList.remove('hidden');

        document.getElementById('modal-close-btn').addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.add('hidden');
        });
    }
});
