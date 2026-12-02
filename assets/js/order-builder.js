(function () {
  'use strict';

  var BUSINESS_WHATSAPP = '972522248288';

  var PRICING_TABLE = {
    שווארמה: {
      'חצי פיתה': 26,
      פיתה: 42,
      'חצי באגט': 30,
      באגט: 48,
      לאפה: 52,
      חמגשית: 65
    },
    פרגית: { פיתה: 42, באגט: 48, לאפה: 52, חמגשית: 65 },
    קבב: { פיתה: 42, באגט: 48, לאפה: 52, חמגשית: 65 },
    'חזה עוף': { פיתה: 42, באגט: 48, לאפה: 52, חמגשית: 65 },
    שניצל: { פיתה: 42, באגט: 48, לאפה: 52, חמגשית: 65 },
    'מעורב ירושלמי': { פיתה: 44, באגט: 50, לאפה: 55, חמגשית: 68 },
    אנטריקוט: { פיתה: 48, באגט: 55, לאפה: 60, חמגשית: 75 },
    פלאפל: { פיתה: 22, באגט: 28, לאפה: 32, חמגשית: 42 }
  };

  var SALADS = [
    'חומוס',
    'טחינה',
    'עמבה',
    'חריף',
    'סלט ירקות',
    'כרוב לבן',
    'כרוב אדום',
    'חמוצים',
    'בצל בסומק',
    'עגבניות',
    'צ׳יפס בתוך המנה',
    'פטרוזיליה'
  ];

  var orderState = {
    bread: 'באגט',
    meat: 'שווארמה',
    salads: ['חומוס', 'טחינה'],
    friesLabel: 'ללא צ׳יפס בצד',
    friesPrice: 0,
    notes: '',
    fulfillment: null,
    deliveryZone: 'tiberias',
    address: ''
  };

  function getDishPrice(meat, bread) {
    var map = PRICING_TABLE[meat] || PRICING_TABLE['שווארמה'];
    return map[bread] !== undefined ? map[bread] : map['באגט'];
  }

  function renderSalads() {
    var container = document.getElementById('salads-list');
    if (!container) return;

    container.innerHTML = SALADS.map(function (salad) {
      var active = orderState.salads.indexOf(salad) > -1;
      var escaped = salad.replace(/'/g, "\\'");
      return (
        '<button type="button" onclick="toggleSalad(\'' +
        escaped +
        '\')" class="nir-option ' +
        (active ? 'nir-option-active' : '') +
        ' cursor-pointer px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold">' +
        salad +
        '</button>'
      );
    }).join('');
  }

  function syncBreadOptions() {
    var isShawarma = orderState.meat === 'שווארמה';
    var badge = document.getElementById('shawarma-only-badge');
    if (badge) badge.classList.toggle('hidden', isShawarma);

    if (
      !isShawarma &&
      (orderState.bread === 'חצי פיתה' || orderState.bread === 'חצי באגט')
    ) {
      orderState.bread = orderState.bread === 'חצי פיתה' ? 'פיתה' : 'באגט';
    }

    document.querySelectorAll('.bread-btn').forEach(function (btn) {
      var breadName = btn.getAttribute('data-bread');
      var isHalf = breadName === 'חצי פיתה' || breadName === 'חצי באגט';
      var priceEl = btn.querySelector('.nir-price-tag');

      if (isHalf && !isShawarma) {
        btn.disabled = true;
        btn.classList.add('nir-option-locked');
        btn.classList.remove('nir-option-active');
        if (priceEl) priceEl.textContent = 'לשווארמה בלבד';
      } else {
        btn.disabled = false;
        btn.classList.remove('nir-option-locked');
        var price = getDishPrice(orderState.meat, breadName);
        if (priceEl) priceEl.textContent = '₪' + price;
        btn.classList.toggle('nir-option-active', breadName === orderState.bread);
      }
    });
  }

  function renderSummary() {
    var dishPrice = getDishPrice(orderState.meat, orderState.bread);
    var deliveryFee =
      orderState.fulfillment === 'delivery' && orderState.deliveryZone === 'tiberias' ? 15 : 0;
    var total = dishPrice + orderState.friesPrice + deliveryFee;

    document.getElementById('summary-bread').textContent =
      orderState.bread + ' (₪' + dishPrice + ')';
    document.getElementById('summary-meat').textContent = orderState.meat;
    document.getElementById('summary-salads').textContent =
      orderState.salads.length > 0 ? orderState.salads.join(', ') : 'ללא סלטים';
    document.getElementById('summary-fries').textContent =
      orderState.friesPrice > 0
        ? orderState.friesLabel + ' (+₪' + orderState.friesPrice + ')'
        : 'ללא צ׳יפס בצד';

    var notesRow = document.getElementById('summary-notes-row');
    var notesVal = document.getElementById('summary-notes');
    if (orderState.notes.trim()) {
      notesRow.classList.remove('hidden');
      notesVal.textContent = orderState.notes.trim();
    } else {
      notesRow.classList.add('hidden');
      notesVal.textContent = '';
    }

    var sumFulfillment = document.getElementById('summary-fulfillment');
    var addressRow = document.getElementById('summary-address-row');
    var cashRow = document.getElementById('summary-cash-row');
    var outsideHint = document.getElementById('summary-outside-hint');
    var sumTotal = document.getElementById('summary-total');

    if (!orderState.fulfillment) {
      sumFulfillment.textContent = 'טרם נבחר (חובה לבחור)';
      sumFulfillment.className = 'font-extrabold text-nir-gold text-left';
      addressRow.classList.add('hidden');
      cashRow.classList.add('hidden');
      outsideHint.classList.add('hidden');
      sumTotal.textContent = '₪' + total;
    } else if (orderState.fulfillment === 'dinein') {
      sumFulfillment.textContent = 'יושבים במקום';
      sumFulfillment.className = 'font-bold text-white text-left';
      addressRow.classList.add('hidden');
      cashRow.classList.add('hidden');
      outsideHint.classList.add('hidden');
      sumTotal.textContent = '₪' + total;
    } else if (orderState.fulfillment === 'pickup') {
      sumFulfillment.textContent = 'איסוף עצמי';
      sumFulfillment.className = 'font-bold text-white text-left';
      addressRow.classList.add('hidden');
      cashRow.classList.add('hidden');
      outsideHint.classList.add('hidden');
      sumTotal.textContent = '₪' + total;
    } else if (orderState.fulfillment === 'delivery') {
      addressRow.classList.remove('hidden');
      cashRow.classList.remove('hidden');
      document.getElementById('summary-address').textContent =
        orderState.address.trim() || 'טרם הוזנה כתובת';

      if (orderState.deliveryZone === 'tiberias') {
        sumFulfillment.textContent = 'משלוח בתוך טבריה (+₪15)';
        sumFulfillment.className = 'font-bold text-white text-left';
        outsideHint.classList.add('hidden');
        sumTotal.textContent = '₪' + total;
      } else {
        sumFulfillment.textContent = 'משלוח מחוץ לאזור (מעל ₪15)';
        sumFulfillment.className = 'font-bold text-white text-left';
        outsideHint.classList.remove('hidden');
        sumTotal.textContent = '₪' + total + ' + משלוח חוץ';
      }
    }
  }

  function buildWhatsAppMessage() {
    var dishPrice = getDishPrice(orderState.meat, orderState.bread);
    var deliveryFee =
      orderState.fulfillment === 'delivery' && orderState.deliveryZone === 'tiberias' ? 15 : 0;
    var total = dishPrice + orderState.friesPrice + deliveryFee;
    var saladsText = orderState.salads.length > 0 ? orderState.salads.join(', ') : 'ללא סלטים';
    var friesText =
      orderState.friesPrice > 0
        ? orderState.friesLabel + ' (+₪' + orderState.friesPrice + ')'
        : 'ללא צ׳יפס בצד';

    var lines = [
      'הזמנה חדשה — באגט ניר (טבריה | כשרות מהדרין) 🥖',
      'סוג לחם / פורמט: ' + orderState.bread + ' (₪' + dishPrice + ')',
      'בשר / מנה: ' + orderState.meat,
      'סלטים ותוספות: ' + saladsText,
      'צ׳יפס בצד: ' + friesText
    ];

    if (orderState.notes.trim()) {
      lines.push('הערות למטבח: ' + orderState.notes.trim());
    }

    if (orderState.fulfillment === 'dinein') {
      lines.push('אופן קבלת הזמנה: יושבים במקום');
    } else if (orderState.fulfillment === 'pickup') {
      lines.push('אופן קבלת הזמנה: איסוף עצמי');
    } else if (orderState.fulfillment === 'delivery') {
      if (orderState.deliveryZone === 'tiberias') {
        lines.push('אופן קבלת הזמנה: משלוח בתוך טבריה (+₪15)');
      } else {
        lines.push('אופן קבלת הזמנה: משלוח מחוץ לאזור (מעל ₪15 — יתואם בהודעה)');
      }
      lines.push('כתובת למשלוח: ' + orderState.address.trim());
      lines.push('תשלום: 💵 התשלום לשליח במזומן בלבד');
    }

    if (orderState.fulfillment === 'delivery' && orderState.deliveryZone === 'outside') {
      lines.push('סה״כ לתשלום: ₪' + total + ' + משלוח חוץ');
    } else {
      lines.push('סה״כ לתשלום: ₪' + total);
    }

    return lines.join('\n');
  }

  window.selectBread = function (breadName) {
    var isShawarma = orderState.meat === 'שווארמה';
    if (!isShawarma && (breadName === 'חצי פיתה' || breadName === 'חצי באגט')) return;
    orderState.bread = breadName;
    syncBreadOptions();
    renderSummary();
  };

  window.selectMeat = function (meatName) {
    orderState.meat = meatName;
    document.querySelectorAll('.meat-btn').forEach(function (btn) {
      btn.classList.toggle('nir-option-active', btn.getAttribute('data-meat') === meatName);
    });
    syncBreadOptions();
    renderSummary();
  };

  window.toggleSalad = function (saladName) {
    var index = orderState.salads.indexOf(saladName);
    if (index > -1) orderState.salads.splice(index, 1);
    else orderState.salads.push(saladName);
    renderSalads();
    renderSummary();
  };

  window.selectAllSalads = function () {
    orderState.salads = SALADS.slice();
    renderSalads();
    renderSummary();
  };

  window.clearAllSalads = function () {
    orderState.salads = [];
    renderSalads();
    renderSummary();
  };

  window.selectFries = function (label, price) {
    orderState.friesLabel = label;
    orderState.friesPrice = price;
    document.querySelectorAll('.fries-btn').forEach(function (btn) {
      btn.classList.toggle('nir-option-active', btn.getAttribute('data-fries') === label);
    });
    renderSummary();
  };

  window.updateNotes = function (val) {
    orderState.notes = val;
    renderSummary();
  };

  window.selectFulfillment = function (mode) {
    orderState.fulfillment = mode;
    var step4Card = document.getElementById('step-4-card');
    var errBanner = document.getElementById('fulfillment-error-banner');
    if (step4Card) step4Card.classList.remove('border-red-500');
    if (errBanner) errBanner.classList.add('hidden');

    document.getElementById('opt-dinein').classList.toggle('nir-option-active', mode === 'dinein');
    document.getElementById('opt-pickup').classList.toggle('nir-option-active', mode === 'pickup');
    document.getElementById('opt-delivery').classList.toggle('nir-option-active', mode === 'delivery');

    var deliveryPanel = document.getElementById('delivery-details-panel');
    var addressInput = document.getElementById('delivery-address');
    var addressError = document.getElementById('address-error-text');

    if (mode === 'delivery') {
      deliveryPanel.classList.remove('hidden');
      setTimeout(function () {
        if (addressInput && !addressInput.value.trim()) addressInput.focus();
      }, 60);
    } else {
      deliveryPanel.classList.add('hidden');
      if (addressError) addressError.classList.add('hidden');
      if (addressInput) addressInput.classList.remove('border-red-500');
    }

    renderSummary();
  };

  window.selectDeliveryZone = function (zone) {
    orderState.deliveryZone = zone;
    document.getElementById('zone-tiberias').classList.toggle('nir-option-active', zone === 'tiberias');
    document.getElementById('zone-outside').classList.toggle('nir-option-active', zone === 'outside');
    renderSummary();
  };

  window.updateAddress = function (val) {
    orderState.address = val;
    var addressInput = document.getElementById('delivery-address');
    var addressError = document.getElementById('address-error-text');
    if (val.trim()) {
      if (addressError) addressError.classList.add('hidden');
      if (addressInput) addressInput.classList.remove('border-red-500');
    }
    renderSummary();
  };

  window.submitOrder = function () {
    if (!orderState.fulfillment) {
      var step4Card = document.getElementById('step-4-card');
      var errBanner = document.getElementById('fulfillment-error-banner');
      if (step4Card) {
        step4Card.classList.add('border-red-500');
        step4Card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (errBanner) errBanner.classList.remove('hidden');
      return;
    }

    if (orderState.fulfillment === 'delivery' && !orderState.address.trim()) {
      var addressInput = document.getElementById('delivery-address');
      var addressError = document.getElementById('address-error-text');
      if (addressError) addressError.classList.remove('hidden');
      if (addressInput) {
        addressInput.classList.add('border-red-500');
        addressInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        addressInput.focus();
      }
      return;
    }

    var text = buildWhatsAppMessage();
    var waLink =
      'https://wa.me/' + BUSINESS_WHATSAPP + '?text=' + encodeURIComponent(text);
    window.open(waLink, '_blank', 'noopener,noreferrer');
  };

  document.addEventListener('DOMContentLoaded', function () {
    renderSalads();
    syncBreadOptions();
    renderSummary();
  });
})();