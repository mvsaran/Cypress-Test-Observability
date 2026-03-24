document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const productsList = document.getElementById('products-list');
    const loading = document.getElementById('loading');
    
    const homeView = document.getElementById('home-view');
    const productView = document.getElementById('product-view');
    const cartView = document.getElementById('cart-view');
    const checkoutResult = document.getElementById('checkout-result');

    // MOCK: Search trigger
    let timer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (e.target.value.length > 0) {
                fetchProducts(e.target.value);
            } else {
                productsList.innerHTML = '';
            }
        }, 500); // 500ms debounce
    });
    
    // MOCK: Handle Enter key just in case
    searchInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            clearTimeout(timer);
            fetchProducts(e.target.value);
        }
    });

    function fetchProducts(query) {
        productsList.innerHTML = '';
        loading.classList.remove('hidden');
        
        fetch(`/api/products?q=${query}`)
            .then(res => res.json())
            .then(data => {
                loading.classList.add('hidden');
                data.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'product';
                    div.setAttribute('data-testid', 'product');
                    div.innerHTML = `<h3>${item.name}</h3><p>$${item.price}</p>`;
                    div.onclick = () => showProduct(item);
                    productsList.appendChild(div);
                });
            })
            .catch(err => {
                loading.classList.add('hidden');
                console.error(err);
            });
    }

    function showProduct(item) {
        homeView.classList.add('hidden');
        productView.classList.remove('hidden');
        document.getElementById('product-detail-name').innerText = item.name + ' - $' + item.price;
    }

    document.getElementById('back-home-btn').onclick = () => {
        productView.classList.add('hidden');
        homeView.classList.remove('hidden');
    };

    document.getElementById('add-cart-btn').onclick = () => {
        // Artificially slow down adding to cart to simulate some UI lag
        setTimeout(() => {
            productView.classList.add('hidden');
            cartView.classList.remove('hidden');
        }, 800); // 0.8s lag
    };

    document.getElementById('checkout-btn').onclick = () => {
        cartView.classList.add('hidden');
        checkoutResult.classList.remove('hidden');
        
        document.getElementById('result-message').innerText = 'Processing your order...';
        
        fetch('/api/checkout', { method: 'POST' })
            .then(res => {
                if(!res.ok) throw new Error('Checkout failed');
                return res.json();
            })
            .then(data => {
                document.getElementById('result-message').innerText = '✅ Order Successful! ID: ' + data.orderId;
            })
            .catch(err => {
                document.getElementById('result-message').innerHTML = '<span style="color:red">❌ Checkout Failed: Service unavailable.</span>';
                // We dispatch a custom event or let cypress see the failure
            });
    };
});
