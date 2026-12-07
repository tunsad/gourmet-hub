/**
 * GourmetHub - Food Delivery & Restaurant POS Engine
 * Architecture: Vanilla Modern JavaScript (ES6+)
 * Philosophy: Simplicity First (Karpathy Guidelines) - No heavy framework overhead.
 */

(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. Data Store: Gourmet Menu Items
  // ---------------------------------------------------------------------------
  const MENU_DATABASE = [
    {
      id: 'burger-1',
      category: 'burger',
      name: 'Burger Bò Wagyu Nấm Truffle Đôi',
      description: 'Hai lớp thịt bò Wagyu Nhật 100% nướng áp chảo, xốt aioli nấm truffle đen, phô mai cheddar ủ lâu năm & bánh mì brioche caramen mềm thơm.',
      price: 18.99,
      rating: 4.9,
      cookTime: '12-15 phút',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
      isPopular: true,
      badge: 'Bán Chạy'
    },
    {
      id: 'burger-2',
      category: 'burger',
      name: 'Burger Bò BBQ Xông Khói Giòn Rụm',
      description: 'Thịt ba rọi xông khói giòn tan, phô mai Colby Jack nhân đôi, hành tây chiên vàng kết hợp xốt BBQ hickory đặc chế.',
      price: 15.49,
      rating: 4.8,
      cookTime: '15 phút',
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80',
      isPopular: true,
      badge: '-15%'
    },
    {
      id: 'pizza-1',
      category: 'pizza',
      name: 'Pizza Margherita Nấm Truffle Thượng Hạng',
      description: 'Đế bánh bột chua lên men chậm, xốt cà chua San Marzano trứ danh, phô mai mozzarella tươi và lá húng tây thơm lừng.',
      price: 19.50,
      rating: 4.9,
      cookTime: '18-20 phút',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
      isPopular: true,
      badge: 'Bếp Trưởng Khuyên Dùng'
    },
    {
      id: 'pizza-2',
      category: 'pizza',
      name: 'Pizza Xúc Xích Cay Diablo',
      description: 'Dầu ớt Calabrian cay nồng, xúc xích soppressata cay Ý, ớt chuông nướng mật ong cay nguyên chất.',
      price: 21.00,
      rating: 4.7,
      cookTime: '18 phút',
      image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600&auto=format&fit=crop&q=80',
      isPopular: false,
      badge: 'Cay Nồng'
    },
    {
      id: 'steak-1',
      category: 'steak',
      name: 'Bít Tết Thăn Ngoại Bò Black Angus Nướng',
      description: '350g thăn bò Black Angus cắt tay hảo hạng, bơ thảo mộc tỏi thơm ngậy, măng tây nướng và khoai tây chiên xốt truffle.',
      price: 34.99,
      rating: 5.0,
      cookTime: '20-25 phút',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
      isPopular: true,
      badge: 'Đặc Tuyển'
    },
    {
      id: 'asian-1',
      category: 'asian',
      name: 'Tô Cá Hồi Teriyaki Sốt Mè Tươi',
      description: 'Cá hồi Na Uy áp chảo chuẩn sashimi, đậu nành edamame hữu cơ, bơ sáp lát mỏng, cơm dẻo hoa nhài cùng sốt mè teriyaki.',
      price: 17.50,
      rating: 4.8,
      cookTime: '12 phút',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
      isPopular: true,
      badge: 'Tốt Sức Khỏe'
    },
    {
      id: 'asian-2',
      category: 'asian',
      name: 'Mì Ramen Tonkotsu Thập Cẩm Cao Cấp',
      description: 'Nước hầm xương heo ninh nhừ suốt 24 giờ, thịt ba chỉ heo chashu mềm tan, trứng lòng đào ngâm tương và hành hoa thơm dịu.',
      price: 16.95,
      rating: 4.9,
      cookTime: '15 phút',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80',
      isPopular: false,
      badge: 'Món Hot'
    },
    {
      id: 'drinks-1',
      category: 'drinks',
      name: 'Nước Ép Thanh Long Cam Yuzu Có Ga',
      description: 'Thanh long đỏ dầm tươi, nước cốt cam quýt yuzu Nhật Bản, lá bạc hà rừng và nước khoáng có ga thanh mát giải nhiệt.',
      price: 6.50,
      rating: 4.8,
      cookTime: '5 phút',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
      isPopular: false,
      badge: 'Thanh Mát'
    },
    {
      id: 'desserts-1',
      category: 'desserts',
      name: 'Bánh Crepe Ngàn Lớp Matcha Kyoto',
      description: 'Hai mươi lớp bánh crepe mỏng mịn hòa quyện cùng bột trà xanh Uji matcha truyền thống và kem tươi Chantilly béo nhẹ.',
      price: 9.99,
      rating: 4.9,
      cookTime: '5 phút',
      image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80',
      isPopular: true,
      badge: 'Món Ngọt'
    }
  ];

  // ---------------------------------------------------------------------------
  // 2. State Management
  // ---------------------------------------------------------------------------
  const state = {
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'popular',
    cart: [
      { item: MENU_DATABASE[0], quantity: 1 },
      { item: MENU_DATABASE[4], quantity: 1 }
    ],
    appliedPromo: { code: 'GOURMET30', discountPercent: 0.15 },
    currentTicketNumber: 1043,
    activeView: 'customer' // 'customer' | 'pos' | 'mobile'
  };

  // ---------------------------------------------------------------------------
  // 3. DOM Element Selectors
  // ---------------------------------------------------------------------------
  const elements = {
    // Mode switcher buttons
    btnModeCustomer: document.getElementById('btn-mode-customer'),
    btnModePos: document.getElementById('btn-mode-pos'),
    btnModeMobile: document.getElementById('btn-mode-mobile'),
    
    // View sections
    viewCustomer: document.getElementById('view-customer'),
    viewPos: document.getElementById('view-pos'),
    viewMobile: document.getElementById('view-mobile'),

    // Customer View components
    categoryFilterList: document.getElementById('category-filter-list'),
    foodGridContainer: document.getElementById('food-grid-container'),
    visibleCount: document.getElementById('visible-count'),
    sortSelect: document.getElementById('sort-select'),
    searchInput: document.getElementById('search-input'),
    cartToggleBtn: document.getElementById('cart-toggle-btn'),
    cartCountBadge: document.getElementById('cart-count'),
    btnCopyPromo: document.getElementById('btn-copy-promo'),

    // POS Drawer & Cart
    cartDrawer: document.getElementById('cart-drawer'),
    cartBackdrop: document.getElementById('cart-backdrop'),
    btnCloseCart: document.getElementById('btn-close-cart'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    calcSubtotal: document.getElementById('calc-subtotal'),
    calcTax: document.getElementById('calc-tax'),
    calcDiscount: document.getElementById('calc-discount'),
    calcTotal: document.getElementById('calc-total'),
    btnPlaceOrder: document.getElementById('btn-place-order'),
    ticketNumberDisplay: document.getElementById('ticket-number'),

    // Receipt Dialog
    orderDialog: document.getElementById('order-dialog'),
    receiptTime: document.getElementById('receipt-time'),
    receiptId: document.getElementById('receipt-id'),
    receiptItemsSummary: document.getElementById('receipt-items-summary'),
    receiptTotalAmount: document.getElementById('receipt-total-amount'),
    receiptPayMethod: document.getElementById('receipt-pay-method'),
    btnPrintReceipt: document.getElementById('btn-print-receipt'),
    btnCloseDialog: document.getElementById('btn-close-dialog'),

    // Mobile View List
    mobileItemsList: document.getElementById('mobile-items-list'),

    // Toast notifications
    toastContainer: document.getElementById('toast-container'),

    // Newsletter
    newsletterForm: document.getElementById('newsletter-form'),
    newsletterEmail: document.getElementById('newsletter-email'),
    newsletterFeedback: document.getElementById('newsletter-feedback')
  };

  // ---------------------------------------------------------------------------
  // 4. Notification Toast Helper
  // ---------------------------------------------------------------------------
  function showToast(message, isDanger = false) {
    if (!elements.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast ${isDanger ? 'toast-danger' : ''}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <svg class="h-icon ${isDanger ? 'text-coral' : 'text-green'}" viewBox="0 0 24 24" fill="currentColor">
        <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.74-5.25z" clip-rule="evenodd"/>
      </svg>
      <span>${message}</span>
    `;
    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // ---------------------------------------------------------------------------
  // 5. View Switcher Engine
  // ---------------------------------------------------------------------------
  function switchView(viewName) {
    state.activeView = viewName;

    // Toggle button active classes
    elements.btnModeCustomer.classList.toggle('active', viewName === 'customer');
    elements.btnModeCustomer.setAttribute('aria-pressed', viewName === 'customer');

    elements.btnModePos.classList.toggle('active', viewName === 'pos');
    elements.btnModePos.setAttribute('aria-pressed', viewName === 'pos');

    elements.btnModeMobile.classList.toggle('active', viewName === 'mobile');
    elements.btnModeMobile.setAttribute('aria-pressed', viewName === 'mobile');

    // Toggle visibility of views
    elements.viewCustomer.classList.toggle('active', viewName === 'customer');
    elements.viewCustomer.hidden = (viewName !== 'customer');

    elements.viewPos.classList.toggle('active', viewName === 'pos');
    elements.viewPos.hidden = (viewName !== 'pos');

    elements.viewMobile.classList.toggle('active', viewName === 'mobile');
    elements.viewMobile.hidden = (viewName !== 'mobile');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------------------------------------------------------------------------
  // 6. Food Grid Rendering (Semantic HTML5 Articles)
  // ---------------------------------------------------------------------------
  function getFilteredItems() {
    let items = MENU_DATABASE.filter(item => {
      const matchesCat = state.activeCategory === 'all' || item.category === state.activeCategory;
      const matchesSearch = !state.searchQuery || 
        item.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(state.searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });

    if (state.sortBy === 'price-low') {
      items.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-high') {
      items.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating') {
      items.sort((a, b) => b.rating - a.rating);
    }

    return items;
  }

  function renderFoodGrid() {
    const items = getFilteredItems();
    if (elements.visibleCount) {
      elements.visibleCount.textContent = items.length;
    }

    if (!elements.foodGridContainer) return;

    if (items.length === 0) {
      elements.foodGridContainer.innerHTML = `
        <div class="cart-empty-msg" style="grid-column: 1 / -1;">
          <p>Không tìm thấy món ăn nào khớp với từ khóa "<strong>${state.searchQuery}</strong>".</p>
          <button type="button" class="btn btn-outline" id="btn-reset-filter" style="margin-top: 1rem;">Đặt Lại Bộ Lọc</button>
        </div>
      `;
      const btnReset = document.getElementById('btn-reset-filter');
      if (btnReset) {
        btnReset.addEventListener('click', () => {
          state.searchQuery = '';
          state.activeCategory = 'all';
          if (elements.searchInput) elements.searchInput.value = '';
          updateActiveCategoryPill('all');
          renderFoodGrid();
        });
      }
      return;
    }

    elements.foodGridContainer.innerHTML = items.map(item => `
      <article class="food-card" data-id="${item.id}" itemscope itemtype="https://schema.org/MenuItem">
        <figure class="food-card-figure">
          <img src="${item.image}" 
               alt="${item.name} món ăn hảo hạng" 
               class="food-card-img" 
               width="320" 
               height="240" 
               loading="lazy"
               itemprop="image">
          ${item.badge ? `<span class="card-badge ${item.badge.includes('%') ? 'badge-discount' : 'badge-chef'}">${item.badge}</span>` : ''}
        </figure>
        <div class="food-card-body">
          <div class="food-meta-row">
            <span class="rating-badge" aria-label="Đánh giá ${item.rating} trên 5 sao">
              <svg class="h-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clip-rule="evenodd"/>
              </svg>
              <span>${item.rating}</span>
            </span>
            <span class="prep-time">
              <svg class="h-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              ${item.cookTime}
            </span>
          </div>

          <h3 class="food-title" itemprop="name">${item.name}</h3>
          <p class="food-desc" itemprop="description">${item.description}</p>
          
          <footer class="food-footer">
            <div class="food-price" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
              <span class="curr">$</span><span itemprop="price">${item.price.toFixed(2)}</span>
              <meta itemprop="priceCurrency" content="USD">
            </div>
            <button type="button" class="btn-add-cart" data-id="${item.id}" aria-label="Thêm ${item.name} vào đơn hàng">
              <svg class="h-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          </footer>
        </div>
      </article>
    `).join('');

    // Attach click events to Add buttons
    elements.foodGridContainer.querySelectorAll('.btn-add-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        addToCart(id);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 7. Mobile View Items Rendering
  // ---------------------------------------------------------------------------
  function renderMobileList() {
    if (!elements.mobileItemsList) return;
    elements.mobileItemsList.innerHTML = MENU_DATABASE.slice(0, 5).map(item => `
      <article class="m-food-item">
        <img src="${item.image}" alt="${item.name}" class="m-food-img">
        <div class="m-food-info">
          <h5 class="m-food-title">${item.name}</h5>
          <span class="m-food-price">$${item.price.toFixed(2)}</span>
        </div>
        <button type="button" class="m-btn-add" data-id="${item.id}" aria-label="Thêm vào giỏ hàng">
          <svg class="h-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </article>
    `).join('');

    elements.mobileItemsList.querySelectorAll('.m-btn-add').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        addToCart(id);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 8. Cart / Order State Calculations & Rendering
  // ---------------------------------------------------------------------------
  function addToCart(itemId) {
    const dish = MENU_DATABASE.find(item => item.id === itemId);
    if (!dish) return;

    const existingEntry = state.cart.find(entry => entry.item.id === itemId);
    if (existingEntry) {
      existingEntry.quantity += 1;
    } else {
      state.cart.push({ item: dish, quantity: 1 });
    }

    renderCart();
    showToast(`Đã thêm "${dish.name}" vào đơn hàng`);
  }

  function updateQuantity(itemId, delta) {
    const entryIndex = state.cart.findIndex(entry => entry.item.id === itemId);
    if (entryIndex === -1) return;

    state.cart[entryIndex].quantity += delta;
    if (state.cart[entryIndex].quantity <= 0) {
      state.cart.splice(entryIndex, 1);
    }
    renderCart();
  }

  function removeFromCart(itemId) {
    state.cart = state.cart.filter(entry => entry.item.id !== itemId);
    renderCart();
    showToast('Đã xóa món ăn khỏi đơn hàng');
  }

  function renderCart() {
    const totalItemCount = state.cart.reduce((sum, entry) => sum + entry.quantity, 0);
    
    // Update badge in header
    if (elements.cartCountBadge) {
      elements.cartCountBadge.textContent = totalItemCount;
    }

    // Render list inside aside drawer
    if (!elements.cartItemsContainer) return;

    if (state.cart.length === 0) {
      elements.cartItemsContainer.innerHTML = `
        <li class="cart-empty-msg">
          <svg class="h-icon-lg text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 0.75rem;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119.993z" />
          </svg>
          <p>Đơn hàng của bạn hiện đang trống.</p>
          <small>Hãy chọn các món ăn hấp dẫn từ thực đơn để thêm vào đơn hàng.</small>
        </li>
      `;
    } else {
      elements.cartItemsContainer.innerHTML = state.cart.map(entry => `
        <li class="cart-item">
          <img src="${entry.item.image}" alt="${entry.item.name}" class="cart-item-img" width="58" height="58">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${entry.item.name}</h4>
            <span class="cart-item-price">$${(entry.item.price * entry.quantity).toFixed(2)}</span>
          </div>
          <div class="cart-qty-ctrl">
            <button type="button" class="btn-qty btn-minus" data-id="${entry.item.id}" aria-label="Giảm số lượng">−</button>
            <span class="qty-val">${entry.quantity}</span>
            <button type="button" class="btn-qty btn-plus" data-id="${entry.item.id}" aria-label="Tăng số lượng">+</button>
          </div>
          <button type="button" class="btn-del-item" data-id="${entry.item.id}" aria-label="Xóa món ăn">
            <svg class="h-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </button>
        </li>
      `).join('');

      // Attach Stepper Listeners
      elements.cartItemsContainer.querySelectorAll('.btn-minus').forEach(btn => {
        btn.addEventListener('click', (e) => updateQuantity(e.currentTarget.getAttribute('data-id'), -1));
      });
      elements.cartItemsContainer.querySelectorAll('.btn-plus').forEach(btn => {
        btn.addEventListener('click', (e) => updateQuantity(e.currentTarget.getAttribute('data-id'), 1));
      });
      elements.cartItemsContainer.querySelectorAll('.btn-del-item').forEach(btn => {
        btn.addEventListener('click', (e) => removeFromCart(e.currentTarget.getAttribute('data-id')));
      });
    }

    // Billing calculations
    const subtotal = state.cart.reduce((sum, entry) => sum + (entry.item.price * entry.quantity), 0);
    const tax = subtotal * 0.10;
    const discount = subtotal > 0 && state.appliedPromo ? subtotal * state.appliedPromo.discountPercent : 0;
    const total = Math.max(0, subtotal + tax - discount);

    if (elements.calcSubtotal) elements.calcSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (elements.calcTax) elements.calcTax.textContent = `$${tax.toFixed(2)}`;
    if (elements.calcDiscount) elements.calcDiscount.textContent = `-$${discount.toFixed(2)}`;
    if (elements.calcTotal) elements.calcTotal.textContent = `$${total.toFixed(2)}`;
  }

  // ---------------------------------------------------------------------------
  // 9. Drawer Open / Close Controls
  // ---------------------------------------------------------------------------
  function openCartDrawer() {
    if (!elements.cartDrawer) return;
    elements.cartDrawer.classList.add('open');
    elements.cartDrawer.setAttribute('aria-hidden', 'false');
    elements.cartBackdrop.classList.add('open');
    elements.cartBackdrop.setAttribute('aria-hidden', 'false');
    if (elements.cartToggleBtn) elements.cartToggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeCartDrawer() {
    if (!elements.cartDrawer) return;
    elements.cartDrawer.classList.remove('open');
    elements.cartDrawer.setAttribute('aria-hidden', 'true');
    elements.cartBackdrop.classList.remove('open');
    elements.cartBackdrop.setAttribute('aria-hidden', 'true');
    if (elements.cartToggleBtn) elements.cartToggleBtn.setAttribute('aria-expanded', 'false');
  }

  // ---------------------------------------------------------------------------
  // 10. Order Placement & Modal Receipt
  // ---------------------------------------------------------------------------
  function placeOrder() {
    if (state.cart.length === 0) {
      showToast('Vui lòng thêm món ăn vào đơn hàng trước!', true);
      return;
    }

    const currentTotal = elements.calcTotal ? elements.calcTotal.textContent : '$0.00';
    const selectedPayMethod = document.querySelector('input[name="payment-method"]:checked')?.value || 'cash';
    const payMethodNames = {
      cash: 'TIỀN MẶT',
      card: 'THẺ NGÂN HÀNG',
      wallet: 'VÍ ĐIỆN TỬ'
    };

    // Populate receipt dialog
    if (elements.receiptTime) {
      elements.receiptTime.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    if (elements.receiptId) {
      elements.receiptId.textContent = `#PHIẾU-${state.currentTicketNumber}`;
    }
    if (elements.receiptTotalAmount) {
      elements.receiptTotalAmount.textContent = currentTotal;
    }
    if (elements.receiptPayMethod) {
      elements.receiptPayMethod.textContent = payMethodNames[selectedPayMethod.toLowerCase()] || selectedPayMethod.toUpperCase();
    }

    if (elements.receiptItemsSummary) {
      elements.receiptItemsSummary.innerHTML = state.cart.map(entry => `
        <li class="r-row">
          <span>${entry.quantity}x ${entry.item.name}</span>
          <strong>$${(entry.item.price * entry.quantity).toFixed(2)}</strong>
        </li>
      `).join('');
    }

    // Show HTML5 native dialog
    if (elements.orderDialog && typeof elements.orderDialog.showModal === 'function') {
      elements.orderDialog.showModal();
    }

    // Reset cart state & increment ticket number
    state.cart = [];
    state.currentTicketNumber += 1;
    if (elements.ticketNumberDisplay) {
      elements.ticketNumberDisplay.textContent = `Phiếu #${state.currentTicketNumber} • Quầy 1`;
    }
    renderCart();
    closeCartDrawer();
  }

  // ---------------------------------------------------------------------------
  // 11. Category Navigation Pill Handlers
  // ---------------------------------------------------------------------------
  function updateActiveCategoryPill(category) {
    if (!elements.categoryFilterList) return;
    elements.categoryFilterList.querySelectorAll('.cat-pill').forEach(pill => {
      const match = pill.getAttribute('data-category') === category;
      pill.classList.toggle('active', match);
      pill.setAttribute('aria-selected', match);
    });
  }

  // ---------------------------------------------------------------------------
  // 12. Initialization & Event Bindings
  // ---------------------------------------------------------------------------
  function init() {
    // Mode Switcher Handlers
    if (elements.btnModeCustomer) {
      elements.btnModeCustomer.addEventListener('click', () => switchView('customer'));
    }
    if (elements.btnModePos) {
      elements.btnModePos.addEventListener('click', () => switchView('pos'));
    }
    if (elements.btnModeMobile) {
      elements.btnModeMobile.addEventListener('click', () => switchView('mobile'));
    }

    // Footer link to POS
    const footerLinkPos = document.getElementById('footer-link-pos');
    if (footerLinkPos) {
      footerLinkPos.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('pos');
      });
    }

    // Category Filter clicks
    if (elements.categoryFilterList) {
      elements.categoryFilterList.querySelectorAll('.cat-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
          const cat = e.currentTarget.getAttribute('data-category');
          state.activeCategory = cat;
          updateActiveCategoryPill(cat);
          renderFoodGrid();
        });
      });
    }

    // Live Search
    if (elements.searchInput) {
      elements.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.trim();
        renderFoodGrid();
      });
    }

    // Sort Dropdown
    if (elements.sortSelect) {
      elements.sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderFoodGrid();
      });
    }

    // Cart Drawer Trigger
    if (elements.cartToggleBtn) {
      elements.cartToggleBtn.addEventListener('click', openCartDrawer);
    }
    if (elements.btnCloseCart) {
      elements.btnCloseCart.addEventListener('click', closeCartDrawer);
    }
    if (elements.cartBackdrop) {
      elements.cartBackdrop.addEventListener('click', closeCartDrawer);
    }

    // Copy Promo Code Button
    if (elements.btnCopyPromo) {
      elements.btnCopyPromo.addEventListener('click', () => {
        const code = elements.btnCopyPromo.getAttribute('data-code') || 'GOURMET30';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code);
        }
        showToast(`Đã sao chép mã ưu đãi "${code}" - áp dụng giảm 15%!`);
      });
    }

    // Checkout button
    if (elements.btnPlaceOrder) {
      elements.btnPlaceOrder.addEventListener('click', placeOrder);
    }

    // Dialog buttons
    if (elements.btnCloseDialog && elements.orderDialog) {
      elements.btnCloseDialog.addEventListener('click', () => {
        elements.orderDialog.close();
      });
    }
    if (elements.btnPrintReceipt) {
      elements.btnPrintReceipt.addEventListener('click', () => {
        window.print();
      });
    }

    // Newsletter Form
    if (elements.newsletterForm) {
      elements.newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = elements.newsletterEmail.value;
        if (email) {
          elements.newsletterFeedback.textContent = 'Cảm ơn bạn! Bạn đã trở thành khách mời VIP của GourmetHub.';
          elements.newsletterFeedback.style.color = '#10B981';
          elements.newsletterEmail.value = '';
          showToast('Chào mừng bạn gia nhập GourmetHub VIP Club!');
        }
      });
    }

    // Initial Renders
    renderFoodGrid();
    renderMobileList();
    renderCart();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
