function getswiper() {
    var mySwiper = new Swiper('.swiper3', {
        slidesPerView: 1,
        centeredSlides:true,
        loop: true,
        autoplay: {
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        // width:1200
    });

    var mySwipers = new Swiper('.swiper8', {
        slidesPerView: 1,
        centeredSlides:true,
        loop: false,
        autoplay: {
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        // width:1200
    });
}