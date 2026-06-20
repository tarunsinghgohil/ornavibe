/*
 * Purpose: Cart state, minicart rendering, quantity controls, and checkout interactions.
 */
(function ($) {
  "use strict";

  const CART_KEY = "ornavibe-cart";
  const currencyToNumber = (value) => Number(String(value || "").replace(/[^0-9.]/g, "")) || 0;

  const readCart = () => {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
  };

  const writeCart = (items) => { localStorage.setItem(CART_KEY, JSON.stringify(items)); };

  const getProductPayload = (trigger) => {
    const $productCard = $(trigger).closest(".product-item");
    const $productDetail = $(trigger).closest(".product-details-inner");
    const $context = $productCard.length ? $productCard : $productDetail;

    const name = $context.find(".product-name a").first().text().trim() || "ornavibe Product";
    const priceText = $context.find(".price-regular").first().text().trim() || $context.find(".cart-price").first().text().trim() || "$0.00";
    const image = $context.find(".pri-img, .img-zoom, .minicart-thumb img").first().attr("src") || "assets/images/product/placeholder.jpg";
    const link = $context.find(".product-name a, .product-thumb > a, .minicart-thumb a").first().attr("href") || "product-details.html";
    const quantity = Number($(".pro-qty input").first().val()) || 1;

    return {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name,
      price: currencyToNumber(priceText),
      image,
      link,
      quantity,
    };
  };

  const addToCart = (item) => {
    const cart = readCart();
    const existing = cart.find((entry) => entry.id === item.id);
    if (existing) existing.quantity += item.quantity;
    else cart.push(item);
    writeCart(cart);
    renderMinicart();
    renderCartPage();
  };

  const removeFromCart = (itemId) => {
    writeCart(readCart().filter((item) => item.id !== itemId));
    renderMinicart();
    renderCartPage();
  };

  const updateCartCount = () => {
    const itemCount = readCart().reduce((sum, item) => sum + item.quantity, 0);
    $(".header-configure-area .notification, .mini-cart-wrap .notification").text(itemCount);
  };

  const renderMinicart = () => {
    const cart = readCart();
    const $wrapper = $(".minicart-item-wrapper ul");
    if (!$wrapper.length) {
      updateCartCount();
      return;
    }

    const itemsMarkup = cart.length
      ? cart.map((item) => `
              <li class="minicart-item" data-cart-id="${item.id}">
                <div class="minicart-thumb">
                  <a href="${item.link}">
                    <img src="${item.image}" alt="${item.name}">
                  </a>
                </div>
                <div class="minicart-content">
                  <h3 class="product-name"><a href="${item.link}">${item.name}</a></h3>
                  <p>
                    <span class="cart-quantity">${item.quantity} <strong>&times;</strong></span>
                    <span class="cart-price">$${(item.price * item.quantity).toFixed(2)}</span>
                  </p>
                </div>
                <button class="minicart-remove" data-remove-cart="${item.id}"><i class="pe-7s-close"></i></button>
              </li>`).join("")
      : '<li class="minicart-item"><div class="minicart-content"><h3 class="product-name">Your cart is empty.</h3></div></li>';

    $wrapper.html(itemsMarkup);

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    $(".minicart-pricing-box .total strong").text("$" + subtotal.toFixed(2));
    $(".minicart-pricing-box li:first-child strong").text("$" + subtotal.toFixed(2));
    updateCartCount();
  };

  const renderCartPage = () => {
    const $tableBody = $(".cart-table tbody");
    if (!$tableBody.length) {
      updateCartCount();
      return;
    }

    const cart = readCart();
    if (!cart.length) {
      $tableBody.html('<tr><td colspan="6"><p class="mb-0">Your cart is empty. Add a few products to continue.</p></td></tr>');
      $(".cart-calculator-wrapper .total-amount").text("$0.00");
      updateCartCount();
      return;
    }

    const rows = cart.map((item) => `
          <tr data-cart-id="${item.id}">
            <td class="pro-thumbnail"><a href="${item.link}"><img class="img-fluid" src="${item.image}" alt="${item.name}" /></a></td>
            <td class="pro-title"><a href="${item.link}">${item.name}</a></td>
            <td class="pro-price"><span>$${item.price.toFixed(2)}</span></td>
            <td class="pro-quantity"><div class="pro-qty"><input type="text" value="${item.quantity}"></div></td>
            <td class="pro-subtotal"><span>$${(item.price * item.quantity).toFixed(2)}</span></td>
            <td class="pro-remove"><a href="#" data-remove-cart="${item.id}"><i class="fa fa-trash-o"></i></a></td>
          </tr>`).join("");

    $tableBody.html(rows);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    $(".cart-calculator-wrapper .total-amount").text("$" + total.toFixed(2));
    initQuantityControls();
    updateCartCount();
  };

  const initQuantityControls = () => {
    $(".pro-qty").each(function () {
      const $qty = $(this);
      if ($qty.find(".qtybtn").length) return;
      $qty.prepend('<span class="dec qtybtn">-</span>');
      $qty.append('<span class="inc qtybtn">+</span>');
    });

    $(".qtybtn").off("click.ornavibeQty").on("click.ornavibeQty", function () {
      const $button = $(this);
      const $input = $button.parent().find("input");
      const oldValue = Number($input.val()) || 0;
      const newVal = $button.hasClass("inc") ? oldValue + 1 : Math.max(oldValue - 1, 0);
      $input.val(newVal);

      const itemId = $button.closest("[data-cart-id]").data("cart-id");
      if (!itemId) return;
      const cart = readCart();
      const match = cart.find((item) => item.id === itemId);
      if (!match) return;
      match.quantity = newVal;
      if (match.quantity <= 0) writeCart(cart.filter((item) => item.id !== itemId));
      else writeCart(cart);
      renderMinicart();
      renderCartPage();
    });
  };

  const initMinicartUI = () => {
    $(".minicart-btn").off("click.ornavibeMini").on("click.ornavibeMini", function (event) {
      event.preventDefault();
      $("body").addClass("fix");
      $(".minicart-inner").addClass("show");
    });

    $(".offcanvas-close, .minicart-close, .offcanvas-overlay").off("click.ornavibeMini").on("click.ornavibeMini", function () {
      $("body").removeClass("fix");
      $(".minicart-inner").removeClass("show");
    });

    $(document).off("click.ornavibeRemoveCart").on("click.ornavibeRemoveCart", "[data-remove-cart]", function (event) {
      event.preventDefault();
      removeFromCart($(this).data("remove-cart"));
    });
  };

  const initAddToCartButtons = () => {
    $(document).off("click.ornavibeAddCart").on("click.ornavibeAddCart", ".btn-cart, .btn-cart2, [data-action='add-to-cart']", function (event) {
      event.preventDefault();
      addToCart(getProductPayload(this));
    });
  };

  const initCheckoutInteractions = () => {
    $("#create_pwd").off("change.ornavibeCheckout").on("change.ornavibeCheckout", function () { $(".account-create").slideToggle("100"); });
    $("#ship_to_different").off("change.ornavibeCheckout").on("change.ornavibeCheckout", function () { $(".ship-to-different").slideToggle("100"); });
    $("input[name='paymentmethod']").off("click.ornavibeCheckout").on("click.ornavibeCheckout", function () {
      const method = $(this).attr("value");
      $(".payment-method-details").slideUp();
      $("[data-method='" + method + "']").slideDown();
    });
  };

  function initCartModule() {
    initQuantityControls();
    initMinicartUI();
    initAddToCartButtons();
    initCheckoutInteractions();
    renderMinicart();
    renderCartPage();
  }

  document.addEventListener("ornavibe:ready", initCartModule);
})(jQuery);
