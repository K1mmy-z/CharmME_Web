/* ============================
   CONFIG: LINE OA
   ============================ */
const LINE_OA_ID = '@nek23115';

/* ============================
   DATA: CHARMS & PRODUCTS
   ============================ */
const CHARM_CATALOG = {
  coquette: [
    { id: 'c1', icon: '🎀', name: 'โบว์ชมพู', price: 39 },
    { id: 'c2', icon: '💖', name: 'หัวใจเพชร', price: 45 },
    { id: 'c3', icon: '🦪', name: 'ไข่มุก', price: 49 },
    { id: 'c4', icon: '🌹', name: 'กุหลาบ', price: 39 },
    { id: 'c5', icon: '🦋', name: 'ผีเสื้อชมพู', price: 45 },
    { id: 'c6', icon: '👑', name: 'มงกุฎ', price: 49 },
    { id: 'c7', icon: '🩰', name: 'บัลเลต์', price: 39 },
    { id: 'c8', icon: '🦢', name: 'หงส์ขาว', price: 45 },
  ],
  y2k: [
    { id: 'y1', icon: '🍒', name: 'เชอร์รี่', price: 39 },
    { id: 'y2', icon: '⭐', name: 'ดาวเหลือง', price: 29 },
    { id: 'y3', icon: '🌸', name: 'ดอกไม้', price: 29 },
    { id: 'y4', icon: '🕶️', name: 'แว่นกันแดด', price: 39 },
    { id: 'y5', icon: '💿', name: 'แผ่นซีดี', price: 39 },
    { id: 'y6', icon: '☺', name: 'ยิ้มแฉ่ง', price: 29 },
    { id: 'y7', icon: '🐱', name: 'แมวเหมียว', price: 39 },
    { id: 'y8', icon: '🪩', name: 'ดิสโก้บอล', price: 45 },
  ],
  lucky: [
    { id: 'l1', icon: '🧿', name: 'Evil Eye', price: 45 },
    { id: 'l2', icon: '🍀', name: 'โคลเวอร์ 4 แฉก', price: 39 },
    { id: 'l3', icon: '🌙', name: 'พระจันทร์', price: 35 },
    { id: 'l4', icon: '⚡', name: 'สายฟ้า', price: 29 },
    { id: 'l5', icon: '🔥', name: 'ไฟลุก', price: 35 },
    { id: 'l6', icon: '🪐', name: 'ดาวเสาร์', price: 45 },
    { id: 'l7', icon: '🎱', name: 'ลูก 8 บอล', price: 39 },
    { id: 'l8', icon: '💎', name: 'เพชรแท้', price: 49 },
  ],
  letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch) => ({
    id: `let_${ch}`,
    icon: ch,
    name: `อักษร ${ch}`,
    price: 29,
    isLetter: true
  }))
};

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Coquette Bow Set',
    subtitle: 'เซ็ตสายเงิน + 5 ชาร์มโบว์สุดละมุน',
    category: 'sets',
    price: 359,
    tag: '🔥 ขายดี',
    metal: 'silver',
    preview: ['🎀', '💖', '🌸', '🦪', '🎀']
  },
  {
    id: 'p2',
    name: 'Y2K Cherry Pop Set',
    subtitle: 'เซ็ตสายเงิน + 5 ชาร์มเชอร์รี่และดาว',
    category: 'sets',
    price: 349,
    tag: 'GEN-Z PICK',
    metal: 'silver',
    preview: ['🍒', '⭐', '💿', '🕶️', '🍒']
  },
  {
    id: 'p3',
    name: 'Cyber Silver Star',
    subtitle: 'เซ็ตสายเงินเงาวิบวับ สไตล์ Y2K Cyber',
    category: 'sets',
    price: 369,
    tag: 'NEW',
    metal: 'silver',
    preview: ['⚡', '🪐', '🪩', '💎', '⭐']
  },
  {
    id: 'p4',
    name: 'Lucky Evil Eye Stack',
    subtitle: 'เซ็ตสายทองสายมู เสริมดวงปังๆ',
    category: 'sets',
    price: 389,
    tag: '🔥 ขายดี',
    metal: 'gold',
    preview: ['🧿', '🍀', '🌙', '👑', '🧿']
  },
  {
    id: 'p5',
    name: 'Tin Box Gift Set',
    subtitle: 'กล่องเหล็กสุดคิวท์ + กำไล 1 เส้น + การ์ด',
    category: 'sets',
    price: 499,
    tag: '🎁 GIFT',
    metal: 'rosegold',
    preview: ['🎀', '🦋', '🌹', '💖', '👑']
  },
  {
    id: 'p6',
    name: 'Mystery Charm Pack (3 ชิ้น)',
    subtitle: 'ซองสุ่มชาร์มสุดคิวท์ คละลายฮิต 3 ชิ้น',
    category: 'charms',
    price: 99,
    tag: 'GEN-Z PICK',
    metal: 'silver',
    preview: ['❓', '✨', '❓']
  },
  {
    id: 'p7',
    name: '3D Pink Bow & Heart Duo',
    subtitle: 'ชาร์มเดี่ยวคู่หูโบว์ชมพู + หัวใจเพชร',
    category: 'charms',
    price: 89,
    tag: 'NEW',
    metal: 'rosegold',
    preview: ['🎀', '💖']
  },
  {
    id: 'p8',
    name: 'สายเปล่า 316L Stainless Base',
    subtitle: 'สายกำไลเปล่า 18 ข้อ กันน้ำ ไม่ลอกไม่ดำ',
    category: 'tools',
    price: 159,
    tag: 'ESSENTIAL',
    metal: 'silver',
    preview: ['▫', '▫', '▫', '▫']
  },
  {
    id: 'p9',
    name: 'เครื่องมือแกะชาร์ม Link Opener',
    subtitle: 'ตัวช่วยถอดเปลี่ยนชาร์ม ไม่เจ็บเล็บ',
    category: 'tools',
    price: 59,
    tag: 'MUST HAVE',
    metal: 'black',
    preview: ['🔧']
  }
];

/* ============================
   STATE
   ============================ */
const diyState = {
  metal: 'silver',
  size: 'M (17cm)',
  activeSlot: 0,
  slots: [
    null, null,
    CHARM_CATALOG.coquette[0], // 🎀
    CHARM_CATALOG.y2k[0],      // 🍒
    CHARM_CATALOG.coquette[1], // 💖
    CHARM_CATALOG.y2k[1],      // ⭐
    CHARM_CATALOG.y2k[2],      // 🌸
    CHARM_CATALOG.coquette[0], // 🎀
    null, null, null, null
  ],
  activeCategory: 'coquette'
};

let currentOrderMessage = '';

/* ============================
   TOAST & CLIPBOARD HELPERS
   ============================ */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'glass-panel px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-coquette-berry border-coquette-hot/50 shadow-lg flex items-center gap-2 transform -translate-y-4 opacity-0 transition-all duration-300';
  toast.innerHTML = `<span>✨</span><span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('-translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('-translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

function copyTextFallback(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => fallbackTextareaCopy(text));
  }
  return fallbackTextareaCopy(text);
}

function fallbackTextareaCopy(text) {
  const temp = document.createElement('textarea');
  temp.value = text;
  temp.style.position = 'fixed';
  temp.style.opacity = '0';
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
}

/* ============================
   DIY STUDIO LOGIC
   ============================ */
function renderBraceletStrip() {
  const strip = document.getElementById('bracelet-strip');
  if (!strip) return;
  strip.innerHTML = '';

  diyState.slots.forEach((charm, idx) => {
    const btn = document.createElement('button');
    const isActive = idx === diyState.activeSlot;
    btn.className = `charm-link metal-${diyState.metal} w-12 h-16 sm:w-14 sm:h-[72px] flex flex-col items-center justify-center cursor-pointer select-none ${isActive ? 'active-slot' : ''}`;
    btn.title = charm ? `${charm.name} (คลิกซ้ำเพื่อลบ)` : `ช่องที่ ${idx + 1}`;

    if (charm) {
      btn.innerHTML = charm.isLetter
        ? `<span class="font-display font-extrabold text-xl">${charm.icon}</span>`
        : `<span class="text-2xl drop-shadow-sm">${charm.icon}</span>`;
    } else {
      btn.innerHTML = `<span class="text-[10px] opacity-40 font-bold">${idx + 1}</span>`;
    }

    btn.addEventListener('click', () => {
      if (diyState.activeSlot === idx && diyState.slots[idx] !== null) {
        diyState.slots[idx] = null;
        showToast(`ลบชาร์มออกจากช่องที่ ${idx + 1} แล้ว`);
      } else {
        diyState.activeSlot = idx;
      }
      renderBraceletStrip();
      updateDIYPrice();
    });

    strip.appendChild(btn);
  });

  const slotLabel = document.getElementById('active-slot-label');
  if (slotLabel) slotLabel.textContent = diyState.activeSlot + 1;
}

function renderCharmPicker() {
  const grid = document.getElementById('charm-picker-grid');
  if (!grid) return;
  const items = CHARM_CATALOG[diyState.activeCategory];
  grid.innerHTML = '';

  items.forEach((charm) => {
    const btn = document.createElement('button');
    btn.className = 'flex flex-col items-center justify-center p-2.5 rounded-2xl bg-white hover:bg-coquette-light/50 border border-coquette-pink/30 hover:border-coquette-hot transition-all cursor-pointer shadow-sm group';
    btn.innerHTML = `
      <span class="${charm.isLetter ? 'font-display font-extrabold text-xl text-slate-800' : 'text-2xl'} group-hover:scale-110 transition-transform">${charm.icon}</span>
      <span class="text-[11px] font-medium text-slate-600 mt-1 truncate w-full text-center">${charm.name}</span>
      <span class="text-[10px] font-bold text-coquette-hot">฿${charm.price}</span>
    `;

    btn.addEventListener('click', () => {
      diyState.slots[diyState.activeSlot] = charm;
      if (diyState.activeSlot < 11) {
        diyState.activeSlot++;
      }
      renderBraceletStrip();
      updateDIYPrice();
    });

    grid.appendChild(btn);
  });
}

function updateDIYPrice() {
  const basePrice = 159;
  const filled = diyState.slots.filter(Boolean);
  const charmCost = filled.reduce((sum, c) => sum + c.price, 0);
  const total = basePrice + charmCost;

  document.getElementById('diy-charm-count').textContent = filled.length;
  document.getElementById('diy-charm-cost').textContent = `฿${charmCost}`;
  document.getElementById('diy-total-price').textContent = `฿${total}`;
}

document.querySelectorAll('.metal-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.metal-btn').forEach((b) => {
      b.classList.remove('border-coquette-hot', 'bg-white', 'shadow-sm');
      b.classList.add('border-transparent', 'bg-white/70');
    });
    btn.classList.add('border-coquette-hot', 'bg-white', 'shadow-sm');
    btn.classList.remove('border-transparent', 'bg-white/70');
    diyState.metal = btn.dataset.metal;
    renderBraceletStrip();
  });
});

document.querySelectorAll('.size-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.size-btn').forEach((b) => {
      b.classList.remove('bg-coquette-hot', 'text-white', 'shadow');
      b.classList.add('text-slate-600');
    });
    btn.classList.add('bg-coquette-hot', 'text-white', 'shadow');
    btn.classList.remove('text-slate-600');
    diyState.size = btn.dataset.size;
  });
});

document.querySelectorAll('.charm-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.charm-tab').forEach((t) => {
      t.classList.remove('bg-coquette-hot', 'text-white', 'shadow');
      t.classList.add('bg-white/80', 'text-slate-700');
    });
    tab.classList.add('bg-coquette-hot', 'text-white', 'shadow');
    tab.classList.remove('bg-white/80', 'text-slate-700');
    diyState.activeCategory = tab.dataset.cat;
    renderCharmPicker();
  });
});

document.getElementById('randomize-btn')?.addEventListener('click', () => {
  const pool = [...CHARM_CATALOG.coquette, ...CHARM_CATALOG.y2k, ...CHARM_CATALOG.lucky];
  diyState.slots = diyState.slots.map((_, i) => {
    if (i < 2 || i > 9) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  });
  renderBraceletStrip();
  updateDIYPrice();
  showToast('สุ่มลายสุดคิวท์ให้แล้ว! 🎲✨');
});

document.getElementById('reset-btn')?.addEventListener('click', () => {
  diyState.slots = Array(12).fill(null);
  diyState.activeSlot = 0;
  renderBraceletStrip();
  updateDIYPrice();
  showToast('ล้างสายกำไลเรียบร้อย');
});

/* ============================
   SHOP PRODUCTS LOGIC (กดสั่งตรงไป LINE)
   ============================ */
function renderProducts(filter = 'all') {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  list.forEach((p) => {
    const card = document.createElement('div');
    card.className = 'glass-panel rounded-3xl p-4 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 group';

    const linksHTML = p.preview
      .map((icon) => `<div class="charm-link metal-${p.metal} w-10 h-12 flex items-center justify-center text-lg">${icon}</div>`)
      .join('');

    card.innerHTML = `
      <div>
        <div class="relative rounded-2xl bg-gradient-to-br from-pink-50 via-white to-rose-50 border border-coquette-pink/30 h-40 flex items-center justify-center p-3 overflow-hidden">
          <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-coquette-hot text-white text-[10px] font-bold shadow-sm">${p.tag}</span>
          <div class="flex items-center justify-center gap-1 group-hover:scale-105 transition-transform">
            ${linksHTML}
          </div>
        </div>
        <div class="mt-4 space-y-1">
          <h3 class="font-display font-bold text-base text-slate-800">${p.name}</h3>
          <p class="text-xs text-slate-500">${p.subtitle}</p>
        </div>
      </div>
      <div class="mt-4 pt-3 border-t border-coquette-pink/25 flex items-center justify-between gap-2">
        <span class="font-display font-extrabold text-xl text-coquette-berry">฿${p.price}</span>
            <button onclick="orderProductViaLine('${p.id}')" class="px-4 py-2 rounded-full bg-coquette-light/80 hover:bg-coquette-hot text-coquette-berry hover:text-white text-xs font-bold transition-colors cursor-pointer">
            🎀 สั่งผ่าน LINE
            </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

document.querySelectorAll('.shop-filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.shop-filter-btn').forEach((b) => {
      b.classList.remove('bg-coquette-hot', 'text-white', 'shadow');
      b.classList.add('bg-white', 'text-slate-700');
    });
    btn.classList.add('bg-coquette-hot', 'text-white', 'shadow');
    btn.classList.remove('bg-white', 'text-slate-700');
    renderProducts(btn.dataset.filter);
  });
});

/* ============================
   DIRECT-TO-LINE OA SYSTEM
   ============================ */
function setupLineQR() {
  const cleanId = LINE_OA_ID.trim();
  const addFriendUrl = `https://line.me/R/ti/p/${cleanId}`;

  const idDisplay = document.getElementById('line-id-display');
  if (idDisplay) idDisplay.textContent = cleanId;

  const qrImg = document.getElementById('line-qr-img');
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(addFriendUrl)}`;
  }
}

function openLineModal(title, message) {
  currentOrderMessage = message;

  const titleEl = document.getElementById('line-modal-title');
  const previewEl = document.getElementById('line-order-preview');
  const modal = document.getElementById('line-order-modal');

  if (titleEl) titleEl.textContent = title;
  if (previewEl) previewEl.value = message;

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeLineModal() {
  const modal = document.getElementById('line-order-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

// คลิกพื้นหลังเพื่อปิดหน้าต่าง
document.getElementById('line-order-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'line-order-modal') closeLineModal();
});

// 1. สั่งกำไลที่จัดเองจาก DIY Studio
function orderDIYViaLine() {
  const filled = diyState.slots.filter(Boolean);
  const basePrice = 159;
  const total = basePrice + filled.reduce((sum, c) => sum + c.price, 0);
  const metalNames = { silver: 'เงินเงา', gold: 'ทอง', rosegold: 'โรสโกลด์', black: 'ดำด้าน' };

  const charmList = filled.length > 0
    ? filled.map((c) => `${c.icon}${c.name}`).join(', ')
    : 'สายเปล่าไม่มีชาร์ม';

  const message =
    `🎀 สั่งทำกำไล DIY — CHARM ME\n` +
    `• สีสาย: ${metalNames[diyState.metal]}\n` +
    `• ขนาดข้อมือ: ${diyState.size}\n` +
    `• ชาร์ม (${filled.length} ชิ้น): ${charmList}\n` +
    `• ราคาประมาณการ: ฿${total.toLocaleString()}\n` +
    `สอบถามคิวและขอรับ QR ชำระเงินค่ะ`;

  openLineModal('✨ สั่งทำกำไล DIY ผ่าน LINE', message);
}

// 2. สั่งสินค้าเซ็ต/ชาร์มเดี่ยว
function orderProductViaLine(productId) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod) return;

  const message =
    `🎀 สั่งซื้อสินค้า — CHARM ME\n` +
    `• สินค้า: ${prod.name}\n` +
    `• รายละเอียด: ${prod.subtitle}\n` +
    `• ราคา: ฿${prod.price.toLocaleString()}\n` +
    `สนใจสั่งซื้อค่ะ ขอรับ QR ชำระเงินหน่อยนะคะ`;

  openLineModal(`🛍️ สั่งซื้อ ${prod.name}`, message);
}

// 3. แอดไลน์รับโปรโมชัน
function openPromoLine() {
  const message =
    `🎁 สวัสดีค่ะ สนใจสั่งซื้อกำไล CHARM ME และขอใช้โค้ดส่วนลด CHARM10 (ลด 10%) ค่ะ`;
  openLineModal('🎁 แอด LINE รับส่วนลด 10%', message);
}

// 4. ปุ่มแอดไลน์ทั่วไป (Navbar / ปุ่มลอย / Footer)
function openGeneralLine() {
  const message =
    `🎀 สวัสดีค่ะ สนใจสอบถามและสั่งซื้อกำไลอิตาลี CHARM ME ค่ะ`;
  openLineModal('💬 แอด LINE OA ร้าน CHARM ME', message);
}

// ปุ่มคัดลอกข้อความใน Modal
function copyCurrentOrder() {
  if (!currentOrderMessage) return;
  copyTextFallback(currentOrderMessage);
  showToast('คัดลอกข้อความแล้ว! นำไปวางในแชท LINE ได้เลย');
}

// ปุ่มสีเขียวหลัก: คัดลอก + เปิดแชท LINE ทันที
function goToLineChat() {
  const cleanId = LINE_OA_ID.trim();
  const encodedMessage = encodeURIComponent(currentOrderMessage);
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  copyTextFallback(currentOrderMessage);
  showToast('คัดลอกข้อความแล้ว กำลังพาไปที่ LINE OA...');

  if (isMobile) {
    // มือถือ: เด้งเข้าแอป LINE พร้อมข้อความในช่องแชท
    window.location.href = `https://line.me/R/oaMessage/${cleanId}/?${encodedMessage}`;
  } else {
    // คอมพิวเตอร์: เปิดหน้าเพิ่มเพื่อน/QR ของร้าน
    window.open(`https://line.me/R/ti/p/${cleanId}`, '_blank');
  }
}

/* ============================
   3D TILT, FAQ & MOBILE MENU
   ============================ */
const tiltCard = document.getElementById('hero-tilt-card');
if (tiltCard) {
  tiltCard.addEventListener('mousemove', (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  tiltCard.addEventListener('mouseleave', () => {
    tiltCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  });
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu')?.classList.toggle('hidden');
}
document.getElementById('mobile-menu-btn')?.addEventListener('click', toggleMobileMenu);

document.querySelectorAll('.faq-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    content.classList.toggle('hidden');
    icon.textContent = content.classList.contains('hidden') ? '+' : '−';
  });
});

/* ============================
   INITIALIZE
   ============================ */
setupLineQR();
renderBraceletStrip();
renderCharmPicker();
updateDIYPrice();
renderProducts('all');