// ==================== KONFIGURASI LOGIN ====================

// 🔐 RAHASIA! Cuma Adan yang boleh tau!
const ADMIN_CREDENTIALS = {
    username: 'adanadmin',
    password: 'tjkt2super2024'
};

// Password untuk Wali Kelas
const WALIkelas_PASSWORD = 'walikelastjkt2';

// ==================== DATA & STATE ====================

const jamToWaktu = {
    1: '07:20 - 08:00',
    2: '08:00 - 08:40',
    3: '08:40 - 09:20',
    4: '09:20 - 10:00',
    5: '10:30 - 11:10',
    6: '11:10 - 11:50',
    7: '12:50 - 13:30',
    8: '13:30 - 14:10',
    9: '14:10 - 14:50',
    10: '14:50 - 15:30'
};

const jadwalData = {
    'Senin': [
        { jam: '2 - 3', waktu: jamToWaktu[2] + ' - ' + jamToWaktu[3].split(' - ')[1], mapel: 'Bahasa Inggris', guru: 'Erni, S.S., S.Pd.' },
        { jam: '4 - 5', waktu: jamToWaktu[4] + ' - ' + jamToWaktu[5].split(' - ')[1], mapel: 'Pend. Pancasila', guru: 'Fatimah, S.Sos.' },
        { jam: '6 - 10', waktu: jamToWaktu[6] + ' - ' + jamToWaktu[10].split(' - ')[1], mapel: 'Kewirausahaan', guru: 'Andi Tenri Fahresa, S.Pd.' }
    ],
    'Selasa': [
        { jam: '1 - 4', waktu: jamToWaktu[1] + ' - ' + jamToWaktu[4].split(' - ')[1], mapel: 'Konsentrasi Keahlian CL.1', guru: 'Achmad, S.Kom.' },
        { jam: '5 - 7', waktu: jamToWaktu[5] + ' - ' + jamToWaktu[7].split(' - ')[1], mapel: 'Konsentrasi Keahlian CL.2', guru: 'Muhammad Deni, S.Kom.' },
        { jam: '8 - 10', waktu: jamToWaktu[8] + ' - ' + jamToWaktu[10].split(' - ')[1], mapel: 'Agama & Budi Pekerti', guru: 'Rismayanti, S.Pd.' }
    ],
    'Rabu': [
        { jam: '2 - 4', waktu: jamToWaktu[2] + ' - ' + jamToWaktu[4].split(' - ')[1], mapel: 'Konsentrasi Keahlian CL.3', guru: 'Ince M. Anshari, M.Kom.' },
        { jam: '5 - 7', waktu: jamToWaktu[5] + ' - ' + jamToWaktu[7].split(' - ')[1], mapel: 'Matematika', guru: 'M. Anwar Amir, S.Pd.' },
        { jam: '8 - 10', waktu: jamToWaktu[8] + ' - ' + jamToWaktu[10].split(' - ')[1], mapel: 'Konsentrasi Keahlian CL.2', guru: 'Muhammad Deni, S.Kom.' }
    ],
    'Kamis': [
        { jam: '2 - 4', waktu: jamToWaktu[2] + ' - ' + jamToWaktu[4].split(' - ')[1], mapel: 'Konsentrasi Keahlian CL.3', guru: 'Ince M. Anshari, M.Kom.' },
        { jam: '5 - 7', waktu: jamToWaktu[5] + ' - ' + jamToWaktu[7].split(' - ')[1], mapel: 'Bahasa Indonesia', guru: 'Fadly Maulana, S.Pd., M.Pd.' },
        { jam: '8 - 10', waktu: jamToWaktu[8] + ' - ' + jamToWaktu[10].split(' - ')[1], mapel: 'Konsentrasi Keahlian CL.1', guru: 'Achmad, S.Kom.' }
    ],
    'Jumat': [
        { jam: '2 - 5', waktu: jamToWaktu[2] + ' - ' + jamToWaktu[5].split(' - ')[1], mapel: 'Pembekalan Uji Kompetensi', guru: 'Achmad, S.Kom.' },
        { jam: '6 - 7', waktu: jamToWaktu[6] + ' - ' + jamToWaktu[7].split(' - ')[1], mapel: 'Bahasa Inggris', guru: 'Erni, S.S., S.Pd.' }
    ]
};

let piketData = JSON.parse(localStorage.getItem('tjkt2_piket')) || [
    { id: 1, nama: 'Adan', hari: 'Senin' },
    { id: 2, nama: 'Budi Santoso', hari: 'Senin' },
    { id: 3, nama: 'Citra Lestari', hari: 'Senin' },
    { id: 4, nama: 'Dodi Pratama', hari: 'Selasa' },
    { id: 5, nama: 'Eka Wulandari', hari: 'Selasa' }
];

let siswaData = JSON.parse(localStorage.getItem('tjkt2_siswa')) || [
    { id: 1, nis: '2024001', nama: 'Adan', gender: 'Laki-laki', hp: '081234567890' },
    { id: 2, nis: '2024002', nama: 'Budi Santoso', gender: 'Laki-laki', hp: '081234567891' },
    { id: 3, nis: '2024003', nama: 'Citra Lestari', gender: 'Perempuan', hp: '081234567892' },
    { id: 4, nis: '2024004', nama: 'Dodi Pratama', gender: 'Laki-laki', hp: '081234567893' },
    { id: 5, nis: '2024005', nama: 'Eka Wulandari', gender: 'Perempuan', hp: '081234567894' }
];

let tugasData = JSON.parse(localStorage.getItem('tjkt2_tugas')) || [
    { id: 1, mapel: 'Konsentrasi Keahlian', judul: 'Konfigurasi VLAN', deskripsi: 'Praktikum konfigurasi VLAN di Cisco Packet Tracer', deadline: '3 hari lagi', progress: 60 },
    { id: 2, mapel: 'Bahasa Inggris', judul: 'Essay Teknik', deskripsi: 'Buat essay tentang Future of IoT in Smart Homes minimal 500 kata', deadline: '5 hari lagi', progress: 30 }
];

let menfesData = JSON.parse(localStorage.getItem('tjkt2_menfes')) || [
    { id: 1, from: 'Anonim', to: 'XII TJKT 2', message: 'Semangat buat UKK nya! Kita pasti bisa lulus semua 💪🔥', time: '2 jam yang lalu' },
    { id: 2, from: 'Teman', to: 'Pak Achmad', message: 'Makasih bimbingannya selama ini, Pak! 🙏', time: '5 jam yang lalu' }
];

let currentUser = null;
let currentPage = 'dashboard';
let selectedDay = 'Senin';
let selectedPiketDay = 'Senin';

// ==================== ADMIN LOGIN ====================

// Cara 1: Ctrl+Shift+X (ganti dari A ke X)
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && (e.key === 'X' || e.key === 'x')) {
        e.preventDefault();
        showAdminModal();
    }
});

// Cara 2: Klik 3x di logo
let adminClickCount = 0;
let lastClickTime = 0;

// Tunggu DOM loaded
document.addEventListener('DOMContentLoaded', function() {
    const loginLogo = document.querySelector('.login-logo');
    if (loginLogo) {
        loginLogo.addEventListener('click', function() {
            const currentTime = new Date().getTime();
            
            if (currentTime - lastClickTime > 2000) {
                adminClickCount = 0;
            }
            
            adminClickCount++;
            lastClickTime = currentTime;
            
            if (adminClickCount === 3) {
                showAdminModal();
                adminClickCount = 0;
            }
        });
    }

    // Cara 3: Klik kanan di subtitle
    const loginSubtitle = document.querySelector('.login-subtitle');
    if (loginSubtitle) {
        loginSubtitle.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            showAdminModal();
        });
    }

    // Cara 4: Klik tombol Admin Login
    const adminHint = document.querySelector('.login-hint');
    if (adminHint) {
        adminHint.addEventListener('click', function() {
            showAdminModal();
        });
    }
});

function showAdminModal() {
    const modal = document.getElementById('adminModal');
    if (modal) {
        modal.style.display = 'flex';
        modal.classList.add('show');
    }
}

function closeAdminModal() {
    const modal = document.getElementById('adminModal');
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('show');
    }
    const usernameInput = document.getElementById('adminUsername');
    const passwordInput = document.getElementById('adminPassword');
    if (usernameInput) usernameInput.value = '';
    if (passwordInput) passwordInput.value = '';
}

function handleAdminLogin(e) {
    e.preventDefault();
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        currentUser = { 
            role: 'admin', 
            name: 'Admin (Adan)',
            canEdit: true,
            isAdmin: true
        };
        closeAdminModal();
        enterApp();
        showToast('Welcome Admin!', 'Login sebagai admin berhasil 🔐');
    } else {
        alert('Username atau password admin salah!');
    }
}

// ==================== AUTHENTICATION ====================

function toggleLoginFields() {
    const role = document.getElementById('loginRole').value;
    const passwordGroup = document.getElementById('passwordGroup');
    const siswaGroup = document.getElementById('siswaGroup');
    
    if (role === 'walikelas') {
        passwordGroup.style.display = 'block';
        siswaGroup.style.display = 'none';
        document.getElementById('loginPassword').placeholder = 'Password Wali Kelas';
    } else if (role === 'siswa') {
        passwordGroup.style.display = 'none';
        siswaGroup.style.display = 'block';
        populateSiswaDropdown();
    } else {
        passwordGroup.style.display = 'none';
        siswaGroup.style.display = 'none';
    }
}

function populateSiswaDropdown() {
    const select = document.getElementById('loginSiswa');
    select.innerHTML = '<option value="">-- Pilih Nama --</option>';
    
    siswaData.forEach(siswa => {
        const option = document.createElement('option');
        option.value = siswa.id;
        option.textContent = siswa.nama;
        select.appendChild(option);
    });
}

function handleLogin(e) {
    e.preventDefault();
    const role = document.getElementById('loginRole').value;
    
    if (!role) {
        alert('Pilih role dulu!');
        return;
    }
    
    if (role === 'walikelas') {
        const password = document.getElementById('loginPassword').value;
        if (password === WALIkelas_PASSWORD) {
            currentUser = { 
                role: 'walikelas', 
                name: 'Wali Kelas',
                canEdit: true 
            };
            enterApp();
        } else {
            showLoginError('Password Wali Kelas salah!');
        }
    } else if (role === 'siswa') {
        const siswaId = document.getElementById('loginSiswa').value;
        if (!siswaId) {
            alert('Pilih nama kamu!');
            return;
        }
        
        const siswa = siswaData.find(s => s.id == siswaId);
        currentUser = { 
            role: 'siswa', 
            name: siswa.nama,
            id: siswa.id,
            canEdit: false
        };
        enterApp();
    }
}

function enterApp() {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('mainApp').classList.add('active');
    document.getElementById('userName').textContent = currentUser.name;
    
    document.body.className = currentUser.role + '-only';
    
    if (!currentUser.canEdit) {
        document.querySelectorAll('.admin-only').forEach(el => {
            el.style.display = 'none';
        });
    }
    
    initApp();
    showToast('Login berhasil!', 'Selamat datang, ' + currentUser.name);
}

function logout() {
    if (confirm('Yakin mau keluar?')) {
        currentUser = null;
        document.getElementById('loginPage').classList.remove('hidden');
        document.getElementById('mainApp').classList.remove('active');
        document.getElementById('loginRole').value = '';
        document.getElementById('loginPassword').value = '';
        document.getElementById('passwordGroup').style.display = 'none';
        document.getElementById('siswaGroup').style.display = 'none';
        
        document.querySelectorAll('.admin-only').forEach(el => {
            el.style.display = '';
        });
    }
}

function showLoginError(msg) {
    const errorEl = document.getElementById('loginError');
    errorEl.textContent = msg;
    errorEl.style.display = 'block';
    setTimeout(() => errorEl.style.display = 'none', 3000);
}

// ==================== NAVIGATION ====================

function showPage(page) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(page + 'Page').classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
    
    currentPage = page;
    document.getElementById('userDropdown').classList.remove('show');
    
    if (page === 'dashboard') updateDashboard();
    if (page === 'jadwal') initJadwal();
    if (page === 'piket') renderPiket();
    if (page === 'siswa') renderSiswa();
    if (page === 'tugas') renderTugas();
    if (page === 'menfes') renderMenfes();
}

function toggleDropdown() {
    document.getElementById('userDropdown').classList.toggle('show');
}

// ==================== DASHBOARD ====================

function updateDashboard() {
    document.getElementById('totalSiswa').textContent = siswaData.length;
    document.getElementById('totalPiket').textContent = piketData.filter(p => p.hari === getTodayName()).length;
    document.getElementById('totalTugas').textContent = tugasData.length;
    document.getElementById('totalMenfes').textContent = menfesData.length;
}

function getTodayName() {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return days[new Date().getDay()];
}

// ==================== JADWAL ====================

function initJadwal() {
    const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
    const tabsContainer = document.getElementById('dayTabs');
    tabsContainer.innerHTML = '';
    
    days.forEach(day => {
        const tab = document.createElement('button');
        tab.className = 'day-tab' + (day === selectedDay ? ' active' : '');
        tab.textContent = day;
        tab.onclick = () => {
            selectedDay = day;
            initJadwal();
        };
        tabsContainer.appendChild(tab);
    });
    
    renderJadwalTable();
}

function renderJadwalTable() {
    const tbody = document.getElementById('jadwalTableBody');
    tbody.innerHTML = '';
    
    const data = jadwalData[selectedDay] || [];
    data.forEach((item) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><span class="time-badge">${item.jam}</span></td>
            <td style="font-weight: 600;">${item.waktu}</td>
            <td class="subject-name">${item.mapel}</td>
            <td class="teacher-name">${item.guru}</td>
        `;
        tbody.appendChild(row);
    });
}

// ==================== PIKET CRUD ====================

function renderPiket() {
    const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
    const tabsContainer = document.getElementById('piketDayTabs');
    tabsContainer.innerHTML = '';
    
    days.forEach(day => {
        const tab = document.createElement('button');
        tab.className = 'day-tab' + (day === selectedPiketDay ? ' active' : '');
        tab.textContent = day;
        tab.onclick = () => {
            selectedPiketDay = day;
            renderPiket();
        };
        tabsContainer.appendChild(tab);
    });
    
    const searchTerm = document.getElementById('searchPiket').value.toLowerCase();
    let filtered = piketData.filter(p => p.hari === selectedPiketDay);
    
    if (searchTerm) {
        filtered = piketData.filter(p => p.nama.toLowerCase().includes(searchTerm));
    }
    
    const tbody = document.getElementById('piketTableBody');
    tbody.innerHTML = '';
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <p>Belum ada data piket</p>
                </td>
            </tr>
        `;
        return;
    }
    
    filtered.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td style="font-weight: 600;">${item.nama}</td>
            <td><span class="day-badge">${item.hari}</span></td>
            <td class="admin-only">
                <div class="table-actions">
                    <button class="btn-icon btn-edit" onclick="editPiket(${item.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deletePiket(${item.id})" title="Hapus">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openPiketModal(id = null) {
    if (!currentUser.canEdit) {
        alert('Hanya admin/wali kelas yang bisa edit!');
        return;
    }
    
    document.getElementById('piketModalTitle').textContent = id ? 'Edit Petugas Piket' : 'Tambah Petugas Piket';
    document.getElementById('piketId').value = id || '';
    document.getElementById('piketNama').value = '';
    document.getElementById('piketHari').value = selectedPiketDay;
    
    if (id) {
        const item = piketData.find(p => p.id === id);
        if (item) {
            document.getElementById('piketNama').value = item.nama;
            document.getElementById('piketHari').value = item.hari;
        }
    }
    
    document.getElementById('piketModal').classList.add('show');
}

function savePiket(e) {
    e.preventDefault();
    const id = document.getElementById('piketId').value;
    const nama = document.getElementById('piketNama').value;
    const hari = document.getElementById('piketHari').value;
    
    if (id) {
        const index = piketData.findIndex(p => p.id == id);
        if (index !== -1) {
            piketData[index] = { ...piketData[index], nama, hari };
        }
    } else {
        const newId = piketData.length > 0 ? Math.max(...piketData.map(p => p.id)) + 1 : 1;
        piketData.push({ id: newId, nama, hari });
    }
    
    localStorage.setItem('tjkt2_piket', JSON.stringify(piketData));
    closeModal('piketModal');
    renderPiket();
    showToast('Berhasil!', id ? 'Data piket diperbarui' : 'Petugas piket ditambahkan');
}

function editPiket(id) {
    openPiketModal(id);
}

function deletePiket(id) {
    if (confirm('Yakin mau hapus petugas ini?')) {
        piketData = piketData.filter(p => p.id !== id);
        localStorage.setItem('tjkt2_piket', JSON.stringify(piketData));
        renderPiket();
        showToast('Terhapus!', 'Data piket berhasil dihapus');
    }
}

function filterPiket() {
    renderPiket();
}

// ==================== SISWA CRUD ====================

function renderSiswa() {
    const searchTerm = document.getElementById('searchSiswa').value.toLowerCase();
    let filtered = siswaData;
    
    if (searchTerm) {
        filtered = siswaData.filter(s => 
            s.nama.toLowerCase().includes(searchTerm) || 
            s.nis.includes(searchTerm)
        );
    }
    
    const tbody = document.getElementById('siswaTableBody');
    tbody.innerHTML = '';
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">
                    <i class="fas fa-users-slash"></i>
                    <p>Belum ada data siswa</p>
                </td>
            </tr>
        `;
        return;
    }
    
    filtered.forEach((item, index) => {
        const genderClass = item.gender === 'Laki-laki' ? 'gender-badge-male' : 'gender-badge-female';
        const genderIcon = item.gender === 'Laki-laki' ? 'mars' : 'venus';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td style="font-family: monospace; font-weight: 600;">${item.nis}</td>
            <td style="font-weight: 700;">${item.nama}</td>
            <td>
                <span class="${genderClass}">
                    <i class="fas fa-${genderIcon}"></i> ${item.gender}
                </span>
            </td>
            <td style="color: var(--gray-600);">${item.hp || '-'}</td>
            <td class="admin-only">
                <div class="table-actions">
                    <button class="btn-icon btn-edit" onclick="editSiswa(${item.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteSiswa(${item.id})" title="Hapus">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openSiswaModal(id = null) {
    if (!currentUser.canEdit) {
        alert('Hanya admin/wali kelas yang bisa edit!');
        return;
    }
    
    document.getElementById('siswaModalTitle').textContent = id ? 'Edit Siswa' : 'Tambah Siswa';
    document.getElementById('siswaId').value = id || '';
    document.getElementById('siswaNis').value = '';
    document.getElementById('siswaNama').value = '';
    document.getElementById('siswaGender').value = '';
    document.getElementById('siswaHp').value = '';
    
    if (id) {
        const item = siswaData.find(s => s.id === id);
        if (item) {
            document.getElementById('siswaNis').value = item.nis;
            document.getElementById('siswaNama').value = item.nama;
            document.getElementById('siswaGender').value = item.gender;
            document.getElementById('siswaHp').value = item.hp || '';
        }
    }
    
    document.getElementById('siswaModal').classList.add('show');
}

function saveSiswa(e) {
    e.preventDefault();
    const id = document.getElementById('siswaId').value;
    const nis = document.getElementById('siswaNis').value;
    const nama = document.getElementById('siswaNama').value;
    const gender = document.getElementById('siswaGender').value;
    const hp = document.getElementById('siswaHp').value;
    
    const existing = siswaData.find(s => s.nis === nis && s.id != id);
    if (existing) {
        alert('NIS sudah terdaftar!');
        return;
    }
    
    if (id) {
        const index = siswaData.findIndex(s => s.id == id);
        if (index !== -1) {
            siswaData[index] = { ...siswaData[index], nis, nama, gender, hp };
        }
    } else {
        const newId = siswaData.length > 0 ? Math.max(...siswaData.map(s => s.id)) + 1 : 1;
        siswaData.push({ id: newId, nis, nama, gender, hp });
    }
    
    localStorage.setItem('tjkt2_siswa', JSON.stringify(siswaData));
    closeModal('siswaModal');
    renderSiswa();
    showToast('Berhasil!', id ? 'Data siswa diperbarui' : 'Siswa baru ditambahkan');
}

function editSiswa(id) {
    openSiswaModal(id);
}

function deleteSiswa(id) {
    if (confirm('Yakin mau hapus siswa ini?')) {
        siswaData = siswaData.filter(s => s.id !== id);
        localStorage.setItem('tjkt2_siswa', JSON.stringify(siswaData));
        renderSiswa();
        showToast('Terhapus!', 'Data siswa berhasil dihapus');
    }
}

function filterSiswa() {
    renderSiswa();
}

// ==================== TUGAS CRUD ====================

function renderTugas() {
    const container = document.getElementById('tugasContainer');
    container.innerHTML = '';
    
    if (tugasData.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fas fa-clipboard-check"></i>
                <p>Belum ada tugas. Yuk tambah tugas baru!</p>
            </div>
        `;
        return;
    }
    
    tugasData.forEach(tugas => {
        const card = document.createElement('div');
        card.style.cssText = 'background: white; border-radius: 16px; padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); border: 1px solid rgba(96, 165, 250, 0.15);';
        
        const adminButtons = currentUser.canEdit ? `
            <div style="display: flex; gap: 0.5rem;">
                <button class="btn-icon btn-edit" onclick="editTugas(${tugas.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteTugas(${tugas.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        ` : '';
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                <span style="background: var(--primary-light); color: var(--primary-dark); padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.875rem; font-weight: 600;">
                    <i class="fas fa-book"></i> ${tugas.mapel}
                </span>
                ${adminButtons}
            </div>
            <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem;">${tugas.judul}</h3>
            <p style="color: var(--gray-600); margin-bottom: 1rem; line-height: 1.6;">${tugas.deskripsi}</p>
            <div style="display: flex; align-items: center; gap: 0.5rem; color: #ea580c; font-weight: 600; font-size: 0.875rem; margin-bottom: 1rem;">
                <i class="fas fa-clock"></i> ${tugas.deadline}
            </div>
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div style="flex: 1; height: 8px; background: var(--gray-100); border-radius: 10px; overflow: hidden;">
                    <div style="width: ${tugas.progress}%; height: 100%; background: linear-gradient(90deg, var(--primary), var(--primary-dark)); border-radius: 10px; transition: width 0.3s;"></div>
                </div>
                <span style="font-weight: 700; color: var(--primary-dark); min-width: 45px;">${tugas.progress}%</span>
                <button class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;" onclick="updateTugasProgress(${tugas.id})">
                    ${tugas.progress === 100 ? 'Selesai!' : 'Update'}
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function openTugasModal(id = null) {
    if (!currentUser.canEdit) {
        alert('Hanya admin/wali kelas yang bisa edit!');
        return;
    }
    
    document.getElementById('tugasModalTitle').textContent = id ? 'Edit Tugas' : 'Tambah Tugas';
    document.getElementById('tugasId').value = id || '';
    document.getElementById('tugasMapel').value = '';
    document.getElementById('tugasJudul').value = '';
    document.getElementById('tugasDeskripsi').value = '';
    document.getElementById('tugasDeadline').value = '';
    
    if (id) {
        const item = tugasData.find(t => t.id === id);
        if (item) {
            document.getElementById('tugasMapel').value = item.mapel;
            document.getElementById('tugasJudul').value = item.judul;
            document.getElementById('tugasDeskripsi').value = item.deskripsi;
            document.getElementById('tugasDeadline').value = item.deadline;
        }
    }
    
    document.getElementById('tugasModal').classList.add('show');
}

function saveTugas(e) {
    e.preventDefault();
    const id = document.getElementById('tugasId').value;
    const mapel = document.getElementById('tugasMapel').value;
    const judul = document.getElementById('tugasJudul').value;
    const deskripsi = document.getElementById('tugasDeskripsi').value;
    const deadline = document.getElementById('tugasDeadline').value;
    
    if (id) {
        const index = tugasData.findIndex(t => t.id == id);
        if (index !== -1) {
            tugasData[index] = { ...tugasData[index], mapel, judul, deskripsi, deadline };
        }
    } else {
        const newId = tugasData.length > 0 ? Math.max(...tugasData.map(t => t.id)) + 1 : 1;
        tugasData.push({ id: newId, mapel, judul, deskripsi, deadline, progress: 0 });
    }
    
    localStorage.setItem('tjkt2_tugas', JSON.stringify(tugasData));
    closeModal('tugasModal');
    renderTugas();
    showToast('Berhasil!', id ? 'Tugas diperbarui' : 'Tugas baru ditambahkan');
}

function editTugas(id) {
    openTugasModal(id);
}

function deleteTugas(id) {
    if (confirm('Yakin mau hapus tugas ini?')) {
        tugasData = tugasData.filter(t => t.id !== id);
        localStorage.setItem('tjkt2_tugas', JSON.stringify(tugasData));
        renderTugas();
        showToast('Terhapus!', 'Tugas berhasil dihapus');
    }
}

function updateTugasProgress(id) {
    const tugas = tugasData.find(t => t.id === id);
    if (tugas && tugas.progress < 100) {
        tugas.progress += 25;
        if (tugas.progress > 100) tugas.progress = 100;
        localStorage.setItem('tjkt2_tugas', JSON.stringify(tugasData));
        renderTugas();
        if (tugas.progress === 100) {
            createConfetti();
            showToast('Selamat!', 'Tugas selesai! 🎉');
        }
    }
}

// ==================== MENFES ====================

function renderMenfes() {
    const container = document.getElementById('menfesContainer');
    container.innerHTML = '';
    
    if (menfesData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-envelope-open"></i>
                <p>Belum ada menfes. Jadilah yang pertama!</p>
            </div>
        `;
        return;
    }
    
    menfesData.slice().reverse().forEach(menfes => {
        const card = document.createElement('div');
        card.className = 'menfes-card';
        card.style.cssText = 'background: var(--gray-50); border-radius: 16px; padding: 1.5rem; border: 2px solid transparent; transition: all 0.3s;';
        card.onmouseenter = function() { this.style.borderColor = 'var(--primary)'; this.style.background = 'white'; };
        card.onmouseleave = function() { this.style.borderColor = 'transparent'; this.style.background = 'var(--gray-50)'; };
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 45px; height: 45px; background: linear-gradient(135deg, var(--primary), var(--primary-dark)); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700;">
                        ${menfes.from.charAt(0)}
                    </div>
                    <div>
                        <div style="font-weight: 700;">${menfes.from}</div>
                        <div style="font-size: 0.75rem; color: var(--gray-600);">${menfes.time}</div>
                    </div>
                </div>
                <span style="background: var(--primary-light); color: var(--primary-dark); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600;">
                    To: ${menfes.to}
                </span>
            </div>
            <div style="color: var(--gray-700); line-height: 1.6; font-size: 0.95rem;">
                "${menfes.message}"
            </div>
        `;
        container.appendChild(card);
    });
}

function sendMenfes() {
    const from = document.getElementById('menfesFrom').value || 'Anonim';
    const to = document.getElementById('menfesTo').value;
    const message = document.getElementById('menfesMessage').value;
    
    if (!to || !message) {
        alert('Mohon isi "Untuk" dan "Pesan"!');
        return;
    }
    
    const newMenfes = {
        id: menfesData.length > 0 ? Math.max(...menfesData.map(m => m.id)) + 1 : 1,
        from,
        to,
        message,
        time: 'Baru saja'
    };
    
    menfesData.push(newMenfes);
    localStorage.setItem('tjkt2_menfes', JSON.stringify(menfesData));
    
    document.getElementById('menfesFrom').value = '';
    document.getElementById('menfesTo').value = '';
    document.getElementById('menfesMessage').value = '';
    
    renderMenfes();
    createConfetti();
    showToast('Terkirim!', 'Menfes berhasil dikirim 💌');
}

// ==================== UTILITIES ====================

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

function showToast(title, message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastMessage').textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function createConfetti() {
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#60a5fa', '#3b82f6', '#93c5fd', '#bfdbfe'][Math.floor(Math.random() * 4)];
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

function updateDate() {
    const now = new Date();
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    document.getElementById('currentDay').textContent = now.getDate();
    document.getElementById('currentMonth').textContent = months[now.getMonth()];
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal-overlay')) {
        event.target.classList.remove('show');
    }
    if (!event.target.closest('.user-avatar')) {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) dropdown.classList.remove('show');
    }
}

// ==================== INIT ====================

function initApp() {
    updateDate();
    updateDashboard();
    initJadwal();
    setInterval(updateDate, 60000);
}