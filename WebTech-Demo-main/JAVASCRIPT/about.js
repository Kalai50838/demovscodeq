// Theme toggle
    function toggleTheme() {
      document.body.classList.toggle("light");
      const icon = document.getElementById("theme-icon");
      icon.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
    }

    // Carousel
    let currentIndex = 0;
    const slides = document.querySelectorAll(".carousel-item");
    const dots = document.querySelectorAll(".dot");
    const totalSlides = slides.length;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.remove("active");
        dots[i].classList.remove("active");
        if (i === index) {
          slide.classList.add("active");
          dots[i].classList.add("active");
        }
      });
      currentIndex = index;
    }

    function nextSlide() {
      let newIndex = (currentIndex + 1) % totalSlides;
      showSlide(newIndex);
    }

    function prevSlide() {
      let newIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      showSlide(newIndex);
    }

    function goToSlide(index) {
      showSlide(index);
    }

    setInterval(nextSlide, 5000); 