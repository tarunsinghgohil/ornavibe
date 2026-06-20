/*
 * Purpose: Wishlist persistence and badge updates.
 */
(function ($) {
  "use strict";

  const WISHLIST_KEY = "ornavibe-wishlist";
  const readWishlist = () => { try { return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]"); } catch { return []; } };
  const writeWishlist = (items) => { localStorage.setItem(WISHLIST_KEY, JSON.stringify(items)); };

  const getProduct = (trigger) => {
    const $context = $(trigger).closest(".product-item, .product-details-inner");
    const name = $context.find(".product-name a").first().text().trim() || "ornavibe Product";
    const link = $context.find(".product-name a, .product-thumb > a").first().attr("href") || "product-details.html";
    const image = $context.find(".pri-img, .img-zoom").first().attr("src") || "assets/images/product/placeholder.jpg";
    return { id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name, link, image };
  };

  const updateWishlistCount = () => {
    const count = readWishlist().length;
    $(".header-configure-area a[href='wishlist.html'] .notification").text(count);
  };

  const bindWishlistActions = () => {
    $(document).off("click.ornavibeWishlist").on("click.ornavibeWishlist", "[data-action='wishlist'], a[title='Add to wishlist']", function (event) {
      event.preventDefault();
      const product = getProduct(this);
      const wishlist = readWishlist();
      if (!wishlist.find((item) => item.id === product.id)) {
        wishlist.push(product);
        writeWishlist(wishlist);
      }
      updateWishlistCount();
    });
  };

  document.addEventListener("ornavibe:ready", function () {
    bindWishlistActions();
    updateWishlistCount();
  });
})(jQuery);
