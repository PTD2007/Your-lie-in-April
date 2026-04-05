// 1. Hiệu ứng Loading (Loader)
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('fade-out');
    }, 1000); // Ẩn màn hình loading sau 1 giây
});

// 2. Tương tác Thẻ Nhân vật (Click Ripple Effect)
document.querySelectorAll('.clickable').forEach(card => {
    card.addEventListener('click', function(e) {
        // Tạo hiệu ứng vòng tròn tỏa ra (Ripple)
        const rip = document.createElement('div');
        rip.className = 'ripple';
        
        // Lấy vị trí click tương đối bên trong thẻ nhân vật
        const x = e.clientX - card.getBoundingClientRect().left;
        const y = e.clientY - card.getBoundingClientRect().top;
        
        rip.style.left = x + 'px';
        rip.style.top = y + 'px';
        
        this.appendChild(rip);
        
        // Xóa ripple sau khi chạy xong animation
        setTimeout(() => rip.remove(), 600);
    });
});

// 3. Hiệu ứng thanh Menu khi cuộn trang (Scrolled Navbar)
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if(window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 4. Modals và Điều khiển âm lượng (Cập nhật Logic)
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-ctrl');

const setupModal = (btnId, modalId, closeId) => {
    const btn = document.getElementById(btnId);
    const modal = document.getElementById(modalId);
    const close = document.getElementById(closeId);
    
    if(!btn) return;

    btn.onclick = () => {
        modal.style.display = "block";
        // Khi mở bức thư, giảm nhạc nhỏ lại cho cảm động
        if (modalId === "letter-modal") {
            if (audio.paused) { audio.play(); musicBtn.innerText = "⏸ Tạm dừng"; }
            audio.volume = 0.3; // Volume nhỏ (0.3)
        }
    };
    
    const closeModal = () => {
        modal.style.display = "none";
        // Khi đóng bức thư, trả lại âm lượng bình thường
        if (modalId === "letter-modal") audio.volume = 1.0; // Volume đầy đủ (1.0)
    };
    
    close.onclick = closeModal;
    window.addEventListener('click', (e) => { if(e.target == modal) closeModal(); });
};
setupModal("open-story", "story-modal", "close-story");
setupModal("open-letter", "letter-modal", "close-letter");

// 5. Cánh hoa đào rơi (Giữ nguyên)
function createPetal() {
    const container = document.querySelector('.cherry-blossom-container');
    if(!container) return;
    const petal = document.createElement('div');
    petal.className = 'petal';
    const size = Math.random() * 10 + 10;
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.top = '-20px';
    petal.style.animationDuration = Math.random() * 3 + 4 + 's';
    container.appendChild(petal);
    setTimeout(() => petal.remove(), 7000);
}
setInterval(createPetal, 400);

// 6. Nhạc & Nút Khám Phá (Giữ nguyên)
musicBtn.onclick = () => {
    if (audio.paused) { audio.play(); musicBtn.innerText = "⏸ Tạm dừng"; }
    else { audio.pause(); musicBtn.innerText = "▶ Phát Nhạc"; }
};

const exploreBtn = document.querySelector('.btn-explore');
exploreBtn.onclick = () => {
    if(audio.paused) { audio.play(); musicBtn.innerText = "⏸ Tạm dừng"; }
    document.getElementById('characters').scrollIntoView({ behavior: 'smooth' });
};

// 7. Reveal hiệu ứng xuất hiện dần khi cuộn (Giữ nguyên)
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('active'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));