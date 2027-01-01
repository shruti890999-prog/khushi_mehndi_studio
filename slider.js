/**
 * Khushi Mehndi Studio — Premium Homepage Slider (Carousel)
 * Features:
 *  - Auto-rotates every 3.5 seconds
 *  - Left/right arrow controls
 *  - Navigation dots with active state indicator
 *  - Slide counter (01 / 08)
 *  - Hover pause on desktop
 *  - Touch/swipe gestures on mobile devices
 *  - Keyboard navigation (ArrowLeft / ArrowRight)
 *  - Lightweight vanilla JavaScript, no external dependencies
 */

(function () {
  'use strict';

  function initHomeSlider() {
    const sliderContainer = document.getElementById('homeSliderWrap');
    const track = document.getElementById('homeSliderTrack');
    const prevBtn = document.getElementById('sliderPrevBtn');
    const nextBtn = document.getElementById('sliderNextBtn');
    const dotsContainer = document.getElementById('sliderDots');
    const counterEl = document.getElementById('sliderCounter');

    if (!sliderContainer || !track) return;

    const slides = track.querySelectorAll('.slider-slide');
    const totalSlides = slides.length;
    if (totalSlides === 0) return;

    let currentIndex = 0;
    let autoTimer = null;
    let isPaused = false;
    const SLIDE_INTERVAL = 3500; // 3.5 seconds

    // 1. Build Navigation Dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Go to slide ${i + 1} of ${totalSlides}`);
        dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          goToSlide(i);
          resetAutoTimer();
        });
        dotsContainer.appendChild(dot);
      }
    }

    // 2. Update Slider State
    function updateSlider() {
      // Move track
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      // Update dots
      if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('.slider-dot');
        dots.forEach((dot, idx) => {
          const isActive = idx === currentIndex;
          dot.classList.toggle('active', isActive);
          dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
      }

      // Update Counter
      if (counterEl) {
        const currentPadded = String(currentIndex + 1).padStart(2, '0');
        const totalPadded = String(totalSlides).padStart(2, '0');
        counterEl.textContent = `${currentPadded} / ${totalPadded}`;
      }

      // Update Accessibility on slides
      slides.forEach((slide, idx) => {
        slide.setAttribute('aria-hidden', idx === currentIndex ? 'false' : 'true');
      });
    }

    function goToSlide(index) {
      currentIndex = (index + totalSlides) % totalSlides;
      updateSlider();
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    // 3. Auto-play controls
    function startAutoTimer() {
      stopAutoTimer();
      if (!isPaused) {
        autoTimer = setInterval(nextSlide, SLIDE_INTERVAL);
      }
    }

    function stopAutoTimer() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function resetAutoTimer() {
      stopAutoTimer();
      startAutoTimer();
    }

    // 4. Arrow navigation
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        prevSlide();
        resetAutoTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        nextSlide();
        resetAutoTimer();
      });
    }

    // 5. Desktop hover pause
    sliderContainer.addEventListener('mouseenter', () => {
      isPaused = true;
      stopAutoTimer();
    });

    sliderContainer.addEventListener('mouseleave', () => {
      isPaused = false;
      startAutoTimer();
    });

    // Keyboard focus pause
    sliderContainer.addEventListener('focusin', () => {
      isPaused = true;
      stopAutoTimer();
    });

    sliderContainer.addEventListener('focusout', () => {
      isPaused = false;
      startAutoTimer();
    });

    // 6. Keyboard navigation (Left / Right Arrow Keys)
    sliderContainer.setAttribute('tabindex', '0');
    sliderContainer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
        resetAutoTimer();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
        resetAutoTimer();
      }
    });

    // 7. Mobile Touch / Swipe Gestures
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;
    let isSwiping = false;

    sliderContainer.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchEndX = touchStartX;
        touchEndY = touchStartY;
        isSwiping = true;
        stopAutoTimer();
      }
    }, { passive: true });

    sliderContainer.addEventListener('touchmove', (e) => {
      if (!isSwiping || e.touches.length !== 1) return;
      touchEndX = e.touches[0].clientX;
      touchEndY = e.touches[0].clientY;
    }, { passive: true });

    sliderContainer.addEventListener('touchend', () => {
      if (!isSwiping) return;
      isSwiping = false;

      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      // Minimum swipe distance threshold (40px) and horizontal dominance
      if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX < 0) {
          // Swipe left -> Next slide
          nextSlide();
        } else {
          // Swipe right -> Previous slide
          prevSlide();
        }
      }

      startAutoTimer();
    });

    // Start slider
    updateSlider();
    startAutoTimer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeSlider);
  } else {
    initHomeSlider();
  }
})();

