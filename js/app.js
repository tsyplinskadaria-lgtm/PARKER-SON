(() => {
    "use strict";
    const headerTop = document.querySelector(".header");
    window.addEventListener("scroll", (() => {
        if (window.scrollY > 500) headerTop.classList.add("slidedown"); else headerTop.classList.remove("slidedown");
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const video = document.querySelector(".bg-video");
        const futureImg = document.querySelector(".future-img");
        const pastImg = document.querySelector(".past-img");
        const texts = [ {
            el: document.querySelector(".text-future"),
            img: futureImg
        }, {
            el: document.querySelector(".text-past"),
            img: pastImg
        } ];
        if (!video) return;
        texts.forEach((({el, img}, index) => {
            if (!el || !img) return;
            el.addEventListener("mouseenter", (() => {
                video.style.opacity = "0";
                img.style.opacity = "1";
                texts.forEach((({el: otherEl}, i) => {
                    if (i !== index) otherEl.style.opacity = "0.5";
                }));
            }));
            el.addEventListener("mouseleave", (() => {
                video.style.opacity = "1";
                img.style.opacity = "0";
                texts.forEach((({el: otherEl}) => {
                    otherEl.style.opacity = "1";
                }));
            }));
            el.addEventListener("click", (() => {
                texts.forEach((({el: otherEl}, i) => {
                    otherEl.style.opacity = i === index ? "1" : "0.5";
                }));
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const arrow = document.getElementById("scrollArrow");
        if (!arrow) return;
        arrow.addEventListener("click", (() => {
            const sections = Array.from(document.querySelectorAll("section"));
            if (!sections.length) return;
            const scrollY = window.scrollY;
            const nextSection = sections.find((section => section.offsetTop > scrollY));
            if (nextSection) nextSection.scrollIntoView({
                behavior: "smooth"
            }); else sections[0].scrollIntoView({
                behavior: "smooth"
            });
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        const links = document.querySelectorAll(".menu > .menu__list > .menu-item > a");
        links.forEach((link => {
            const linkPage = link.getAttribute("href").split("/").pop();
            if (linkPage === currentPage) link.classList.add("active");
            link.addEventListener("click", (() => {
                links.forEach((l => l.classList.remove("active")));
                link.classList.add("active");
            }));
        }));
    }));
    const swiper = new Swiper(".services-section__swiper", {
        slidesPerView: 1,
        loop: true,
        spaceBetween: 5,
        speed: 800,
        autoplay: {
            delay: 3e3,
            disableOnInteraction: false
        },
        pagination: {
            el: ".services-section__pagination",
            clickable: true
        },
        breakpoints: {
            576: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 3
            }
        }
    });
    try {
        const desktopPagination = document.querySelector(".services-section__pagination");
        const mobilePagination = document.querySelector(".services-section__pagination-mobile");
        if (desktopPagination && mobilePagination) {
            const syncPagination = () => {
                mobilePagination.innerHTML = desktopPagination.innerHTML;
                [ ...mobilePagination.querySelectorAll(".swiper-pagination-bullet") ].forEach(((bullet, index) => {
                    bullet.addEventListener("click", (() => swiper.slideToLoop(index)));
                }));
            };
            syncPagination();
            swiper.on("slideChange update", syncPagination);
        }
    } catch {
        console.warn();
    }
    try {
        document.querySelector(".custom-prev").addEventListener("click", (() => {
            swiper.slidePrev();
        }));
        document.querySelector(".custom-next").addEventListener("click", (() => {
            swiper.slideNext();
        }));
    } catch {
        console.warn();
    }
    const carousel = document.querySelector(".accreditation__carousel");
    let scrollPos = 0;
    const speed = .5;
    function autoScroll() {
        if (!carousel) return;
        scrollPos += speed;
        if (scrollPos > carousel.scrollWidth - carousel.clientWidth) scrollPos = 0;
        carousel.scrollLeft = scrollPos;
        requestAnimationFrame(autoScroll);
    }
    autoScroll();
    const latest_news_swiper_swiper = new Swiper(".latest-news__swiper", {
        slidesPerView: 1,
        loop: true,
        spaceBetween: 25,
        speed: 800,
        autoplay: {
            delay: 3e3,
            disableOnInteraction: false
        },
        pagination: {
            el: ".latest-news__pagination",
            clickable: true
        },
        breakpoints: {
            320: {
                slidesPerView: 1,
                spaceBetween: 10,
                centeredSlides: true
            },
            480: {
                slidesPerView: 2,
                centeredSlides: false,
                spaceBetween: 10
            },
            992: {
                slidesPerView: 3
            }
        }
    });
    try {
        const desktopPagination = document.querySelector(".latest-news__pagination");
        const mobilePagination = document.querySelector(".latest-news__pagination-mobile");
        if (desktopPagination && mobilePagination) {
            const syncPagination = () => {
                mobilePagination.innerHTML = desktopPagination.innerHTML;
                [ ...mobilePagination.querySelectorAll(".swiper-pagination-bullet") ].forEach(((bullet, index) => {
                    bullet.addEventListener("click", (() => latest_news_swiper_swiper.slideToLoop(index)));
                }));
            };
            syncPagination();
            latest_news_swiper_swiper.on("slideChange update", syncPagination);
        }
    } catch {
        console.warn();
    }
    try {
        document.querySelector(".custom-prev2").addEventListener("click", (() => {
            latest_news_swiper_swiper.slidePrev();
        }));
        document.querySelector(".custom-next2").addEventListener("click", (() => {
            latest_news_swiper_swiper.slideNext();
        }));
    } catch {
        console.warn();
    }
    const sliderEl = document.querySelector(".testimonials__slider");
    const paginationContainer = document.querySelector(".testimonials__pagination");
    if (sliderEl && paginationContainer) {
        const swiper = new Swiper(sliderEl, {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            speed: 800,
            pagination: {
                el: paginationContainer,
                clickable: true,
                renderBullet: function(index, className) {
                    return '<span class="' + className + '"></span>';
                }
            }
        });
        paginationContainer.innerHTML = "";
        for (let i = 0; i < 3; i++) {
            const span = document.createElement("span");
            span.classList.add("swiper-pagination-bullet");
            if (i === 0) span.classList.add("swiper-pagination-bullet-active");
            paginationContainer.appendChild(span);
        }
        swiper.on("slideChange", (function() {
            const bullets = paginationContainer.querySelectorAll(".swiper-pagination-bullet");
            const activeIndex = swiper.realIndex % 3;
            bullets.forEach(((bullet, i) => {
                bullet.classList.toggle("swiper-pagination-bullet-active", i === activeIndex);
            }));
        }));
    }
    document.addEventListener("DOMContentLoaded", (function() {
        function smoothScrollTo(targetY = 0, duration = 1e3, delay = 400) {
            if (typeof targetY !== "number" || isNaN(targetY)) {
                console.warn();
                return;
            }
            setTimeout((() => {
                const start = window.pageYOffset;
                const distance = targetY - start;
                let startTime = null;
                function animation(currentTime) {
                    if (startTime === null) startTime = currentTime;
                    const timeElapsed = currentTime - startTime;
                    const run = easeInOutCubic(timeElapsed, start, distance, duration);
                    window.scrollTo(0, run);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                }
                function easeInOutCubic(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t * t + b;
                    t -= 2;
                    return c / 2 * (t * t * t + 2) + b;
                }
                requestAnimationFrame(animation);
            }), delay);
        }
        const upBtn = document.querySelector(".up");
        if (upBtn) upBtn.addEventListener("click", (function() {
            smoothScrollTo(0, 1200, 400);
        })); else console.warn();
    }));
    const gallery = document.querySelector(".company-responsibility__gallery");
    if (gallery) new Swiper(gallery, {
        slidesPerView: 1,
        loop: true,
        speed: 800,
        spaceBetween: 5,
        navigation: {
            nextEl: gallery.querySelector(".swiper-button-next"),
            prevEl: gallery.querySelector(".swiper-button-prev")
        }
    });
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const faqQuestions = document.querySelectorAll(".faq-item__question");
            faqQuestions.forEach((question => {
                question.addEventListener("click", (() => {
                    const answer = question.nextElementSibling;
                    const arrowImg = question.querySelector(".faq-item__arrow img");
                    const isOpen = answer.classList.contains("open");
                    document.querySelectorAll(".faq-item__answer.open").forEach((ans => {
                        ans.classList.remove("open");
                        ans.style.maxHeight = null;
                        ans.previousElementSibling.classList.remove("active");
                        const prevArrow = ans.previousElementSibling.querySelector(".faq-item__arrow img");
                        prevArrow.src = "./img/svg/plus.svg";
                    }));
                    if (!isOpen) {
                        answer.classList.add("open");
                        question.classList.add("active");
                        answer.style.maxHeight = answer.scrollHeight + "px";
                        arrowImg.style.opacity = "0";
                        setTimeout((() => {
                            arrowImg.src = "./img/svg/minus.svg";
                            arrowImg.style.opacity = "1";
                        }), 150);
                    }
                }));
            }));
            window.addEventListener("resize", (() => {
                document.querySelectorAll(".faq-item__answer.open").forEach((ans => {
                    ans.style.maxHeight = ans.scrollHeight + "px";
                }));
            }));
        } catch (e) {
            console.warn("");
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const header = document.querySelector(".header");
        const menuItems = document.querySelectorAll(".menu-item--has-submenu");
        if (!header || !menuItems.length) return;
        menuItems.forEach((item => {
            const submenu = item.querySelector(".menu-submenu");
            item.addEventListener("mouseenter", (() => {
                menuItems.forEach((otherItem => {
                    const otherSubmenu = otherItem.querySelector(".menu-submenu");
                    if (otherSubmenu) otherSubmenu.style.display = "none";
                }));
                if (submenu) submenu.style.display = "block";
            }));
        }));
        document.addEventListener("mousemove", (e => {
            const isInsideHeader = header.contains(e.target);
            if (!isInsideHeader) menuItems.forEach((item => {
                const submenu = item.querySelector(".menu-submenu");
                if (submenu) submenu.style.display = "none";
            }));
        }));
    }));
    window.onerror = () => {
        console.warn();
        return true;
    };
    document.addEventListener("DOMContentLoaded", (() => {
        const buttons = document.querySelectorAll(".news-articles__btn");
        const slides = document.querySelectorAll(".latest-news__slide");
        buttons.forEach((btn => {
            btn.addEventListener("click", (() => {
                buttons.forEach((b => b.classList.remove("active")));
                btn.classList.add("active");
                const filter = btn.dataset.filter;
                slides.forEach((slide => {
                    slide.removeEventListener("transitionend", slide._hideListener);
                    if (filter === "all" || slide.dataset.category === filter) {
                        slide.classList.remove("hidden");
                        setTimeout((() => slide.classList.remove("hiding")), 10);
                    } else {
                        slide.classList.add("hiding");
                        slide._hideListener = () => {
                            slide.classList.add("hidden");
                            slide.removeEventListener("transitionend", slide._hideListener);
                        };
                        slide.addEventListener("transitionend", slide._hideListener);
                    }
                }));
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const burger = document.querySelector(".burger-menu");
            const nav = document.querySelector(".mobile-nav");
            const burgerImg = burger.querySelector("img");
            const headerBlocks = document.querySelector(".header__blocks");
            const logoWhite = document.querySelector(".logo__img-white");
            const logoDark = document.querySelector(".logo__img-dark");
            const iconEfects = document.querySelectorAll(".icon-efect");
            const iconBurger = "./img/svg/burger-menu.svg";
            const iconClose = "./img/svg/close.svg";
            const toggleHeaderState = isOpen => {
                headerBlocks.style.backgroundColor = isOpen ? "var(--blue-color)" : "";
                if (isOpen) {
                    logoWhite.classList.remove("hide-mobile");
                    logoWhite.classList.remove("hide-mobile");
                    logoWhite.classList.add("show-mobile");
                    logoDark.classList.remove("show-mobile");
                    logoDark.classList.add("hide-mobile");
                    logoWhite.style.setProperty("display", "block", "important");
                    logoDark.style.setProperty("display", "none", "important");
                } else {
                    logoWhite.classList.remove("show-mobile");
                    logoWhite.classList.add("hide-mobile");
                    logoDark.classList.remove("hide-mobile");
                    logoDark.classList.add("show-mobile");
                    logoWhite.style.setProperty("display", "none", "important");
                    logoDark.style.setProperty("display", "block", "important");
                }
                iconEfects.forEach((icon => {
                    icon.style.color = isOpen ? "#fff" : "";
                }));
            };
            burger.addEventListener("click", (() => {
                nav.classList.toggle("active");
                document.body.classList.toggle("lock");
                burgerImg.src = nav.classList.contains("active") ? iconClose : iconBurger;
                toggleHeaderState(nav.classList.contains("active"));
            }));
            document.querySelectorAll(".has-submenu .submenu-toggle").forEach((toggle => {
                toggle.textContent = "+";
                toggle.addEventListener("click", (e => {
                    e.preventDefault();
                    const parent = toggle.closest(".has-submenu");
                    const submenu = parent.querySelector(".submenu");
                    if (parent.classList.contains("open")) {
                        submenu.style.maxHeight = "0px";
                        submenu.style.opacity = 0;
                        parent.classList.remove("open");
                        toggle.textContent = "+";
                    } else {
                        const fullHeight = submenu.scrollHeight;
                        submenu.style.maxHeight = fullHeight + "px";
                        submenu.style.opacity = 1;
                        parent.classList.add("open");
                        toggle.textContent = "−";
                    }
                }));
            }));
            window.addEventListener("resize", (() => {
                if (window.innerWidth > 992) {
                    nav.classList.remove("active");
                    document.body.classList.remove("lock");
                    burgerImg.src = iconBurger;
                    toggleHeaderState(false);
                    document.querySelectorAll(".has-submenu").forEach((parent => {
                        parent.classList.remove("open");
                        const submenu = parent.querySelector(".submenu");
                        submenu.style.maxHeight = "0px";
                        submenu.style.opacity = 0;
                        submenu.style.paddingTop = "0px";
                        const toggle = parent.querySelector(".submenu-toggle");
                        if (toggle) toggle.textContent = "+";
                    }));
                }
            }));
        } catch (e) {
            console.warn(e);
        }
    }));
    window["FLS"] = true;
})();