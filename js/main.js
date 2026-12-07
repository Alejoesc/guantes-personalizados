// Número oficial de WhatsApp (Venezuela)
const WHATSAPP_NUMBER = "584141338971";

// Opciones de Personalización disponibles para el Carrito y el Modal
const GLOVE_SIZES = [
    '10.5" (Infantil)',
    '11.0" (Juvenil / Infield)',
    '11.25" (Infield)',
    '11.5" (Infield - Estándar)',
    '11.75" (Infield / 3B / Pitcher)',
    '12.0" (Pitcher / Utility)',
    '12.5" (Outfield / 1B)',
    '12.75" (Outfield)',
    '13.0" (Primera Base / Sóftbol)',
    '32.5" (Mascota Catcher)',
    '33.5" (Mascota Catcher Pro)',
    '34.0" (Mascota Catcher XL)'
];

const GLOVE_COLORS = [
    "Gris Claro / Azul Rey / Dorado",
    "Azul Rey Sólido / Bordado Amarillo",
    "Negro / Dorado",
    "Negro / Rojo",
    "Rojo / Blanco / Azul",
    "Camel / Marrón Clásico",
    "Blanco / Azul Rey",
    "Morado / Amarillo",
    "Verde / Blanco / Rojo",
    "Menta / Rosa Pastel",
    "Color personalizado (especificar en diseño)"
];

// Base de Datos de Guantes de Béisbol Personalizados
// Nota: Si agregas fotos reales en tu carpeta img/, coloca la ruta en "img" (ej: "img/guante1.jpg")
const products = [
    {
        id: 1,
        title: "Guante Infield Pro Custom (Edición Especial)",
        category: "infield",
        price: 165.00,
        defaultSize: '11.5" (Infield - Estándar)',
        defaultColor: "Gris Claro / Azul Rey / Dorado",
        desc: "Guante de cuadro con malla I-Web, cuero de alta resistencia, ribetes metálicos y opción de emblema personalizado en la palma, nombre y número bordado en el pulgar.",
        tag: "MÁS VENDIDO",
        img: "",
        img_placeholder: "fa-baseball"
    },
    {
        id: 2,
        title: "Guante Pitcher Edición Bandera VZLA",
        category: "pitcher",
        price: 170.00,
        defaultSize: '11.75" (Infield / 3B / Pitcher)',
        defaultColor: "Azul Rey Sólido / Bordado Amarillo",
        desc: "Guante diseñado para lanzadores con malla cerrada de dos piezas que oculta el agarre. Incluye opción de bandera de Venezuela, nombre en el dedo índice y número en la muñeca.",
        tag: "NUEVO",
        img: "",
        img_placeholder: "fa-baseball"
    },
    {
        id: 3,
        title: "Guante Infield Serie Catálogo (Mod. 01 - 60)",
        category: "infield",
        price: 155.00,
        defaultSize: '11.5" (Infield - Estándar)',
        defaultColor: "Camel / Marrón Clásico",
        desc: "Elige cualquiera de los diseños del catálogo (del #01 al #60) o crea tu propia combinación de colores, costuras y cordones. Ideal para Shortstop, 2B y 3B.",
        tag: "PERSONALIZABLE",
        img: "",
        img_placeholder: "fa-baseball-bat-ball"
    },
    {
        id: 4,
        title: "Guante Outfield Pro Series",
        category: "outfield",
        price: 175.00,
        defaultSize: '12.75" (Outfield)',
        defaultColor: "Negro / Dorado",
        desc: "Bolsillo profundo con malla H-Web o Trap-Eze diseñado para jardineros que buscan máximo alcance y seguridad. Totalmente personalizable en colores y bordados.",
        tag: "EN STOCK",
        img: "",
        img_placeholder: "fa-baseball"
    },
    {
        id: 5,
        title: "Mascota de Catcher Pro Custom (Mod. 091 - 105)",
        category: "catcher",
        price: 190.00,
        defaultSize: '33.5" (Mascota Catcher Pro)',
        defaultColor: "Negro / Rojo",
        desc: "Mascota de receptor con acolchado reforzado de alta absorción de impacto. Elige referencia del catálogo (#091 al #105) o diseña la tuya a gusto.",
        tag: "PRO SERIES",
        img: "",
        img_placeholder: "fa-shield-halved"
    },
    {
        id: 6,
        title: "Mascota de Primera Base Custom (Mod. 106 - 116)",
        category: "primera-base",
        price: 185.00,
        defaultSize: '13.0" (Primera Base / Sóftbol)',
        defaultColor: "Rojo / Blanco / Azul",
        desc: "Mascota para inicialistas con bolsillo amplio y gran flexibilidad. Personaliza colores, tipo de malla, cordones y bordado con tu nombre o equipo.",
        tag: "NUEVO",
        img: "",
        img_placeholder: "fa-hand"
    },
    {
        id: 7,
        title: "Guante Juvenil / Infantil Personalizado",
        category: "infield",
        price: 135.00,
        defaultSize: '11.0" (Juvenil / Infield)',
        defaultColor: "Menta / Rosa Pastel",
        desc: "Cuero suave de rápido amoldado especial para categorías menores. Incluye personalización completa de colores, nombre, número y bandera.",
        tag: "JUVENIL",
        img: "",
        img_placeholder: "fa-star"
    },
    {
        id: 8,
        title: "Diseño 100% Desde Cero (Custom Total)",
        category: "outfield",
        price: 180.00,
        defaultSize: '11.5" (Infield - Estándar)',
        defaultColor: "Color personalizado (especificar en diseño)",
        desc: "¿Tienes una idea única o una foto de referencia? Describe tu diseño ideal en el carrito (colores, malla, bordado, logo) y lo fabricamos exactamente como lo imaginas.",
        tag: "A TU MEDIDA",
        img: "",
        img_placeholder: "fa-palette"
    }
];

let cart = [];
let currentModalProductId = null;

// Helpers
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function escapeHTML(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function buildOptionsHTML(optionsArray, selectedValue) {
    return optionsArray.map(opt =>
        `<option value="${escapeHTML(opt)}" ${opt === selectedValue ? 'selected' : ''}>${escapeHTML(opt)}</option>`
    ).join('');
}

// 1. GENERAR TARJETAS DE PRODUCTO
function createProductCard(product) {
    const mediaHTML = product.img
        ? `<img src="${product.img}" alt="${escapeHTML(product.title)}">`
        : `<i class="fas ${product.img_placeholder}"></i>`;

    return `
        <div class="product-card" data-category="${product.category}" onclick="openProductModal(${product.id})">
            ${product.tag ? `<div class="product-badge">${product.tag}</div>` : ''}
            <div class="product-img">
                ${mediaHTML}
            </div>
            <div class="product-info">
                <h4 class="product-title">${product.title}</h4>
                <div class="product-meta"><i class="fas fa-sliders"></i> Color, talla y diseño personalizables</div>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn-add" onclick="event.stopPropagation(); addToCart(${product.id}, event)">
                        AÑADIR Y PERSONALIZAR
                    </button>
                </div>
            </div>
        </div>
    `;
}

// 2. RENDERIZADO (Destacados y Catálogo)
function renderNovedades() {
    const container = document.getElementById('novedades-grid');
    container.innerHTML = products.slice(0, 4).map(createProductCard).join('');
}

function renderCatalogo(filter = 'all', searchQuery = '') {
    const container = document.getElementById('catalogo-grid');
    const messageContainer = document.getElementById('search-results-message');
    let filteredProducts = products;

    if (filter !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === filter);
    }

    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        filteredProducts = filteredProducts.filter(p =>
            p.title.toLowerCase().includes(query) ||
            p.desc.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
        messageContainer.style.display = 'block';
        messageContainer.innerHTML = `Resultados para: <strong>"${escapeHTML(searchQuery)}"</strong>`;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    } else {
        messageContainer.style.display = 'none';
    }

    if (filteredProducts.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-size: 1.1rem; padding: 40px 0;">No encontramos guantes que coincidan con tu búsqueda.</p>';
        return;
    }

    container.innerHTML = filteredProducts.map(createProductCard).join('');
}

// 3. MODAL DE PRODUCTO CON PERSONALIZACIÓN
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    currentModalProductId = id;

    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalPrice').textContent = formatPrice(product.price);
    document.getElementById('modalDesc').textContent = product.desc;

    const tagEl = document.getElementById('modalTag');
    if (product.tag) {
        tagEl.textContent = product.tag;
        tagEl.style.display = 'inline-block';
    } else {
        tagEl.style.display = 'none';
    }

    const imgContainer = document.getElementById('modalImgContainer');
    imgContainer.innerHTML = product.img
        ? `<img src="${product.img}" alt="${escapeHTML(product.title)}">`
        : `<i class="fas ${product.img_placeholder}"></i>`;

    // Llenar selects del modal con valores por defecto del guante
    document.getElementById('modalSize').innerHTML = buildOptionsHTML(GLOVE_SIZES, product.defaultSize);
    document.getElementById('modalColor').innerHTML = buildOptionsHTML(GLOVE_COLORS, product.defaultColor);
    document.getElementById('modalHand').value = "Derecho (Guante en izq.)";
    document.getElementById('modalDesign').value = "";

    const addBtn = document.getElementById('modalAddBtn');
    addBtn.onclick = (e) => {
        const customOptions = {
            size: document.getElementById('modalSize').value,
            hand: document.getElementById('modalHand').value,
            color: document.getElementById('modalColor').value,
            customDesign: document.getElementById('modalDesign').value.trim()
        };
        addToCart(product.id, e, customOptions);
        setTimeout(() => {
            closeProductModal();
            toggleCartPanel(true);
        }, 450);
    };

    document.getElementById('productModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeProductModal(event) {
    if (event && event.target.id !== 'productModal') return;
    document.getElementById('productModal').classList.remove('show');
    document.body.style.overflow = 'auto';
}

// 4. FUNCIONALIDAD DEL CARRITO PERSONALIZABLE
function addToCart(productId, event, customOptions = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Creamos una copia independiente para que cada guante tenga su propia personalización
    const cartItem = {
        ...product,
        cartItemId: Date.now() + Math.random(),
        size: customOptions?.size || product.defaultSize || GLOVE_SIZES[3],
        hand: customOptions?.hand || "Derecho (Guante en izq.)",
        color: customOptions?.color || product.defaultColor || GLOVE_COLORS[0],
        customDesign: customOptions?.customDesign || ""
    };

    cart.push(cartItem);
    updateCartUI();

    if (event && event.target) {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = "¡AGREGADO AL CARRITO!";
        btn.style.backgroundColor = "var(--primary-color)";
        btn.style.color = "#0f1014";

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = "";
            btn.style.color = "";
        }, 1200);
    }
}

// Actualiza color, talla, mano o diseño directamente desde el carrito
function updateCartItemOption(index, field, value) {
    if (cart[index]) {
        cart[index][field] = value;
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    document.querySelector('.cart-count').textContent = cart.length;

    const container = document.getElementById('cartItemsContainer');
    const priceDisplay = document.getElementById('cartTotalPrice');

    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart-msg">Tu carrito está vacío.<br><br>Agrega un guante para elegir talla, color y diseño personalizado.</div>';
        priceDisplay.textContent = "$0.00";
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const thumbHTML = item.img
            ? `<img src="${item.img}" alt="${escapeHTML(item.title)}">`
            : `<i class="fas ${item.img_placeholder}"></i>`;

        html += `
            <div class="cart-item">
                <div class="cart-item-top">
                    <div class="cart-item-icon">${thumbHTML}</div>
                    <div class="cart-item-header-info">
                        <div class="cart-item-title">${escapeHTML(item.title)}</div>
                        <div class="cart-item-price">${formatPrice(item.price)}</div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})" title="Eliminar guante">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>

                <!-- PERSONALIZACIÓN DENTRO DEL CARRITO -->
                <div class="cart-custom-options">
                    <div class="custom-row">
                        <div class="custom-field">
                            <label>Talla:</label>
                            <select onchange="updateCartItemOption(${index}, 'size', this.value)">
                                ${buildOptionsHTML(GLOVE_SIZES, item.size)}
                            </select>
                        </div>
                        <div class="custom-field">
                            <label>Mano:</label>
                            <select onchange="updateCartItemOption(${index}, 'hand', this.value)">
                                <option value="Derecho (Guante en izq.)" ${item.hand === 'Derecho (Guante en izq.)' ? 'selected' : ''}>Derecho (Guante en izq.)</option>
                                <option value="Zurdo (Guante en der.)" ${item.hand === 'Zurdo (Guante en der.)' ? 'selected' : ''}>Zurdo (Guante en der.)</option>
                            </select>
                        </div>
                    </div>

                    <div class="custom-field">
                        <label>Color / Combinación:</label>
                        <select onchange="updateCartItemOption(${index}, 'color', this.value)">
                            ${buildOptionsHTML(GLOVE_COLORS, item.color)}
                        </select>
                    </div>

                    <div class="custom-field">
                        <label>Diseño deseado / Bordado / N° de catálogo:</label>
                        <textarea
                            placeholder="Ej: Modelo #12, nombre 'Frank León #18', bandera de Venezuela, logo en palma..."
                            oninput="updateCartItemOption(${index}, 'customDesign', this.value)"
                        >${escapeHTML(item.customDesign)}</textarea>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    priceDisplay.textContent = formatPrice(total);
}

function toggleCartPanel(forceOpen = null) {
    const panel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartOverlay');

    const shouldOpen = forceOpen !== null ? forceOpen : !panel.classList.contains('open');

    if (shouldOpen) {
        panel.classList.add('open');
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    } else {
        panel.classList.remove('open');
        overlay.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Agrega al menos un guante para continuar.");
        return;
    }

    let total = cart.reduce((sum, item) => sum + item.price, 0);
    let message = "¡Hola! Quiero encargar los siguientes guantes personalizados:\n\n";

    cart.forEach((item, i) => {
        message += `*${i + 1}. ${item.title}* (${formatPrice(item.price)})\n`;
        message += `   • Talla: ${item.size}\n`;
        message += `   • Mano: ${item.hand}\n`;
        message += `   • Color: ${item.color}\n`;
        message += `   • Diseño / Bordado: ${item.customDesign ? item.customDesign : "Estándar / Por acordar"}\n\n`;
    });

    message += `*Total Estimado: ${formatPrice(total)}*`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// 5. INICIALIZACIÓN Y CHAT
function toggleChat() {
    document.getElementById('chatWindow').classList.toggle('show');
}

document.addEventListener('DOMContentLoaded', () => {
    renderNovedades();
    renderCatalogo();
    updateCartUI();

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.getElementById('searchInput').value = '';
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderCatalogo(e.target.dataset.filter);
        });
    });

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        renderCatalogo('all', query);

        if (query.length > 2) {
            document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
        }
    });
});