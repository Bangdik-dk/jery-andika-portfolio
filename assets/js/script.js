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
    "hero.edu": "Latar Belakang Pendidikan (Atur melalui Admin Panel)",
    "hero.desc": "Selamat datang di portofolio Jery Andika. Informasi profil, riwayat pendidikan, pengalaman kerja, proyek, sertifikat, dan kontak dapat dilengkapi melalui Panel Admin.",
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
    "trust.edu_sub": "Belum diatur",
    "trust.exp": "Pengalaman Kerja",
    "trust.exp_sub": "Belum diatur",
    "trust.cert": "Sertifikasi",
    "trust.cert_sub": "Tambahkan lewat Admin Panel",
    "trust.org": "Organisasi",
    "trust.org_sub": "Tambahkan lewat Admin Panel",

    // About Section
    "about.tag": "Profil Profesional",
    "about.title": "About Me",
    "about.subtitle": "Ringkasan profil pribadi, latar belakang, dan fokus keahlian profesional.",
    "about.lead": "Deskripsi profil Jery Andika masih menggunakan template default. Silakan lengkapi ringkasan profesional dan foto profil Anda melalui Admin Panel.",
    "about.text": "Seluruh informasi pada bagian ini, termasuk bidang minat, pendidikan, dan biodata kontak, dapat diperbarui kapan saja melalui dashboard CMS.",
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
    "edu.sma_desc": "Detail pendidikan menengah belum diisi.",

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
    "exp.empty_title": "Belum Ada Tanggung Jawab Kerja",
    "exp.empty_desc": "Tambahkan pengalaman dan deskripsi pekerjaan melalui Admin Panel.",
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
    "port.empty_desc": "Tambahkan proyek, portofolio, atau karya Anda melalui Panel Admin.",

    // Certificates Section
    "cert.tag": "Sertifikasi & Pelatihan",
    "cert.title": "Certificates & Credentials",
    "cert.subtitle": "Sertifikat resmi yang membuktikan keahlian profesional dan pelatihan.",
    "cert.btn_view": "Lihat Sertifikat",
    "cert.btn_see_all": "Lihat Semua Sertifikat",
    "cert.btn_less": "Tampilkan Lebih Sedikit",
    "cert.empty_title": "Belum Ada Sertifikat",
    "cert.empty_desc": "Tambahkan sertifikat melalui Admin Panel",

    // Organizations Section
    "org.tag": "Pengalaman Organisasi",
    "org.title": "Leadership & Governance",
    "org.subtitle": "Rekam jejak kepemimpinan, komunitas, dan pengalaman organisasi.",
    "org.empty_title": "Belum Ada Pengalaman Organisasi",
    "org.empty_desc": "Tambahkan riwayat organisasi dan kegiatan melalui Panel Admin.",

    // Achievements Section
    "ach.tag": "Penghargaan & Prestasi",
    "ach.title": "Honors & Achievements",
    "ach.subtitle": "Prestasi dan penghargaan kompetitif yang pernah diraih.",
    "ach.empty_title": "Belum Ada Prestasi",
    "ach.empty_desc": "Tambahkan melalui Admin Panel",

    // Skills Section
    "skills.tag": "Kompetensi Inti",
    "skills.title": "Skills & Core Competencies",
    "skills.subtitle": "Penguasaan keahlian teknis dan kompetensi profesional.",
    "skills.tech_title": "Technical Skills",
    "skills.prof_title": "Professional & Soft Skills",
    "skills.empty": "Tambahkan keahlian melalui Admin Panel",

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
    "cv.note": "Format A4 • Siap Diunggah Melalui Panel Admin",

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
    "hero.edu": "Educational Background (Configure via Admin Panel)",
    "hero.desc": "Welcome to Jery Andika's portfolio. Profile details, education, work experience, projects, certificates, and contact links can be configured via the Admin Panel.",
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
    "trust.edu_sub": "Not set yet",
    "trust.exp": "Work Experience",
    "trust.exp_sub": "Not set yet",
    "trust.cert": "Certifications",
    "trust.cert_sub": "Add via Admin Panel",
    "trust.org": "Organizations",
    "trust.org_sub": "Add via Admin Panel",

    // About Section
    "about.tag": "Professional Profile",
    "about.title": "About Me",
    "about.subtitle": "Personal biography, academic background, and core areas of expertise.",
    "about.lead": "Jery Andika's profile description is currently set to the default template. Update your professional bio and portrait via the Admin Panel.",
    "about.text": "All details in this section, including career interests, education, and contact metadata, can be updated anytime via the CMS dashboard.",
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
    "edu.sma_desc": "High school education details have not been added yet.",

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
    "exp.empty_title": "No Responsibilities Added Yet",
    "exp.empty_desc": "Add work experience and job descriptions via the Admin Panel.",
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
    "port.empty_desc": "Add projects or featured works via the Admin Panel.",

    // Certificates Section
    "cert.tag": "Certifications & Training",
    "cert.title": "Certificates & Credentials",
    "cert.subtitle": "Official certifications validating professional competence and training.",
    "cert.btn_view": "View Certificate",
    "cert.btn_see_all": "View All Certificates",
    "cert.btn_less": "Show Less",
    "cert.empty_title": "No Certificates Yet",
    "cert.empty_desc": "Add certificates via Admin Panel",

    // Organizations Section
    "org.tag": "Leadership & Service",
    "org.title": "Leadership & Governance",
    "org.subtitle": "Leadership track record, communities, and organizational experience.",
    "org.empty_title": "No Organizational Experience Yet",
    "org.empty_desc": "Add organizational roles and activities via the Admin Panel.",

    // Achievements Section
    "ach.tag": "Recognition & Awards",
    "ach.title": "Honors & Achievements",
    "ach.subtitle": "Competitive awards and achievements earned.",
    "ach.empty_title": "No Achievements Yet",
    "ach.empty_desc": "Add via Admin Panel",

    // Skills Section
    "skills.tag": "Core Competencies",
    "skills.title": "Skills & Core Competencies",
    "skills.subtitle": "Technical skills and professional competencies.",
    "skills.tech_title": "Technical Skills",
    "skills.prof_title": "Professional & Soft Skills",
    "skills.empty": "Add skills via Admin Panel",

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
    "cv.note": "A4 Format • Upload via Admin Panel",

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
        showToast(currentLang === 'en' ? 'Email is not set yet in Admin Panel.' : 'Email belum diatur di Admin Panel.', 'info');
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
            ? 'Recipient email has not been configured in the Admin Panel yet.'
            : 'Email penerima belum diatur di Admin Panel.',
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
          showToast(currentLang === 'en' ? 'WhatsApp number is not set yet in Admin Panel.' : 'Nomor WhatsApp belum diatur di Admin Panel.', 'info');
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
async function syncPortfolioData() {
  let data = null;

  try {
    const res = await fetch('assets/data.json?t=' + Date.now());
    if (res.ok) data = await res.json();
  } catch (e) {}

  if (!data) {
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
      greetingEl.textContent = lang === 'en' ? (data.hero.greetingEn || dict['hero.greeting'] || data.hero.greeting) : (data.hero.greeting || dict['hero.greeting']);
    }
    if (data.hero.name) {
      const heroNameEl = document.querySelector('.hero-name');
      if (heroNameEl) {
        const parts = data.hero.name.trim().split(/\s+/);
        if (parts.length > 1) {
          const first = parts.slice(0, -1).join(' ');
          const last = parts[parts.length - 1];
          heroNameEl.innerHTML = `<span class="hero-name-first">${first}</span> <span class="hero-name-last hero-name-highlight">${last}</span>`;
        } else {
          heroNameEl.innerHTML = `<span class="hero-name-first hero-name-highlight">${data.hero.name}</span>`;
        }
      }
    }
    const heroTitleEl = document.querySelector('.hero-title-text');
    if (heroTitleEl) {
      heroTitleEl.textContent = lang === 'en' ? (data.hero.titleEn || dict['hero.title'] || data.hero.title) : (data.hero.title || dict['hero.title']);
    }
    const heroEduEl = document.getElementById('hero-edu-text');
    const heroEduRow = document.getElementById('hero-education-row');
    const eduText = lang === 'en' ? (data.hero.educationEn || data.hero.education || '') : (data.hero.education || '');
    if (heroEduEl && heroEduRow) {
      if (eduText.trim() !== '') {
        heroEduRow.style.display = 'inline-flex';
        heroEduEl.textContent = eduText;
      } else {
        heroEduRow.style.display = 'none';
      }
    }
    const heroDescEl = document.querySelector('.hero-description');
    if (heroDescEl) {
      heroDescEl.textContent = lang === 'en' ? (data.hero.descriptionEn || dict['hero.desc'] || data.hero.description) : (data.hero.description || dict['hero.desc']);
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

  if (statDegreeNum && data.education?.degree && data.education.degree !== '-') statDegreeNum.textContent = data.education.degree;
  if (statDegreeDesc && data.education?.institution && data.education.institution !== '-') statDegreeDesc.textContent = data.education.institution;
  if (statExpNum && data.experience?.period && data.experience.period !== '-') statExpNum.textContent = data.experience.period;
  if (statExpDesc && data.experience?.company) statExpDesc.textContent = data.experience.company;
  if (statProjNum) statProjNum.textContent = String((data.projects || []).length);
  if (statAwardNum) statAwardNum.textContent = String((data.certificates || []).length + (data.achievements || []).length);

  const trustEdu = document.getElementById('trust-edu-sub');
  const trustExp = document.getElementById('trust-exp-sub');
  const trustCert = document.getElementById('trust-cert-sub');
  const trustOrg = document.getElementById('trust-org-sub');
  if (trustEdu && data.education?.institution && data.education.institution !== '-') trustEdu.textContent = data.education.institution;
  if (trustExp && data.experience?.company && data.experience.company !== 'Pengalaman Kerja / Magang') trustExp.textContent = data.experience.company;
  if (trustCert && (data.certificates || []).length > 0) trustCert.textContent = `${data.certificates.length} ${lang === 'en' ? 'Certificates' : 'Sertifikat'}`;
  if (trustOrg && (data.organizations || []).length > 0) trustOrg.textContent = `${data.organizations.length} ${lang === 'en' ? 'Organizations' : 'Organisasi'}`;

  // 3. Update About Section
  if (data.about) {
    const aboutLeadEl = document.querySelector('.about-intro-lead');
    if (aboutLeadEl) {
      aboutLeadEl.textContent = lang === 'en' ? (data.about.introEn || dict['about.lead'] || data.about.intro) : (data.about.intro || dict['about.lead']);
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
    if (aboutEdu) aboutEdu.textContent = (lang === 'en' ? data.about.educationEn : data.about.education) || data.about.education || '-';
    if (aboutInst) aboutInst.textContent = data.about.institution || '-';
    if (aboutLoc) {
      const loc = data.about.location || data.contact?.location || '-';
      aboutLoc.textContent = loc;
      if (loc && loc !== '-') {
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
        aboutEmail.textContent = lang === 'en' ? 'Not set yet' : 'Belum diatur';
        aboutEmail.href = '#contact';
      }
    }

    const interestsList = lang === 'en' ? (data.about.interestsEn || data.about.interests) : data.about.interests;
    const interestContainer = document.querySelector('.interest-tags');
    if (interestContainer) {
      if (Array.isArray(interestsList) && interestsList.length > 0) {
        interestContainer.innerHTML = interestsList.map(item => `<span class="interest-tag">${item}</span>`).join('');
      } else {
        interestContainer.innerHTML = `<span class="interest-tag">${lang === 'en' ? 'Add interests via Admin Panel' : 'Tambahkan minat melalui Admin Panel'}</span>`;
      }
    }
  }

  // 3b. Update Education Section
  if (data.education) {
    const pnlTitle = document.querySelector('.timeline-item:not(.timeline-secondary) h3');
    if (pnlTitle) pnlTitle.textContent = (lang === 'en' ? (data.education.institutionEn || data.education.institution) : data.education.institution) || '-';

    const pnlDegree = document.querySelector('.timeline-item:not(.timeline-secondary) .timeline-subtitle');
    if (pnlDegree) {
      pnlDegree.textContent = (lang === 'en' ? (data.education.majorEn || data.education.major) : data.education.major) || '-';
    }

    const pnlBadge = document.querySelector('.timeline-item:not(.timeline-secondary) .timeline-badge');
    if (pnlBadge) pnlBadge.textContent = (lang === 'en' ? (data.education.degreeEn || data.education.degree) : data.education.degree) || '-';

    const pnlDept = document.querySelector('[data-i18n="edu.pnl_dept"]');
    if (pnlDept) pnlDept.textContent = (lang === 'en' ? (data.education.departmentEn || data.education.department) : data.education.department) || '-';

    const pnlPeriod = document.getElementById('edu-primary-period');
    if (pnlPeriod) pnlPeriod.textContent = data.education.period || '-';

    const subjList = lang === 'en' ? (data.education.subjectsEn || data.education.subjects) : data.education.subjects;
    const subjContainer = document.querySelector('.subject-tags');
    if (subjContainer) {
      if (Array.isArray(subjList) && subjList.length > 0) {
        subjContainer.innerHTML = subjList.map(s => `<span class="subject-tag">${s}</span>`).join('');
      } else {
        subjContainer.innerHTML = `<span class="subject-tag">${lang === 'en' ? 'Add coursework via Admin Panel' : 'Tambahkan mata kuliah melalui Admin Panel'}</span>`;
      }
    }

    const sma = data.education.sma || {};
    const smaTitle = document.getElementById('edu-sma-title');
    if (smaTitle) smaTitle.textContent = (lang === 'en' ? (sma.schoolEn || sma.school) : sma.school) || dict['edu.sma_title'];
    const smaSub = document.getElementById('edu-sma-sub');
    if (smaSub) smaSub.textContent = (lang === 'en' ? (sma.majorEn || sma.major) : sma.major) || dict['edu.sma_sub'];
    const smaPeriod = document.getElementById('edu-sma-period');
    if (smaPeriod) smaPeriod.textContent = sma.period || '-';
    const smaCity = document.getElementById('edu-sma-city');
    if (smaCity) smaCity.innerHTML = `<i data-lucide="map-pin"></i> ${(lang === 'en' ? (sma.cityEn || sma.city) : sma.city) || '-'}`;
    const smaAct = document.getElementById('edu-sma-activities');
    if (smaAct) smaAct.innerHTML = `<i data-lucide="trophy"></i> ${(lang === 'en' ? (sma.activitiesEn || sma.activities) : sma.activities) || '-'}`;
    const smaDesc = document.getElementById('edu-sma-desc');
    if (smaDesc) smaDesc.textContent = (lang === 'en' ? (sma.descriptionEn || sma.description) : sma.description) || dict['edu.sma_desc'];
  }

  // 3c. Update Professional Experience Section
  if (data.experience) {
    const compEl = document.querySelector('[data-i18n="exp.company"]');
    if (compEl) compEl.textContent = data.experience.company || dict['exp.company'];

    const branchEl = document.querySelector('[data-i18n="exp.branch"]');
    if (branchEl) branchEl.textContent = (lang === 'en' ? (data.experience.branchEn || data.experience.branch) : data.experience.branch) || '-';

    const badgeEl = document.querySelector('[data-i18n="exp.badge"]');
    if (badgeEl) badgeEl.textContent = (lang === 'en' ? (data.experience.badgeEn || data.experience.badge) : data.experience.badge) || 'Experience';

    const roleMeta = document.querySelector('[data-i18n="exp.role_meta"]');
    if (roleMeta) {
      const pos = lang === 'en' ? (data.experience.positionEn || data.experience.position || '-') : (data.experience.position || '-');
      roleMeta.textContent = lang === 'en' ? `Role: ${pos}` : `Posisi: ${pos}`;
    }

    const periodMeta = document.querySelector('[data-i18n="exp.period_meta"]');
    if (periodMeta) {
      const per = lang === 'en' ? (data.experience.periodEn || data.experience.period || '-') : (data.experience.period || '-');
      periodMeta.textContent = lang === 'en' ? `Period: ${per}` : `Periode: ${per}`;
    }

    const expLocMeta = document.getElementById('exp-loc-meta');
    if (expLocMeta) {
      const loc = data.contact?.location || '-';
      expLocMeta.textContent = lang === 'en' ? `Location: ${loc}` : `Lokasi: ${loc}`;
    }

    const respList = lang === 'en' ? (data.experience.responsibilitiesEn || data.experience.responsibilities) : data.experience.responsibilities;
    const dutiesGrid = document.getElementById('exp-duties-grid');
    if (dutiesGrid) {
      if (Array.isArray(respList) && respList.length > 0) {
        dutiesGrid.innerHTML = respList.map((resp, idx) => `
          <div class="duty-item">
            <i data-lucide="check-circle-2"></i>
            <div>
              <strong style="color:var(--text-main); font-size:14px; display:block; margin-bottom:4px;">${lang === 'en' ? `Responsibility #${idx + 1}` : `Tanggung Jawab #${idx + 1}`}</strong>
              <p>${resp}</p>
            </div>
          </div>
        `).join('');
      } else {
        dutiesGrid.innerHTML = `
          <div class="duty-item">
            <i data-lucide="clipboard-list"></i>
            <div>
              <strong style="color:var(--text-main); font-size:14px; display:block; margin-bottom:4px;">${dict['exp.empty_title']}</strong>
              <p>${dict['exp.empty_desc']}</p>
            </div>
          </div>
        `;
      }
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
  const expGal = document.getElementById('exp-gallery-grid');
  const expWrapper = document.getElementById('exp-expand-wrapper');
  const expBtn = document.getElementById('btn-toggle-exp-gallery');
  if (expGal) {
    const acts = data.experience?.activities || [];
    if (acts.length > 0) {
      const expLimit = 4;
      expGal.innerHTML = acts.map((act, idx) => {
        const isExtra = idx >= expLimit;
        return `
          <div class="gallery-item ${isExtra ? 'item-extra-exp item-extra-hidden' : ''}" data-caption="${act.caption || act.title || ''}">
            <img src="${act.image || 'assets/img/activity-1.svg'}" alt="${act.title || 'Aktivitas'}">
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
      expGal.innerHTML = `
        <div class="gallery-item" data-caption="${lang === 'en' ? 'Add activity photos via Admin Panel' : 'Tambahkan foto dokumentasi aktivitas melalui Admin Panel'}">
          <img src="assets/img/activity-1.svg" alt="Activity Placeholder">
          <div class="gallery-item-overlay"><i data-lucide="maximize-2"></i></div>
        </div>
      `;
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
          <div class="gallery-masonry-item ${isExtra ? 'item-extra-gallery item-extra-hidden' : ''}" data-caption="${g.caption || g.title || ''}">
            <img src="${g.image || 'assets/img/gal-1.svg'}" alt="${g.title || ownerName}">
            <div class="gallery-overlay"><span>${g.title || g.caption || ''}</span></div>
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
        <div class="gallery-masonry-item" data-caption="${lang === 'en' ? 'Add gallery photos via Admin Panel' : 'Tambahkan foto dokumentasi galeri melalui Admin Panel'}">
          <img src="assets/img/gal-1.svg" alt="Gallery Placeholder">
          <div class="gallery-overlay"><span>Gallery Placeholder</span></div>
        </div>
      `;
      if (galWrapper) galWrapper.style.display = 'none';
    }
  }

  // 8. Update CV Download Links & Preview Sheet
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
        showToast(lang === 'en' ? 'CV PDF has not been uploaded via Admin Panel yet.' : 'Dokumen CV PDF belum diunggah melalui Admin Panel.', 'info');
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
        showToast(lang === 'en' ? 'CV PDF has not been uploaded via Admin Panel yet.' : 'Dokumen CV PDF belum diunggah melalui Admin Panel.', 'info');
      };
    }
  });

  const cvName = document.getElementById('cv-sheet-name');
  const cvTag = document.getElementById('cv-sheet-tag');
  const cvProfile = document.getElementById('cv-sheet-profile');
  const cvEduInst = document.getElementById('cv-sheet-edu-inst');
  const cvEduSub = document.getElementById('cv-sheet-edu-sub');
  const cvExpComp = document.getElementById('cv-sheet-exp-comp');
  const cvExpSub = document.getElementById('cv-sheet-exp-sub');
  const cvSkillsSub = document.getElementById('cv-sheet-skills-sub');

  if (cvName) cvName.textContent = ownerName.toUpperCase();
  if (cvTag) cvTag.textContent = ((lang === 'en' ? data.hero?.titleEn : data.hero?.title) || 'PORTFOLIO & CURRICULUM VITAE').toUpperCase();
  if (cvProfile) cvProfile.textContent = (lang === 'en' ? data.about?.introEn : data.about?.intro) || dict['about.lead'];
  if (cvEduInst) cvEduInst.textContent = data.education?.institution || '-';
  if (cvEduSub) cvEduSub.textContent = `${data.education?.degree || ''} ${data.education?.major || ''}`.trim() || '-';
  if (cvExpComp) cvExpComp.textContent = data.experience?.company || '-';
  if (cvExpSub) cvExpSub.textContent = `${data.experience?.position || ''} ${data.experience?.period && data.experience.period !== '-' ? '• ' + data.experience.period : ''}`.trim() || '-';
  if (cvSkillsSub) {
    const allSkills = [...(data.skills?.technical || []), ...(data.skills?.professional || [])];
    cvSkillsSub.textContent = allSkills.length > 0 ? allSkills.slice(0, 5).join(' • ') : (lang === 'en' ? 'No data added yet' : 'Belum ada data ditambahkan');
  }

  // 9. Update Contact Links
  if (data.contact) {
    const notSet = lang === 'en' ? 'Not set yet' : 'Belum diatur';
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
