// CS2 Skin Upgrade Simulator - Full Game & UI Engine
(function() {
    'use strict';

    // Game State
    const state = {
        balance: 1000.00,
        inventory: [],
        history: [],
        wagerMode: 'item',
        betItem: null,
        betCash: 10.00,
        targetItem: null,
        rollDirection: 'under',
        houseEdge: 0.00,
        isSpinning: false,
        fastSpin: false,
        currentRotation: 0,
        pickerMode: 'target',
        marketFilter: 'all',
        pickerFilter: 'all'
    };

    const CIRCUMFERENCE = 2 * Math.PI * 140;

    // Case definitions
    const CASES = [
        {
            id: 'case-kilowatt',
            name: 'Kilowatt Case',
            price: 2.50,
            image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frHcVuPb2avY1J66TW2eRxbkjtLA4GnDkxsZ2t2vVzdf4ICmUZlJ2C5F2TPlK7EdzR0vWk',
            items: [
                'AK-47 | Inheritance', 'AWP | Chrome Cannon', 'M4A1-S | Black Lotus',
                'USP-S | Jawbreaker', 'Zeus x27 | Olympus', 'Five-SeveN | Hybrid',
                'MP9 | Featherweight', '★ Kukri Knife | Fade', '★ Kukri Knife | Slaughter'
            ]
        },
        {
            id: 'case-revolution',
            name: 'Revolution Case',
            price: 2.50,
            image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frHcVuPaoafU1JqiVWWSVkux15OQ8Giiylk0k5mvTnIqpd3PCaQIhWMYkE_lK7EcNeCKW-w',
            items: [
                'AK-47 | Head Shot', 'M4A4 | Temukau', 'AWP | Duality',
                'P90 | Neoqueen', 'MAC-10 | Sakkaku', 'Glock-18 | Umbral Rabbit',
                '★ Specialist Gloves | Vice', '★ Driver Gloves | King Snake'
            ]
        },
        {
            id: 'case-dreams',
            name: 'Dreams & Nightmares Case',
            price: 2.50,
            image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frHUVt_b6PfY1JfOSXDXJxbgjtLFqHnDqx0Qmtm_Vzdf4ICmUZlJ2C5F2TPlK7EdjN0FcPg',
            items: [
                'AK-47 | Nightwish', 'MP9 | Starlight Protector', 'Dual Berettas | Melondrama',
                'FAMAS | Rapid Eye Movement', 'USP-S | Ticket to Hell',
                '★ Butterfly Knife | Doppler', '★ Butterfly Knife | Fade'
            ]
        },
        {
            id: 'case-recoil',
            name: 'Recoil Case',
            price: 2.50,
            image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frHcVuPb2avY1J66TW2eRxbkjtLA4GnDkxsZ2t2vVzdf4ICmUZlJ2C5F2TPlK7EdzR0vWk',
            items: [
                'USP-S | Printstream', 'AK-47 | Ice Cooled', 'Sawed-Off | Kiss♥Love',
                'SG 553 | Dragon Tech', 'P250 | Visions',
                '★ Karambit | Doppler', '★ Karambit | Fade'
            ]
        }
    ];

    function init() {
        loadSavedData();
        setupInitialSelection();
        setupTicker();
        renderUpgrader();
        renderCases();
        renderMarketSkins();
        renderInventory();
        renderHistory();
        applyTranslations();
        updateBalanceUI();

        const langSelect = document.getElementById('lang-select');
        if (langSelect) langSelect.value = window.currentLang;
    }

    function loadSavedData() {
        try {
            const savedBal = localStorage.getItem('cs2_balance');
            if (savedBal !== null) state.balance = parseFloat(savedBal) || 1000.00;

            const savedInv = localStorage.getItem('cs2_inventory');
            if (savedInv) {
                state.inventory = JSON.parse(savedInv);
            } else {
                const starterNames = ['AK-47 | Slate', 'USP-S | Cortex', 'AWP | Atheris', 'Glock-18 | Vogue'];
                const skinsDb = window.SKINS_DATABASE || [];
                starterNames.forEach(name => {
                    const match = skinsDb.find(s => s.name.includes(name) || name.includes(s.name));
                    if (match) {
                        state.inventory.push({ ...match, uid: 'inv-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5) });
                    }
                });
                saveInventory();
            }

            const savedHist = localStorage.getItem('cs2_history');
            if (savedHist) state.history = JSON.parse(savedHist);
        } catch (e) {
            console.error('Storage load error:', e);
        }
    }

    function saveBalance() {
        localStorage.setItem('cs2_balance', state.balance.toFixed(2));
        updateBalanceUI();
    }

    function saveInventory() {
        localStorage.setItem('cs2_inventory', JSON.stringify(state.inventory));
        renderInventory();
        updateInventoryBadge();
    }

    function saveHistory() {
        localStorage.setItem('cs2_history', JSON.stringify(state.history));
        renderHistory();
    }

    function updateBalanceUI() {
        const balEl = document.getElementById('user-balance');
        if (balEl) balEl.textContent = state.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function updateInventoryBadge() {
        const badge = document.getElementById('inv-count-badge');
        if (badge) badge.textContent = state.inventory.length;
    }

    function setupInitialSelection() {
        const skinsDb = window.SKINS_DATABASE || [];
        if (state.inventory.length > 0) {
            state.betItem = state.inventory[0];
        }

        const betVal = getBetValue();
        const targetCand = skinsDb.find(s => s.price >= betVal * 2.0) || skinsDb[skinsDb.length - 1];
        state.targetItem = targetCand;
    }

    function getBetValue() {
        if (state.wagerMode === 'cash') {
            return Math.max(0.10, state.betCash);
        } else {
            return state.betItem ? state.betItem.price : 10.00;
        }
    }

    function getTargetValue() {
        return state.targetItem ? state.targetItem.price : 20.00;
    }

    function calculateOdds() {
        const betVal = getBetValue();
        const targetVal = getTargetValue();

        if (betVal <= 0 || targetVal <= 0) return { chance: 0, mult: 0, winRange: '0.00' };

        const fairChance = (betVal / targetVal) * 100;
        const actualChance = fairChance * (1 - state.houseEdge);

        const chance = Math.min(95.00, Math.max(0.01, actualChance));
        const mult = (100 / chance);

        let winMin = 0.00;
        let winMax = chance;

        if (state.rollDirection === 'over') {
            winMin = 100.00 - chance;
            winMax = 100.00;
        }

        return {
            chance: parseFloat(chance.toFixed(2)),
            mult: parseFloat(mult.toFixed(2)),
            winMin: parseFloat(winMin.toFixed(2)),
            winMax: parseFloat(winMax.toFixed(2)),
            winRange: `${winMin.toFixed(2)} - ${winMax.toFixed(2)}`
        };
    }

    function renderUpgrader() {
        const odds = calculateOdds();

        const betCard = document.getElementById('selected-bet-card');
        const betEmpty = document.getElementById('bet-empty-slot');
        const itemContainer = document.getElementById('wager-item-container');
        const cashContainer = document.getElementById('wager-cash-container');

        if (state.wagerMode === 'cash') {
            itemContainer.style.display = 'none';
            cashContainer.style.display = 'flex';
            document.getElementById('tab-mode-cash').classList.add('active');
            document.getElementById('tab-mode-item').classList.remove('active');
        } else {
            itemContainer.style.display = 'flex';
            cashContainer.style.display = 'none';
            document.getElementById('tab-mode-item').classList.add('active');
            document.getElementById('tab-mode-cash').classList.remove('active');

            if (state.betItem) {
                betCard.style.display = 'flex';
                betEmpty.style.display = 'none';
                document.getElementById('bet-skin-img').src = state.betItem.image || getFallbackSkinImage(state.betItem);
                document.getElementById('bet-skin-name').textContent = state.betItem.name;
                document.getElementById('bet-skin-rarity').textContent = state.betItem.rarity;
                document.getElementById('bet-skin-price').textContent = state.betItem.price.toFixed(2);
                betCard.style.setProperty('--card-accent', state.betItem.rarity_color || '#4b69ff');
            } else {
                betCard.style.display = 'none';
                betEmpty.style.display = 'flex';
            }
        }

        if (state.targetItem) {
            const targetCard = document.getElementById('selected-target-card');
            document.getElementById('target-skin-img').src = state.targetItem.image || getFallbackSkinImage(state.targetItem);
            document.getElementById('target-skin-name').textContent = state.targetItem.name;
            document.getElementById('target-skin-rarity').textContent = state.targetItem.rarity;
            document.getElementById('target-skin-price').textContent = state.targetItem.price.toFixed(2);
            targetCard.style.setProperty('--card-accent', state.targetItem.rarity_color || '#eb4b4b');
        }

        const chanceEl = document.getElementById('wheel-chance-text');
        const multEl = document.getElementById('wheel-mult-text');
        const rangeEl = document.getElementById('wheel-range-text');
        const winArc = document.getElementById('wheel-win-circle');

        if (chanceEl) chanceEl.textContent = odds.chance.toFixed(2);
        if (multEl) multEl.textContent = odds.mult.toFixed(2);
        if (rangeEl) rangeEl.textContent = odds.winRange;

        const arcLength = (odds.chance / 100) * CIRCUMFERENCE;
        let arcOffset = 0;
        if (state.rollDirection === 'over') {
            arcOffset = -((100 - odds.chance) / 100) * CIRCUMFERENCE;
        }

        if (winArc) {
            winArc.setAttribute('stroke-dasharray', `${arcLength} ${CIRCUMFERENCE}`);
            winArc.setAttribute('stroke-dashoffset', `${arcOffset}`);
        }

        const dirUnder = document.getElementById('btn-dir-under');
        const dirOver = document.getElementById('btn-dir-over');
        if (state.rollDirection === 'under') {
            dirUnder.classList.add('active');
            dirOver.classList.remove('active');
        } else {
            dirOver.classList.add('active');
            dirUnder.classList.remove('active');
        }
    }

    window.switchView = function(viewName) {
        window.soundEngine.playClick();
        document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

        const targetSec = document.getElementById(`view-${viewName}`);
        const targetBtn = document.getElementById(`nav-btn-${viewName}`);

        if (targetSec) targetSec.classList.add('active');
        if (targetBtn) targetBtn.classList.add('active');

        if (viewName === 'inventory') renderInventory();
        if (viewName === 'market') renderMarketSkins();
        if (viewName === 'history') renderHistory();
    };

    window.setWagerMode = function(mode) {
        window.soundEngine.playClick();
        state.wagerMode = mode;
        renderUpgrader();
    };

    window.onCashInputChange = function(val) {
        const num = parseFloat(val);
        if (!isNaN(num) && num > 0) {
            state.betCash = num;
            renderUpgrader();
        }
    };

    window.setBetCash = function(amount) {
        window.soundEngine.playClick();
        state.betCash = amount;
        document.getElementById('cash-bet-input').value = amount.toFixed(2);
        renderUpgrader();
    };

    window.multiplyCashBet = function(factor) {
        window.soundEngine.playClick();
        state.betCash = Math.max(0.10, Math.round(state.betCash * factor * 100) / 100);
        document.getElementById('cash-bet-input').value = state.betCash.toFixed(2);
        renderUpgrader();
    };

    window.setRollDirection = function(dir) {
        window.soundEngine.playClick();
        state.rollDirection = dir;
        renderUpgrader();
    };

    window.toggleEdgeMode = function() {
        window.soundEngine.playClick();
        if (state.houseEdge === 0.00) {
            state.houseEdge = 0.05;
            document.getElementById('edge-label').textContent = window.t('houseEdgeMode');
        } else {
            state.houseEdge = 0.00;
            document.getElementById('edge-label').textContent = window.t('fairMode');
        }
        renderUpgrader();
    };

    window.pickTargetByMultiplier = function(mult) {
        window.soundEngine.playClick();
        document.querySelectorAll('.btn-mult').forEach(b => b.classList.remove('active'));
        if (event && event.target) event.target.classList.add('active');

        const betVal = getBetValue();
        const targetDesiredPrice = betVal * mult;
        const skinsDb = window.SKINS_DATABASE || [];

        let closest = skinsDb[0];
        let minDiff = Math.abs(closest.price - targetDesiredPrice);

        for (const item of skinsDb) {
            const diff = Math.abs(item.price - targetDesiredPrice);
            if (diff < minDiff) {
                minDiff = diff;
                closest = item;
            }
        }

        state.targetItem = closest;
        renderUpgrader();
    };

    window.executeUpgrade = function() {
        if (state.isSpinning) return;

        const betVal = getBetValue();
        if (state.wagerMode === 'cash') {
            if (state.balance < betVal) {
                window.soundEngine.playLoss();
                openBalanceModal();
                alert(window.t('emptyInventory') || "Balansingiz yetarli emas! Demo balansni to'ldiring.");
                return;
            }
        } else {
            if (!state.betItem) {
                openItemPickerModal('bet');
                return;
            }
        }

        if (!state.targetItem) {
            openItemPickerModal('target');
            return;
        }

        state.isSpinning = true;
        const upgradeBtn = document.getElementById('btn-upgrade-action');
        upgradeBtn.disabled = true;
        upgradeBtn.classList.add('spinning');
        upgradeBtn.textContent = window.t('spinning');

        window.soundEngine.playCharge();

        const odds = calculateOdds();
        const rolledNumber = parseFloat((Math.random() * 100).toFixed(2));

        let isWin = false;
        if (state.rollDirection === 'under') {
            isWin = (rolledNumber <= odds.chance);
        } else {
            isWin = (rolledNumber >= (100.00 - odds.chance));
        }

        const landingDegrees = rolledNumber * 3.6;
        const fullSpins = state.fastSpin ? 2 : 5;
        const spinDuration = state.fastSpin ? 800 : 4000;

        state.currentRotation += (fullSpins * 360) + (landingDegrees - (state.currentRotation % 360));
        if (state.currentRotation < 0) state.currentRotation += 360 * fullSpins;

        const pointer = document.getElementById('wheel-pointer');
        pointer.style.transition = `transform ${spinDuration}ms cubic-bezier(0.12, 0.8, 0.25, 1)`;
        pointer.style.transform = `rotate(${state.currentRotation}deg)`;

        let tickInterval = 60;
        let tickTimer = null;
        const startTime = Date.now();

        function runTicks() {
            const elapsed = Date.now() - startTime;
            if (elapsed >= spinDuration) {
                clearTimeout(tickTimer);
                return;
            }
            window.soundEngine.playTick(1.0 - (elapsed / spinDuration) * 0.4);
            const progress = elapsed / spinDuration;
            tickInterval = 60 + Math.pow(progress, 3) * 350;
            tickTimer = setTimeout(runTicks, tickInterval);
        }
        runTicks();

        setTimeout(() => {
            state.isSpinning = false;
            upgradeBtn.disabled = false;
            upgradeBtn.classList.remove('spinning');
            upgradeBtn.textContent = window.t('upgradeBtn');

            applyUpgradeResult(isWin, rolledNumber, odds);
        }, spinDuration + 100);
    };

    function applyUpgradeResult(isWin, rolledNumber, odds) {
        const betSkinName = state.wagerMode === 'cash' ? `$${state.betCash.toFixed(2)}` : state.betItem.name;
        const targetSkin = { ...state.targetItem };

        if (state.wagerMode === 'cash') {
            state.balance -= state.betCash;
        } else {
            const idx = state.inventory.findIndex(x => x.uid === state.betItem.uid);
            if (idx !== -1) {
                state.inventory.splice(idx, 1);
            }
            state.betItem = state.inventory.length > 0 ? state.inventory[0] : null;
        }

        if (isWin) {
            window.soundEngine.playWin();
            const wonSkinWithUid = {
                ...targetSkin,
                uid: 'inv-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5)
            };
            state.inventory.unshift(wonSkinWithUid);

            if (state.wagerMode === 'item' && !state.betItem) {
                state.betItem = wonSkinWithUid;
            }

            showResultModal(true, targetSkin, rolledNumber, odds);
        } else {
            window.soundEngine.playLoss();
            showResultModal(false, targetSkin, rolledNumber, odds);
        }

        const record = {
            id: 'roll-' + Date.now(),
            time: new Date().toLocaleTimeString(),
            bet: betSkinName,
            target: targetSkin.name,
            chance: odds.chance,
            roll: rolledNumber,
            isWin: isWin
        };
        state.history.unshift(record);
        if (state.history.length > 50) state.history.pop();

        addLiveTickerItem(record);

        saveBalance();
        saveInventory();
        saveHistory();
        renderUpgrader();
    }

    function showResultModal(isWin, targetSkin, rolledNumber, odds) {
        const modal = document.getElementById('result-modal');
        const popup = document.getElementById('result-popup-card');
        const title = document.getElementById('result-title-text');
        const img = document.getElementById('result-skin-img');
        const name = document.getElementById('result-skin-name');
        const price = document.getElementById('result-skin-price');
        const rollInfo = document.getElementById('result-roll-info');

        popup.className = 'result-popup ' + (isWin ? 'win' : 'loss');
        title.textContent = isWin ? window.t('winTitle') : window.t('lossTitle');
        img.src = targetSkin.image || getFallbackSkinImage(targetSkin);
        name.textContent = targetSkin.name;
        price.textContent = targetSkin.price.toFixed(2);

        rollInfo.textContent = `${window.t('colRoll')}: ${rolledNumber.toFixed(2)} | ${window.t('winRange')}: ${odds.winRange} (${isWin ? window.t('statusWin') : window.t('statusLoss')})`;

        modal.classList.add('active');
    }

    window.closeModal = function(modalId) {
        window.soundEngine.playClick();
        const m = document.getElementById(modalId);
        if (m) m.classList.remove('active');
    };

    window.openBalanceModal = function() {
        window.soundEngine.playClick();
        document.getElementById('balance-modal').classList.add('active');
    };

    window.addDemoBalance = function(amount) {
        window.soundEngine.playWin();
        state.balance += amount;
        saveBalance();
        closeModal('balance-modal');
    };

    window.resetDemoBalance = function() {
        window.soundEngine.playClick();
        state.balance = 1000.00;
        saveBalance();
        closeModal('balance-modal');
    };

    window.openItemPickerModal = function(mode) {
        window.soundEngine.playClick();
        state.pickerMode = mode;
        const modal = document.getElementById('skin-picker-modal');
        const title = document.getElementById('picker-modal-title');
        title.textContent = mode === 'bet' ? window.t('selectItemBtn') : window.t('selectTargetBtn');
        document.getElementById('picker-search').value = '';
        state.pickerFilter = 'all';

        document.querySelectorAll('#picker-filter-tags .filter-tag').forEach(t => {
            t.classList.toggle('active', t.getAttribute('data-rarity') === 'all');
        });

        renderPickerItems();
        modal.classList.add('active');
    };

    window.setPickerFilter = function(rarity, btn) {
        window.soundEngine.playClick();
        state.pickerFilter = rarity;
        document.querySelectorAll('#picker-filter-tags .filter-tag').forEach(t => t.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderPickerItems();
    };

    window.renderPickerItems = function() {
        const grid = document.getElementById('picker-skins-grid');
        const searchVal = (document.getElementById('picker-search').value || '').toLowerCase();
        grid.innerHTML = '';

        let items = (state.pickerMode === 'bet') ? state.inventory : (window.SKINS_DATABASE || []);

        items = items.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchVal);
            const matchesRarity = (state.pickerFilter === 'all') || (item.rarity === state.pickerFilter);
            return matchesSearch && matchesRarity;
        });

        if (items.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:30px; color:var(--text-muted);">${window.t('emptyInventory')}</div>`;
            return;
        }

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'skin-item-card';
            card.style.setProperty('--item-rarity-color', item.rarity_color || '#4b69ff');
            card.innerHTML = `
                <img src="${item.image || getFallbackSkinImage(item)}" class="skin-item-img" alt="${item.name}">
                <div class="skin-item-name" title="${item.name}">${item.name}</div>
                <div class="skin-item-rarity">${item.rarity}</div>
                <div class="skin-item-price">$${item.price.toFixed(2)}</div>
            `;
            card.onclick = () => {
                selectPickerItem(item);
            };
            grid.appendChild(card);
        });
    };

    function selectPickerItem(item) {
        window.soundEngine.playClick();
        if (state.pickerMode === 'bet') {
            state.betItem = item;
            state.wagerMode = 'item';
        } else {
            state.targetItem = item;
        }
        closeModal('skin-picker-modal');
        renderUpgrader();
    }

    function renderInventory() {
        const grid = document.getElementById('inventory-grid');
        const emptyMsg = document.getElementById('inventory-empty-msg');
        const countVal = document.getElementById('inv-count-val');
        const totalVal = document.getElementById('inv-total-value');
        const sellAllBtn = document.getElementById('btn-sell-all');

        if (!grid) return;
        grid.innerHTML = '';

        let total = 0;
        state.inventory.forEach(s => total += s.price);

        if (countVal) countVal.textContent = state.inventory.length;
        if (totalVal) totalVal.textContent = total.toFixed(2);
        if (sellAllBtn) sellAllBtn.textContent = `${window.t('sellAllBtn')}${total.toFixed(2)})`;

        if (state.inventory.length === 0) {
            if (emptyMsg) emptyMsg.style.display = 'block';
            return;
        } else {
            if (emptyMsg) emptyMsg.style.display = 'none';
        }

        state.inventory.forEach((item) => {
            const card = document.createElement('div');
            card.className = 'skin-item-card';
            card.style.setProperty('--item-rarity-color', item.rarity_color || '#4b69ff');
            card.innerHTML = `
                <img src="${item.image || getFallbackSkinImage(item)}" class="skin-item-img" alt="${item.name}">
                <div class="skin-item-name" title="${item.name}">${item.name}</div>
                <div class="skin-item-rarity">${item.rarity}</div>
                <div class="skin-item-price">$${item.price.toFixed(2)}</div>
                <div class="inv-card-actions">
                    <button class="inv-btn-upgrade" onclick="useItemForUpgrade('${item.uid}')">Upgrade ⚡</button>
                    <button class="inv-btn-sell" onclick="sellInventoryItem('${item.uid}')">${window.t('sellBtn')}</button>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    window.sellInventoryItem = function(uid) {
        window.soundEngine.playWin();
        const idx = state.inventory.findIndex(x => x.uid === uid);
        if (idx !== -1) {
            const item = state.inventory[idx];
            state.balance += item.price;
            state.inventory.splice(idx, 1);
            if (state.betItem && state.betItem.uid === uid) {
                state.betItem = state.inventory.length > 0 ? state.inventory[0] : null;
            }
            saveBalance();
            saveInventory();
            renderUpgrader();
        }
    };

    window.sellAllInventory = function() {
        if (state.inventory.length === 0) return;
        window.soundEngine.playWin();
        let total = 0;
        state.inventory.forEach(s => total += s.price);
        state.balance += total;
        state.inventory = [];
        state.betItem = null;
        saveBalance();
        saveInventory();
        renderUpgrader();
    };

    window.useItemForUpgrade = function(uid) {
        const match = state.inventory.find(x => x.uid === uid);
        if (match) {
            state.betItem = match;
            state.wagerMode = 'item';
            switchView('upgrader');
            renderUpgrader();
        }
    };

    function renderCases() {
        const grid = document.getElementById('cases-grid-list');
        if (!grid) return;
        grid.innerHTML = '';

        CASES.forEach(c => {
            const card = document.createElement('div');
            card.className = 'case-card';
            card.innerHTML = `
                <img src="${c.image}" class="case-img" alt="${c.name}">
                <div class="case-name">${c.name}</div>
                <div class="case-price">$${c.price.toFixed(2)}</div>
                <button class="btn-open-case" onclick="openCaseModal('${c.id}')">${window.t('openCaseBtn')}</button>
            `;
            grid.appendChild(card);
        });
    }

    window.openCaseModal = function(caseId) {
        const c = CASES.find(x => x.id === caseId);
        if (!c) return;

        if (state.balance < c.price) {
            window.soundEngine.playLoss();
            openBalanceModal();
            return;
        }

        state.balance -= c.price;
        saveBalance();

        window.soundEngine.playCharge();

        const modal = document.getElementById('case-open-modal');
        const title = document.getElementById('case-modal-title');
        const reel = document.getElementById('case-reel-strip');
        const reveal = document.getElementById('case-won-reveal');
        const closeBtn = document.getElementById('btn-close-case-modal');

        title.textContent = `${c.name} - Ochilmoqda...`;
        reveal.style.display = 'none';
        closeBtn.style.display = 'none';
        modal.classList.add('active');

        const skinsDb = window.SKINS_DATABASE || [];
        const winningSkin = pickRandomCaseSkin(c, skinsDb);

        reel.innerHTML = '';
        reel.style.transition = 'none';
        reel.style.transform = 'translateX(0px)';

        const reelItems = [];
        for (let i = 0; i < 60; i++) {
            if (i === 45) {
                reelItems.push(winningSkin);
            } else {
                const randItem = skinsDb[Math.floor(Math.random() * skinsDb.length)];
                reelItems.push(randItem);
            }
        }

        reelItems.forEach(item => {
            const div = document.createElement('div');
            div.className = 'reel-item';
            div.style.setProperty('--item-rarity-color', item.rarity_color || '#4b69ff');
            div.innerHTML = `
                <img src="${item.image || getFallbackSkinImage(item)}" alt="${item.name}">
                <div class="reel-item-name">${item.name}</div>
            `;
            reel.appendChild(div);
        });

        setTimeout(() => {
            const itemWidth = 180;
            const containerWidth = 720;
            const targetOffset = (45 * itemWidth) - (containerWidth / 2) + (itemWidth / 2) + (Math.random() * 80 - 40);

            reel.style.transition = 'transform 5s cubic-bezier(0.08, 0.85, 0.15, 1)';
            reel.style.transform = `translateX(-${targetOffset}px)`;

            let tickCount = 0;
            const tickInterval = setInterval(() => {
                window.soundEngine.playTick(1.2 - (tickCount / 40) * 0.4);
                tickCount++;
                if (tickCount >= 35) clearInterval(tickInterval);
            }, 120);

            setTimeout(() => {
                window.soundEngine.playWin();
                closeBtn.style.display = 'block';
                reveal.style.display = 'block';
                document.getElementById('case-won-name').textContent = winningSkin.name;
                document.getElementById('case-won-price').textContent = `$${winningSkin.price.toFixed(2)}`;

                state.inventory.unshift({
                    ...winningSkin,
                    uid: 'inv-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5)
                });
                saveInventory();
            }, 5200);
        }, 100);
    };

    function pickRandomCaseSkin(caseObj, skinsDb) {
        const rand = Math.random() * 100;
        let targetRarity = 'Mil-Spec';

        if (rand < 0.26) targetRarity = 'Extraordinary';
        else if (rand < 0.90) targetRarity = 'Covert';
        else if (rand < 4.10) targetRarity = 'Classified';
        else if (rand < 20.00) targetRarity = 'Restricted';
        else targetRarity = 'Mil-Spec';

        const pool = skinsDb.filter(s => s.rarity === targetRarity);
        if (pool.length > 0) {
            return pool[Math.floor(Math.random() * pool.length)];
        }
        return skinsDb[Math.floor(Math.random() * skinsDb.length)];
    }

    window.setMarketFilter = function(rarity, btn) {
        window.soundEngine.playClick();
        state.marketFilter = rarity;
        document.querySelectorAll('#market-filter-tags .filter-tag').forEach(t => t.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderMarketSkins();
    };

    window.renderMarketSkins = function() {
        const grid = document.getElementById('market-skins-grid');
        const searchInput = document.getElementById('market-search');
        if (!grid) return;
        const searchVal = (searchInput ? searchInput.value : '').toLowerCase();

        grid.innerHTML = '';
        let items = (window.SKINS_DATABASE || []).filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchVal);
            const matchesRarity = (state.marketFilter === 'all') || (item.rarity === state.marketFilter);
            return matchesSearch && matchesRarity;
        });

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'skin-item-card';
            card.style.setProperty('--item-rarity-color', item.rarity_color || '#4b69ff');
            card.innerHTML = `
                <img src="${item.image || getFallbackSkinImage(item)}" class="skin-item-img" alt="${item.name}">
                <div class="skin-item-name" title="${item.name}">${item.name}</div>
                <div class="skin-item-rarity">${item.rarity}</div>
                <div class="skin-item-price">$${item.price.toFixed(2)}</div>
                <button class="panel-action-btn" style="padding:6px; margin-top:8px; font-size:0.8rem;" onclick="buySkinFromMarket('${item.id}')">
                    ${window.t('buyBtn')}
                </button>
            `;
            grid.appendChild(card);
        });
    };

    window.buySkinFromMarket = function(skinId) {
        const item = (window.SKINS_DATABASE || []).find(x => x.id === skinId);
        if (!item) return;

        if (state.balance < item.price) {
            window.soundEngine.playLoss();
            openBalanceModal();
            return;
        }

        window.soundEngine.playWin();
        state.balance -= item.price;
        state.inventory.unshift({
            ...item,
            uid: 'inv-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5)
        });

        saveBalance();
        saveInventory();
        alert(`Siz muvaffaqiyatli xarid qildingiz: ${item.name}! Inventarga qo'shildi.`);
    };

    function renderHistory() {
        const tbody = document.getElementById('history-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';

        if (state.history.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:30px;">Hozircha o'yinlar tarixi mavjud emas</td></tr>`;
            return;
        }

        state.history.forEach(h => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${h.time}</td>
                <td style="font-weight:700;">${h.bet}</td>
                <td style="font-weight:700;">${h.target}</td>
                <td>${h.chance.toFixed(2)}%</td>
                <td style="font-variant-numeric:tabular-nums;">${h.roll.toFixed(2)}</td>
                <td><span class="badge-status ${h.isWin ? 'win' : 'loss'}">${h.isWin ? window.t('statusWin') : window.t('statusLoss')}</span></td>
            `;
            tbody.appendChild(tr);
        });
    }

    function setupTicker() {
        const ticker = document.getElementById('live-ticker');
        const dummyPlayers = ['s1mple_fan', 'ZywOo_99', 'm0NESY_cs', 'donk_rush', 'B1t_king', 'NiKo_deagle', 'ropz_aim', 'twistzz_hs'];
        const skinsDb = window.SKINS_DATABASE || [];

        for (let i = 0; i < 15; i++) {
            const p = dummyPlayers[Math.floor(Math.random() * dummyPlayers.length)];
            const target = skinsDb[Math.floor(Math.random() * skinsDb.length)];
            const isWin = Math.random() > 0.45;
            const chance = (Math.random() * 45 + 10).toFixed(1);

            const itemDiv = document.createElement('div');
            itemDiv.className = `ticker-item ${isWin ? 'win' : 'loss'}`;
            itemDiv.innerHTML = `
                <img src="${target.image || getFallbackSkinImage(target)}" alt="">
                <span><strong>${p}</strong> ${isWin ? '⚡ UPGRADED' : '❌ LOST'}: ${target.name} (${chance}%)</span>
            `;
            ticker.appendChild(itemDiv);
        }

        setInterval(() => {
            const p = dummyPlayers[Math.floor(Math.random() * dummyPlayers.length)];
            const target = skinsDb[Math.floor(Math.random() * skinsDb.length)];
            const isWin = Math.random() > 0.45;
            const chance = (Math.random() * 45 + 10).toFixed(1);

            const itemDiv = document.createElement('div');
            itemDiv.className = `ticker-item ${isWin ? 'win' : 'loss'}`;
            itemDiv.innerHTML = `
                <img src="${target.image || getFallbackSkinImage(target)}" alt="">
                <span><strong>${p}</strong> ${isWin ? '⚡ UPGRADED' : '❌ LOST'}: ${target.name} (${chance}%)</span>
            `;
            ticker.prepend(itemDiv);
            if (ticker.children.length > 25) {
                ticker.removeChild(ticker.lastChild);
            }
        }, 5000);
    }

    function addLiveTickerItem(record) {
        const ticker = document.getElementById('live-ticker');
        if (!ticker) return;

        const target = (window.SKINS_DATABASE || []).find(s => s.name === record.target) || { image: '' };
        const itemDiv = document.createElement('div');
        itemDiv.className = `ticker-item ${record.isWin ? 'win' : 'loss'}`;
        itemDiv.style.border = '2px solid var(--color-primary)';
        itemDiv.innerHTML = `
            <img src="${target.image || getFallbackSkinImage(target)}" alt="">
            <span><strong>YOU</strong> ${record.isWin ? '⚡ UPGRADED' : '❌ LOST'}: ${record.target} (${record.chance.toFixed(1)}%)</span>
        `;
        ticker.prepend(itemDiv);
    }

    window.toggleAudio = function() {
        const isEnabled = window.soundEngine.toggleMute();
        document.getElementById('sound-btn').textContent = isEnabled ? '🔊' : '🔇';
    };

    window.toggleFastSpin = function() {
        window.soundEngine.playClick();
        state.fastSpin = !state.fastSpin;
        document.getElementById('fast-spin-text').textContent = state.fastSpin ? 'Fast (0.8s)' : 'Normal (4s)';
        document.getElementById('fast-spin-btn').classList.toggle('active', state.fastSpin);
    };

    window.changeLanguage = function(lang) {
        window.soundEngine.playClick();
        window.currentLang = lang;
        localStorage.setItem('cs2_lang', lang);
        applyTranslations();
        renderUpgrader();
        renderCases();
        renderMarketSkins();
        renderInventory();
        renderHistory();
    };

    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = window.t(key);
            if (translation) el.textContent = translation;
        });

        const tickerLbl = document.getElementById('ticker-label');
        if (tickerLbl) tickerLbl.textContent = window.t('liveTickerPrefix');
    }

    function getFallbackSkinImage(item) {
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="200" height="140" viewBox="0 0 200 140">
                <rect width="200" height="140" rx="10" fill="#151b26"/>
                <circle cx="100" cy="70" r="45" fill="${item.rarity_color || '#4b69ff'}" opacity="0.15"/>
                <path d="M40 70 L90 50 L160 55 L150 75 L110 75 L100 95 L80 95 L85 75 Z" fill="${item.rarity_color || '#4b69ff'}"/>
                <text x="100" y="125" fill="#ffffff" font-size="11" font-family="sans-serif" text-anchor="middle" font-weight="bold">${item.name ? item.name.substring(0, 18) : 'CS2 SKIN'}</text>
            </svg>
        `);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
