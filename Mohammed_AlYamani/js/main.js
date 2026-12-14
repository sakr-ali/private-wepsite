/* =========================================
   MOHAMMED ALYAMANI WEBSITE
   Main JavaScript
========================================= */


/* =========================================
   1. PORTFOLIO FILTERING
========================================= */

const tabButtons = document.querySelectorAll('.tab-btn');

const portfolioItems = document.querySelectorAll('.portfolio-item');


tabButtons.forEach(button => {

  button.addEventListener('click', function () {

    // إزالة التفعيل من جميع الأزرار
    tabButtons.forEach(btn => {
      btn.classList.remove('active');
    });

    // تفعيل الزر المحدد
    this.classList.add('active');

    // معرفة نوع التصنيف
    const filter = this.dataset.filter;

    // تصفية الصور
    portfolioItems.forEach(item => {

      const category = item.dataset.category;

      if (filter === 'all' || category === filter) {

        item.classList.remove('hidden');

      } else {

        item.classList.add('hidden');

      }

    });

  });

});



/* =========================================
   2. IMAGE LIGHTBOX
========================================= */

const lightbox = document.getElementById('lightbox');

const lightboxImg = document.getElementById('lightbox-img');

const closeLightbox = document.querySelector('.lightbox-close');


// فتح الصورة عند الضغط عليها
portfolioItems.forEach(item => {

  item.addEventListener('click', function () {

    const image = this.querySelector('img');

    if (!image || !lightbox || !lightboxImg) {
      return;
    }

    lightboxImg.src = image.src;

    lightboxImg.alt = image.alt;

    lightbox.classList.add('active');

    document.body.style.overflow = 'hidden';

  });

});



// إغلاق نافذة الصور
function closeImageViewer() {

  if (!lightbox) {
    return;
  }

  lightbox.classList.remove('active');

  document.body.style.overflow = '';

  if (lightboxImg) {
    lightboxImg.src = '';
  }

}


// زر الإغلاق
if (closeLightbox) {

  closeLightbox.addEventListener('click', closeImageViewer);

}


// الضغط خارج الصورة
if (lightbox) {

  lightbox.addEventListener('click', function (event) {

    if (event.target === lightbox) {

      closeImageViewer();

    }

  });

}


// زر Escape
document.addEventListener('keydown', function (event) {

  if (event.key === 'Escape') {

    closeImageViewer();

  }

});



/* =========================================
   3. PREVENT IMAGE CLICK PROPAGATION
========================================= */

if (lightboxImg) {

  lightboxImg.addEventListener('click', function (event) {

    event.stopPropagation();

  });

}


/* =========================================
   END
========================================= */