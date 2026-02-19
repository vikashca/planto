$(document).ready(function () {
  /// header scroll

  $(window).on("scroll", function () {
    if ($(window).scrollTop() > 100) {
      $(".header-sticky").addClass("sticky");
    } else {
      $(".header-sticky").removeClass("sticky");
    }
  });

  var $slider = $(".main-slider").slick({
    dots: true,
    arrows: false, // using custom arrows inside card
    infinite: false,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 4500,
    pauseOnHover: true,
    cssEase: "cubic-bezier(0.77, 0, 0.175, 1)",
    appendDots: $(".dots-wrap"),
    customPaging: function (slider, i) {
      return "<button></button>";
    },
  });

  // Custom arrow buttons (inside each slide card)
  $(document).on("click", ".slick-next-custom", function () {
    $slider.slick("slickNext");
  });
  $(document).on("click", ".slick-prev-custom", function () {
    $slider.slick("slickPrev");
  });

  $(".plant-slider").slick({
    dots: true,
    arrows: true,
    infinite: false,
    autoplay: false,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
  });

  $(".menu-btn").click(function () {
    $(".mobile-menu").addClass("active");
  });

  $(".close-menu").click(function () {
    $(".mobile-menu").removeClass("active");
  });
});
