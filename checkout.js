"use strict";

// EVERTHREAD demo checkout shared by Version A (one page), Version B (guided
// steps) and Order history. Demo only: no payment, no server. Orders are kept
// in this browser's localStorage so the same reference and total can be found
// again after a reload. No name, email or address is ever saved.

(() => {
  const STORAGE_KEY = "everthread-demo-orders";
  const UNIT_PRICE = 28;
  const SIZES = ["S", "M", "L", "XL"];
  const MAX_QUANTITY = 10;

  const money = (amount) => `$${amount.toFixed(2)}`;

  // ---- Saved state -------------------------------------------------------

  const loadOrders = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  };

  const saveOrders = (orders) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      return true;
    } catch {
      return false;
    }
  };

  const makeReference = () => {
    const time = Date.now().toString(36).toUpperCase().slice(-4);
    const random = Math.random().toString(36).toUpperCase().slice(2, 6);
    return `ET-${time}${random}`.padEnd(11, "0");
  };

  // ---- Validation (shared by both versions) -----------------------------

  const checkSize = (size) =>
    SIZES.includes(size) ? "" : "Choose a size: S, M, L, or XL.";

  const checkQuantity = (raw) => {
    const text = String(raw).trim();
    if (!/^\d+$/.test(text)) {
      return `Enter a whole number from 1 to ${MAX_QUANTITY}.`;
    }
    const quantity = Number(text);
    if (quantity < 1 || quantity > MAX_QUANTITY) {
      return `Quantity must be from 1 to ${MAX_QUANTITY}.`;
    }
    return "";
  };

  const checkName = (raw) => {
    const text = String(raw).trim();
    if (!text) return "Enter a made-up name for this demo order.";
    if (text.length > 40) return "Keep the demo name under 40 characters.";
    return "";
  };

  const showError = (input, errorElement, message) => {
    if (!errorElement) return;
    errorElement.textContent = message;
    errorElement.hidden = !message;
    const inputs = input instanceof NodeList ? [...input] : [input];
    inputs.forEach((element) => {
      if (message) element.setAttribute("aria-invalid", "true");
      else element.removeAttribute("aria-invalid");
    });
  };

  const placeOrder = ({ size, quantity, version }) => {
    const order = {
      reference: makeReference(),
      product: "The Everyday Tee (white)",
      size,
      quantity,
      unitPrice: UNIT_PRICE,
      total: UNIT_PRICE * quantity,
      version,
      placedAt: new Date().toISOString(),
    };
    const orders = loadOrders();
    orders.unshift(order);
    return saveOrders(orders) ? order : null;
  };

  const renderConfirmation = (box, order, demoName) => {
    box.replaceChildren();
    const heading = document.createElement("h2");
    heading.tabIndex = -1;
    heading.textContent = order
      ? `Thanks, ${demoName}. Demo order saved.`
      : "This browser blocked saving.";
    box.append(heading);

    if (!order) {
      const message = document.createElement("p");
      message.textContent =
        "Your browser did not allow local storage, so the demo order could not be saved. Try a normal (not private) window.";
      box.append(message);
    } else {
      const reference = document.createElement("p");
      reference.innerHTML = 'Reference: <span class="reference"></span>';
      reference.querySelector(".reference").textContent = order.reference;

      const total = document.createElement("p");
      total.textContent = `Total: ${money(order.total)} (${order.quantity} × ${money(order.unitPrice)}, size ${order.size})`;

      const help = document.createElement("p");
      help.className = "muted";
      help.textContent =
        "Reload the page or come back later in this browser: the reference and total stay in Order history. No payment was taken and your name was not saved.";

      const link = document.createElement("a");
      link.className = "button button-primary";
      link.href = `orders.html?ref=${encodeURIComponent(order.reference)}`;
      link.innerHTML =
        'See it in Order history <span aria-hidden="true">↗</span>';

      box.append(reference, total, help, link);
    }
    box.hidden = false;
    heading.focus();
  };

  const updateSummary = (sizeValue, quantityValue) => {
    const sizeOut = document.querySelector("#summary-size");
    const quantityOut = document.querySelector("#summary-quantity");
    const totalOut = document.querySelector("#summary-total");
    const quantityOk = !checkQuantity(quantityValue);
    const quantity = quantityOk ? Number(quantityValue) : 0;
    if (sizeOut) sizeOut.textContent = sizeValue || "Not chosen";
    if (quantityOut) {
      quantityOut.textContent = quantityOk
        ? String(quantity)
        : "Check quantity";
    }
    if (totalOut) {
      totalOut.textContent = quantityOk ? money(quantity * UNIT_PRICE) : "—";
    }
  };

  const updateBagCount = () => {
    const count = document.querySelector("#bag-count");
    if (count) count.textContent = String(loadOrders().length);
  };

  // ---- Version A: everything on one page --------------------------------

  const setupVersionA = () => {
    const form = document.querySelector("#order-form");
    if (!form) return;
    const sizeInputs = form.querySelectorAll('input[name="size"]');
    const quantity = form.querySelector("#quantity");
    const name = form.querySelector("#demo-name");
    const confirmation = document.querySelector("#confirmation");

    const selectedSize = () =>
      form.querySelector('input[name="size"]:checked')?.value || "";

    form.addEventListener("input", () => {
      updateSummary(selectedSize(), quantity.value);
      if (selectedSize()) {
        showError(sizeInputs, document.querySelector("#size-error"), "");
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const sizeMessage = checkSize(selectedSize());
      const quantityMessage = checkQuantity(quantity.value);
      const nameMessage = checkName(name.value);
      showError(sizeInputs, document.querySelector("#size-error"), sizeMessage);
      showError(
        quantity,
        document.querySelector("#quantity-error"),
        quantityMessage,
      );
      showError(name, document.querySelector("#name-error"), nameMessage);

      if (sizeMessage) return sizeInputs[0].focus();
      if (quantityMessage) return quantity.focus();
      if (nameMessage) return name.focus();

      const order = placeOrder({
        size: selectedSize(),
        quantity: Number(quantity.value),
        version: "A",
      });
      renderConfirmation(confirmation, order, name.value.trim());
      updateBagCount();
      form.reset();
      updateSummary("", quantity.value);
    });

    updateSummary(selectedSize(), quantity.value);
  };

  // ---- Version B: one decision per step ---------------------------------

  const setupVersionB = () => {
    const root = document.querySelector("#guided-order");
    if (!root) return;
    const steps = [...root.querySelectorAll(".step")];
    const markers = [...document.querySelectorAll(".steps li")];
    const sizeInputs = root.querySelectorAll('input[name="size"]');
    const quantity = root.querySelector("#quantity");
    const name = root.querySelector("#demo-name");
    const confirmation = document.querySelector("#confirmation");
    let current = 0;

    const selectedSize = () =>
      root.querySelector('input[name="size"]:checked')?.value || "";

    const show = (index) => {
      current = index;
      steps.forEach((step, i) => {
        step.hidden = i !== index;
      });
      markers.forEach((marker, i) => {
        if (i === index) marker.setAttribute("aria-current", "step");
        else marker.removeAttribute("aria-current");
      });
      updateSummary(selectedSize(), quantity.value);
      const reviewSize = root.querySelector("#review-size");
      if (reviewSize) reviewSize.textContent = selectedSize();
      steps[index].querySelector("h2")?.focus();
    };

    const validators = [
      () => {
        const message = checkSize(selectedSize());
        showError(sizeInputs, root.querySelector("#size-error"), message);
        if (message) sizeInputs[0].focus();
        return !message;
      },
      () => {
        const message = checkQuantity(quantity.value);
        showError(quantity, root.querySelector("#quantity-error"), message);
        if (message) quantity.focus();
        return !message;
      },
    ];

    root.addEventListener("click", (event) => {
      const button = event.target.closest("[data-go]");
      if (!button) return;
      const direction = button.dataset.go;
      if (direction === "back") return show(Math.max(0, current - 1));
      if (validators[current] && !validators[current]()) return;
      show(Math.min(steps.length - 1, current + 1));
    });

    root.addEventListener("input", () => {
      updateSummary(selectedSize(), quantity.value);
    });

    root.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = checkName(name.value);
      showError(name, root.querySelector("#name-error"), message);
      if (message) return name.focus();
      const order = placeOrder({
        size: selectedSize(),
        quantity: Number(quantity.value),
        version: "B",
      });
      steps.forEach((step) => {
        step.hidden = true;
      });
      renderConfirmation(confirmation, order, name.value.trim());
      updateBagCount();
      root.reset();
      const again = document.querySelector("#order-again");
      if (again) again.hidden = false;
    });

    document.querySelector("#order-again")?.addEventListener("click", () => {
      confirmation.hidden = true;
      document.querySelector("#order-again").hidden = true;
      show(0);
    });

    steps.forEach((step, i) => {
      step.hidden = i !== 0;
    });
    updateSummary("", quantity.value);
  };

  // ---- Order history -----------------------------------------------------

  const setupHistory = () => {
    const list = document.querySelector("#order-list");
    if (!list) return;
    const status = document.querySelector("#history-status");
    const search = document.querySelector("#find-reference");
    const clear = document.querySelector("#clear-history");
    const wanted = new URLSearchParams(location.search).get("ref") || "";

    const render = () => {
      const orders = loadOrders();
      const filter = search.value.trim().toUpperCase();
      const shown = filter
        ? orders.filter((order) => order.reference.includes(filter))
        : orders;
      list.replaceChildren();

      shown.forEach((order) => {
        const row = document.createElement("tr");
        const placed = new Date(order.placedAt);
        const cells = [
          order.reference,
          `${order.size} × ${order.quantity}`,
          money(order.total),
          `Version ${order.version}`,
          Number.isNaN(placed.getTime()) ? "—" : placed.toLocaleString(),
        ];
        cells.forEach((text, index) => {
          const cell = document.createElement(index === 0 ? "th" : "td");
          if (index === 0) cell.scope = "row";
          if (index === 0 && wanted && text === wanted) {
            const highlight = document.createElement("mark");
            highlight.textContent = text;
            cell.append(highlight);
          } else {
            cell.textContent = text;
          }
          row.append(cell);
        });
        list.append(row);
      });

      clear.disabled = orders.length === 0;
      if (!orders.length) {
        status.textContent =
          "No demo orders saved in this browser yet. Place one in Version A or B.";
      } else if (filter && !shown.length) {
        status.textContent = `No saved order matches “${filter}”.`;
      } else {
        const word = shown.length === 1 ? "order" : "orders";
        status.textContent = `Showing ${shown.length} saved demo ${word}.`;
      }
    };

    search.value = wanted;
    search.addEventListener("input", render);
    clear.addEventListener("click", () => {
      saveOrders([]);
      search.value = "";
      render();
      updateBagCount();
    });
    render();
  };

  setupVersionA();
  setupVersionB();
  setupHistory();
  updateBagCount();
})();
