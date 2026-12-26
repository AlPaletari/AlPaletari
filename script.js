'use strict';

// Menu navigasi untuk layar kecil.
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Buka menu navigasi' : 'Tutup menu navigasi');
    primaryNav.classList.toggle('is-open', !isOpen);
  });
  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
    });
  });
}

// Filter sederhana pada galeri karya.
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projectCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
    });
  });
});

// Data contoh untuk jendela detail proyek. Ganti seluruh isian di bawah dengan data karya asli.
const projects = [
  { category: 'POSTER / DESAIN GRAFIS', title: '[Judul Karya Poster]', period: '[Bulan Tahun]', role: '[Peran dan kontribusi Anda]', tools: '[Software / alat]', brief: '[Jelaskan brief atau kebutuhan desain secara singkat.]', process: '[Jelaskan konsep, referensi, tahapan pembuatan, masukan, dan revisi.]', reflection: '[Jelaskan hasil akhir dan keterampilan yang dipelajari.]' },
  { category: 'BRANDING / IDENTITAS VISUAL', title: '[Judul Karya Branding]', period: '[Bulan Tahun]', role: '[Peran dan kontribusi Anda]', tools: '[Software / alat]', brief: '[Jelaskan kebutuhan identitas visual atau konteks proyek.]', process: '[Jelaskan ide, eksplorasi bentuk, warna, tipografi, dan proses finalisasi.]', reflection: '[Jelaskan hasil akhir dan pembelajaran terkait konsistensi identitas visual.]' },
  { category: 'KONTEN MEDIA SOSIAL', title: '[Judul Konten Digital]', period: '[Bulan Tahun]', role: '[Peran dan kontribusi Anda]', tools: '[Software / alat]', brief: '[Jelaskan pesan yang perlu disampaikan dan sasaran audiens.]', process: '[Jelaskan konsep konten, penyusunan layout, adaptasi format, dan revisi.]', reflection: '[Jelaskan hasil dan pembelajaran tentang komunikasi visual digital.]' },
  { category: 'FOTOGRAFI', title: '[Judul Karya Fotografi]', period: '[Bulan Tahun]', role: '[Peran dan kontribusi Anda]', tools: '[Kamera / software]', brief: '[Jelaskan kebutuhan atau tujuan pengambilan foto.]', process: '[Jelaskan konsep, komposisi, pencahayaan, pengambilan gambar, dan editing.]', reflection: '[Jelaskan hasil dan pembelajaran fotografi.]' },
  { category: 'MEDIA PUBLIKASI', title: '[Judul Brosur / Katalog]', period: '[Bulan Tahun]', role: '[Peran dan kontribusi Anda]', tools: '[Software / alat]', brief: '[Jelaskan informasi yang perlu disajikan dan kebutuhan media publikasi.]', process: '[Jelaskan struktur informasi, layout, tipografi, pengecekan, dan finalisasi.]', reflection: '[Jelaskan hasil dan pembelajaran tentang tata letak dan keterbacaan.]' },
  { category: 'VIDEO / MOTION GRAPHIC', title: '[Judul Video / Animasi]', period: '[Bulan Tahun]', role: '[Peran dan kontribusi Anda]', tools: '[Software / alat]', brief: '[Jelaskan tujuan video atau animasi.]', process: '[Jelaskan storyboard, pengambilan/penyusunan aset, editing, audio, dan revisi.]', reflection: '[Jelaskan hasil dan pembelajaran storytelling visual.]' }
];

const projectDialog = document.querySelector('#project-dialog');
const closeDialogButton = document.querySelector('.dialog-close');
const dialogFields = {
  category: document.querySelector('#dialog-category'),
  title: document.querySelector('#dialog-title'),
  period: document.querySelector('#dialog-period'),
  role: document.querySelector('#dialog-role'),
  tools: document.querySelector('#dialog-tools'),
  brief: document.querySelector('#dialog-brief'),
  process: document.querySelector('#dialog-process'),
  reflection: document.querySelector('#dialog-reflection')
};

document.querySelectorAll('.project-open').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projects[Number(button.dataset.project)];
    if (!project || !projectDialog) return;
    Object.entries(dialogFields).forEach(([key, element]) => {
      if (element) element.textContent = project[key];
    });
    projectDialog.showModal();
  });
});

if (closeDialogButton && projectDialog) {
  closeDialogButton.addEventListener('click', () => projectDialog.close());
  projectDialog.addEventListener('click', (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
}

// Tahun pada footer mengikuti tahun saat halaman dibuka.
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
