(() => {
  'use strict';

  const cart = new Map();
  const cartDialog = document.getElementById('cart-dialog');
  const cartTrigger = document.getElementById('cart-trigger');
  const cartCount = document.getElementById('cart-count');
  const cartEmpty = document.getElementById('cart-empty');
  const cartItems = document.getElementById('cart-items');
  const cartFooter = document.getElementById('cart-footer');
  const cartTotal = document.getElementById('cart-total');
  const welcomeCheck = document.getElementById('apply-welcome10');
  const checkoutBtn = document.getElementById('checkout-btn');
  const orderConfirmed = document.getElementById('order-confirmed');
  const confirmedDetail = document.getElementById('confirmed-detail');
  const continueBtn = document.getElementById('continue-shopping');

  const formatFcfa = (amount) => `${amount.toLocaleString('fr-FR')} FCFA`;

  const renderCart = () => {
    let totalItems = 0;
    let subtotal = 0;
    cartItems.innerHTML = '';

    for (const [id, item] of cart.entries()) {
      totalItems += item.qty;
      subtotal += item.price * item.qty;

      const li = document.createElement('li');
      li.className = 'cart-item';

      const info = document.createElement('div');
      const name = document.createElement('span');
      name.className = 'cart-item-name';
      name.textContent = item.name;
      const price = document.createElement('span');
      price.className = 'cart-item-price';
      price.textContent = `${formatFcfa(item.price)} x ${item.qty}`;
      info.append(name, price);

      const actions = document.createElement('div');
      actions.className = 'cart-item-actions';

      const decBtn = document.createElement('button');
      decBtn.type = 'button';
      decBtn.className = 'qty-btn';
      decBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
      decBtn.textContent = '-';
      decBtn.addEventListener('click', () => {
        if (item.qty > 1) item.qty -= 1;
        else cart.delete(id);
        renderCart();
      });

      const qtyText = document.createElement('span');
      qtyText.textContent = String(item.qty);

      const incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'qty-btn';
      incBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
      incBtn.textContent = '+';
      incBtn.addEventListener('click', () => {
        item.qty += 1;
        renderCart();
      });

      actions.append(decBtn, qtyText, incBtn);
      li.append(info, actions);
      cartItems.append(li);
    }

    cartCount.textContent = String(totalItems);

    const hasItems = totalItems > 0;
    cartEmpty.hidden = hasItems;
    cartItems.hidden = !hasItems;
    cartFooter.hidden = !hasItems;
    orderConfirmed.hidden = true;

    const finalTotal = welcomeCheck.checked ? Math.round(subtotal * 0.9) : subtotal;
    cartTotal.textContent = formatFcfa(finalTotal);
  };

  document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.product-card');
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = Number(card.dataset.price);

      const existing = cart.get(id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.set(id, { name, price, qty: 1 });
      }
      renderCart();
      cartDialog.showModal();
    });
  });

  cartTrigger.addEventListener('click', () => {
    orderConfirmed.hidden = true;
    renderCart();
    cartDialog.showModal();
  });

  welcomeCheck.addEventListener('change', renderCart);

  checkoutBtn.addEventListener('click', () => {
    const selectedPayment = document.querySelector('input[name="payment"]:checked')?.value || 'Mobile Money';
    const totalLabel = cartTotal.textContent;
    cart.clear();
    renderCart();
    cartEmpty.hidden = true;
    confirmedDetail.textContent = `Total: ${totalLabel} via ${selectedPayment}. We will confirm your delivery on WhatsApp within one hour.`;
    orderConfirmed.hidden = false;
  });

  continueBtn.addEventListener('click', () => {
    cartDialog.close();
  });

  // Progressive enhancement fallback for closedby="any" (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    cartDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, cartDialog);
    });
    cartDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, cartDialog)) cartDialog.close();
    });
  }

  // Accessible :user-invalid + aria-invalid synchronization for the email lead form
  const leadForm = document.getElementById('lead-form');
  const leadEmail = document.getElementById('lead-email');
  const leadSuccess = document.getElementById('lead-success');

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer;

  const syncEmailAria = (announce = false) => {
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const invalid = supportsUserInvalid
      ? leadEmail.matches(':user-invalid')
      : leadEmail.classList.contains('user-invalid-fallback');

    if (invalid) {
      leadEmail.setAttribute('aria-invalid', 'true');
      linkError(leadEmail, true);
      if (announce) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
        announceTimer = setTimeout(() => {
          announcer.textContent = 'Email address: Enter an email address in the format you@example.com.';
        }, 400);
      }
    } else {
      leadEmail.setAttribute('aria-invalid', 'false');
      linkError(leadEmail, false);
      clearTimeout(announceTimer);
      announcer.textContent = '';
    }
  };

  leadEmail.setAttribute('aria-invalid', 'false');

  leadEmail.addEventListener('blur', () => {
    if (!CSS.supports('selector(:user-invalid)')) {
      const valid = leadEmail.validity.valid;
      leadEmail.classList.toggle('user-invalid-fallback', !valid);
      leadEmail.classList.toggle('user-valid-fallback', valid);
    }
    syncEmailAria(true);
  });

  leadEmail.addEventListener('input', () => {
    if (!CSS.supports('selector(:user-invalid)') && leadEmail.classList.contains('user-invalid-fallback')) {
      const valid = leadEmail.validity.valid;
      leadEmail.classList.toggle('user-invalid-fallback', !valid);
      leadEmail.classList.toggle('user-valid-fallback', valid);
    }
    if (leadEmail.getAttribute('aria-invalid') === 'true') {
      syncEmailAria(false);
    }
  });

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!leadEmail.checkValidity()) {
      if (!CSS.supports('selector(:user-invalid)')) {
        leadEmail.classList.add('user-invalid-fallback');
      }
      syncEmailAria(false);
      leadEmail.focus();
      return;
    }
    syncEmailAria(false);
    welcomeCheck.checked = true;
    leadSuccess.hidden = false;
  });
})();
