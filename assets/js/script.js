// ============================================================
// Jery Andika Portfolio - Main JavaScript (Executive Edition)
// With Dual Language (ID / EN) & Dynamic Logo/Branding System
// ============================================================

// ---- INTERNATIONALIZATION DICTIONARY (ID & EN) ----
const I18N = {
  id: {
    // Navigation
    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.education": "Pendidikan",
    "nav.experience": "Pengalaman",
    "nav.portfolio": "Portfolio",
    "nav.certificates": "Sertifikat",
    "nav.leadership": "Organisasi",
    "nav.honors": "Prestasi",
    "nav.contact": "Kontak",
    "nav.download_cv": "Unduh CV",

    // Hero Section
    "hero.status": "Tersedia untuk Peluang Profesional",
    "hero.greeting": "Portofolio Profesional",
    "hero.title": "Profil Profesional • Portofolio & CV",
    "hero.edu": "Portofolio & Riwayat Profesional",
    "hero.desc": "Portofolio resmi Jery Andika yang memuat profil profesional, riwayat pendidikan, pengalaman kerja, proyek, dan pencapaian.",
    "hero.btn_cv": "Unduh CV",
    "hero.btn_projects": "Lihat Proyek",
    "hero.btn_copy_email": "Salin Email",

    // Hero Stats
    "stat.degree_num": "—",
    "stat.degree_lbl": "Pendidikan",
    "stat.degree_desc": "Latar belakang akademik",
    "stat.exp_num": "—",
    "stat.exp_lbl": "Pengalaman",
    "stat.exp_desc": "Rekam jejak profesional",
    "stat.research_num": "0",
    "stat.research_lbl": "Proyek & Karya",
    "stat.research_desc": "Portofolio & dokumentasi",
    "stat.awards_num": "0",
    "stat.awards_lbl": "Sertifikat & Prestasi",
    "stat.awards_desc": "Penghargaan & kredensial",

    // Trust Bar
    "trust.edu": "Pendidikan",
    "trust.edu_sub": "Riwayat Akademik",
    "trust.exp": "Pengalaman Kerja",
    "trust.exp_sub": "Pengalaman Profesional",
    "trust.cert": "Sertifikasi",
    "trust.cert_sub": "Kredensial & Pelatihan",
    "trust.org": "Organisasi",
    "trust.org_sub": "Kepemimpinan & Komunitas",

    // About Section
    "about.tag": "Profil Profesional",
    "about.title": "About Me",
    "about.subtitle": "Ringkasan profil pribadi, latar belakang, dan fokus keahlian profesional.",
    "about.lead": "Profil profesional Jery Andika.",
    "about.text": "",
    "about.pillar1_title": "Integritas & Etika",
    "about.pillar1_desc": "Menjunjung tinggi profesionalisme, tanggung jawab, dan kualitas kerja.",
    "about.pillar2_title": "Analisis & Solusi",
    "about.pillar2_desc": "Berorientasi pada ketelitian data dan penyelesaian masalah secara efektif.",
    "about.pillar3_title": "Eksekusi Profesional",
    "about.pillar3_desc": "Adaptif dalam kerja tim maupun individu untuk mencapai target terbaik.",
    "about.lbl_name": "Nama Lengkap",
    "about.lbl_degree": "Gelar & Jurusan",
    "about.lbl_inst": "Institusi",
    "about.lbl_loc": "Lokasi / Domisili",
    "about.lbl_email": "Gmail / Email",
    "about.lbl_status": "Status Rekrutmen",
    "about.val_status": "Siap Berkontribusi",
    "about.interests_title": "Bidang Keahlian & Minat Karir",

    // Education Section
    "edu.tag": "Riwayat Akademik",
    "edu.title": "Education Background",
    "edu.subtitle": "Riwayat pendidikan formal dan kompetensi akademik yang ditempuh.",
    "edu.pnl_degree": "Program Studi / Bidang Keahlian",
    "edu.pnl_dept": "-",
    "edu.pnl_loc": "-",
    "edu.pnl_grad": "-",
    "edu.courses_title": "Mata Kuliah Relevan (Core Competencies)",
    "edu.sma_title": "Pendidikan Menengah (SMA / SMK)",
    "edu.sma_sub": "Jurusan / Peminatan",
    "edu.sma_desc": "",

    // Professional Experience
    "exp.tag": "Pengalaman Kerja",
    "exp.title": "Professional Experience",
    "exp.subtitle": "Rekam jejak pengalaman kerja, magang, dan kontribusi profesional.",
    "exp.company": "Pengalaman Kerja / Magang",
    "exp.branch": "-",
    "exp.badge": "Experience",
    "exp.role_meta": "Posisi: -",
    "exp.period_meta": "Periode: -",
    "exp.loc_meta": "Lokasi: -",
    "exp.empty_title": "Belum Ada Riwayat Pengalaman",
    "exp.empty_desc": "Daftar pengalaman kerja akan tampil di bagian ini.",
    "exp.gallery_title": "Dokumentasi Aktivitas",
    "exp.btn_see_all": "Lihat Semua Foto",
    "exp.btn_less": "Tampilkan Lebih Sedikit",

    // Portfolio Section
    "port.tag": "Karya & Proyek",
    "port.title": "Portfolio & Projects",
    "port.subtitle": "Kumpulan proyek, riset, dan karya pilihan.",
    "port.filter_all": "Semua Project",
    "port.btn_details": "Detail Proyek",
    "port.btn_pdf": "Dokumen PDF",
    "port.empty_title": "Belum Ada Proyek",
    "port.empty_desc": "Daftar proyek dan karya pilihan akan ditampilkan di sini.",

    // Certificates Section
    "cert.tag": "Sertifikasi & Pelatihan",
    "cert.title": "Certificates & Credentials",
    "cert.subtitle": "Sertifikat resmi yang membuktikan keahlian profesional dan pelatihan.",
    "cert.btn_view": "Lihat Sertifikat",
    "cert.btn_see_all": "Lihat Semua Sertifikat",
    "cert.btn_less": "Tampilkan Lebih Sedikit",
    "cert.empty_title": "Belum Ada Sertifikat",
    "cert.empty_desc": "Kredensial & sertifikat akan ditampilkan di sini",

    // Organizations Section
    "org.tag": "Pengalaman Organisasi",
    "org.title": "Leadership & Governance",
    "org.subtitle": "Rekam jejak kepemimpinan, komunitas, dan pengalaman organisasi.",
    "org.empty_title": "Belum Ada Pengalaman Organisasi",
    "org.empty_desc": "Riwayat organisasi dan kepemimpinan akan ditampilkan di sini.",

    // Achievements Section
    "ach.tag": "Penghargaan & Prestasi",
    "ach.title": "Honors & Achievements",
    "ach.subtitle": "Prestasi dan penghargaan kompetitif yang pernah diraih.",
    "ach.empty_title": "Belum Ada Prestasi",
    "ach.empty_desc": "Penghargaan dan pencapaian akan ditampilkan di sini",

    // Skills Section
    "skills.tag": "Kompetensi Inti",
    "skills.title": "Skills & Core Competencies",
    "skills.subtitle": "Penguasaan keahlian teknis dan kompetensi profesional.",
    "skills.tech_title": "Technical Skills",
    "skills.prof_title": "Professional & Soft Skills",
    "skills.empty": "Belum ada data keahlian",

    // Gallery Section
    "gal.tag": "Galeri Dokumentasi",
    "gal.title": "Visual Journey",
    "gal.subtitle": "Dokumentasi kegiatan, proyek, dan momen penting.",
    "gal.btn_see_all": "Lihat Semua Galeri Foto",
    "gal.btn_less": "Tampilkan Lebih Sedikit",

    // CV Download Section
    "cv.title": "Unduh Curriculum Vitae (CV)",
    "cv.desc": "Dapatkan ringkasan kualifikasi akademik, pengalaman kerja, rekam jejak kepemimpinan, dan keahlian dalam format dokumen PDF resmi.",
    "cv.btn_download": "Unduh CV (PDF Resmi)",
    "cv.btn_preview": "Buka Preview PDF",
    "cv.note": "Format A4 Terverifikasi • ATS-Friendly • Siap Ditinjau Tim HRD & Rekruter",

    // Contact Section
    "contact.tag": "Hubungi Saya",
    "contact.title": "Get in Touch",
    "contact.subtitle": "Terbuka untuk peluang karir, kolaborasi proyek, dan diskusi profesional.",
    "contact.intro": "Silakan hubungi saya melalui kanal kontak di bawah ini atau kirimkan pesan langsung melalui formulir yang tersedia.",
    "contact.email_label": "Gmail / Email",
    "contact.location_label": "Lokasi / Domisili",
    "contact.wa_label": "WhatsApp",
    "contact.form_title": "Kirim Pesan Langsung",
    "contact.form_sub": "Isi formulir di bawah ini untuk mengirimkan pesan atau tawaran kerja sama.",
    "contact.lbl_name": "Nama Lengkap",
    "contact.lbl_email": "Alamat Email",
    "contact.lbl_subject": "Subjek / Topik",
    "contact.lbl_message": "Pesan Anda",
    "contact.ph_name": "Contoh: Budi Santoso",
    "contact.ph_email": "nama@instansi.com",
    "contact.ph_subject": "Contoh: Peluang Kolaborasi / Karir",
    "contact.ph_message": "Tuliskan pesan atau detail peluang yang ingin didiskusikan...",
    "contact.btn_send": "Kirim via Email",

    // Footer
    "footer.tagline": "Integritas • Profesionalisme • Portofolio Personal",
    "footer.rights": "Hak Cipta Dilindungi Undang-Undang."
  },

  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.education": "Education",
    "nav.experience": "Experience",
    "nav.portfolio": "Portfolio",
    "nav.certificates": "Certificates",
    "nav.leadership": "Leadership",
    "nav.honors": "Honors",
    "nav.contact": "Contact",
    "nav.download_cv": "Download CV",

    // Hero Section
    "hero.status": "Open to Professional Opportunities",
    "hero.greeting": "Professional Portfolio",
    "hero.title": "Professional Profile • Portfolio & CV",
    "hero.edu": "Portfolio & Professional Background",
    "hero.desc": "Official portfolio of Jery Andika showcasing professional profile, education, experience, projects, and achievements.",
    "hero.btn_cv": "Download CV",
    "hero.btn_projects": "Explore Projects",
    "hero.btn_copy_email": "Copy Email",

    // Hero Stats
    "stat.degree_num": "—",
    "stat.degree_lbl": "Education",
    "stat.degree_desc": "Academic background",
    "stat.exp_num": "—",
    "stat.exp_lbl": "Experience",
    "stat.exp_desc": "Professional track record",
    "stat.research_num": "0",
    "stat.research_lbl": "Projects",
    "stat.research_desc": "Portfolio & works",
    "stat.awards_num": "0",
    "stat.awards_lbl": "Certificates & Honors",
    "stat.awards_desc": "Awards & credentials",

    // Trust Bar
    "trust.edu": "Education",
    "trust.edu_sub": "Academic Background",
    "trust.exp": "Work Experience",
    "trust.exp_sub": "Professional Track Record",
    "trust.cert": "Certifications",
    "trust.cert_sub": "Credentials & Training",
    "trust.org": "Organizations",
    "trust.org_sub": "Leadership & Communities",

    // About Section
    "about.tag": "Professional Profile",
    "about.title": "About Me",
    "about.subtitle": "Personal biography, academic background, and core areas of expertise.",
    "about.lead": "Professional profile of Jery Andika.",
    "about.text": "",
    "about.pillar1_title": "Integrity & Ethics",
    "about.pillar1_desc": "Committed to professionalism, accountability, and high standards of work.",
    "about.pillar2_title": "Analysis & Solutions",
    "about.pillar2_desc": "Focused on precision, structured thinking, and effective problem solving.",
    "about.pillar3_title": "Professional Execution",
    "about.pillar3_desc": "Adaptable in both collaborative team settings and independent initiatives.",
    "about.lbl_name": "Full Name",
    "about.lbl_degree": "Degree & Major",
    "about.lbl_inst": "Institution",
    "about.lbl_loc": "Location / Domicile",
    "about.lbl_email": "Gmail / Email",
    "about.lbl_status": "Recruitment Status",
    "about.val_status": "Open to Opportunities",
    "about.interests_title": "Core Competencies & Career Focus",

    // Education Section
    "edu.tag": "Academic Background",
    "edu.title": "Education Background",
    "edu.subtitle": "Formal education history and academic competencies.",
    "edu.pnl_degree": "Major / Field of Study",
    "edu.pnl_dept": "-",
    "edu.pnl_loc": "-",
    "edu.pnl_grad": "-",
    "edu.courses_title": "Relevant Academic Coursework",
    "edu.sma_title": "High School (SMA / SMK)",
    "edu.sma_sub": "Major / Concentration",
    "edu.sma_desc": "",

    // Professional Experience
    "exp.tag": "Career Journey",
    "exp.title": "Professional Experience",
    "exp.subtitle": "Work experience, internships, and professional contributions.",
    "exp.company": "Work / Internship Experience",
    "exp.branch": "-",
    "exp.badge": "Experience",
    "exp.role_meta": "Role: -",
    "exp.period_meta": "Period: -",
    "exp.loc_meta": "Location: -",
    "exp.empty_title": "No Experience Entries Yet",
    "exp.empty_desc": "Work experience entries will appear in this section.",
    "exp.gallery_title": "Activity Documentation",
    "exp.btn_see_all": "View All Photos",
    "exp.btn_less": "Show Less",

    // Portfolio Section
    "port.tag": "Research & Work",
    "port.title": "Portfolio & Projects",
    "port.subtitle": "Selected projects, research, and featured work.",
    "port.filter_all": "All Projects",
    "port.btn_details": "Project Details",
    "port.btn_pdf": "Document PDF",
    "port.empty_title": "No Projects Yet",
    "port.empty_desc": "Featured projects and work samples will appear here.",

    // Certificates Section
    "cert.tag": "Certifications & Training",
    "cert.title": "Certificates & Credentials",
    "cert.subtitle": "Official certifications validating professional competence and training.",
    "cert.btn_view": "View Certificate",
    "cert.btn_see_all": "View All Certificates",
    "cert.btn_less": "Show Less",
    "cert.empty_title": "No Certificates Yet",
    "cert.empty_desc": "Certificates and credentials will appear here",

    // Organizations Section
    "org.tag": "Leadership & Service",
    "org.title": "Leadership & Governance",
    "org.subtitle": "Leadership track record, communities, and organizational experience.",
    "org.empty_title": "No Organizational Experience Yet",
    "org.empty_desc": "Organizational roles and activities will appear here.",

    // Achievements Section
    "ach.tag": "Recognition & Awards",
    "ach.title": "Honors & Achievements",
    "ach.subtitle": "Competitive awards and achievements earned.",
    "ach.empty_title": "No Achievements Yet",
    "ach.empty_desc": "Awards and honors will appear here",

    // Skills Section
    "skills.tag": "Core Competencies",
    "skills.title": "Skills & Core Competencies",
    "skills.subtitle": "Technical skills and professional competencies.",
    "skills.tech_title": "Technical Skills",
    "skills.prof_title": "Professional & Soft Skills",
    "skills.empty": "No skills listed yet",

    // Gallery Section
    "gal.tag": "Visual Journey",
    "gal.title": "Photo Documentation",
    "gal.subtitle": "Photos capturing activities, projects, and milestones.",
    "gal.btn_see_all": "View All Gallery Photos",
    "gal.btn_less": "Show Less",

    // CV Download Section
    "cv.title": "Download Curriculum Vitae (CV)",
    "cv.desc": "Obtain a complete overview of academic qualifications, experience, leadership, and skills in an official PDF document.",
    "cv.btn_download": "Download CV (Official PDF)",
    "cv.btn_preview": "Open PDF Preview",
    "cv.note": "Verified A4 Format • ATS-Friendly • Ready for HR & Recruiter Review",

    // Contact Section
    "contact.tag": "Get in Touch",
    "contact.title": "Contact Me",
    "contact.subtitle": "Open to career opportunities, project collaborations, and professional inquiries.",
    "contact.intro": "Feel free to reach out through any of the channels below or send a direct message using the form.",
    "contact.email_label": "Gmail / Email",
    "contact.location_label": "Location / Domicile",
    "contact.wa_label": "WhatsApp",
    "contact.form_title": "Send a Direct Message",
    "contact.form_sub": "Fill in the form below to send an inquiry or collaboration proposal.",
    "contact.lbl_name": "Full Name",
    "contact.lbl_email": "Email Address",
    "contact.lbl_subject": "Subject / Topic",
    "contact.lbl_message": "Your Message",
    "contact.ph_name": "e.g. John Doe",
    "contact.ph_email": "name@company.com",
    "contact.ph_subject": "e.g. Collaboration / Career Opportunity",
    "contact.ph_message": "Write your inquiry or opportunity details here...",
    "contact.btn_send": "Send Message",

    // Footer
    "footer.tagline": "Integrity • Professionalism • Personal Portfolio",
    "footer.rights": "All Rights Reserved."
  }
};


// ============================================================
// MAIN APPLICATION LOGIC
// ============================================================

window.currentPortfolioData = null;

document.addEventListener('DOMContentLoaded', () => {

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ---- DUAL LANGUAGE SWITCHER ----
  let currentLang = localStorage.getItem('jery_portfolio_lang') || 'id';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('jery_portfolio_lang', lang);

    const dict = I18N[lang] || I18N['id'];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    document.documentElement.setAttribute('lang', lang);

    if (typeof syncPortfolioData === 'function') {
      syncPortfolioData();
    }
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-lang');
      if (selected && selected !== currentLang) {
        applyLanguage(selected);
        showToast(selected === 'en' ? 'Language switched to English' : 'Bahasa diubah ke Bahasa Indonesia', 'info');
      }
    });
  });

  applyLanguage(currentLang);

  // ---- THEME TOGGLE (Dark / Light Mode) ----
  const themeToggleBtn = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const savedTheme = localStorage.getItem('jery_portfolio_theme');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('jery_portfolio_theme', theme);
    if (themeToggleBtn) {
      const icon = themeToggleBtn.querySelector('i');
      if (icon) {
        icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    }
  }

  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (prefersDark.matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
      showToast(current === 'dark' ? 'Switched to Light Theme' : 'Switched to Executive Dark Theme', 'info');
    });
  }

  // ---- SCROLL PROGRESS BAR ----
  const scrollProgress = document.getElementById('scroll-progress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${scrollPercent}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  // ---- NAVBAR BEHAVIOR ----
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navLinkItems = document.querySelectorAll('.nav-links a');

  function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
  }

  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      if (navToggle) navToggle.classList.remove('active');
      if (navLinks) navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  const sections = document.querySelectorAll('section[id]');
  function highlightNavLink() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
      if (navLink) {
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          navLinkItems.forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  }
  window.addEventListener('scroll', highlightNavLink, { passive: true });
  highlightNavLink();

  // ---- SMOOTH SCROLLING ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarHeight = navbar ? navbar.offsetHeight : 70;
        const targetPosition = target.offsetTop - navbarHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- TOAST NOTIFICATION HELPER ----
  function showToast(message, type = 'info') {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-notification';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i data-lucide="${type === 'success' ? 'check-circle' : 'info'}"></i> <span>${message}</span>`;
    toast.className = 'show';
    if (typeof lucide !== 'undefined') lucide.createIcons();

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }
  window.showToast = showToast;

  // ---- COPY EMAIL TO CLIPBOARD ----
  const copyEmailBtns = document.querySelectorAll('.btn-copy-email, .contact-copy-btn');
  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = window.currentPortfolioData?.contact?.email?.trim() || '';
      if (!email) {
        showToast(currentLang === 'en' ? 'Email is not available yet.' : 'Email belum tersedia.', 'info');
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast(currentLang === 'en' ? 'Email copied: ' + email : 'Email disalin: ' + email, 'success');
        }).catch(() => {
          prompt('Copy Email:', email);
        });
      } else {
        prompt('Copy Email:', email);
      }
    });
  });

  // ---- BACK TO TOP BUTTON ----
  const backToTop = document.getElementById('back-to-top');
  function handleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 450) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', handleBackToTop, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- PORTFOLIO FILTERING ----
  function bindFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.onclick = () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        document.querySelectorAll('.portfolio-card').forEach(card => {
          const category = card.getAttribute('data-category') || '';
          if (filter === 'all' || category.toLowerCase() === filter.toLowerCase()) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 250);
          }
        });
      };
    });
  }
  bindFilterButtons();
  window.bindFilterButtons = bindFilterButtons;

  // ---- LIGHTBOX ----
  const lightbox = document.getElementById('cert-lightbox');
  const lightboxImage = lightbox ? lightbox.querySelector('.lightbox-image') : null;
  const lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  function bindLightboxEvents() {
    document.querySelectorAll('.cert-view-btn, .cert-img-thumb').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const card = el.closest('.certificate-card');
        if (!card) return;
        const title = card.querySelector('h3') ? card.querySelector('h3').textContent : 'Certificate';
        const img = card.querySelector('.cert-image img');
        if (lightbox && lightboxImage && lightboxCaption) {
          lightboxCaption.textContent = title;
          lightboxImage.src = img ? img.src : '';
          lightboxImage.alt = title;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    document.querySelectorAll('.gallery-masonry-item, .gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const caption = item.getAttribute('data-caption') ||
                        item.querySelector('span')?.textContent || 'Gallery Photo';
        const img = item.querySelector('img');
        if (lightbox && lightboxImage && lightboxCaption) {
          lightboxCaption.textContent = caption;
          lightboxImage.src = img ? img.src : '';
          lightboxImage.alt = caption;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });
  }

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('active');
    const projectModal = document.getElementById('project-modal');
    if (projectModal) projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // ---- PROJECT DETAILS MODAL ----
  const projectModal = document.getElementById('project-modal');
  const projectModalClose = projectModal ? projectModal.querySelector('.lightbox-close') : null;

  function bindProjectModalButtons() {
    document.querySelectorAll('.project-view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = parseInt(btn.getAttribute('data-project-idx'), 10);
        const projects = window.currentPortfolioData?.projects || [];
        const p = !isNaN(idx) ? projects[idx] : null;
        if (!p || !projectModal) return;

        const lang = localStorage.getItem('jery_portfolio_lang') || 'id';
        const title = lang === 'en' ? (p.titleEn || p.title) : p.title;
        const category = lang === 'en' ? (p.categoryEn || p.category) : p.category;
        const subtitle = lang === 'en' ? (p.subtitleEn || p.subtitle) : p.subtitle;
        const desc = lang === 'en' ? (p.descriptionEn || p.description) : p.description;

        projectModal.querySelector('.project-modal-tag').textContent = category || 'Project';
        projectModal.querySelector('.project-modal-title').textContent = title || 'Project';
        projectModal.querySelector('.project-modal-summary').textContent = desc || '';

        const methList = projectModal.querySelector('.project-modal-methodology');
        methList.innerHTML = '';
        if (subtitle) {
          const li = document.createElement('li');
          li.textContent = subtitle;
          methList.appendChild(li);
        }

        const pdfBtn = document.getElementById('project-modal-pdf-btn');
        if (pdfBtn) {
          if (p.pdfUrl) {
            pdfBtn.href = p.pdfUrl;
            pdfBtn.target = '_blank';
            pdfBtn.style.display = 'inline-flex';
          } else {
            pdfBtn.style.display = 'none';
          }
        }

        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  if (projectModalClose) projectModalClose.addEventListener('click', closeLightbox);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ---- SCROLL REVEAL ANIMATIONS ----
  const revealElements = document.querySelectorAll(
    '.about-grid, .timeline-item, .experience-card, .portfolio-card, .certificate-card, ' +
    '.org-card, .achievement-card, .skills-category, .gallery-masonry-item, .cv-container, ' +
    '.contact-grid, .hero-stat-item, .pillar-card'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- CONTACT FORM ----
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const recipient = window.currentPortfolioData?.contact?.email?.trim() || '';
      const ownerName = window.currentPortfolioData?.hero?.name?.trim() || 'Jery Andika';

      if (!recipient) {
        showFormStatus(
          currentLang === 'en'
            ? 'Recipient email is not available yet.'
            : 'Email penerima belum tersedia.',
          'error'
        );
        return;
      }

      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const subject = contactForm.querySelector('#subject').value.trim();
      const message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !subject || !message) {
        showFormStatus(currentLang === 'en' ? 'Please complete all required fields.' : 'Harap lengkapi semua bidang yang wajib diisi.', 'error');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormStatus(currentLang === 'en' ? 'Please enter a valid email address.' : 'Harap masukkan alamat email yang valid.', 'error');
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const origBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>${currentLang === 'en' ? 'Sending...' : 'Mengirim...'}</span>`;

      showFormStatus(currentLang === 'en' ? `Sending message to ${ownerName}...` : `Sedang mengirim pesan ke email ${ownerName}...`, 'info');

      fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          _subject: `[Portofolio ${ownerName}] ${subject} - dari ${name}`,
          message: message,
          _replyto: email
        })
      })
      .then(res => res.json())
      .then(() => {
        const successMsg = currentLang === 'en'
          ? `Thank you, ${name}! Your message has been delivered to ${ownerName} (${recipient}).`
          : `Terima kasih, ${name}! Pesan Anda telah terkirim ke email ${ownerName} (${recipient}).`;
        showFormStatus(successMsg, 'success');
        showToast(currentLang === 'en' ? 'Email sent successfully!' : 'Email berhasil terkirim!', 'success');
        contactForm.reset();
      })
      .catch(() => {
        const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Halo ${ownerName},\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`)}`;
        window.location.href = mailtoLink;
        showFormStatus(currentLang === 'en'
          ? `Opening your email client to send to ${recipient}...`
          : `Membuka aplikasi email Anda untuk mengirim pesan ke ${recipient}...`, 'success');
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnHtml;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      });
    });

    const btnSendWa = document.getElementById('btn-send-wa');
    if (btnSendWa) {
      btnSendWa.addEventListener('click', () => {
        const rawWa = window.currentPortfolioData?.contact?.whatsapp?.trim() || '';
        const cleanWa = rawWa.replace(/[^0-9]/g, '');
        if (!cleanWa) {
          showToast(currentLang === 'en' ? 'WhatsApp number is not available yet.' : 'Nomor WhatsApp belum tersedia.', 'info');
          return;
        }
        const intlWa = cleanWa.startsWith('0') ? '62' + cleanWa.slice(1) : cleanWa;
        const ownerName = window.currentPortfolioData?.hero?.name?.trim() || 'Jery Andika';
        const name = contactForm.querySelector('#name').value.trim();
        const subject = contactForm.querySelector('#subject').value.trim();
        const message = contactForm.querySelector('#message').value.trim();
        const msgText = `Halo ${ownerName}, perkenalkan saya ${name || 'Pengunjung'}.\nPerihal: ${subject || 'Diskusi / Peluang Kerja'}\n\n${message || 'Saya tertarik dengan profil dan portofolio Anda.'}`;
        window.open(`https://wa.me/${intlWa}?text=${encodeURIComponent(msgText)}`, '_blank');
      });
    }
  }

  function showFormStatus(message, type) {
    if (formStatus) {
      formStatus.textContent = message;
      formStatus.className = `form-status ${type}`;
      formStatus.style.display = 'block';
    }
  }

  bindLightboxEvents();
  bindProjectModalButtons();

  window.bindLightboxEvents = bindLightboxEvents;
  window.bindProjectModalButtons = bindProjectModalButtons;

  console.log('Jery Andika Portfolio initialized successfully.');
});


// ============================================================
// DYNAMIC DATA & LOGO SYNCHRONIZATION (CMS & Offline Fallback)
// ============================================================
const PLACEHOLDER_REGEX = /admin panel|panel admin|dashboard cms|configure via|default template|not been added yet|belum diisi|belum diatur|institution \/ university|major \/ field of study|high school \(sma \/ smk\)|major \/ concentration/i;

function isBlankOrPlaceholder(val) {
  if (val === null || val === undefined) return true;
  const s = String(val).trim();
  if (!s || s === '-' || s === '—') return true;
  return PLACEHOLDER_REGEX.test(s);
}

function pickLangText(lang, enVal, idVal, fallbackVal = '') {
  if (lang === 'en') {
    if (!isBlankOrPlaceholder(enVal)) return String(enVal).trim();
    if (!isBlankOrPlaceholder(idVal)) return String(idVal).trim();
    return fallbackVal;
  }
  if (!isBlankOrPlaceholder(idVal)) return String(idVal).trim();
  return fallbackVal;
}

function escapeHtmlStr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeExperienceList(exp) {
  if (!exp) return [];
  if (Array.isArray(exp.items) && exp.items.length > 0) {
    return exp.items.filter(item => item && (!isBlankOrPlaceholder(item.company) || !isBlankOrPlaceholder(item.position)));
  }
  if (!isBlankOrPlaceholder(exp.company) && exp.company !== 'Pengalaman Kerja / Magang') {
    return [exp];
  }
  return [];
}

// Live PDF.js Preview State
let cvPdfDoc = null;
let cvPdfPage = 1;
let cvPdfRendering = false;
let cvPdfPendingPage = null;
let cvPdfLoadedUrl = '';

function showFallbackCvSheet(showSheet) {
  const pdfViewer = document.getElementById('cv-pdf-viewer');
  const sheetPreview = document.getElementById('cv-sheet-preview');
  if (pdfViewer) pdfViewer.style.display = showSheet ? 'none' : 'flex';
  if (sheetPreview) sheetPreview.style.display = showSheet ? 'flex' : 'none';
}

async function renderCvPdfPage(num) {
  if (!cvPdfDoc) return;
  if (cvPdfRendering) {
    cvPdfPendingPage = num;
    return;
  }
  cvPdfRendering = true;
  try {
    const page = await cvPdfDoc.getPage(num);
    const canvas = document.getElementById('cv-pdf-canvas');
    const wrap = canvas ? canvas.parentElement : null;
    if (!canvas || !wrap) return;

    const targetWidth = Math.max((wrap.clientWidth || 380), 320);
    const unscaledViewport = page.getViewport({ scale: 1 });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssScale = targetWidth / unscaledViewport.width;
    const viewport = page.getViewport({ scale: cssScale * dpr });

    const ctx = canvas.getContext('2d');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    canvas.style.width = `${Math.floor(unscaledViewport.width * cssScale)}px`;
    canvas.style.height = `${Math.floor(unscaledViewport.height * cssScale)}px`;

    await page.render({ canvasContext: ctx, viewport }).promise;

    const pageInfo = document.getElementById('cv-pdf-page-info');
    const prevBtn = document.getElementById('cv-pdf-prev');
    const nextBtn = document.getElementById('cv-pdf-next');
    if (pageInfo) pageInfo.textContent = `${num} / ${cvPdfDoc.numPages}`;
    if (prevBtn) prevBtn.disabled = num <= 1;
    if (nextBtn) nextBtn.disabled = num >= cvPdfDoc.numPages;

    const loadingEl = document.getElementById('cv-pdf-loading');
    if (loadingEl) loadingEl.style.display = 'none';
  } finally {
    cvPdfRendering = false;
    if (cvPdfPendingPage !== null) {
      const next = cvPdfPendingPage;
      cvPdfPendingPage = null;
      renderCvPdfPage(next);
    }
  }
}

async function syncCvPdfPreview(cvPath) {
  const loadingEl = document.getElementById('cv-pdf-loading');
  if (!cvPath || typeof window.pdfjsLib === 'undefined') {
    cvPdfDoc = null;
    cvPdfLoadedUrl = '';
    showFallbackCvSheet(true);
    return;
  }

  if (cvPdfLoadedUrl === cvPath && cvPdfDoc) {
    showFallbackCvSheet(false);
    return;
  }

  showFallbackCvSheet(false);
  if (loadingEl) loadingEl.style.display = 'flex';

  try {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    cvPdfDoc = await window.pdfjsLib.getDocument(cvPath).promise;
    cvPdfLoadedUrl = cvPath;
    cvPdfPage = 1;

    const prevBtn = document.getElementById('cv-pdf-prev');
    const nextBtn = document.getElementById('cv-pdf-next');
    if (prevBtn) {
      prevBtn.onclick = () => {
        if (cvPdfPage > 1) {
          cvPdfPage--;
          renderCvPdfPage(cvPdfPage);
        }
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (cvPdfDoc && cvPdfPage < cvPdfDoc.numPages) {
          cvPdfPage++;
          renderCvPdfPage(cvPdfPage);
        }
      };
    }

    await renderCvPdfPage(1);
  } catch (err) {
    cvPdfDoc = null;
    cvPdfLoadedUrl = '';
    showFallbackCvSheet(true);
  }
}

async function syncPortfolioData() {
  let data = null;
  const isLocalHost = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  try {
    const res = await fetch('assets/data.json?t=' + Date.now());
    if (res.ok) data = await res.json();
  } catch (e) {}

  if (!data && isLocalHost) {
    try {
      const res = await fetch('/api/data');
      if (res.ok) data = await res.json();
    } catch (e) {}
  }

  try {
    const local = localStorage.getItem('jery_portfolio_data');
    if (local) {
      const parsed = JSON.parse(local);
      if (parsed) {
        if (!data) data = parsed;
        else Object.assign(data, parsed);
      }
    }
  } catch (e) {}

  if (!data) return;
  window.currentPortfolioData = data;

  const lang = localStorage.getItem('jery_portfolio_lang') || 'id';
  const dict = I18N[lang] || I18N['id'];
  const ownerName = (data.hero && data.hero.name) || (data.about && data.about.name) || 'Jery Andika';
  const expList = normalizeExperienceList(data.experience);
  const primaryExp = expList[0] || data.experience || {};

  // 1. Update Logo & Branding
  if (data.branding) {
    const navLogoImg = document.getElementById('nav-custom-logo');
    const navLogoBadge = document.getElementById('nav-logo-badge');
    const footerLogoBadge = document.getElementById('footer-logo-badge');
    const footerName = document.getElementById('footer-name');
    const footerCopyName = document.getElementById('footer-copy-name');

    if (data.branding.logoUrl && data.branding.logoUrl.trim() !== '') {
      if (navLogoImg) {
        navLogoImg.src = data.branding.logoUrl;
        navLogoImg.style.display = 'block';
      }
      if (navLogoBadge) navLogoBadge.style.display = 'none';
    } else {
      if (navLogoImg) {
        navLogoImg.src = '';
        navLogoImg.style.display = 'none';
      }
      if (navLogoBadge) {
        navLogoBadge.style.display = 'flex';
        navLogoBadge.textContent = data.branding.logoBadge || 'JA';
      }
    }
    if (footerLogoBadge) footerLogoBadge.textContent = data.branding.logoBadge || 'JA';
    if (footerName) footerName.textContent = `${data.branding.logoText || ownerName} – Personal Portfolio & CV`;
    if (footerCopyName) footerCopyName.textContent = data.branding.logoText || ownerName;
  }

  // 2. Update Hero Section
  if (data.hero) {
    const greetingEl = document.querySelector('.hero-greeting');
    if (greetingEl) {
      greetingEl.textContent = pickLangText(lang, data.hero.greetingEn, data.hero.greeting, dict['hero.greeting']);
    }
    if (data.hero.name) {
      const heroNameEl = document.querySelector('.hero-name');
      if (heroNameEl) {
        const parts = data.hero.name.trim().split(/\s+/);
        if (parts.length > 1) {
          const first = parts.slice(0, -1).join(' ');
          const last = parts[parts.length - 1];
          heroNameEl.innerHTML = `<span class="hero-name-first">${escapeHtmlStr(first)}</span> <span class="hero-name-last hero-name-highlight">${escapeHtmlStr(last)}</span>`;
        } else {
          heroNameEl.innerHTML = `<span class="hero-name-first hero-name-highlight">${escapeHtmlStr(data.hero.name)}</span>`;
        }
      }
    }
    const heroTitleEl = document.querySelector('.hero-title-text');
    if (heroTitleEl) {
      heroTitleEl.textContent = pickLangText(lang, data.hero.titleEn, data.hero.title, dict['hero.title']);
    }
    const heroEduEl = document.getElementById('hero-edu-text');
    const heroEduRow = document.getElementById('hero-education-row');
    const eduText = pickLangText(lang, data.hero.educationEn, data.hero.education, '');
    if (heroEduEl && heroEduRow) {
      if (eduText) {
        heroEduRow.style.display = 'inline-flex';
        heroEduEl.textContent = eduText;
      } else {
        heroEduRow.style.display = 'none';
      }
    }
    const heroDescEl = document.querySelector('.hero-description');
    if (heroDescEl) {
      heroDescEl.textContent = pickLangText(lang, data.hero.descriptionEn, data.hero.description, dict['hero.desc']);
    }
    if (data.hero.portraitImage) {
      const el = document.querySelector('.hero-portrait-img');
      if (el) el.src = data.hero.portraitImage;
    }
  }

  // Stats & Trust Bar updates
  const statDegreeNum = document.getElementById('stat-degree-num');
  const statDegreeDesc = document.getElementById('stat-degree-desc');
  const statExpNum = document.getElementById('stat-exp-num');
  const statExpDesc = document.getElementById('stat-exp-desc');
  const statProjNum = document.getElementById('stat-proj-num');
  const statAwardNum = document.getElementById('stat-award-num');

  if (statDegreeNum && !isBlankOrPlaceholder(data.education?.degree)) statDegreeNum.textContent = data.education.degree;
  if (statDegreeDesc && !isBlankOrPlaceholder(data.education?.institution)) statDegreeDesc.textContent = data.education.institution;
  if (statExpNum) {
    if (expList.length > 1) statExpNum.textContent = `${expList.length}`;
    else if (!isBlankOrPlaceholder(primaryExp.period)) statExpNum.textContent = primaryExp.period;
  }
  if (statExpDesc && !isBlankOrPlaceholder(primaryExp.company) && primaryExp.company !== 'Pengalaman Kerja / Magang') {
    statExpDesc.textContent = expList.length > 1 ? expList.map(e => e.company).filter(Boolean).slice(0, 2).join(' • ') : primaryExp.company;
  }
  if (statProjNum) statProjNum.textContent = String((data.projects || []).length);
  if (statAwardNum) statAwardNum.textContent = String((data.certificates || []).length + (data.achievements || []).length);

  const trustEdu = document.getElementById('trust-edu-sub');
  const trustExp = document.getElementById('trust-exp-sub');
  const trustCert = document.getElementById('trust-cert-sub');
  const trustOrg = document.getElementById('trust-org-sub');
  if (trustEdu && !isBlankOrPlaceholder(data.education?.institution)) trustEdu.textContent = data.education.institution;
  if (trustExp && !isBlankOrPlaceholder(primaryExp.company) && primaryExp.company !== 'Pengalaman Kerja / Magang') {
    trustExp.textContent = expList.length > 1 ? `${expList.length} ${lang === 'en' ? 'Experiences' : 'Pengalaman'}` : primaryExp.company;
  }
  if (trustCert && (data.certificates || []).length > 0) trustCert.textContent = `${data.certificates.length} ${lang === 'en' ? 'Certificates' : 'Sertifikat'}`;
  if (trustOrg && (data.organizations || []).length > 0) trustOrg.textContent = `${data.organizations.length} ${lang === 'en' ? 'Organizations' : 'Organisasi'}`;

  // 3. Update About Section
  if (data.about) {
    const aboutLeadEl = document.querySelector('.about-intro-lead');
    if (aboutLeadEl) {
      aboutLeadEl.textContent = pickLangText(lang, data.about.introEn, data.about.intro, dict['about.lead']);
    }
    const aboutExtraEl = document.getElementById('about-extra-text');
    if (aboutExtraEl) {
      const extraBio = pickLangText(lang, data.about.summaryEn, data.about.summary, '');
      if (extraBio) {
        aboutExtraEl.textContent = extraBio;
        aboutExtraEl.style.display = 'block';
      } else {
        aboutExtraEl.textContent = '';
        aboutExtraEl.style.display = 'none';
      }
    }
    if (data.about.aboutImage) {
      const el = document.querySelector('.about-portrait-img');
      if (el) el.src = data.about.aboutImage;
    }
    const aboutName = document.getElementById('about-detail-name');
    const aboutCapName = document.getElementById('about-caption-name');
    const aboutCapSub = document.getElementById('about-caption-sub');
    const aboutEdu = document.getElementById('about-detail-education');
    const aboutInst = document.getElementById('about-detail-institution');
    const aboutLoc = document.getElementById('about-detail-location');
    const aboutEmail = document.getElementById('about-detail-email');

    if (aboutName) aboutName.textContent = data.about.name || ownerName;
    if (aboutCapName) aboutCapName.textContent = data.about.name || ownerName;
    if (aboutCapSub) aboutCapSub.textContent = (data.branding && data.branding.logoSub) || 'Portfolio & CV';
    if (aboutEdu) aboutEdu.textContent = pickLangText(lang, data.about.educationEn, data.about.education, '-');
    if (aboutInst) aboutInst.textContent = !isBlankOrPlaceholder(data.about.institution) ? data.about.institution : '-';
    if (aboutLoc) {
      const loc = (!isBlankOrPlaceholder(data.about.location) ? data.about.location : (!isBlankOrPlaceholder(data.contact?.location) ? data.contact.location : ''));
      aboutLoc.textContent = loc || '-';
      if (loc) {
        aboutLoc.href = `https://maps.google.com/?q=${encodeURIComponent(loc)}`;
        aboutLoc.target = '_blank';
      } else {
        aboutLoc.href = '#contact';
        aboutLoc.removeAttribute('target');
      }
    }
    if (aboutEmail) {
      const em = data.contact?.email || data.about.email || '';
      if (em) {
        aboutEmail.textContent = em;
        aboutEmail.href = `mailto:${em}`;
      } else {
        aboutEmail.textContent = '-';
        aboutEmail.href = '#contact';
      }
    }

    const interestsRaw = (lang === 'en' && Array.isArray(data.about.interestsEn) && data.about.interestsEn.length > 0)
      ? data.about.interestsEn
      : (data.about.interests || []);
    const interestsBlock = document.getElementById('about-interests-block');
    const interestContainer = document.querySelector('.interest-tags');
    if (interestContainer) {
      if (Array.isArray(interestsRaw) && interestsRaw.length > 0) {
        if (interestsBlock) interestsBlock.style.display = 'block';
        interestContainer.innerHTML = interestsRaw.map(item => `<span class="interest-tag">${escapeHtmlStr(item)}</span>`).join('');
      } else {
        if (interestsBlock) interestsBlock.style.display = 'none';
        interestContainer.innerHTML = '';
      }
    }
  }

  // 3b. Update Education Section (Supports address, period, GPA & multiple entries)
  const eduTimeline = document.getElementById('education-timeline') || document.querySelector('.education-timeline');
  if (eduTimeline && data.education) {
    const edu = data.education;
    const cardsHtml = [];

    const inst = pickLangText(lang, edu.institutionEn, edu.institution, '');
    const major = pickLangText(lang, edu.majorEn, edu.major, '');
    const degree = pickLangText(lang, edu.degreeEn, edu.degree, '');
    const dept = pickLangText(lang, edu.departmentEn, edu.department, '');
    const loc = pickLangText(lang, edu.locationEn, edu.location, '');
    const period = !isBlankOrPlaceholder(edu.period) ? edu.period.trim() : '';
    const gpa = !isBlankOrPlaceholder(edu.gpa) ? edu.gpa.trim() : '';
    const desc = pickLangText(lang, edu.descriptionEn, edu.description, '');
    const subjList = (lang === 'en' && Array.isArray(edu.subjectsEn) && edu.subjectsEn.length > 0) ? edu.subjectsEn : (edu.subjects || []);

    if (inst || major || degree) {
      const metaItems = [];
      if (dept) metaItems.push(`<span><i data-lucide="building"></i> ${escapeHtmlStr(dept)}</span>`);
      if (loc) metaItems.push(`<span><i data-lucide="map-pin"></i> ${escapeHtmlStr(loc)}</span>`);
      if (period) metaItems.push(`<span><i data-lucide="calendar"></i> ${escapeHtmlStr(period)}</span>`);
      if (gpa) metaItems.push(`<span><i data-lucide="award"></i> ${escapeHtmlStr(gpa)}</span>`);

      cardsHtml.push(`
        <div class="timeline-item reveal revealed">
          <div class="timeline-marker"><i data-lucide="graduation-cap"></i></div>
          <div class="timeline-content">
            <div class="timeline-header">
              <div>
                <h3>${escapeHtmlStr(inst || '-')}</h3>
                ${major ? `<p class="timeline-subtitle">${escapeHtmlStr(major)}</p>` : ''}
              </div>
              ${degree ? `<span class="timeline-badge">${escapeHtmlStr(degree)}</span>` : ''}
            </div>
            ${metaItems.length ? `<div class="timeline-meta">${metaItems.join('')}</div>` : ''}
            ${desc ? `<p style="font-size:14px; color:var(--text-body); line-height:1.6; margin-bottom:14px;">${escapeHtmlStr(desc)}</p>` : ''}
            ${Array.isArray(subjList) && subjList.length > 0 ? `
              <div class="timeline-subjects">
                <h4>${escapeHtmlStr(dict['edu.courses_title'])}</h4>
                <div class="subject-tags">${subjList.map(s => `<span class="subject-tag">${escapeHtmlStr(s)}</span>`).join('')}</div>
              </div>
            ` : ''}
          </div>
        </div>
      `);
    }

    if (Array.isArray(edu.extra)) {
      edu.extra.forEach(item => {
        if (!item) return;
        const eInst = pickLangText(lang, item.institutionEn, item.institution, '');
        const eMajor = pickLangText(lang, item.majorEn, item.major, '');
        const eDegree = pickLangText(lang, item.degreeEn, item.degree, '');
        const eDept = pickLangText(lang, item.departmentEn, item.department, '');
        const eLoc = pickLangText(lang, item.locationEn, item.location, '');
        const ePer = !isBlankOrPlaceholder(item.period) ? item.period.trim() : '';
        const eDesc = pickLangText(lang, item.descriptionEn, item.description, '');
        if (!eInst && !eMajor) return;

        const metaItems = [];
        if (eDept) metaItems.push(`<span><i data-lucide="building"></i> ${escapeHtmlStr(eDept)}</span>`);
        if (eLoc) metaItems.push(`<span><i data-lucide="map-pin"></i> ${escapeHtmlStr(eLoc)}</span>`);
        if (ePer) metaItems.push(`<span><i data-lucide="calendar"></i> ${escapeHtmlStr(ePer)}</span>`);

        cardsHtml.push(`
          <div class="timeline-item reveal revealed">
            <div class="timeline-marker"><i data-lucide="graduation-cap"></i></div>
            <div class="timeline-content">
              <div class="timeline-header">
                <div>
                  <h3>${escapeHtmlStr(eInst || '-')}</h3>
                  ${eMajor ? `<p class="timeline-subtitle">${escapeHtmlStr(eMajor)}</p>` : ''}
                </div>
                ${eDegree ? `<span class="timeline-badge">${escapeHtmlStr(eDegree)}</span>` : ''}
              </div>
              ${metaItems.length ? `<div class="timeline-meta">${metaItems.join('')}</div>` : ''}
              ${eDesc ? `<p style="font-size:14px; color:var(--text-body); line-height:1.6;">${escapeHtmlStr(eDesc)}</p>` : ''}
            </div>
          </div>
        `);
      });
    }

    const sma = edu.sma || {};
    const smaSchool = pickLangText(lang, sma.schoolEn, sma.school, '');
    const smaMajor = pickLangText(lang, sma.majorEn, sma.major, '');
    const smaPeriod = !isBlankOrPlaceholder(sma.period) ? sma.period.trim() : '';
    const smaCity = pickLangText(lang, sma.cityEn, sma.city, '');
    const smaAct = pickLangText(lang, sma.activitiesEn, sma.activities, '');
    const smaDesc = pickLangText(lang, sma.descriptionEn, sma.description, '');

    if (smaSchool || smaMajor) {
      const smaMeta = [];
      if (smaCity) smaMeta.push(`<span><i data-lucide="map-pin"></i> ${escapeHtmlStr(smaCity)}</span>`);
      if (smaAct) smaMeta.push(`<span><i data-lucide="trophy"></i> ${escapeHtmlStr(smaAct)}</span>`);

      cardsHtml.push(`
        <div class="timeline-item timeline-secondary reveal revealed">
          <div class="timeline-marker"><i data-lucide="school"></i></div>
          <div class="timeline-content">
            <div class="timeline-header">
              <div>
                <h3 id="edu-sma-title">${escapeHtmlStr(smaSchool || dict['edu.sma_title'])}</h3>
                ${smaMajor ? `<p id="edu-sma-sub" class="timeline-subtitle">${escapeHtmlStr(smaMajor)}</p>` : ''}
              </div>
              ${smaPeriod ? `<span id="edu-sma-period" class="timeline-badge" style="background:var(--bg-subtle); color:var(--text-muted); border-color:var(--border-subtle);">${escapeHtmlStr(smaPeriod)}</span>` : ''}
            </div>
            ${smaMeta.length ? `<div class="timeline-meta">${smaMeta.join('')}</div>` : ''}
            ${smaDesc ? `<p id="edu-sma-desc" style="font-size:14px; color:var(--text-body); line-height:1.6;">${escapeHtmlStr(smaDesc)}</p>` : ''}
          </div>
        </div>
      `);
    }

    if (cardsHtml.length > 0) {
      eduTimeline.innerHTML = cardsHtml.join('');
    }
  }

  // 3c. Update Professional Experience Section (Supports multiple work experiences)
  const expContainer = document.getElementById('experience-list');
  if (expContainer) {
    if (expList.length > 0) {
      expContainer.innerHTML = expList.map(exp => {
        const company = escapeHtmlStr(exp.company || dict['exp.company']);
        const branch = pickLangText(lang, exp.branchEn, exp.branch, '');
        const badge = pickLangText(lang, exp.badgeEn, exp.badge, 'Experience');
        const position = pickLangText(lang, exp.positionEn, exp.position, '');
        const period = pickLangText(lang, exp.periodEn, exp.period, '');
        const expLoc = pickLangText(lang, exp.locationEn, exp.location, branch);
        const resps = (lang === 'en' && Array.isArray(exp.responsibilitiesEn) && exp.responsibilitiesEn.length > 0)
          ? exp.responsibilitiesEn
          : (exp.responsibilities || []);

        const metaParts = [];
        if (position) metaParts.push(`<span><i data-lucide="user-check"></i> ${lang === 'en' ? 'Role' : 'Posisi'}: ${escapeHtmlStr(position)}</span>`);
        if (period) metaParts.push(`<span><i data-lucide="calendar"></i> ${lang === 'en' ? 'Period' : 'Periode'}: ${escapeHtmlStr(period)}</span>`);
        if (expLoc) metaParts.push(`<span><i data-lucide="map-pin"></i> ${lang === 'en' ? 'Location' : 'Lokasi'}: ${escapeHtmlStr(expLoc)}</span>`);

        return `
          <div class="experience-card reveal revealed">
            <div class="experience-header">
              <div class="company-logo-badge"><i data-lucide="landmark"></i></div>
              <div class="company-info">
                <h3>${company}</h3>
                ${branch ? `<p class="company-branch"><span>${escapeHtmlStr(branch)}</span></p>` : ''}
              </div>
              <span class="experience-badge"><i data-lucide="shield-check" style="width:13px;height:13px;display:inline-block;vertical-align:middle;"></i> <span>${escapeHtmlStr(badge)}</span></span>
            </div>
            <div class="experience-details">
              ${metaParts.length ? `<div class="experience-meta">${metaParts.join('')}</div>` : ''}
              ${Array.isArray(resps) && resps.length > 0 ? `
                <div class="duties-grid">
                  ${resps.map((resp, idx) => `
                    <div class="duty-item">
                      <i data-lucide="check-circle-2"></i>
                      <div>
                        <strong style="color:var(--text-main); font-size:14px; display:block; margin-bottom:4px;">${lang === 'en' ? `Responsibility #${idx + 1}` : `Tanggung Jawab #${idx + 1}`}</strong>
                        <p>${escapeHtmlStr(resp)}</p>
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');
    } else {
      expContainer.innerHTML = `
        <div class="experience-card reveal revealed">
          <div class="experience-header">
            <div class="company-logo-badge"><i data-lucide="landmark"></i></div>
            <div class="company-info">
              <h3>${escapeHtmlStr(dict['exp.company'])}</h3>
            </div>
            <span class="experience-badge">${escapeHtmlStr(dict['exp.badge'])}</span>
          </div>
          <div class="experience-details">
            <div class="duties-grid">
              <div class="duty-item">
                <i data-lucide="clipboard-list"></i>
                <div>
                  <strong style="color:var(--text-main); font-size:14px; display:block; margin-bottom:4px;">${escapeHtmlStr(dict['exp.empty_title'])}</strong>
                  <p>${escapeHtmlStr(dict['exp.empty_desc'])}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  // 3d. Update Organizations Section
  const orgTimeline = document.querySelector('.org-timeline');
  if (orgTimeline) {
    const orgs = data.organizations || [];
    if (orgs.length > 0) {
      orgTimeline.innerHTML = orgs.map((org, idx) => {
        const name = lang === 'en' ? (org.nameEn || org.name) : (org.nameId || org.name);
        const pos = lang === 'en' ? (org.positionEn || org.position) : (org.positionId || org.position);
        const acts = lang === 'en' ? (org.activitiesEn || org.activities) : (org.activitiesId || org.activities);
        return `
          <div class="org-card reveal revealed">
            <div class="org-icon">
              <i data-lucide="${idx === 0 ? 'award' : 'heart-handshake'}"></i>
            </div>
            <div class="org-content">
              <div class="org-header">
                <h3>${name}</h3>
                <span class="org-period">${org.period || '-'}</span>
              </div>
              <p class="org-position"><i data-lucide="star"></i> ${pos || '-'}</p>
              ${Array.isArray(acts) && acts.length ? `
                <ul class="org-activities">
                  ${acts.map(act => `<li>${act}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');
    } else {
      orgTimeline.innerHTML = `
        <div class="org-card reveal revealed">
          <div class="org-icon"><i data-lucide="users"></i></div>
          <div class="org-content">
            <div class="org-header">
              <h3>${dict['org.empty_title']}</h3>
              <span class="org-period">-</span>
            </div>
            <p class="org-position">${dict['org.empty_desc']}</p>
          </div>
        </div>
      `;
    }
  }

  // 3e. Update Achievements Section
  const achGrid = document.querySelector('.achievements-grid');
  if (achGrid) {
    const achs = data.achievements || [];
    if (achs.length > 0) {
      const icons = ['trophy', 'medal', 'flag', 'award', 'star'];
      achGrid.innerHTML = achs.map((ach, idx) => {
        const rank = lang === 'en' ? (ach.rankEn || ach.rank) : (ach.rankId || ach.rank);
        const title = lang === 'en' ? (ach.titleEn || ach.title) : (ach.titleId || ach.title);
        const org = lang === 'en' ? (ach.organizerEn || ach.organizer) : (ach.organizerId || ach.organizer);
        return `
          <div class="achievement-card reveal revealed">
            <div class="achievement-icon"><i data-lucide="${icons[idx % icons.length]}"></i></div>
            <h3 class="achievement-rank">${rank}</h3>
            <p class="achievement-title">${title}</p>
            <p class="achievement-org"><i data-lucide="map-pin" style="width:13px;height:13px;display:inline-block;vertical-align:middle;"></i> ${org}</p>
          </div>
        `;
      }).join('');
    } else {
      achGrid.innerHTML = `
        <div class="achievement-card reveal revealed">
          <div class="achievement-icon"><i data-lucide="trophy"></i></div>
          <h3 class="achievement-rank">—</h3>
          <p class="achievement-title">${dict['ach.empty_title']}</p>
          <p class="achievement-org">${dict['ach.empty_desc']}</p>
        </div>
      `;
    }
  }

  // 3f. Update Skills Section
  if (data.skills) {
    const techSkills = lang === 'en' ? (data.skills.technicalEn || data.skills.technical) : (data.skills.technicalId || data.skills.technical);
    const techList = document.querySelector('.skills-category:nth-child(1) .skills-list');
    if (techList) {
      if (Array.isArray(techSkills) && techSkills.length > 0) {
        techList.innerHTML = techSkills.map(s => `<div class="skill-item"><i data-lucide="check"></i><span>${s}</span></div>`).join('');
      } else {
        techList.innerHTML = `<div class="skill-item"><i data-lucide="check"></i><span>${dict['skills.empty']}</span></div>`;
      }
    }

    const profSkills = lang === 'en' ? (data.skills.professionalEn || data.skills.professional) : (data.skills.professionalId || data.skills.professional);
    const profList = document.querySelector('.skills-category:nth-child(2) .skills-list');
    if (profList) {
      if (Array.isArray(profSkills) && profSkills.length > 0) {
        profList.innerHTML = profSkills.map(s => `<div class="skill-item"><i data-lucide="check"></i><span>${s}</span></div>`).join('');
      } else {
        profList.innerHTML = `<div class="skill-item"><i data-lucide="check"></i><span>${dict['skills.empty']}</span></div>`;
      }
    }
  }

  // 4. Update Certificates
  const certGrid = document.querySelector('.certificates-grid');
  const certWrapper = document.getElementById('cert-expand-wrapper');
  const certBtn = document.getElementById('btn-toggle-certificates');
  if (certGrid) {
    const certs = data.certificates || [];
    if (certs.length > 0) {
      const certLimit = 6;
      certGrid.innerHTML = certs.map((c, idx) => {
        const title = lang === 'en' ? (c.titleEn || c.title) : (c.titleId || c.title);
        const issuer = lang === 'en' ? (c.issuerEn || c.issuer) : (c.issuerId || c.issuer);
        const btnView = dict['cert.btn_view'];
        const isExtra = idx >= certLimit;
        return `
          <div class="certificate-card reveal revealed ${isExtra ? 'item-extra-cert item-extra-hidden' : ''}">
            <div class="cert-image">
              <img src="${c.image || 'assets/img/cert-placeholder.svg'}" alt="${title}" class="cert-img-thumb" title="${lang === 'en' ? 'Click to preview' : 'Klik untuk memperbesar'}">
              <div class="cert-seal"><i data-lucide="check"></i></div>
            </div>
            <div class="cert-body">
              <h3>${title}</h3>
              <p class="cert-issuer"><i data-lucide="building"></i> ${issuer}</p>
              <p class="cert-year"><i data-lucide="calendar"></i> ${c.year || ''}</p>
              <button class="btn btn-small btn-outline cert-view-btn"><i data-lucide="eye"></i> <span>${btnView}</span></button>
            </div>
          </div>
        `;
      }).join('');

      if (certWrapper && certBtn) {
        if (certs.length > certLimit) {
          certWrapper.style.display = 'flex';
          const seeAllText = lang === 'en' ? `View All Certificates (${certs.length})` : `Lihat Semua Sertifikat (${certs.length} Sertifikat)`;
          const lessText = dict['cert.btn_less'];
          let expanded = false;
          certBtn.onclick = () => {
            expanded = !expanded;
            document.querySelectorAll('.item-extra-cert').forEach(el => el.classList.toggle('item-extra-hidden', !expanded));
            certBtn.querySelector('.btn-expand-text').textContent = expanded ? lessText : seeAllText;
            const icon = certBtn.querySelector('i');
            if (icon) icon.setAttribute('data-lucide', expanded ? 'chevron-up' : 'chevron-down');
            if (typeof lucide !== 'undefined') lucide.createIcons();
          };
          certBtn.querySelector('.btn-expand-text').textContent = seeAllText;
        } else {
          certWrapper.style.display = 'none';
        }
      }
    } else {
      certGrid.innerHTML = `
        <div class="certificate-card reveal revealed">
          <div class="cert-image">
            <img src="assets/img/cert-placeholder.svg" alt="Certificate Placeholder" class="cert-img-thumb">
            <div class="cert-seal"><i data-lucide="check"></i></div>
          </div>
          <div class="cert-body">
            <h3>${dict['cert.empty_title']}</h3>
            <p class="cert-issuer"><i data-lucide="building"></i> ${dict['cert.empty_desc']}</p>
            <p class="cert-year"><i data-lucide="calendar"></i> -</p>
            <button class="btn btn-small btn-outline cert-view-btn"><i data-lucide="eye"></i> <span>${dict['cert.btn_view']}</span></button>
          </div>
        </div>
      `;
      if (certWrapper) certWrapper.style.display = 'none';
    }
  }

  // 5. Update Projects & Dynamic Filter Tabs
  const projGrid = document.querySelector('.portfolio-grid');
  const filterWrap = document.querySelector('.portfolio-filter');
  if (projGrid) {
    const projects = data.projects || [];
    if (filterWrap) {
      const cats = Array.from(new Set(projects.map(p => (p.category || '').trim()).filter(Boolean)));
      filterWrap.innerHTML = `<button class="filter-btn active" data-filter="all">${dict['port.filter_all']}</button>` +
        cats.map(cat => `<button class="filter-btn" data-filter="${cat.toLowerCase()}">${cat}</button>`).join('');
      if (typeof window.bindFilterButtons === 'function') window.bindFilterButtons();
    }

    if (projects.length > 0) {
      projGrid.innerHTML = projects.map((p, idx) => {
        const title = lang === 'en' ? (p.titleEn || p.title) : p.title;
        const category = lang === 'en' ? (p.categoryEn || p.category) : p.category;
        const subtitle = lang === 'en' ? (p.subtitleEn || p.subtitle) : p.subtitle;
        const desc = lang === 'en' ? (p.descriptionEn || p.description) : p.description;
        return `
          <div class="portfolio-card reveal revealed" data-category="${(p.category || 'default').toLowerCase()}">
            <div class="card-image">
              <img src="${p.image || 'assets/img/project-placeholder.svg'}" alt="${title}" class="card-img-cover">
              <span class="card-category">${category || 'Project'}</span>
            </div>
            <div class="card-body">
              <h3>${title}</h3>
              ${subtitle ? `<p class="card-title-detail">${subtitle}</p>` : ''}
              <p class="card-desc">${desc || ''}</p>
              <div class="card-actions">
                <button class="btn btn-small btn-primary project-view-btn" data-project-idx="${idx}"><i data-lucide="info"></i> <span>${dict['port.btn_details']}</span></button>
                ${p.pdfUrl ? `<a href="${p.pdfUrl}" target="_blank" class="btn btn-small btn-ghost"><i data-lucide="file-text"></i> <span>${dict['port.btn_pdf']}</span></a>` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('');
    } else {
      projGrid.innerHTML = `
        <div class="portfolio-card reveal revealed" data-category="default">
          <div class="card-image">
            <img src="assets/img/project-placeholder.svg" alt="Project Placeholder" class="card-img-cover">
            <span class="card-category">Default</span>
          </div>
          <div class="card-body">
            <h3>${dict['port.empty_title']}</h3>
            <p class="card-desc">${dict['port.empty_desc']}</p>
          </div>
        </div>
      `;
    }
  }

  // 6. Update Experience Activities
  const expGalCard = document.getElementById('experience-gallery-card');
  const expGal = document.getElementById('exp-gallery-grid');
  const expWrapper = document.getElementById('exp-expand-wrapper');
  const expBtn = document.getElementById('btn-toggle-exp-gallery');
  if (expGal) {
    const acts = data.experience?.activities || [];
    if (acts.length > 0) {
      if (expGalCard) expGalCard.style.display = 'block';
      const expLimit = 4;
      expGal.innerHTML = acts.map((act, idx) => {
        const isExtra = idx >= expLimit;
        return `
          <div class="gallery-item ${isExtra ? 'item-extra-exp item-extra-hidden' : ''}" data-caption="${escapeHtmlStr(act.caption || act.title || '')}">
            <img src="${act.image || 'assets/img/activity-1.svg'}" alt="${escapeHtmlStr(act.title || 'Aktivitas')}">
            <div class="gallery-item-overlay"><i data-lucide="maximize-2"></i></div>
          </div>
        `;
      }).join('');

      if (expWrapper && expBtn) {
        if (acts.length > expLimit) {
          expWrapper.style.display = 'flex';
          const seeAllText = lang === 'en' ? `View All Photos (${acts.length})` : `Lihat Semua Foto (${acts.length} Foto)`;
          const lessText = dict['exp.btn_less'];
          let expanded = false;
          expBtn.onclick = () => {
            expanded = !expanded;
            document.querySelectorAll('.item-extra-exp').forEach(el => el.classList.toggle('item-extra-hidden', !expanded));
            expBtn.querySelector('.btn-expand-text').textContent = expanded ? lessText : seeAllText;
            const icon = expBtn.querySelector('i');
            if (icon) icon.setAttribute('data-lucide', expanded ? 'chevron-up' : 'chevron-down');
            if (typeof lucide !== 'undefined') lucide.createIcons();
          };
          expBtn.querySelector('.btn-expand-text').textContent = seeAllText;
        } else {
          expWrapper.style.display = 'none';
        }
      }
    } else {
      if (expGalCard) expGalCard.style.display = 'none';
      expGal.innerHTML = '';
      if (expWrapper) expWrapper.style.display = 'none';
    }
  }

  // 7. Update Gallery Masonry
  const galleryGrid = document.querySelector('.gallery-masonry');
  const galWrapper = document.getElementById('gallery-expand-wrapper');
  const galBtn = document.getElementById('btn-toggle-gallery');
  if (galleryGrid) {
    const items = data.gallery || [];
    if (items.length > 0) {
      const galLimit = 6;
      galleryGrid.innerHTML = items.map((g, idx) => {
        const isExtra = idx >= galLimit;
        return `
          <div class="gallery-masonry-item ${isExtra ? 'item-extra-gallery item-extra-hidden' : ''}" data-caption="${escapeHtmlStr(g.caption || g.title || '')}">
            <img src="${g.image || 'assets/img/gal-1.svg'}" alt="${escapeHtmlStr(g.title || ownerName)}">
            <div class="gallery-overlay"><span>${escapeHtmlStr(g.title || g.caption || '')}</span></div>
          </div>
        `;
      }).join('');

      if (galWrapper && galBtn) {
        if (items.length > galLimit) {
          galWrapper.style.display = 'flex';
          const seeAllText = lang === 'en' ? `View All Gallery Photos (${items.length})` : `Lihat Semua Galeri Foto (${items.length} Foto)`;
          const lessText = dict['gal.btn_less'];
          let expanded = false;
          galBtn.onclick = () => {
            expanded = !expanded;
            document.querySelectorAll('.item-extra-gallery').forEach(el => el.classList.toggle('item-extra-hidden', !expanded));
            galBtn.querySelector('.btn-expand-text').textContent = expanded ? lessText : seeAllText;
            const icon = galBtn.querySelector('i');
            if (icon) icon.setAttribute('data-lucide', expanded ? 'chevron-up' : 'chevron-down');
            if (typeof lucide !== 'undefined') lucide.createIcons();
          };
          galBtn.querySelector('.btn-expand-text').textContent = seeAllText;
        } else {
          galWrapper.style.display = 'none';
        }
      }
    } else {
      galleryGrid.innerHTML = `
        <div class="gallery-masonry-item" data-caption="${escapeHtmlStr(ownerName)}">
          <img src="assets/img/gal-1.svg" alt="${escapeHtmlStr(ownerName)}">
          <div class="gallery-overlay"><span>${escapeHtmlStr(ownerName)}</span></div>
        </div>
      `;
      if (galWrapper) galWrapper.style.display = 'none';
    }
  }

  // 8. Update CV Download Links & Preview (Real PDF Canvas + Synced Sheet Fallback)
  const cvPath = data.cv?.pdfPath || data.cv?.pdfUrl || '';
  document.querySelectorAll('.cv-download-link').forEach(a => {
    if (cvPath) {
      a.setAttribute('href', cvPath);
      a.setAttribute('download', '');
      a.onclick = null;
    } else {
      a.setAttribute('href', '#cv-download');
      a.removeAttribute('download');
      a.onclick = (e) => {
        e.preventDefault();
        showToast(lang === 'en' ? 'CV PDF document is not available yet.' : 'Dokumen CV PDF belum tersedia.', 'info');
      };
    }
  });
  document.querySelectorAll('.cv-preview-link').forEach(a => {
    if (cvPath) {
      a.setAttribute('href', cvPath);
      a.setAttribute('target', '_blank');
      a.onclick = null;
    } else {
      a.setAttribute('href', '#cv-download');
      a.removeAttribute('target');
      a.onclick = (e) => {
        e.preventDefault();
        showToast(lang === 'en' ? 'CV PDF document is not available yet.' : 'Dokumen CV PDF belum tersedia.', 'info');
      };
    }
  });

  const cvName = document.getElementById('cv-sheet-name');
  const cvTag = document.getElementById('cv-sheet-tag');
  const cvProfile = document.getElementById('cv-sheet-profile');
  const cvEduInst = document.getElementById('cv-sheet-edu-inst');
  const cvEduSub = document.getElementById('cv-sheet-edu-sub');
  const cvExpListEl = document.getElementById('cv-sheet-exp-list');
  const cvSkillsSec = document.getElementById('cv-sheet-skills-section');
  const cvSkillsSub = document.getElementById('cv-sheet-skills-sub');

  if (cvName) cvName.textContent = ownerName.toUpperCase();
  if (cvTag) cvTag.textContent = pickLangText(lang, data.hero?.titleEn, data.hero?.title, 'PORTFOLIO & CURRICULUM VITAE').toUpperCase();
  if (cvProfile) cvProfile.textContent = pickLangText(lang, data.about?.introEn, data.about?.intro, dict['about.lead']);
  if (cvEduInst) cvEduInst.textContent = !isBlankOrPlaceholder(data.education?.institution) ? data.education.institution : '-';
  if (cvEduSub) {
    const eduLine = [data.education?.degree, data.education?.major, !isBlankOrPlaceholder(data.education?.period) ? data.education.period : '']
      .filter(Boolean).join(' • ');
    cvEduSub.textContent = eduLine || '-';
  }
  if (cvExpListEl) {
    const validExps = expList.filter(e => !isBlankOrPlaceholder(e.company) || !isBlankOrPlaceholder(e.position));
    if (validExps.length > 0) {
      cvExpListEl.innerHTML = validExps.map((e, i) => `
        <p class="cv-sheet-main"${i > 0 ? ' style="margin-top:6px;"' : ''}>${escapeHtmlStr(e.company || '-')}</p>
        <p class="cv-sheet-sub">${escapeHtmlStr([e.position, !isBlankOrPlaceholder(e.period) ? e.period : ''].filter(Boolean).join(' • ') || '-')}</p>
      `).join('');
    } else {
      cvExpListEl.innerHTML = '<p class="cv-sheet-main">-</p><p class="cv-sheet-sub">-</p>';
    }
  }
  if (cvSkillsSub) {
    const allSkills = [...(data.skills?.technical || []), ...(data.skills?.professional || []), ...(data.about?.interests || [])];
    if (allSkills.length > 0) {
      if (cvSkillsSec) cvSkillsSec.style.display = 'block';
      cvSkillsSub.textContent = allSkills.slice(0, 8).join(' • ');
    } else {
      if (cvSkillsSec) cvSkillsSec.style.display = 'none';
      cvSkillsSub.textContent = '';
    }
  }

  syncCvPdfPreview(cvPath);

  // 9. Update Contact Links
  if (data.contact) {
    const notSet = '-';
    const cEmail = document.getElementById('contact-email-link');
    const fEmail = document.getElementById('footer-email-link');
    if (data.contact.email) {
      if (cEmail) { cEmail.href = `mailto:${data.contact.email}`; cEmail.textContent = data.contact.email; }
      if (fEmail) { fEmail.href = `mailto:${data.contact.email}`; }
    } else {
      if (cEmail) { cEmail.href = '#contact'; cEmail.textContent = notSet; }
      if (fEmail) { fEmail.href = '#contact'; }
    }

    const cLoc = document.getElementById('contact-location-link');
    if (cLoc) {
      const loc = data.contact.location || '-';
      cLoc.textContent = loc;
      if (loc && loc !== '-') {
        cLoc.href = `https://maps.google.com/?q=${encodeURIComponent(loc)}`;
        cLoc.target = '_blank';
      } else {
        cLoc.href = '#contact';
        cLoc.removeAttribute('target');
      }
    }

    const cLin = document.getElementById('contact-linkedin-link');
    const fLin = document.getElementById('footer-linkedin-link');
    if (data.contact.linkedin) {
      const lUrl = data.contact.linkedin.startsWith('http') ? data.contact.linkedin : `https://${data.contact.linkedin}`;
      if (cLin) { cLin.href = lUrl; cLin.target = '_blank'; cLin.textContent = data.contact.linkedin; }
      if (fLin) { fLin.href = lUrl; fLin.target = '_blank'; }
    } else {
      if (cLin) { cLin.href = '#contact'; cLin.removeAttribute('target'); cLin.textContent = notSet; }
      if (fLin) { fLin.href = '#contact'; fLin.removeAttribute('target'); }
    }

    const cIg = document.getElementById('contact-instagram-link');
    const fIg = document.getElementById('footer-instagram-link');
    if (data.contact.instagram) {
      const igHandle = data.contact.instagram.replace('@', '');
      const igUrl = data.contact.instagram.startsWith('http') ? data.contact.instagram : `https://instagram.com/${igHandle}`;
      if (cIg) { cIg.href = igUrl; cIg.target = '_blank'; cIg.textContent = data.contact.instagram.startsWith('http') ? data.contact.instagram : `@${igHandle}`; }
      if (fIg) { fIg.href = igUrl; fIg.target = '_blank'; }
    } else {
      if (cIg) { cIg.href = '#contact'; cIg.removeAttribute('target'); cIg.textContent = notSet; }
      if (fIg) { fIg.href = '#contact'; fIg.removeAttribute('target'); }
    }

    const cWa = document.getElementById('contact-whatsapp-link');
    const fWa = document.getElementById('footer-whatsapp-link');
    if (data.contact.whatsapp) {
      const cleanWa = data.contact.whatsapp.replace(/[^0-9]/g, '');
      const intlWa = cleanWa.startsWith('0') ? '62' + cleanWa.slice(1) : cleanWa;
      if (cWa) { cWa.href = `https://wa.me/${intlWa}`; cWa.target = '_blank'; cWa.textContent = data.contact.whatsapp; }
      if (fWa) { fWa.href = `https://wa.me/${intlWa}`; fWa.target = '_blank'; }
    } else {
      if (cWa) { cWa.href = '#contact'; cWa.removeAttribute('target'); cWa.textContent = notSet; }
      if (fWa) { fWa.href = '#contact'; fWa.removeAttribute('target'); }
    }

    const cGit = document.getElementById('contact-github-link');
    const fGit = document.getElementById('footer-github-link');
    const hGit = document.getElementById('hero-github-link');
    if (data.contact.github) {
      const gUrl = data.contact.github.startsWith('http') ? data.contact.github : `https://${data.contact.github}`;
      if (cGit) { cGit.href = gUrl; cGit.target = '_blank'; cGit.textContent = data.contact.github.replace(/^https?:\/\//, ''); }
      if (fGit) { fGit.href = gUrl; fGit.target = '_blank'; }
      if (hGit) { hGit.href = gUrl; hGit.target = '_blank'; }
    } else {
      if (cGit) { cGit.href = '#contact'; cGit.removeAttribute('target'); cGit.textContent = notSet; }
      if (fGit) { fGit.href = '#contact'; fGit.removeAttribute('target'); }
      if (hGit) { hGit.href = '#contact'; hGit.removeAttribute('target'); }
    }
  }

  if (typeof window.bindLightboxEvents === 'function') window.bindLightboxEvents();
  if (typeof window.bindProjectModalButtons === 'function') window.bindProjectModalButtons();
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

syncPortfolioData();
