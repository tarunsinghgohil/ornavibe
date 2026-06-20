/*
 * Purpose: Slider and carousel initializers split out from the original template script.
 */
(function ($) {
  "use strict";

  function initSliders() {
    if (!$.fn.slick) return;

    $(".hero-slider-active").not(".slick-initialized").slick({ fade: true, speed: 1000, dots: false, autoplay: true, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', responsive: [{ breakpoint: 992, settings: { arrows: false, dots: true } }] });
    $(".hero-slider-active-4").not(".slick-initialized").slick({ autoplay: true, speed: 1000, arrows: false, slidesToShow: 4, responsive: [{ breakpoint: 1200, settings: { slidesToShow: 3 } }, { breakpoint: 992, settings: { slidesToShow: 2 } }, { breakpoint: 768, settings: { slidesToShow: 1, dots: true } }] });
    $(".product-carousel-4").not(".slick-initialized").slick({ speed: 1000, autoplay: true, slidesToShow: 4, adaptiveHeight: true, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', responsive: [{ breakpoint: 992, settings: { slidesToShow: 3 } }, { breakpoint: 768, settings: { slidesToShow: 2, arrows: false } }, { breakpoint: 480, settings: { slidesToShow: 1, arrows: false } }] });
    $(".product-carousel-4_2").not(".slick-initialized").slick({ speed: 1000, slidesToShow: 4, autoplay: true, rows: 2, adaptiveHeight: true, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', responsive: [{ breakpoint: 992, settings: { slidesToShow: 3 } }, { breakpoint: 768, settings: { slidesToShow: 2, arrows: false, rows: 1 } }, { breakpoint: 480, settings: { slidesToShow: 1, arrows: false, rows: 1 } }] });
    $(".product-banner-carousel").not(".slick-initialized").slick({ autoplay: true, speed: 1000, arrows: false, slidesToShow: 4, adaptiveHeight: true, responsive: [{ breakpoint: 992, settings: { slidesToShow: 3 } }, { breakpoint: 768, settings: { slidesToShow: 2 } }, { breakpoint: 480, settings: { slidesToShow: 1 } }] });

    $(".group-list-carousel").each(function () {
      const $this = $(this);
      if ($this.hasClass("slick-initialized")) return;
      const $arrowContainer = $this.parent().siblings(".section-title-append").find(".slick-append");
      $this.slick({ infinite: true, rows: 4, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', appendArrows: $arrowContainer, responsive: [{ breakpoint: 1200, settings: { slidesToShow: 2, rows: 3 } }, { breakpoint: 992, settings: { slidesToShow: 1, rows: 3 } }, { breakpoint: 768, settings: { slidesToShow: 1, rows: 2 } }] });
    });

    $(".group-list-carousel--3").not(".slick-initialized").slick({ infinite: true, rows: 3, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', responsive: [{ breakpoint: 1200, settings: { slidesToShow: 2 } }, { breakpoint: 992, settings: { slidesToShow: 1 } }, { breakpoint: 768, settings: { slidesToShow: 1, rows: 2 } }] });
    $(".blog-carousel-2").not(".slick-initialized").slick({ autoplay: true, speed: 1000, slidesToShow: 2, arrows: false, responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }] });
    $(".testimonial-content-carousel").not(".slick-initialized").slick({ arrows: false, asNavFor: ".testimonial-thumb-carousel", adaptiveHeight: true });
    $(".testimonial-thumb-carousel").not(".slick-initialized").slick({ slidesToShow: 3, asNavFor: ".testimonial-content-carousel", centerMode: true, centerPadding: 0, focusOnSelect: true, arrows: false });
    $(".blog-carousel-active").not(".slick-initialized").slick({ speed: 1000, autoplay: true, slidesToShow: 3, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', responsive: [{ breakpoint: 992, settings: { slidesToShow: 2 } }, { breakpoint: 768, settings: { slidesToShow: 1 } }] });
    $(".deals-carousel-active").not(".slick-initialized").slick({ speed: 1000, autoplay: true, slidesToShow: 2, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }] });
    $(".deals-carousel-active--two").not(".slick-initialized").slick({ speed: 1000, autoplay: true, slidesToShow: 2, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }] });
    $(".brand-logo-carousel").not(".slick-initialized").slick({ speed: 1000, autoplay: true, slidesToShow: 5, prevArrow: '<button type="button" class="slick-prev"><i class="pe-7s-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="pe-7s-angle-right"></i></button>', responsive: [{ breakpoint: 992, settings: { slidesToShow: 4 } }, { breakpoint: 768, settings: { slidesToShow: 3, arrows: false } }, { breakpoint: 480, settings: { slidesToShow: 2, arrows: false } }] });
    $(".product-large-slider").not(".slick-initialized").slick({ fade: true, arrows: false, speed: 1000, asNavFor: ".pro-nav" });
    $(".pro-nav").not(".slick-initialized").slick({ slidesToShow: 4, asNavFor: ".product-large-slider", centerMode: true, speed: 1000, centerPadding: 0, focusOnSelect: true, prevArrow: '<button type="button" class="slick-prev"><i class="lnr lnr-chevron-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="lnr lnr-chevron-right"></i></button>', responsive: [{ breakpoint: 576, settings: { slidesToShow: 3 } }] });
    $(".instagram-carousel").not(".slick-initialized").slick({ slidesToShow: 6, slidesToScroll: 2, autoplay: true, speed: 1000, dots: false, arrows: false, responsive: [{ breakpoint: 480, settings: { slidesToShow: 2 } }, { breakpoint: 767, settings: { slidesToShow: 3 } }, { breakpoint: 991, settings: { slidesToShow: 4 } }] });
  }

  document.addEventListener("ornavibe:ready", initSliders);
})(jQuery);
