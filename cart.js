// Корзина покупок
class ShoppingCart {
    constructor() {
        console.log('Конструктор ShoppingCart вызван');
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        console.log('Загружены товары из localStorage:', this.items);
        this.updateCartDisplay();
        this.bindEvents();
        console.log('ShoppingCart инициализирован');
    }

    // Добавить товар в корзину
    addItem(id, name, price, image) {
        console.log('addItem вызван с параметрами:', {id, name, price, image});
        console.log('Текущие товары в корзине:', this.items);
        
        const existingItem = this.items.find(item => item.id === id);
        
        if (existingItem) {
            console.log('Товар уже есть в корзине, увеличиваем количество');
            existingItem.quantity += 1;
        } else {
            console.log('Добавляем новый товар в корзину');
            this.items.push({
                id: id,
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }
        
        console.log('Товары после добавления:', this.items);
        this.saveCart();
        this.updateCartDisplay();
        this.showAddToCartMessage(name);
    }

    // Удалить товар из корзины
    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveCart();
        this.updateCartDisplay();
    }

    // Изменить количество товара
    updateQuantity(id, quantity) {
        const item = this.items.find(item => item.id === id);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(id);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.updateCartDisplay();
            }
        }
    }

    // Сохранить корзину в localStorage
    saveCart() {
        console.log('Сохраняем корзину в localStorage:', this.items);
        localStorage.setItem('cart', JSON.stringify(this.items));
        console.log('Корзина сохранена');
    }

    // Обновить отображение корзины
    updateCartDisplay() {
        console.log('Обновляем отображение корзины...');
        this.updateCartCount();
        this.updateCartItems();
        this.updateCartSummary();
    }

    // Обновить счетчик товаров в навигации
    updateCartCount() {
        const count = this.items.reduce((total, item) => total + item.quantity, 0);
        console.log('Обновляем счетчик корзины, количество товаров:', count);
        const cartCountElements = document.querySelectorAll('#cart-count');
        console.log('Найдено элементов счетчика:', cartCountElements.length);
        cartCountElements.forEach((element, index) => {
            element.textContent = count;
            console.log(`Обновлен счетчик ${index}:`, element.textContent);
        });
    }

    // Обновить список товаров в корзине
    updateCartItems() {
        console.log('Обновляем список товаров в корзине...');
        const cartItems = document.getElementById('cart-items');
        const cartSummary = document.getElementById('cart-summary');
        
        console.log('Найден элемент cart-items:', cartItems);
        console.log('Найден элемент cart-summary:', cartSummary);
        
        if (this.items.length === 0) {
            console.log('Корзина пуста, показываем сообщение');
            if (cartItems) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <img src="https://img.icons8.com/ios-filled/100/2a9d8f/shopping-cart.png" alt="Корзина пуста">
                        <h3>Корзина пуста</h3>
                        <p>Добавьте товары из каталога</p>
                        <a href="products.html" class="button">Перейти к товарам</a>
                    </div>
                `;
            }
            if (cartSummary) {
                cartSummary.style.display = 'none';
            }
        } else {
            console.log('Корзина не пуста, показываем товары');
            if (cartItems) {
                cartItems.innerHTML = this.items.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="item-details">
                            <h4>${item.name}</h4>
                            <div class="item-price">${item.price.toLocaleString()} ₽</div>
                        </div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                        <div class="item-total">${(item.price * item.quantity).toLocaleString()} ₽</div>
                        <button class="remove-btn" onclick="cart.removeItem(${item.id})">×</button>
                    </div>
                `).join('');
            }
            if (cartSummary) {
                cartSummary.style.display = 'block';
            }
        }
    }

    // Обновить итоговую сумму
    updateCartSummary() {
        console.log('Обновляем итоговую сумму...');
        const totalItems = this.items.reduce((total, item) => total + item.quantity, 0);
        const totalPrice = this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        console.log('Итого товаров:', totalItems);
        console.log('Итого сумма:', totalPrice);
        
        const itemsCountEl = document.getElementById('items-count');
        const totalPriceEl = document.getElementById('total-price');
        const finalPriceEl = document.getElementById('final-price');
        
        console.log('Найден элемент items-count:', itemsCountEl);
        console.log('Найден элемент total-price:', totalPriceEl);
        console.log('Найден элемент final-price:', finalPriceEl);
        
        if (itemsCountEl) itemsCountEl.textContent = `${totalItems} шт.`;
        if (totalPriceEl) totalPriceEl.textContent = `${totalPrice.toLocaleString()} ₽`;
        if (finalPriceEl) finalPriceEl.textContent = `${totalPrice.toLocaleString()} ₽`;
    }

    // Показать сообщение о добавлении товара
    showAddToCartMessage(name) {
        console.log('Показываем уведомление для товара:', name);
        
        // Создаем уведомление
        const notification = document.createElement('div');
        notification.className = 'add-to-cart-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <img src="https://img.icons8.com/ios-filled/30/2a9d8f/checked.png" alt="✓">
                <span>${name} добавлен в корзину</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        console.log('Уведомление добавлено в DOM');
        
        // Показываем уведомление
        setTimeout(() => {
            notification.classList.add('show');
            console.log('Уведомление показано');
        }, 100);
        
        // Убираем уведомление через 3 секунды
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                    console.log('Уведомление удалено');
                }
            }, 300);
        }, 3000);
    }

    // Привязать события
    bindEvents() {
        console.log('Привязываем события...');
        
        // Кнопки "В корзину"
        document.addEventListener('click', (e) => {
            console.log('Клик по элементу:', e.target);
            console.log('Классы элемента:', e.target.classList);
            
            if (e.target.classList.contains('add-to-cart')) {
                console.log('Найдена кнопка "В корзину"!');
                e.preventDefault();
                
                const id = parseInt(e.target.dataset.id);
                const name = e.target.dataset.name;
                const price = parseInt(e.target.dataset.price);
                const image = e.target.closest('.product-card').querySelector('img').src;
                
                console.log('Добавляем товар:', {id, name, price, image}); // Для отладки
                this.addItem(id, name, price, image);
            }
        });

        // Модальное окно оформления заказа (только если мы на странице корзины)
        const checkoutBtn = document.getElementById('checkout-btn');
        const modal = document.getElementById('checkout-modal');
        const closeBtn = document.querySelector('.close');
        const checkoutForm = document.getElementById('checkout-form');

        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                this.showCheckoutModal();
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                if (modal) modal.style.display = 'none';
            });
        }

        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (e) => {
                e.preventDefault();
                if (this.validateForm()) {
                    this.processOrder();
                }
            });
        }

        // Закрытие модального окна при клике вне его
        if (modal) {
            window.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        }

        // Обработка формы контактов
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactForm();
            });
        }

        // Инициализация мобильного меню (гамбургер)
        this.initMobileMenu();
    }

    // Инициализация мобильного меню
    initMobileMenu() {
        const nav = document.querySelector('header nav');
        if (!nav) return;

        let toggle = nav.querySelector('.nav-toggle');
        if (!toggle) {
            toggle = document.createElement('button');
            toggle.className = 'nav-toggle';
            toggle.setAttribute('aria-label', 'Меню');
            toggle.innerHTML = '<span></span><span></span><span></span>';
            nav.insertBefore(toggle, nav.querySelector('ul'));
        }

        const navList = nav.querySelector('ul');
        if (!navList) return;

        const closeMenu = () => {
            nav.classList.remove('open');
            document.body.classList.remove('menu-open');
            toggle.setAttribute('aria-expanded', 'false');
        };

        const openMenu = () => {
            nav.classList.add('open');
            document.body.classList.add('menu-open');
            toggle.setAttribute('aria-expanded', 'true');
        };

        toggle.addEventListener('click', () => {
            if (nav.classList.contains('open')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Закрываем меню при клике по ссылке
        navList.addEventListener('click', (e) => {
            const target = e.target;
            if (target && target.tagName === 'A') {
                closeMenu();
            }
        });

        // Сброс при ресайзе на десктоп
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }

    // Показать модальное окно оформления заказа
    showCheckoutModal() {
        const modal = document.getElementById('checkout-modal');
        const orderItems = document.getElementById('order-items');
        const orderTotal = document.getElementById('order-total');
        
        // Заполняем список товаров в заказе
        orderItems.innerHTML = this.items.map(item => `
            <div class="order-item">
                <span class="order-item-name">${item.name} × ${item.quantity}</span>
                <span class="order-item-price">${(item.price * item.quantity).toLocaleString()} ₽</span>
            </div>
        `).join('');
        
        // Обновляем итоговую сумму
        const total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        orderTotal.textContent = `${total.toLocaleString()} ₽`;
        
        modal.style.display = 'block';
    }

    // Валидация формы
    validateForm() {
        const name = document.getElementById('customer-name').value.trim();
        const phone = document.getElementById('customer-phone').value.trim();
        const email = document.getElementById('customer-email').value.trim();
        const address = document.getElementById('delivery-address').value.trim();
        const payment = document.getElementById('payment-method').value;

        let isValid = true;
        let errorMessage = '';

        // Очищаем предыдущие ошибки
        document.querySelectorAll('.form-error').forEach(error => error.remove());
        document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
            input.style.borderColor = '';
        });

        if (!name) {
            this.showFieldError('customer-name', 'Введите ваше имя');
            isValid = false;
        }

        if (!phone) {
            this.showFieldError('customer-phone', 'Введите номер телефона');
            isValid = false;
        } else if (!/^[\+]?[0-9\s\-\(\)]{10,}$/.test(phone)) {
            this.showFieldError('customer-phone', 'Введите корректный номер телефона');
            isValid = false;
        }

        if (!email) {
            this.showFieldError('customer-email', 'Введите email');
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            this.showFieldError('customer-email', 'Введите корректный email');
            isValid = false;
        }

        if (!address) {
            this.showFieldError('delivery-address', 'Введите адрес доставки');
            isValid = false;
        }

        if (!payment) {
            this.showFieldError('payment-method', 'Выберите способ оплаты');
            isValid = false;
        }

        return isValid;
    }

    // Показать ошибку поля
    showFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group');
        
        field.style.borderColor = '#e76f51';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.style.color = '#e76f51';
        errorDiv.style.fontSize = '0.85rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        
        formGroup.appendChild(errorDiv);
    }

    // Обработать заказ
    processOrder() {
        const formData = new FormData(document.getElementById('checkout-form'));
        const orderData = {
            customer: {
                name: formData.get('name'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                address: formData.get('address')
            },
            payment: formData.get('payment'),
            items: this.items,
            total: this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            date: new Date().toISOString()
        };

        // В реальном приложении здесь был бы запрос на сервер
        console.log('Заказ:', orderData);
        
        // Показываем сообщение об успешном заказе
        this.showSuccessMessage(orderData);
        
        // Очищаем корзину
        this.items = [];
        this.saveCart();
        this.updateCartDisplay();
        
        // Закрываем модальное окно
        document.getElementById('checkout-modal').style.display = 'none';
    }

    // Показать сообщение об успешном заказе
    showSuccessMessage(orderData) {
        const orderNumber = Date.now().toString().slice(-6);
        
        // Создаем красивое уведомление
        const notification = document.createElement('div');
        notification.className = 'success-notification';
        notification.innerHTML = `
            <div class="success-content">
                <div class="success-icon">
                    <div class="checkmark">
                        <div class="checkmark-circle"></div>
                        <div class="checkmark-stem"></div>
                        <div class="checkmark-kick"></div>
                    </div>
                </div>
                <h3>Заказ успешно оформлен!</h3>
                <div class="order-details">
                    <p><strong>Номер заказа:</strong> #${orderNumber}</p>
                    <p><strong>Сумма:</strong> ${orderData.total.toLocaleString()} ₽</p>
                    <p><strong>Клиент:</strong> ${orderData.customer.name}</p>
                </div>
                <p class="success-message">Мы свяжемся с вами в ближайшее время для подтверждения заказа.</p>
                <button class="success-close-btn">Понятно</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Показываем уведомление
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Обработчик закрытия
        const closeBtn = notification.querySelector('.success-close-btn');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        });
        
        // Автоматическое закрытие через 10 секунд
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 10000);
    }

    // Обработка формы контактов
    handleContactForm() {
        const form = document.getElementById('contact-form');
        const formData = new FormData(form);
        
        const name = formData.get('name').trim();
        const email = formData.get('email').trim();
        const message = formData.get('message').trim();

        // Валидация
        if (!name || !email || !message) {
            this.showContactError('Пожалуйста, заполните все поля');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            this.showContactError('Введите корректный email');
            return;
        }

        // Показываем уведомление об успешной отправке
        this.showContactSuccess(name);
        
        // Очищаем форму
        form.reset();
    }

    // Показать ошибку формы контактов
    showContactError(message) {
        // Удаляем предыдущие уведомления
        const existingNotification = document.querySelector('.contact-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'contact-notification error';
        notification.innerHTML = `
            <div class="notification-content">
                <div class="error-icon">⚠️</div>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }

    // Показать успешное уведомление формы контактов
    showContactSuccess(name) {
        // Удаляем предыдущие уведомления
        const existingNotification = document.querySelector('.contact-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'contact-notification success';
        notification.innerHTML = `
            <div class="notification-content">
                <div class="success-icon-small">
                    <div class="checkmark-small">
                        <div class="checkmark-circle-small"></div>
                        <div class="checkmark-stem-small"></div>
                        <div class="checkmark-kick-small"></div>
                    </div>
                </div>
                <div class="notification-text">
                    <strong>Спасибо, ${name}!</strong><br>
                    Мы получили ваше сообщение и свяжемся с вами в ближайшее время.
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 6000);
    }
}

// Инициализация корзины
console.log('Инициализация корзины...');

// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, инициализируем корзину...');
    const cart = new ShoppingCart();
    console.log('Корзина инициализирована:', cart);
    
    // Делаем корзину глобально доступной
    window.cart = cart;
});

// Также инициализируем сразу, если DOM уже загружен
if (document.readyState === 'loading') {
    console.log('DOM еще загружается...');
} else {
    console.log('DOM уже загружен, инициализируем корзину сразу...');
    const cart = new ShoppingCart();
    console.log('Корзина инициализирована:', cart);
    window.cart = cart;
}

// Стили для уведомлений (добавляем динамически)
const style = document.createElement('style');
style.textContent = `
    .add-to-cart-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--secondary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    }
    .add-to-cart-notification.show {
        transform: translateX(0);
    }
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .cart-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        margin-bottom: 1rem;
    }
    .cart-item img {
        width: 80px;
        height: 80px;
        object-fit: cover;
        border-radius: 6px;
    }
    .item-details {
        flex: 1;
    }
    .item-details h4 {
        margin: 0 0 0.5rem 0;
        color: var(--primary-color);
    }
    .item-price {
        color: var(--light-text-color);
        font-size: 0.9rem;
    }
    .quantity-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .quantity-btn {
        width: 30px;
        height: 30px;
        border: 1px solid var(--border-color);
        background: white;
        border-radius: 4px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .quantity-btn:hover {
        background: var(--secondary-color);
        color: white;
    }
    .quantity {
        min-width: 30px;
        text-align: center;
        font-weight: 600;
    }
    .item-total {
        font-weight: 700;
        color: var(--accent-color);
        min-width: 100px;
        text-align: right;
    }
    .remove-btn {
        width: 30px;
        height: 30px;
        border: none;
        background: var(--accent-color);
        color: white;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .remove-btn:hover {
        background: var(--button-hover-bg);
    }
    .cart-summary {
        background: white;
        padding: 1.5rem;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        margin-top: 2rem;
    }
    .summary-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
    }
    .summary-row.total {
        border-top: 1px solid var(--border-color);
        padding-top: 0.5rem;
        margin-top: 1rem;
        font-size: 1.1rem;
        font-weight: 700;
    }
    .checkout-btn {
        width: 100%;
        margin-top: 1rem;
        padding: 1rem;
        font-size: 1.1rem;
    }
    .empty-cart {
        text-align: center;
        padding: 3rem 1rem;
        color: var(--light-text-color);
    }
    .empty-cart img {
        margin-bottom: 1rem;
    }
    .empty-cart h3 {
        margin-bottom: 0.5rem;
        color: var(--primary-color);
    }
    .modal {
        display: none;
        position: fixed;
        z-index: 10000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(38, 70, 83, 0.8);
        backdrop-filter: blur(5px);
        animation: fadeIn 0.3s ease;
    }
    .modal-content {
        background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        margin: 1% auto;
        padding: 0;
        border-radius: var(--radius);
        width: 95%;
        max-width: 600px;
        max-height: 95vh;
        position: relative;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        animation: slideIn 0.4s ease;
        overflow: hidden;
        display: flex;
        flex-direction: column;
    }
    .modal-header {
        background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
        color: white;
        padding: 1.5rem;
        text-align: center;
        position: relative;
        flex-shrink: 0;
    }
    .modal-header h3 {
        margin: 0;
        font-size: 1.5rem;
        font-weight: 700;
        text-shadow: 0 2px 4px rgba(0,0,0,0.3);
    }
    .modal-header p {
        margin: 0.3rem 0 0 0;
        opacity: 0.9;
        font-size: 0.9rem;
    }
    .close {
        position: absolute;
        right: 1.5rem;
        top: 1.5rem;
        width: 40px;
        height: 40px;
        border: none;
        background: rgba(255,255,255,0.2);
        color: white;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
    }
    .close:hover {
        background: rgba(255,255,255,0.3);
        transform: scale(1.1);
    }
    .modal-body {
        padding: 1.5rem;
        flex: 1;
        overflow-y: auto;
        max-height: calc(95vh - 180px);
    }
    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        margin-bottom: 1rem;
    }
    .form-group {
        margin-bottom: 1rem;
    }
    .form-group label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
        color: var(--primary-color);
        font-size: 0.95rem;
    }
    .form-group input,
    .form-group select,
    .form-group textarea {
        width: 100%;
        padding: 1rem;
        border: 2px solid var(--border-color);
        border-radius: 8px;
        font-family: 'Poppins', sans-serif;
        font-size: 1rem;
        transition: all 0.3s ease;
        background: white;
        box-sizing: border-box;
    }
    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
        outline: none;
        border-color: var(--secondary-color);
        box-shadow: 0 0 0 3px rgba(42, 157, 143, 0.1);
        transform: translateY(-2px);
    }
    .form-group textarea {
        resize: vertical;
        min-height: 80px;
    }
    .order-summary {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        padding: 1rem;
        border-radius: 12px;
        margin-top: 1rem;
        border: 1px solid var(--border-color);
    }
    .order-summary h4 {
        margin: 0 0 0.75rem 0;
        color: var(--primary-color);
        font-size: 1.1rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .order-summary h4::before {
        content: "🛍️";
        font-size: 1.2rem;
    }
    .order-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0;
        border-bottom: 1px solid rgba(0,0,0,0.1);
    }
    .order-item:last-child {
        border-bottom: none;
    }
    .order-item-name {
        font-weight: 500;
        color: var(--text-color);
    }
    .order-item-price {
        font-weight: 600;
        color: var(--accent-color);
    }
    .order-total {
        border-top: 2px solid var(--secondary-color);
        padding-top: 0.75rem;
        margin-top: 0.75rem;
        background: white;
        padding: 0.75rem;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .order-total strong {
        font-size: 1.2rem;
        color: var(--primary-color);
    }
    .modal-footer {
        padding: 1rem 2rem 1.5rem 2rem;
        text-align: center;
        flex-shrink: 0;
        background: white;
        border-top: 1px solid var(--border-color);
    }
    .modal-footer .button {
        width: 100%;
        padding: 1rem;
        font-size: 1rem;
        font-weight: 600;
        background: linear-gradient(135deg, var(--secondary-color) 0%, var(--primary-color) 100%);
        border: none;
        border-radius: 8px;
        color: white;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        box-shadow: 0 4px 15px rgba(42, 157, 143, 0.3);
    }
    .modal-footer .button:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(42, 157, 143, 0.4);
    }
    .modal-footer .button:active {
        transform: translateY(0);
    }
    .payment-method-info {
        background: rgba(42, 157, 143, 0.1);
        padding: 1rem;
        border-radius: 8px;
        margin-top: 1rem;
        border-left: 4px solid var(--secondary-color);
    }
    .payment-method-info p {
        margin: 0;
        font-size: 0.9rem;
        color: var(--light-text-color);
        line-height: 1.4;
    }
    .payment-method-info p::before {
        content: "💳 ";
        margin-right: 0.5rem;
    }
    .success-notification {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(38, 70, 83, 0.9);
        backdrop-filter: blur(5px);
        z-index: 20000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    .success-notification.show {
        opacity: 1;
    }
    .success-content {
        background: white;
        padding: 3rem;
        border-radius: 20px;
        text-align: center;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        animation: successSlideIn 0.5s ease;
    }
    .success-icon {
        margin-bottom: 1rem;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .checkmark {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--secondary-color) 0%, var(--primary-color) 100%);
        position: relative;
        animation: checkmarkScale 0.6s ease;
    }
    .checkmark-circle {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--secondary-color) 0%, var(--primary-color) 100%);
        position: absolute;
        top: 0;
        left: 0;
        animation: checkmarkPulse 2s ease-in-out infinite;
    }
    .checkmark-stem {
        position: absolute;
        width: 4px;
        height: 25px;
        background: white;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%) rotate(45deg);
        transform-origin: bottom center;
        border-radius: 2px;
        animation: checkmarkDraw 0.6s ease 0.3s both;
    }
    .checkmark-kick {
        position: absolute;
        width: 4px;
        height: 15px;
        background: white;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%) rotate(-45deg);
        transform-origin: bottom center;
        border-radius: 2px;
        animation: checkmarkDraw 0.6s ease 0.5s both;
    }
    .success-content h3 {
        color: var(--primary-color);
        font-size: 1.8rem;
        margin-bottom: 1.5rem;
        font-weight: 700;
    }
    .order-details {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        padding: 1.5rem;
        border-radius: 12px;
        margin: 1.5rem 0;
        border: 1px solid var(--border-color);
    }
    .order-details p {
        margin: 0.5rem 0;
        color: var(--text-color);
        font-size: 1rem;
    }
    .order-details strong {
        color: var(--primary-color);
    }
    .success-message {
        color: var(--light-text-color);
        font-size: 1rem;
        line-height: 1.5;
        margin: 1.5rem 0;
    }
    .success-close-btn {
        background: linear-gradient(135deg, var(--secondary-color) 0%, var(--primary-color) 100%);
        color: white;
        border: none;
        padding: 1rem 2rem;
        border-radius: 8px;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        box-shadow: 0 4px 15px rgba(42, 157, 143, 0.3);
    }
    .success-close-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(42, 157, 143, 0.4);
    }
    @keyframes successSlideIn {
        from {
            opacity: 0;
            transform: translateY(-50px) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
    @keyframes checkmarkScale {
        0% {
            transform: scale(0);
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
        }
    }
    @keyframes checkmarkPulse {
        0%, 100% {
            transform: scale(1);
            opacity: 1;
        }
        50% {
            transform: scale(1.05);
            opacity: 0.8;
        }
    }
    @keyframes checkmarkDraw {
        0% {
            height: 0;
        }
        100% {
            height: var(--target-height, 25px);
        }
    }
    .checkmark-stem {
        --target-height: 25px;
    }
    .checkmark-kick {
        --target-height: 15px;
    }
    
    /* Стили для уведомлений формы контактов */
    .contact-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        z-index: 15000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    }
    .contact-notification.show {
        transform: translateX(0);
    }
    .contact-notification.success {
        background: linear-gradient(135deg, var(--secondary-color) 0%, var(--primary-color) 100%);
        color: white;
    }
    .contact-notification.error {
        background: linear-gradient(135deg, #e76f51 0%, #d63031 100%);
        color: white;
    }
    .contact-notification .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    .error-icon {
        font-size: 1.5rem;
        flex-shrink: 0;
    }
    .success-icon-small {
        flex-shrink: 0;
    }
    .checkmark-small {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        position: relative;
        animation: checkmarkScaleSmall 0.6s ease;
    }
    .checkmark-circle-small {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        position: absolute;
        top: 0;
        left: 0;
        animation: checkmarkPulseSmall 2s ease-in-out infinite;
    }
    .checkmark-stem-small {
        position: absolute;
        width: 2px;
        height: 10px;
        background: white;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%) rotate(45deg);
        transform-origin: bottom center;
        border-radius: 1px;
        animation: checkmarkDrawSmall 0.6s ease 0.3s both;
    }
    .checkmark-kick-small {
        position: absolute;
        width: 2px;
        height: 6px;
        background: white;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%) rotate(-45deg);
        transform-origin: bottom center;
        border-radius: 1px;
        animation: checkmarkDrawSmall 0.6s ease 0.5s both;
    }
    .notification-text {
        flex: 1;
        line-height: 1.4;
    }
    .notification-text strong {
        font-weight: 600;
    }
    
    @keyframes checkmarkScaleSmall {
        0% {
            transform: scale(0);
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
        }
    }
    @keyframes checkmarkPulseSmall {
        0%, 100% {
            transform: scale(1);
            opacity: 1;
        }
        50% {
            transform: scale(1.05);
            opacity: 0.8;
        }
    }
    @keyframes checkmarkDrawSmall {
        0% {
            height: 0;
        }
        100% {
            height: var(--target-height, 10px);
        }
    }
    .checkmark-stem-small {
        --target-height: 10px;
    }
    .checkmark-kick-small {
        --target-height: 6px;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideIn {
        from { 
            opacity: 0;
            transform: translateY(-50px) scale(0.9);
        }
        to { 
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
    
    @media (max-width: 768px) {
        .modal-content {
            margin: 2% auto;
            width: 95%;
            max-width: none;
            max-height: 98vh;
        }
        .modal-header {
            padding: 1rem;
        }
        .modal-header h3 {
            font-size: 1.3rem;
        }
        .modal-body {
            padding: 1rem;
            max-height: calc(98vh - 140px);
        }
        .form-row {
            grid-template-columns: 1fr;
            gap: 0;
        }
        .modal-footer {
            padding: 0.75rem 1rem 1rem 1rem;
        }
        .close {
            right: 0.75rem;
            top: 0.75rem;
            width: 30px;
            height: 30px;
            font-size: 1rem;
        }
    }
`;
document.head.appendChild(style);
