(function ($, Drupal, once) {
  Drupal.behaviors.heroSlider = {
    attach: function (context, settings) {
      $(once('heroSlider', '.hero-content', context)).slick({
        arrows: false,
        prevArrow: '<button type="button" class="slick-prev" aria-label="Previous"></button>',
        nextArrow: '<button type="button" class="slick-next" aria-label="Next"></button>',
        dots: false,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        autoplay: true,
      });
    }
  };
})(jQuery, Drupal, once);
