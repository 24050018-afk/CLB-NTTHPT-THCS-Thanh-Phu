/**
 * SCHOOL SPORTS PROJECT
 * Phong cách viết code: Tỉ mỉ, cấu trúc rõ ràng, dễ bảo trì.
 */

// 1. Kho dữ liệu nội dung
const sportsContent = {
    football: {
        title: "CLB BÓNG ĐÁ",
        desc: "Đội bóng của chúng mình là nơi quy tụ những cá nhân có kỹ thuật và tinh thần thép. Tham gia cùng chúng mình để cùng nhau chinh phục những giải đấu cấp trường và khu vực nhé!",
        schedule: "Buổi Chiều Mỗi Ngày(16h00)",
        location: "Sân bóng Tại Trường ",
        image: "https://scontent.fsgn16-1.fna.fbcdn.net/v/t39.30808-6/629372444_923372716715994_1143186741650700117_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=7b2446&_nc_ohc=_DTfePgpHN8Q7kNvwHEkdRa&_nc_oc=Adk7Vb9O8EJ9rEXBbBYB3pZSXRQiVcqIhbtGS04Ezc7ogQvKkQ8M6m8mlefSGnWjv5-YsCWHrvOeIeLP55xKMKnN&_nc_zt=23&_nc_ht=scontent.fsgn16-1.fna&_nc_gid=W_IFy2zH74cg769FigYLog&oh=00_AfsgXyd0hBBAEWpBcEzwHT3Sov9ZI9XPIzF-u_XGDhPSdA&oe=69A782EB"
    },
    volleyball: {
        title: "CLB BÓNG CHUYỀN",
        desc: "Đam mê những cú đập bóng uy lực? CLB Bóng chuyền trường mình là nơi lý tưởng để rèn luyện chiều cao, sức bật và đặc biệt là tinh thần đồng đội tuyệt vời.",
        schedule: "Buổi Chiều Mỗi Ngày(16h00)",
        location: "Sân Bóng Chuyền Ngoài trời",
        image: "https://scontent.fsgn16-1.fna.fbcdn.net/v/t39.30808-6/613597519_902349725484960_8953275873716535678_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=7b2446&_nc_ohc=_mfj5QZCdCsQ7kNvwHsaEze&_nc_oc=AdneP1v0o_LcMMjP1RPEBej3Xdxm9bCh5D9n_p2Z_eEehlShYezSO0zJVyvW-6VQ_34KPgvHbd0z0c8ubWIJ-Sdx&_nc_zt=23&_nc_ht=scontent.fsgn16-1.fna&_nc_gid=KXworGVuGz9tdOftGbP9Iw&oh=00_Afv3KhKL4cp2y56zVInqykH1sQGXNlZrgHhfBdIkg84eiQ&oe=69A775E5"
    }
};

// 2. Xử lý DOM
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('infoModal');
    const closeBtn = document.querySelector('.close-btn');
    const actionButtons = document.querySelectorAll('.btn');

    // Mở modal khi bấm nút
    actionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const sportType = button.getAttribute('data-type');
            updateModal(sportType);
            modal.style.display = 'flex';
        });
    });

    // Cập nhật nội dung Modal linh hoạt
    function updateModal(type) {
        const data = sportsContent[type];
        document.getElementById('modalTitle').innerText = data.title;
        document.getElementById('modalDesc').innerText = data.desc;
        document.getElementById('modalSchedule').innerText = data.schedule;
        document.getElementById('modalLocation').innerText = data.location;
        document.getElementById('detailImg').src = data.image;
        
        // Thay đổi màu tag tùy bộ môn
        const tag = document.getElementById('modalTag');
        tag.style.color = (type === 'football') ? '#2ecc71' : '#f39c12';
    }

    // Đóng modal khi bấm X
    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };

    // Đóng modal khi bấm ra ngoài vùng xám
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
});