// Client ka WhatsApp number yahan daalein, jaise "919812345678"
const WHATSAPP_NUMBER = "";

function showToast(text) {
    document.querySelector(".toast")?.remove();
    const t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3500);
}

document.addEventListener("DOMContentLoaded", () => {
    /* =========================
       HERO SLIDER
    ========================== */
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevSlide = document.getElementById("prevSlide");
    const nextSlide = document.getElementById("nextSlide");
    let currentSlide = 0;
    let sliderInterval;
    function showSlide(index) {
        slides.forEach((slide) => {
            slide.classList.remove("active");
        });
        dots.forEach((dot) => {
            dot.classList.remove("active");
        });
        slides[index].classList.add("active");
        dots[index].classList.add("active");
        currentSlide = index;
    }
    function nextSlideFunction() {
        currentSlide++;
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }
        showSlide(currentSlide);
    }
    function prevSlideFunction() {
        currentSlide--;
        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }
        showSlide(currentSlide);
    }
    function startSlider() {
        sliderInterval = setInterval(() => {
            nextSlideFunction();
        }, 5000);
    }
    function resetSlider() {
        clearInterval(sliderInterval);
        startSlider();
    }
    if (nextSlide) {
        nextSlide.addEventListener("click", () => {
            nextSlideFunction();
            resetSlider();
        });
    }
    if (prevSlide) {
        prevSlide.addEventListener("click", () => {
            prevSlideFunction();
            resetSlider();
        });
    }
    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            resetSlider();
        });
    });
    startSlider();
    /* =========================
       MOBILE MENU
    ========================== */
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
            const icon = mobileMenuBtn.querySelector("i");
            if (navLinks.classList.contains("show")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    }


    /* =========================
   WISHLIST
========================= */

const wishlistButtons =
    document.querySelectorAll(".wishlist-btn");

const wishlistCount =
    document.getElementById("wishlistCount");

let wishlist =
    JSON.parse(
        localStorage.getItem("amitBeejWishlist")
    ) || [];


/* UPDATE WISHLIST COUNT */

function updateWishlistCount() {

    if (!wishlistCount) return;

    wishlistCount.textContent =
        wishlist.length;
}


/* LOAD ACTIVE WISHLIST */

wishlistButtons.forEach((button) => {

    const productCard =
        button.closest(".product-card");

    const productName =
        productCard.querySelector("h3").textContent.trim();

    const alreadyAdded =
        wishlist.some(
            item => item.name === productName
        );

    if (alreadyAdded) {

        button.classList.add("active");

        const icon =
            button.querySelector("i");

        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");

    }


    button.addEventListener("click", () => {

        const productImage =
            productCard.querySelector(
                ".product-image img"
            ).src;

        const priceText =
            productCard.querySelector(
                ".current-price"
            ).textContent
            .replace("₹", "")
            .replace(/,/g, "")
            .trim();

        const price = Number(priceText);


        const existingIndex =
            wishlist.findIndex(
                item => item.name === productName
            );


        if (existingIndex !== -1) {

            wishlist.splice(
                existingIndex,
                1
            );

            button.classList.remove("active");

            const icon =
                button.querySelector("i");

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

        } else {

            wishlist.push({

                id: Date.now(),

                name: productName,

                image: productImage,

                price: price

            });

            button.classList.add("active");

            const icon =
                button.querySelector("i");

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        }


        localStorage.setItem(
            "amitBeejWishlist",
            JSON.stringify(wishlist)
        );


        updateWishlistCount();

    });

});


updateWishlistCount();


   /* =========================
   ADD TO CART
========================= */

const addCartButtons = document.querySelectorAll(".add-cart-btn");
const cartCount = document.getElementById("cartCount");

let cart = JSON.parse(
    localStorage.getItem("amitBeejCart")
) || [];


/* UPDATE CART COUNT */

function updateCartCount() {

    if (!cartCount) return;

    const totalItems = cart.reduce(
        (total, product) => total + Number(product.quantity),
        0
    );

    cartCount.textContent = totalItems;
}


/* ADD PRODUCT */

addCartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const productCard =
            button.closest(".product-card");

        const productName =
            productCard.querySelector("h3").textContent.trim();

        const productImage =
            productCard.querySelector(
                ".product-image img"
            ).src;

        const priceText =
            productCard.querySelector(
                ".current-price"
            ).textContent
            .replace("₹", "")
            .replace(/,/g, "")
            .trim();

        const price = Number(priceText);

        const chemicalElement =
            productCard.querySelector(".chemical-name");

        const chemical =
            chemicalElement
                ? chemicalElement.textContent
                    .replace("Chemical:", "")
                    .trim()
                : "";


        /* CHECK EXISTING PRODUCT */

        const existingProduct =
            cart.find(
                product =>
                    product.name === productName
            );


        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({

                id: Date.now(),

                name: productName,

                image: productImage,

                price: price,

                chemical: chemical,

                quantity: 1

            });

        }


        /* SAVE */

        localStorage.setItem(
            "amitBeejCart",
            JSON.stringify(cart)
        );


        /* UPDATE COUNT */

        updateCartCount();


        /* BUTTON */

        const originalText =
            button.innerHTML;

        button.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Added
        `;

        button.style.pointerEvents = "none";


        setTimeout(() => {

            button.innerHTML =
                originalText;

            button.style.pointerEvents =
                "auto";

        }, 1500);

    });

});


/* LOAD COUNT */

updateCartCount();


    /* =========================
       BUY NOW BUTTON
    ========================== */

    const buyButtons = document.querySelectorAll(".buy-now-btn");

    buyButtons.forEach((button) => {
        button.addEventListener("click", () => {

            const productCard = button.closest(".product-card");
            const productName = productCard.dataset.name;

            showToast(productName + ": online purchase is coming soon.");
        });
    });


    /* =========================
       SEARCH PRODUCTS
    ========================== */

    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");

    function searchProducts() {
        const searchValue = searchInput.value.toLowerCase().trim();
        const productCards = document.querySelectorAll(".product-card");

        if (searchValue === "") {
            productCards.forEach((card) => {
                card.style.display = "block";
            });

            document.getElementById("featured-products")
                .scrollIntoView({
                    behavior: "smooth"
                });

            return;
        }

        productCards.forEach((card) => {
            const productName = card.dataset.name.toLowerCase();
            const productText = card.innerText.toLowerCase();

            if (
                productName.includes(searchValue) ||
                productText.includes(searchValue)
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

        document.getElementById("featured-products")
            .scrollIntoView({
                behavior: "smooth"
            });
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", searchProducts);
    }

    if (searchInput) {
        searchInput.addEventListener("keypress", (event) => {
            if (event.key === "Enter") {
                searchProducts();
            }
        });
    }


    /* =========================
       ENQUIRY FORM
    ========================== */

    const enquiryForm = document.getElementById("enquiryForm");

    if (enquiryForm) {
        enquiryForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("name").value;
            const phone = document.getElementById("phone").value;
            const email = document.getElementById("email").value;
            const product = document.getElementById("product").value;
            const message = document.getElementById("message").value;

            const text = `New enquiry - Amit Beej Bhandar
Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}
Category: ${product}
Message: ${message || "No message"}`;

            if (!WHATSAPP_NUMBER) {
                showToast("Enquiry form is not connected yet. Please call the shop.");
                return;
            }
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
            showToast("Press send in WhatsApp to complete your enquiry.");

            enquiryForm.reset();
        });
    }


    /* =========================
       SCROLL TO TOP
    ========================== */

    const scrollTopButton = document.getElementById("scrollTop");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            scrollTopButton.classList.add("show");
        } else {
            scrollTopButton.classList.remove("show");
        }
    });

    if (scrollTopButton) {
        scrollTopButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    /* =========================
       CLOSE MOBILE MENU
       AFTER CLICKING A LINK
    ========================== */

    const allNavLinks = document.querySelectorAll(".nav-links a");

    allNavLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (navLinks) {
                navLinks.classList.remove("show");
            }

            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    });

});

/* ===== ANIMATIONS ===== */
document.addEventListener("DOMContentLoaded", () => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = document.body.appendChild(document.createElement("div"));
    bar.className = "scroll-progress";
    const nav = document.querySelector(".navbar");
    addEventListener("scroll", () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max ? scrollY / max : 0})`;
        nav.classList.toggle("stuck", nav.getBoundingClientRect().top <= 0);
    }, { passive: true });

    document.querySelectorAll(".count").forEach((count) => {
        new MutationObserver(() => {
            count.classList.remove("bump");
            void count.offsetWidth;
            count.classList.add("bump");
        }).observe(count, { childList: true });
    });

    if (calm) return;

    const io = new IntersectionObserver((entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
            e.target.style.opacity = "";
            e.target.animate(
                [{ opacity: 0, transform: "translateY(50px) scale(.96)" }, { opacity: 1, transform: "none" }],
                { duration: 700, delay: i * 110, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
            );
            io.unobserve(e.target);
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section-heading, .category-card, .product-card, .process-step, .process-gallery, .enquiry-wrapper, .footer-column")
        .forEach((el) => { el.style.opacity = "0"; io.observe(el); });

    // Product image cart me udkar jaati hai
    document.querySelectorAll(".add-cart-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const img = button.closest(".product-card").querySelector(".product-image img");
            const from = img.getBoundingClientRect();
            const to = document.getElementById("cartCount").getBoundingClientRect();
            const fly = img.cloneNode();
            fly.className = "fly";
            Object.assign(fly.style, { left: from.left + "px", top: from.top + "px", width: "90px", height: "90px" });
            document.body.appendChild(fly);
            fly.animate(
                [{ transform: "none", opacity: 1 },
                 { transform: `translate(${to.left - from.left - 40}px, ${Math.max(to.top, 0) - from.top - 40}px) scale(.2)`, opacity: .4 }],
                { duration: 800, easing: "cubic-bezier(.5,-0.3,.7,1)" }
            ).onfinish = () => fly.remove();
        });
    });
});
