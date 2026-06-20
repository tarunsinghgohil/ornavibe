/*
 * Purpose: Shared component loader and common storefront interactions.
 */
(function ($) {
  "use strict";

  const ornavibeApp = {
    componentsLoaded: false,
    async loadIncludes(root = document) {
      const includeNodes = Array.from(root.querySelectorAll("[data-include]"));
      for (const node of includeNodes) {
        const includePath = node.getAttribute("data-include");
        if (!includePath) continue;
        const response = await fetch(includePath);
        node.outerHTML = await response.text();
      }

      if (root.querySelector("[data-include]")) {
        await this.loadIncludes(document);
      }
    },

    initStickyHeader() {
      const $window = $(window);
      $window.off("scroll.ornavibeSticky").on("scroll.ornavibeSticky", function () {
        const scroll = $window.scrollTop();
        if (scroll < 300) {
          $(".sticky").removeClass("is-sticky");
        } else {
          $(".sticky").addClass("is-sticky");
        }
      });
    },

    initTooltips() {
      const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
      tooltipTriggerList.forEach((tooltipTriggerEl) => {
        if (!bootstrap.Tooltip.getInstance(tooltipTriggerEl)) {
          new bootstrap.Tooltip(tooltipTriggerEl);
        }
      });
    },

    initBackgroundImages() {
      $(".bg-img").each(function (_index, elem) {
        const element = $(elem);
        const bgSource = element.data("bg");
        if (bgSource) {
          element.css("background-image", "url(" + bgSource + ")");
        }
      });
    },

    initOffCanvasMenu() {
      $(".mobile-menu-btn").off("click.ornavibeMenu").on("click.ornavibeMenu", function () {
        $("body").addClass("fix");
        $(".off-canvas-wrapper").addClass("open");
      });

      $(".btn-close-off-canvas,.off-canvas-overlay")
        .off("click.ornavibeMenu")
        .on("click.ornavibeMenu", function () {
          $("body").removeClass("fix");
          $(".off-canvas-wrapper").removeClass("open");
        });

      const $offCanvasNav = $(".mobile-menu");
      if (!$offCanvasNav.length) return;

      $offCanvasNav.find(".menu-expand").remove();
      const $subMenus = $offCanvasNav.find(".dropdown");
      $subMenus.parent().prepend('<span class="menu-expand"><i></i></span>');
      $subMenus.hide();

      $offCanvasNav.off("click.ornavibeSubmenu").on("click.ornavibeSubmenu", "li a, li .menu-expand", function (event) {
        const $this = $(this);
        const $parent = $this.parent();
        const classes = $parent.attr("class") || "";
        const hasChildren = /\b(menu-item-has-children|has-children|has-sub-menu)\b/.test(classes);

        if (hasChildren && ($this.attr("href") === "#" || $this.hasClass("menu-expand"))) {
          event.preventDefault();
          if ($this.siblings("ul:visible").length) {
            $parent.removeClass("active");
            $this.siblings("ul").slideUp();
          } else {
            $parent.addClass("active");
            $parent.siblings("li").removeClass("active").find("li").removeClass("active");
            $parent.siblings("li").find("ul:visible").slideUp();
            $this.siblings("ul").slideDown();
          }
        }
      });
    },

    initSearchToggle() {
      $(".search-trigger").off("click.ornavibeSearch").on("click.ornavibeSearch", function () {
        $(".header-search-box").toggleClass("search-box-open");
      });
    },

    initSelects() {
      if ($.fn.niceSelect) {
        $("select").niceSelect();
      }
    },

    initZoom() {
      if ($.fn.zoom) {
        $(".img-zoom").zoom();
      }
    },

    initCountdowns() {
      if (!$.fn.countdown) return;
      $("[data-countdown]").each(function () {
        const $this = $(this);
        const finalDate = $this.data("countdown");
        if (!finalDate) return;
        $this.countdown(finalDate, function (event) {
          $this.html(
            event.strftime(
              '<div class="single-countdown"><span class="single-countdown__time">%D</span><span class="single-countdown__text">Days</span></div><div class="single-countdown"><span class="single-countdown__time">%H</span><span class="single-countdown__text">Hours</span></div><div class="single-countdown"><span class="single-countdown__time">%M</span><span class="single-countdown__text">Mins</span></div><div class="single-countdown"><span class="single-countdown__time">%S</span><span class="single-countdown__text">Secs</span></div>',
            ),
          );
        });
      });
    },

    initViewModeSwitch() {
      $(".product-view-mode a").off("click.ornavibeView").on("click.ornavibeView", function (event) {
        event.preventDefault();
        const $shopProductWrap = $(".shop-product-wrap");
        const viewMode = $(this).data("target");
        $(".product-view-mode a").removeClass("active");
        $(this).addClass("active");
        $shopProductWrap.removeClass("grid-view list-view").addClass(viewMode);
      });
    },

    initPriceRange() {
      if (!$.fn.slider) return;
      const $rangeSlider = $(".price-range");
      const $amount = $("#amount");
      if (!$rangeSlider.length || !$amount.length) return;
      const minPrice = Number($rangeSlider.data("min"));
      const maxPrice = Number($rangeSlider.data("max"));

      $rangeSlider.slider({
        range: true,
        min: minPrice,
        max: maxPrice,
        values: [minPrice, maxPrice],
        slide: function (_event, ui) {
          $amount.val("$" + ui.values[0] + " - $" + ui.values[1]);
        },
      });

      $amount.val(" $" + $rangeSlider.slider("values", 0) + " - $" + $rangeSlider.slider("values", 1));
    },

    initScrollTop() {
      $(window).off("scroll.ornavibeTop").on("scroll.ornavibeTop", function () {
        if ($(this).scrollTop() > 600) {
          $(".scroll-top").removeClass("not-visible");
        } else {
          $(".scroll-top").addClass("not-visible");
        }
      });

      $(".scroll-top").off("click.ornavibeTop").on("click.ornavibeTop", function (event) {
        event.preventDefault();
        $("html,body").animate({ scrollTop: 0 }, 1000);
      });
    },

    initNewsletter() {
      if (!$.fn.ajaxChimp || !$("#mc-form").length) return;
      $("#mc-form").ajaxChimp({
        language: "en",
        callback: function (resp) {
          if (resp.result === "success") {
            $(".mailchimp-success").html("" + resp.msg).fadeIn(900);
            $(".mailchimp-error").fadeOut(400);
          } else if (resp.result === "error") {
            $(".mailchimp-error").html("" + resp.msg).fadeIn(900);
          }
        },
        url: "https://devitems.us11.list-manage.com/subscribe/post?u=6bbb9b6f5827bd842d9640c82&id=05d85f18ef",
      });
    },

    async boot() {
      await this.loadIncludes(document);
      this.componentsLoaded = true;
      this.initStickyHeader();
      this.initTooltips();
      this.initBackgroundImages();
      this.initOffCanvasMenu();
      this.initSearchToggle();
      this.initSelects();
      this.initZoom();
      this.initCountdowns();
      this.initViewModeSwitch();
      this.initPriceRange();
      this.initScrollTop();
      this.initNewsletter();
      document.dispatchEvent(new CustomEvent("ornavibe:ready"));
    },
  };

  window.ornavibeApp = ornavibeApp;
  document.addEventListener("DOMContentLoaded", function () {
    ornavibeApp.boot();
  });
})(jQuery);
