document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================
  // 1. FITUR HAMBURGER MENU (MOBILE)
  // ==========================================
  const btnBurger = document.getElementById('hamburgerBtn');
  const menuKanan = document.getElementById('navRight');
  
  if (btnBurger && menuKanan) {
    btnBurger.addEventListener('click', function(e) {
      e.preventDefault();
      menuKanan.classList.toggle('active');
      const ikon = btnBurger.querySelector('i');
      if (menuKanan.classList.contains('active')) {
        ikon.className = "fa-solid fa-xmark";
      } else {
        ikon.className = "fa-solid fa-bars";
      }
    });

    const linkMenu = menuKanan.querySelectorAll('a');
    linkMenu.forEach(link => {
      link.addEventListener('click', () => {
        menuKanan.classList.remove('active');
        btnBurger.querySelector('i').className = "fa-solid fa-bars";
      });
    });
  }

  // ==========================================
  // 2. FITUR FILTER ARMADA & VIEW ALL VEHICLES
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const carCards = document.querySelectorAll('.car-card');
  const viewAllBtn = document.getElementById('viewAllBtn');
  let isViewAll = false;

  function updateCarDisplay(filterValue) {
    let visibleCount = 0;
    carCards.forEach(card => {
      let category = card.getAttribute('data-category');
      if (!category) category = "kosong";

      const isMatch = (filterValue === 'all' || filterValue.toLowerCase() === category.toLowerCase());

      if (isMatch) {
        if (isViewAll || visibleCount < 3) {
          card.classList.remove('hide');
          visibleCount++;
        } else {
          card.classList.add('hide');
        }
      } else {
        card.classList.add('hide'); 
      }
    });
  }

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        isViewAll = false; 
        if (viewAllBtn) {
           viewAllBtn.innerHTML = 'View All Vehicles <i class="fa-solid fa-chevron-down"></i>';
        }
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        updateCarDisplay(filterValue);
      });
    });
  }

  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', (e) => {
      e.preventDefault();
      isViewAll = !isViewAll; 
      const activeBtn = document.querySelector('.filter-btn.active');
      const filterValue = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
      updateCarDisplay(filterValue);

      if (isViewAll) {
        viewAllBtn.innerHTML = 'Show Less <i class="fa-solid fa-chevron-up"></i>';
      } else {
        viewAllBtn.innerHTML = 'View All Vehicles <i class="fa-solid fa-chevron-down"></i>';
      }
    });
  }

  // Jalankan penyaring saat pertama kali buka web
  updateCarDisplay('all');

  // ==========================================
  // 3. FAQ ACCORDION (Syarat Sewa)
  // ==========================================
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", () => {
        // Opsional: Tutup yang lain saat satu dibuka
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
          }
        });
        item.classList.toggle("active");
      });
    }
  });

}); // Akhir dari pelindung DOMContentLoaded