// --- БАЗА ДАНИХ ПІЦИ (12 піц) ---
const PIZZAS = [
    { id: 1, name: "Неаполітанська Маргарита", price: 195, category: "класика", tag: "hit", img: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?q=80&w=400", description: "Автентична італійська піца з томатами, моцареллою та свіжим базиліком", ingredients: ["Томати Сан-Марцано", "Моцарела Буфала", "Базилік"] },
    { id: 2, name: "Пепероні Хот", price: 245, category: "м'ясні", tag: "spicy", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=400", description: "Набір різних видів гострого пепероні для справжніх любителів гарячого", ingredients: ["Подвійне Пепероні", "Моцарела", "Чилі", "Томатний соус"] },
    { id: 3, name: "Сирний Трюфель", price: 320, category: "преміум", tag: "new", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400", description: "Розкіш на одній тарілці: чотири види елітного сиру та аромат трюфеля", ingredients: ["Трюфельна паста", "Дорблю", "Пармезан", "Чедер", "Моцарела"] },
    { id: 4, name: "Гавайський Бриз", price: 230, category: "м'ясні", tag: "", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400", description: "Екзотична комбінація курки, ананаса та кукурудзи", ingredients: ["Копчена курка", "Ананас", "Кукурудза", "Вершковий соус"] },
    { id: 5, name: "М'ясний Бум", price: 340, category: "м'ясні", tag: "hit", img: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=400", description: "Рай для м'ясоїдів: бекон, шинка, салямі та мисливські ковбаски", ingredients: ["Бекон", "Шинка", "Салямі", "Мисливські ковбаски"] },
    { id: 6, name: "Веганська Мрія", price: 210, category: "вегетаріанські", tag: "", img: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?q=80&w=400", description: "Свіжа, яскрава та смачна піца для веганів та любителів овочів", ingredients: ["Болгарський перець", "Чері", "Гриби", "Оливки"] },
    { id: 7, name: "Кальцоне Скритий Скарб", price: 275, category: "класика", tag: "hit", img: "https://images.unsplash.com/photo-1599599810694-b5ac4dd21e2e?q=80&w=400", description: "Закритий кармашок з ріккотою, спінатом та м'ясом", ingredients: ["Ріккота", "Спінат", "Прошутто", "Моцарела"] },
    { id: 8, name: "Грибна Симфонія", price: 215, category: "вегетаріанські", tag: "new", img: "https://images.unsplash.com/photo-1571091718633-bc8eb8861f12?q=80&w=400", description: "П'ять видів лісних грибів з чесноком та пармезаном", ingredients: ["Гриби шампіньйони", "Гриби портобелло", "Гриби остерики", "Часник", "Пармезан"] },
    { id: 9, name: "Креветковий Делікатес", price: 385, category: "морські", tag: "new", img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=400", description: "Свіжі креветки з часником, оливковою олією та лимоном", ingredients: ["Креветки", "Часник", "Оливкова олія", "Лимон", "Пармезан"] },
    { id: 10, name: "Барбекю М'ясо", price: 310, category: "м'ясні", tag: "", img: "https://images.unsplash.com/photo-1593246000981-19aa6b2f5e51?q=80&w=400", description: "М'ясна піца в соусі барбекю з курицею та беконом", ingredients: ["Курка барбекю", "Бекон", "Червона цибуля", "Соус барбекю"] },
    { id: 11, name: "Четири Сири", price: 280, category: "класика", tag: "hit", img: "https://images.unsplash.com/photo-1595521624873-f5b3e8c4c91f?q=80&w=400", description: "Класична італійська піца з чотирма видами сиру", ingredients: ["Моцарела", "Пармезан", "Горгонзола", "Фета"] },
    { id: 12, name: "Осяча Корона", price: 250, category: "вегетаріанські", tag: "spicy", img: "https://images.unsplash.com/photo-1589190882276-6f06f1097c01?q=80&w=400", description: "Українська нотка в італійській піці: цибуля, перець та домашні приправи", ingredients: ["Червона цибуля", "Болгарський перець", "Помідори", "Органічні приправи"] }
];

const AVAILABLE_INGREDIENTS = [
    { name: "Сирні бортики", price: 45 },
    { name: "Подвійний сир", price: 35 },
    { name: "Бекон", price: 30 },
    { name: "Гриби печериці", price: 20 },
    { name: "Халапеньйо (Гостре)", price: 15 },
    { name: "Рукола", price: 15 }
];

// --- ГОЛОВНИЙ ДОДАТОК ---
const app = {
    currentUser: JSON.parse(localStorage.getItem('pizza_user')) || null,
    theme: localStorage.getItem('pizza_theme') || 'light',

    init() {
        this.applyTheme(this.theme);
        this.renderMenu();
        this.updateUI();
    },

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('pizza_theme', this.theme);
        this.applyTheme(this.theme);
    },

    applyTheme(theme) {
        document.body.setAttribute('data-theme', theme);
        document.getElementById('theme-toggle').innerText = theme === 'light' ? '🌙' : '☀️';
    },

    showPage(pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(pageId).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        if (pageId === 'orders') {
            ordersPage.render();
        } else if (pageId === 'profile') {
            this.renderProfile();
        }
    },

    checkAuthAndGoToOrders() {
        if (this.currentUser) {
            this.showPage('orders');
        } else {
            this.notify("Спочатку увійдіть в акаунт", "info");
            this.showPage('auth');
        }
    },

    updateUI() {
        const navAuth = document.getElementById('nav-auth');
        const navOrders = document.getElementById('nav-orders');
        const navProfile = document.getElementById('nav-profile');
        const badge = document.getElementById('cart-badge');

        if (this.currentUser) {
            navAuth.style.display = 'none';
            navOrders.style.display = 'block';
            navProfile.style.display = 'block';
            document.getElementById('user-name-display').innerHTML = `Вітаємо, <strong>${this.currentUser.name}</strong>`;
            
            const activeOrders = this.currentUser.orders.filter(o => o.status === 'active' || !o.status).length;
            badge.innerText = activeOrders;
        } else {
            navAuth.style.display = 'block';
            navOrders.style.display = 'none';
            navProfile.style.display = 'none';
            badge.innerText = '0';
        }
    },

    renderMenu() {
        const grid = document.getElementById('pizza-grid');
        grid.innerHTML = PIZZAS.map(pizza => {
            let badgeHTML = '';
            if (pizza.tag === 'hit') badgeHTML = `<span class="badge hit">🔥 Хіт продажу</span>`;
            if (pizza.tag === 'spicy') badgeHTML = `<span class="badge spicy">🌶️ Гостре</span>`;
            if (pizza.tag === 'new') badgeHTML = `<span class="badge new">✨ Новинка</span>`;

            return `
                <article class="pizza-card">
                    ${badgeHTML}
                    <img src="${pizza.img}" alt="${pizza.name}" class="pizza-img">
                    <div class="pizza-info">
                        <h3>${pizza.name}</h3>
                        <p style="color: var(--text-muted); font-size: 0.8rem; height: 40px; margin-top: 5px; overflow: hidden;">${pizza.description}</p>
                        <p style="color: var(--text-muted); font-size: 0.75rem; font-style: italic; margin-top: 5px;">${pizza.ingredients.join(', ')}</p>
                        <div class="pizza-price">${pizza.price} ₴</div>
                        <button class="btn-primary" style="width: 100%; margin-top: 10px;" onclick="orderModal.openModal(${pizza.id})">У кошик</button>
                    </div>
                </article>
            `;
        }).join('');
    },

    filterMenu(category) {
        const grid = document.getElementById('pizza-grid');
        const buttons = document.querySelectorAll('.filter-btn');
        
        buttons.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        
        const filtered = category === 'all' ? PIZZAS : PIZZAS.filter(p => p.category === category);
        
        grid.innerHTML = filtered.map(pizza => {
            let badgeHTML = '';
            if (pizza.tag === 'hit') badgeHTML = `<span class="badge hit">🔥 Хіт продажу</span>`;
            if (pizza.tag === 'spicy') badgeHTML = `<span class="badge spicy">🌶️ Гостре</span>`;
            if (pizza.tag === 'new') badgeHTML = `<span class="badge new">✨ Новинка</span>`;

            return `
                <article class="pizza-card">
                    ${badgeHTML}
                    <img src="${pizza.img}" alt="${pizza.name}" class="pizza-img">
                    <div class="pizza-info">
                        <h3>${pizza.name}</h3>
                        <p style="color: var(--text-muted); font-size: 0.8rem; height: 40px; margin-top: 5px; overflow: hidden;">${pizza.description}</p>
                        <p style="color: var(--text-muted); font-size: 0.75rem; font-style: italic; margin-top: 5px;">${pizza.ingredients.join(', ')}</p>
                        <div class="pizza-price">${pizza.price} ₴</div>
                        <button class="btn-primary" style="width: 100%; margin-top: 10px;" onclick="orderModal.openModal(${pizza.id})">У кошик</button>
                    </div>
                </article>
            `;
        }).join('');
    },

    renderProfile() {
        // Для профілю просто показуємо дані користувача
    },

    notify(message, type = 'success') {
        const container = document.getElementById('notification-container');
        const toast = document.createElement('div');
        let icon = type === 'success' ? '✅' : (type === 'error' ? '❌' : 'ℹ️');
        toast.className = `toast`;
        if(type === 'error') toast.style.borderLeftColor = '#ff4757';
        toast.innerHTML = `<span>${icon}</span> <div>${message}</div>`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    },

    closeModals() {
        document.querySelectorAll('.overlay').forEach(o => o.style.display = 'none');
        const checkboxes = document.querySelectorAll('#ingredients-list input[type="checkbox"]');
        checkboxes.forEach(cb => cb.checked = false);
    }
};

// --- АВТОРИЗАЦІЯ ---
const auth = {
    switchTab(tab) {
        document.getElementById('tab-login').classList.toggle('active', tab === 'login');
        document.getElementById('tab-reg').classList.toggle('active', tab === 'reg');
        document.getElementById('form-login').style.display = tab === 'login' ? 'block' : 'none';
        document.getElementById('form-reg').style.display = tab === 'reg' ? 'block' : 'none';
    },

    getUsersDB() {
        return JSON.parse(localStorage.getItem('pizza_db')) || {};
    },

    register() {
        const name = document.getElementById('r-name').value;
        const email = document.getElementById('r-email').value;
        const pass = document.getElementById('r-pass').value;

        if (!name || !email.includes('@') || pass.length < 4) {
            return app.notify("Заповніть всі поля коректно", "error");
        }

        const db = this.getUsersDB();
        if (db[email]) {
            return app.notify("Цей Email вже існує", "error");
        }

        db[email] = { name, pass, orders: [] };
        localStorage.setItem('pizza_db', JSON.stringify(db));
        
        app.notify("Успіх! Тепер виконайте вхід.", "success");
        this.switchTab('login');
    },

    login() {
        const email = document.getElementById('l-email').value;
        const pass = document.getElementById('l-pass').value;
        const db = this.getUsersDB();

        if (db[email] && db[email].pass === pass) {
            app.currentUser = { 
                email, 
                name: db[email].name, 
                orders: db[email].orders || [] 
            };
            localStorage.setItem('pizza_user', JSON.stringify(app.currentUser));
            
            app.updateUI();
            app.showPage('home');
            app.notify(`З поверненням, ${app.currentUser.name}! 👋`);
            
            // Очищаємо поля
            document.getElementById('l-email').value = '';
            document.getElementById('l-pass').value = '';
        } else {
            app.notify("Невірний логін або пароль", "error");
        }
    },

    logout() {
        localStorage.removeItem('pizza_user');
        app.currentUser = null;
        app.updateUI();
        app.showPage('home');
        app.notify("До побачення! 👋");
    }
};

// --- МОДАЛЬНЕ ВІКНО ЗАМОВЛЕННЯ ---
const orderModal = {
    details: null,
    currentPizzaId: null,

    openModal(id) {
        if (!app.currentUser) {
            app.notify("Увійдіть в систему для оформлення замовлення", "error");
            return app.showPage('auth');
        }

        let basePrice = 0;
        let title = "";

        if (id === 'custom') {
            title = "Власна піца (тісто + соус)";
            basePrice = 160;
        } else {
            const pizza = PIZZAS.find(p => p.id === id);
            title = pizza.name;
            basePrice = pizza.price;
        }

        this.details = { title, basePrice, add: 0 };
        this.currentPizzaId = id;
        document.getElementById('modal-title').innerText = title;
        this.calcTotal();

        const box = document.getElementById('ingredients-list');
        box.innerHTML = AVAILABLE_INGREDIENTS.map((ing) => `
            <label>
                <input type="checkbox" style="accent-color: var(--primary);" onchange="orderModal.updateIng(this, ${ing.price})">
                ${ing.name} (+${ing.price}₴)
            </label>
        `).join('');

        document.getElementById('order-modal').style.display = 'flex';
    },

    updateIng(checkbox, price) {
        this.details.add += checkbox.checked ? price : -price;
        this.calcTotal();
    },

    calcTotal() {
        document.getElementById('modal-price').innerText = this.details.basePrice + this.details.add;
    },

    submitOrder() {
        const total = this.details.basePrice + this.details.add;
        const timestamp = Date.now();
        
        const order = {
            id: timestamp,
            itemName: this.details.title,
            total: total,
            date: new Date().toLocaleString('uk-UA'),
            status: 'active'
        };

        if (app.currentUser.orders.length > 0) {
            this.showChoiceDialog(order);
        } else {
            this.createOrder(order);
        }
    },

    showChoiceDialog(newOrder) {
        document.getElementById('order-modal').style.display = 'none';
        
        const html = `
            <div id="choice-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 2000;" onclick="orderModal.closeChoice()"></div>
            <div id="choice-dialog" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: var(--bg-card); padding: 40px; border-radius: 20px; box-shadow: 0 25px 80px rgba(0,0,0,0.4); z-index: 2001; max-width: 450px; text-align: center;">
                <h3 style="margin-bottom: 10px; color: var(--text-main); font-size: 1.5rem;">🛒 Як додати замовлення?</h3>
                <p style="color: var(--text-muted); margin-bottom: 30px; line-height: 1.6;">
                    <strong>${newOrder.itemName}</strong><br>
                    Додати до останнього замовлення чи створити нове?
                </p>
                <div style="display: flex; gap: 12px; flex-direction: column;">
                    <button class="btn-primary" style="width: 100%; padding: 14px;" onclick="orderModal.addToExisting(${newOrder.total}, '${newOrder.itemName}')">
                        ➕ Додати до останнього
                    </button>
                    <button class="btn-primary" style="width: 100%; padding: 14px; background: var(--primary-dark);" onclick="orderModal.createNewOrder(${newOrder.id}, '${newOrder.date}', '${newOrder.itemName}', ${newOrder.total})">
                        📋 Нове замовлення
                    </button>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', html);
    },

    closeChoice() {
        const overlay = document.getElementById('choice-overlay');
        const dialog = document.getElementById('choice-dialog');
        if (overlay) overlay.remove();
        if (dialog) dialog.remove();
    },

    addToExisting(price, itemName) {
        const lastOrder = app.currentUser.orders[app.currentUser.orders.length - 1];
        lastOrder.total += price;
        lastOrder.itemName = lastOrder.itemName + " + " + itemName;
        
        this.saveOrders();
        this.closeChoice();
        app.closeModals();
        app.updateUI();
        app.notify("✅ Страву додано до замовлення!");
    },

    createNewOrder(id, date, itemName, total) {
        const order = { id, date, itemName, total, status: 'active' };
        this.createOrder(order);
    },

    createOrder(order) {
        app.currentUser.orders.push(order);
        this.saveOrders();
        
        this.closeChoice();
        app.closeModals();
        app.updateUI();
        app.notify("✅ Замовлення приймається кухнею! 🍕");
    },

    saveOrders() {
        localStorage.setItem('pizza_user', JSON.stringify(app.currentUser));
        
        const db = auth.getUsersDB();
        db[app.currentUser.email].orders = app.currentUser.orders;
        localStorage.setItem('pizza_db', JSON.stringify(db));
    }
};

// --- ВКЛАДКА ЗАМОВЛЕНЬ ---
const ordersPage = {
    render() {
        if (!app.currentUser) return;

        const activeOrders = app.currentUser.orders.filter(o => o.status === 'active' || !o.status);
        const deliveredOrders = app.currentUser.orders.filter(o => o.status === 'delivered');

        let html = `
            <div style="display: flex; gap: 15px; margin-bottom: 30px; border-bottom: 2px solid var(--border); padding-bottom: 15px;">
                <button class="tab-btn active" onclick="ordersPage.switchTab('active')" style="flex: 1; padding: 12px; background: var(--primary); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                    📋 Активні замовлення (${activeOrders.length})
                </button>
                <button class="tab-btn" onclick="ordersPage.switchTab('delivered')" style="flex: 1; padding: 12px; background: transparent; color: var(--text-muted); border: 2px solid var(--border); border-radius: 8px; font-weight: 600; cursor: pointer; transition: 0.3s;">
                    ✅ Доставлені (${deliveredOrders.length})
                </button>
            </div>

            <div id="active-orders">
                ${activeOrders.length === 0 ? `
                    <div style="text-align: center; padding: 60px 20px; color: var(--text-muted);">
                        <div style="font-size: 4rem; margin-bottom: 15px;">🛒</div>
                        <h3>Немає активних замовлень</h3>
                        <p>Замовте улюблену піцу з меню!</p>
                        <button class="btn-primary" style="margin-top: 15px;" onclick="app.showPage('menu')">Перейти в меню</button>
                    </div>
                ` : activeOrders.map((order, index) => `
                    <div class="order-card" style="background: var(--bg-card); padding: 25px; border-radius: 12px; border-left: 5px solid #2ed573; margin-bottom: 20px; box-shadow: var(--shadow);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                            <div>
                                <h4 style="margin-bottom: 5px; color: var(--text-main);">${order.itemName}</h4>
                                <small style="color: var(--text-muted);">📅 ${order.date}</small>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 1.4rem; font-weight: 700; color: var(--primary);">${order.total} ₴</div>
                                <small style="color: #2ed573; font-weight: 600;">🟢 Готується</small>
                            </div>
                        </div>
                        <div style="display: flex; gap: 10px; margin-top: 15px; border-top: 1px solid var(--border); padding-top: 15px;">
                            <button class="btn-primary" style="flex: 1; padding: 10px;" onclick="ordersPage.markDelivered(${index})">
                                ✅ Позначити як доставлено
                            </button>
                            <button style="flex: 1; padding: 10px; background: #ff4757; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: 0.3s;" onmouseover="this.style.background='#ff3838'" onmouseout="this.style.background='#ff4757'" onclick="ordersPage.deleteOrder(${index})">
                                🗑️ Видалити
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div id="delivered-orders" style="display: none;">
                ${deliveredOrders.length === 0 ? `
                    <div style="text-align: center; padding: 60px 20px; color: var(--text-muted);">
                        <div style="font-size: 4rem; margin-bottom: 15px;">📦</div>
                        <h3>Немає доставлених замовлень</h3>
                        <p>Після доставки замовлення з'являться тут</p>
                    </div>
                ` : deliveredOrders.map((order, index) => `
                    <div class="order-card" style="background: var(--bg-card); padding: 25px; border-radius: 12px; border-left: 5px solid #a4d65e; margin-bottom: 20px; box-shadow: var(--shadow); opacity: 0.9;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                            <div>
                                <h4 style="margin-bottom: 5px; color: var(--text-main);">${order.itemName}</h4>
                                <small style="color: var(--text-muted);">📅 ${order.date}</small>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 1.4rem; font-weight: 700; color: var(--primary);">${order.total} ₴</div>
                                <small style="color: #a4d65e; font-weight: 600;">✅ Доставлено</small>
                            </div>
                        </div>
                        <button style="width: 100%; padding: 10px; background: #ff4757; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; margin-top: 15px; border-top: 1px solid var(--border); padding-top: 15px; transition: 0.3s;" onmouseover="this.style.background='#ff3838'" onmouseout="this.style.background='#ff4757'" onclick="ordersPage.deleteDeliveredOrder(${index})">
                            🗑️ Видалити з історії
                        </button>
                    </div>
                `).join('')}
            </div>
        `;

        document.getElementById('orders-container').innerHTML = html;
    },

    switchTab(tab) {
        document.getElementById('active-orders').style.display = tab === 'active' ? 'block' : 'none';
        document.getElementById('delivered-orders').style.display = tab === 'delivered' ? 'block' : 'none';

        const buttons = document.querySelectorAll('.tab-btn');
        buttons.forEach(btn => {
            if (btn.textContent.includes('Активні') && tab === 'active') {
                btn.style.background = 'var(--primary)';
                btn.style.color = 'white';
                btn.style.borderColor = 'var(--primary)';
            } else if (btn.textContent.includes('Доставлені') && tab === 'delivered') {
                btn.style.background = 'var(--primary)';
                btn.style.color = 'white';
                btn.style.borderColor = 'var(--primary)';
            } else {
                btn.style.background = 'transparent';
                btn.style.color = 'var(--text-muted)';
                btn.style.borderColor = 'var(--border)';
            }
        });
    },

    markDelivered(index) {
        const activeOrders = app.currentUser.orders.filter(o => o.status === 'active' || !o.status);
        activeOrders[index].status = 'delivered';
        
        this.saveOrders();
        this.render();
        app.updateUI();
        app.notify("✅ Замовлення позначено як доставлено!");
    },

    deleteOrder(index) {
        const activeOrders = app.currentUser.orders.filter(o => o.status === 'active' || !o.status);
        const orderToDelete = activeOrders[index];
        
        this.showDeleteConfirm(orderToDelete.itemName, () => {
            const originalIndex = app.currentUser.orders.indexOf(orderToDelete);
            if (originalIndex > -1) {
                app.currentUser.orders.splice(originalIndex, 1);
                this.saveOrders();
                this.render();
                app.updateUI();
                app.notify("🗑️ Замовлення видалено!");
            }
        });
    },

    deleteDeliveredOrder(index) {
        const deliveredOrders = app.currentUser.orders.filter(o => o.status === 'delivered');
        const orderToDelete = deliveredOrders[index];
        
        this.showDeleteConfirm(orderToDelete.itemName, () => {
            const originalIndex = app.currentUser.orders.indexOf(orderToDelete);
            if (originalIndex > -1) {
                app.currentUser.orders.splice(originalIndex, 1);
                this.saveOrders();
                this.render();
                app.updateUI();
                app.notify("🗑️ Замовлення видалено!");
            }
        });
    },

    showDeleteConfirm(itemName, callback) {
        const html = `
            <div id="delete-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 2000;" onclick="ordersPage.closeDeleteConfirm()"></div>
            <div id="delete-dialog" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: var(--bg-card); padding: 40px; border-radius: 20px; box-shadow: 0 25px 80px rgba(0,0,0,0.4); z-index: 2001; max-width: 400px; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 15px;">⚠️</div>
                <h3 style="margin-bottom: 10px; color: var(--text-main);">Видалити замовлення?</h3>
                <p style="color: var(--text-muted); margin-bottom: 25px;">
                    <strong style="color: var(--text-main);">${itemName}</strong><br>
                    <small>Це дію неможливо відмінити</small>
                </p>
                <div style="display: flex; gap: 12px;">
                    <button style="flex: 1; padding: 12px; background: transparent; border: 2px solid var(--border); border-radius: 8px; font-weight: 600; cursor: pointer;" onclick="ordersPage.closeDeleteConfirm()">
                        ❌ Скасувати
                    </button>
                    <button style="flex: 1; padding: 12px; background: #ff4757; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;" onclick="ordersPage.confirmDeleteCallback()">
                        🗑️ Видалити
                    </button>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', html);
        window.deleteCallback = callback;
    },

    confirmDeleteCallback() {
        window.deleteCallback();
        this.closeDeleteConfirm();
    },

    closeDeleteConfirm() {
        const overlay = document.getElementById('delete-overlay');
        const dialog = document.getElementById('delete-dialog');
        if (overlay) overlay.remove();
        if (dialog) dialog.remove();
    },

    saveOrders() {
        localStorage.setItem('pizza_user', JSON.stringify(app.currentUser));
        
        const db = auth.getUsersDB();
        db[app.currentUser.email].orders = app.currentUser.orders;
        localStorage.setItem('pizza_db', JSON.stringify(db));
    }
};

window.onload = () => app.init();
