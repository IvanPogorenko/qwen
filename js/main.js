// script.js
document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Товар 1', price: 1000, description: 'Описание товара 1', category: 'Категория 1', img: 'product1.jpg' },
        { id: 2, name: 'Товар 2', price: 2000, description: 'Описание товара 2', category: 'Категория 2', img: 'product2.jpg' },
        // ... добавьте ещё 6 товаров
    ];

    const cart = [];
    const favourites = [];

    const productGrid = document.getElementById('productGrid');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const loginButton = document.getElementById('loginButton');
    const registerButton = document.getElementById('registerButton');

    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');

    const loginForm = document.getElementById('login');
    const registerForm = document.getElementById('register');

    loginForm.style.display = 'block';
    registerForm.style.display = 'none';

    loginLink.addEventListener('click', () => {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    });

    registerLink.addEventListener('click', () => {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    });

    function renderProducts(products) {
        productGrid.innerHTML = '';
        console.log("reneder")
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Цена: ${product.price} руб.</p>
                <p>Описание: ${product.description}</p>
                <button class="add-to-cart" data-id="${product.id}">В корзину</button>
                <button class="add-to-favourites" data-id="${product.id}">В избранное</button>
            `;
            productGrid.appendChild(card);
        });
    }

    function filterProducts(query) {
        return products.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase())
        );
    }

    function sortProducts(products, sortBy) {
        if (sortBy === 'name') {
            return products.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === 'price') {
            return products.sort((a, b) => a.price - b.price);
        }
        return products;
    }

    searchInput.addEventListener('input', () => {
        const filteredProducts = filterProducts(searchInput.value);
        renderProducts(filteredProducts);
    });

    sortSelect.addEventListener('change', () => {
        const sortedProducts = sortProducts(products, sortSelect.value);
        renderProducts(sortedProducts);
    });

    productGrid.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-cart')) {
            const productId = event.target.dataset.id;
            addToCart(productId);
        } else if (event.target.classList.contains('add-to-favourites')) {
            const productId = event.target.dataset.id;
            addToFavourites(productId);
        }
    });

    function addToCart(productId) {
        const product = products.find(p => p.id == productId);
        cart.push(product);
        renderCart();
        alert(`Товар "${product.name}" добавлен в корзину.`);
    }

    function addToFavourites(productId) {
        const product = products.find(p => p.id == productId);
        if (!favourites.some(f => f.id === product.id)) {
            favourites.push(product);
            renderFavourites();
            alert(`Товар "${product.name}" добавлен в избранное.`);
        } else {
            alert(`Товар "${product.name}" уже в избранном.`);
        }
    }

    function renderCart() {
        const cartItems = document.getElementById('cartItems');
        cartItems.innerHTML = '';
        let totalPrice = 0;
        cart.forEach(product => {
            const item = document.createElement('div');
            item.className = 'cart-item';
            item.innerHTML = `
                <h3>${product.name}</h3>
                <p>Цена: ${product.price} руб.</p>
            `;
            cartItems.appendChild(item);
            totalPrice += product.price;
        });
        document.querySelector('.total-price').innerText = `Итог: ${totalPrice} руб.`;
    }

    function renderFavourites() {
        const favouriteItems = document.getElementById('favouriteItems');
        favouriteItems.innerHTML = '';
        favourites.forEach(product => {
            const item = document.createElement('div');
            item.className = 'favourite-item';
            item.innerHTML = `
                <h3>${product.name}</h3>
                <p>Цена: ${product.price} руб.</p>
            `;
            favouriteItems.appendChild(item);
        });
    }

    loginButton.addEventListener('click', () => {
        console.log("login")
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        if (username && password) {
            alert(`Привет, ${username}!`);
        } else {
            alert('Пожалуйста, заполните все поля.');
        }
    });

    registerButton.addEventListener('click', () => {
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        if (name && email && password && password === confirmPassword) {
            alert(`Регистрация прошла успешно, ${name}!`);
        } else {
            alert('Пожалуйста, заполните все поля корректно.');
        }
    });

    renderProducts(products);
});