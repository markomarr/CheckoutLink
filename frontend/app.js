const form = document.querySelector('#orderForm');
const fields = {
  fullName: {
    element: document.querySelector('#fullName'),
    validator: (value) => value.trim().length >= 3,
    message: 'Nama lengkap minimal 3 karakter.'
  },
  whatsapp: {
    element: document.querySelector('#whatsapp'),
    validator: (value) => /^\d{10,}$/.test(value.replace(/\s+/g, '')),
    message: 'Masukkan nomor WhatsApp aktif minimal 10 digit.'
  },
  address: {
    element: document.querySelector('#address'),
    validator: (value) => value.trim().length >= 10,
    message: 'Alamat lengkap minimal 10 karakter.'
  },
  shipping: {
    element: document.querySelectorAll('input[name="shipping"]'),
    validator: () => document.querySelector('input[name="shipping"]:checked') !== null,
    message: 'Pilih metode pengiriman.'
  },
  payment: {
    element: document.querySelectorAll('input[name="payment"]'),
    validator: () => document.querySelector('input[name="payment"]:checked') !== null,
    message: 'Pilih metode pembayaran.'
  }
};

const errorMap = new Map();

function createErrorNode(text) {
  const error = document.createElement('p');
  error.className = 'error-text';
  error.textContent = text;
  return error;
}

function clearErrors() {
  document.querySelectorAll('.error-text').forEach((node) => node.remove());
}

function validateField(key) {
  const { element, validator, message } = fields[key];
  let valid = false;
  if (element instanceof NodeList || element instanceof RadioNodeList) {
    valid = validator();
  } else {
    valid = validator(element.value);
  }
  const container = document.querySelector(`[data-field="${key}"]`);
  const existing = container.querySelector('.error-text');
  if (!valid) {
    if (!existing) {
      container.appendChild(createErrorNode(message));
    }
  } else if (existing) {
    existing.remove();
  }
  return valid;
}

function validateForm() {
  clearErrors();
  let valid = true;
  Object.keys(fields).forEach((key) => {
    const isValid = validateField(key);
    if (!isValid) valid = false;
  });
  return valid;
}

function getOrderId() {
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `CL-${randomDigits}`;
}

function getSelectedValue(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : null;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value);
}

function storeOrder(order) {
  sessionStorage.setItem('checkoutlinkOrder', JSON.stringify(order));
}

function handleSubmit(event) {
  event.preventDefault();
  if (!validateForm()) {
    const invalid = document.querySelector('.error-text');
    if (invalid) invalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const order = {
    orderId: getOrderId(),
    fullName: fields.fullName.element.value.trim(),
    whatsapp: fields.whatsapp.element.value.trim(),
    address: fields.address.element.value.trim(),
    note: document.querySelector('#notes').value.trim(),
    landmark: document.querySelector('#landmark').value.trim(),
    shipping: getSelectedValue('shipping'),
    payment: getSelectedValue('payment'),
    productName: 'Premium Hoodie',
    productVariant: 'Hitam / XL',
    quantity: 1,
    total: 249000
  };

  storeOrder(order);
  window.location.href = `success.html?orderId=${encodeURIComponent(order.orderId)}`;
}

function hydrateSelectionCards() {
  document.querySelectorAll('.selection-card').forEach((card) => {
    const input = card.querySelector('input[type="radio"]');
    if (!input) return;
    const updateClass = () => {
      if (input.checked) {
        card.classList.add('selection-card--selected');
      } else {
        card.classList.remove('selection-card--selected');
      }
    };
    input.addEventListener('change', () => {
      document.querySelectorAll(`input[name="${input.name}"]`).forEach((radio) => {
        const targetCard = radio.closest('.selection-card');
        targetCard?.classList.remove('selection-card--selected');
      });
      updateClass();
    });
    updateClass();
  });
}

if (form) {
  hydrateSelectionCards();
  form.addEventListener('submit', handleSubmit);
}

// Success page script
const orderIdField = document.querySelector('#successOrderId');
const successProduct = document.querySelector('#successProduct');
const successTotal = document.querySelector('#successTotal');
const whatsAppLink = document.querySelector('#whatsappLink');
const returnLink = document.querySelector('#returnLink');

if (orderIdField && successProduct && successTotal && whatsAppLink) {
  const orderParam = new URLSearchParams(window.location.search).get('orderId');
  const storedOrder = JSON.parse(sessionStorage.getItem('checkoutlinkOrder') || 'null');
  const order = storedOrder && storedOrder.orderId === orderParam ? storedOrder : null;

  if (!order) {
    document.querySelector('.success-card')?.classList.add('success-card--empty');
    orderIdField.textContent = 'Tidak ada data pesanan.';
    successProduct.textContent = '-';
    successTotal.textContent = '-';
    whatsAppLink.setAttribute('href', 'https://wa.me/6281234567890');
    return;
  }

  orderIdField.textContent = order.orderId;
  successProduct.textContent = `${order.productName} • ${order.productVariant}`;
  successTotal.textContent = formatCurrency(order.total);
  const encodedText = encodeURIComponent(`Halo, saya sudah order ${order.orderId}`);
  whatsAppLink.setAttribute('href', `https://wa.me/6281234567890?text=${encodedText}`);
  returnLink.setAttribute('href', 'order.html');
}
