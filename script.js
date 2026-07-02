// ==========================================
// 1. LÓGICA DO CARRINHO DE COMPRAS
// ==========================================
let cart = [];

function toggleCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    drawer.classList.toggle('active');
    overlay.classList.toggle('active');
}

function addToCart(title, price, image) {
    cart.push({ title, price, image, id: Date.now() });
    updateCartUI();
    toggleCart(); // Abre o carrinho automaticamente ao adicionar
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    const cartCountElement = document.getElementById('cart-count');
    
    // Atualiza contagem na bolinha do menu
    cartCountElement.innerText = cart.length;

    // Limpa HTML atual
    cartItemsDiv.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Sua sacola está vazia.</p>';
    } else {
        cart.forEach(item => {
            total += item.price;
            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.title}">
                    <div class="cart-item-info">
                        <div>
                            <div class="cart-item-title">${item.title}</div>
                            <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Remover</button>
                    </div>
                </div>
            `;
        });
    }

    // Atualiza Total
    cartTotalElement.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// ==========================================
// 2. LÓGICA DO FAQ (ACORDEÃO)
// ==========================================
const accordions = document.querySelectorAll(".accordion-header");

accordions.forEach(acc => {
    acc.addEventListener("click", function() {
        this.classList.toggle("active");
        const panel = this.nextElementSibling;
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        } 
    });
});

// ==========================================
// 3. LÓGICA DO ASSISTENTE VIRTUAL (CHATBOT)
// ==========================================
const chatHeader = document.getElementById('chatHeader');
const chatWidget = document.getElementById('chatWidget');
const chatToggleIcon = document.getElementById('chatToggleIcon');

chatHeader.addEventListener('click', () => {
    chatWidget.classList.toggle('collapsed');
    if (chatWidget.classList.contains('collapsed')) {
        chatToggleIcon.className = 'fa-solid fa-chevron-up';
    } else {
        chatToggleIcon.className = 'fa-solid fa-chevron-down';
    }
});

// Inicia fechado no mobile
if (window.innerWidth < 768) {
    chatWidget.classList.add('collapsed');
}

// Copywriting focado em quebra de objeções (Baseado no seu prompt)
function askBot(topic) {
    const responseBox = document.getElementById('chatResponse');
    responseBox.classList.remove('hidden');
    let text = "";
    
    switch(topic) {
        case 'pagamento':
            text = "<strong>💳 Pagamento:</strong> Você pode parcelar tudo em até 6x sem juros no cartão. E se quiser pagar à vista no <strong>Pix, liberamos 5% de desconto</strong> automático no fechamento!";
            break;
        case 'frete':
            text = "<strong>🚚 Frete:</strong> Enviamos via Correios e Transportadora. Quer uma dica? Adicione itens até atingir R$199 e o <strong>Frete fica totalmente Grátis!</strong>";
            break;
        case 'troca':
            text = "<strong>🔄 Trocas:</strong> Fique tranquila! Você tem 7 dias após receber a peça para solicitar a primeira troca de forma grátis e sem burocracia.";
            break;
        case 'humano':
            text = "<strong>💬 Atendimento:</strong> Prefere falar no WhatsApp? <br><a href='#' style='color: #2f4f2f; font-weight:bold;'>Clique aqui e chame nossa equipe!</a>";
            break;
    }
    
    responseBox.innerHTML = text;
    
    const chatBody = document.getElementById('chatBody');
    chatBody.scrollTop = chatBody.scrollHeight; // Rola a barra para mostrar a resposta
}