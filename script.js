// Dữ liệu các chòm sao và cung hoàng đạo
const constellations = {
    // Cung hoàng đạo
    aries: {
        name: "Bạch Dương",
        nameEn: "Aries",
        symbol: "♈",
        season: "spring",
        dates: { start: { month: 3, day: 21 }, end: { month: 4, day: 19 } },
        description: "Chòm sao đầu tiên trong hoàng đạo, biểu tượng cho sự năng động và dũng cảm.",
        traits: "Năng động, dũng cảm, nhiệt huyết, độc lập",
        element: "Hỏa",
        rulingPlanet: "Sao Hỏa",
        stars: [
            { name: "Hamal", x: 150, y: 200, brightness: 8 },
            { name: "Sheratan", x: 180, y: 220, brightness: 6 },
            { name: "Mesarthim", x: 200, y: 180, brightness: 5 }
        ]
    },
    taurus: {
        name: "Kim Ngưu",
        nameEn: "Taurus",
        symbol: "♉",
        season: "spring",
        dates: { start: { month: 4, day: 20 }, end: { month: 5, day: 20 } },
        description: "Chòm sao mạnh mẽ và kiên định, được đại diện bởi chú bò tót.",
        traits: "Kiên nhẫn, đáng tin cậy, thực tế, bền bỉ",
        element: "Thổ",
        rulingPlanet: "Sao Kim",
        stars: [
            { name: "Aldebaran", x: 250, y: 250, brightness: 9 },
            { name: "Elnath", x: 300, y: 200, brightness: 7 },
            { name: "Alcyone", x: 280, y: 230, brightness: 6 }
        ]
    },
    gemini: {
        name: "Song Tử",
        nameEn: "Gemini",
        symbol: "♊",
        season: "spring",
        dates: { start: { month: 5, day: 21 }, end: { month: 6, day: 20 } },
        description: "Chòm sao của cặp song sinh, biểu tượng cho sự thông minh và linh hoạt.",
        traits: "Thông minh, linh hoạt, tò mò, giao tiếp giỏi",
        element: "Khí",
        rulingPlanet: "Sao Thủy",
        stars: [
            { name: "Castor", x: 350, y: 180, brightness: 8 },
            { name: "Pollux", x: 380, y: 200, brightness: 8 },
            { name: "Alhena", x: 400, y: 250, brightness: 6 }
        ]
    },
    cancer: {
        name: "Cự Giải",
        nameEn: "Cancer",
        symbol: "♋",
        season: "summer",
        dates: { start: { month: 6, day: 21 }, end: { month: 7, day: 22 } },
        description: "Chòm sao của con cua, biểu tượng cho sự bảo vệ và tình cảm gia đình.",
        traits: "Nhạy cảm, quan tâm, bảo vệ, trung thành",
        element: "Thủy",
        rulingPlanet: "Mặt Trăng",
        stars: [
            { name: "Acubens", x: 450, y: 280, brightness: 5 },
            { name: "Al Tarf", x: 480, y: 300, brightness: 4 },
            { name: "Asellus Australis", x: 470, y: 260, brightness: 5 }
        ]
    },
    leo: {
        name: "Sư Tử",
        nameEn: "Leo",
        symbol: "♌",
        season: "summer",
        dates: { start: { month: 7, day: 23 }, end: { month: 8, day: 22 } },
        description: "Chòm sao ouy quyền của sư tử, biểu tượng cho sự dũng cảm và lãnh đạo.",
        traits: "Tự tin, dũng cảm, hào phóng, lãnh đạo",
        element: "Hỏa",
        rulingPlanet: "Mặt Trời",
        stars: [
            { name: "Regulus", x: 520, y: 220, brightness: 9 },
            { name: "Algieba", x: 500, y: 200, brightness: 7 },
            { name: "Denebola", x: 580, y: 240, brightness: 7 }
        ]
    },
    virgo: {
        name: "Xử Nữ",
        nameEn: "Virgo",
        symbol: "♍",
        season: "summer",
        dates: { start: { month: 8, day: 23 }, end: { month: 9, day: 22 } },
        description: "Chòm sao của người phụ nữ, biểu tượng cho sự hoàn hảo và chi tiết.",
        traits: "Tỉ mỉ, hoàn hảo, thực tế, phân tích",
        element: "Thổ",
        rulingPlanet: "Sao Thủy",
        stars: [
            { name: "Spica", x: 620, y: 350, brightness: 9 },
            { name: "Zavijava", x: 580, y: 330, brightness: 6 },
            { name: "Porrima", x: 600, y: 320, brightness: 6 }
        ]
    },
    libra: {
        name: "Thiên Bình",
        nameEn: "Libra",
        symbol: "♎",
        season: "autumn",
        dates: { start: { month: 9, day: 23 }, end: { month: 10, day: 22 } },
        description: "Chòm sao của cân công lý, biểu tượng cho sự cân bằng và hòa hợp.",
        traits: "Cân bằng, công bằng, hòa hợp, thẩm mỹ",
        element: "Khí",
        rulingPlanet: "Sao Kim",
        stars: [
            { name: "Zubenelgenubi", x: 150, y: 400, brightness: 6 },
            { name: "Zubeneschamali", x: 180, y: 380, brightness: 6 },
            { name: "Zubenelakrab", x: 200, y: 420, brightness: 4 }
        ]
    },
    scorpio: {
        name: "Hổ Cáp",
        nameEn: "Scorpio",
        symbol: "♏",
        season: "autumn",
        dates: { start: { month: 10, day: 23 }, end: { month: 11, day: 21 } },
        description: "Chòm sao bí ẩn và mạnh mẽ của con bọ cạp.",
        traits: "Bí ẩn, quyết đoán, đam mê, trực giác",
        element: "Thủy",
        rulingPlanet: "Sao Hỏa / Sao Diêm Vương",
        stars: [
            { name: "Antares", x: 250, y: 450, brightness: 9 },
            { name: "Shaula", x: 320, y: 480, brightness: 7 },
            { name: "Sargas", x: 300, y: 460, brightness: 6 }
        ]
    },
    sagittarius: {
        name: "Nhân Mã",
        nameEn: "Sagittarius",
        symbol: "♐",
        season: "autumn",
        dates: { start: { month: 11, day: 22 }, end: { month: 12, day: 21 } },
        description: "Chòm sao của cung thủ, biểu tượng cho sự tự do và phiêu lưu.",
        traits: "Tự do, phiêu lưu, lạc quan, triết học",
        element: "Hỏa",
        rulingPlanet: "Sao Mộc",
        stars: [
            { name: "Kaus Australis", x: 380, y: 500, brightness: 8 },
            { name: "Nunki", x: 420, y: 480, brightness: 7 },
            { name: "Ascella", x: 400, y: 520, brightness: 6 }
        ]
    },
    capricorn: {
        name: "Ma Kết",
        nameEn: "Capricorn",
        symbol: "♑",
        season: "winter",
        dates: { start: { month: 12, day: 22 }, end: { month: 1, day: 19 } },
        description: "Chòm sao của con dê biển, biểu tượng cho sự kiên trì và thành công.",
        traits: "Kiên trì, có trách nhiệm, thực tế, tham vọng",
        element: "Thổ",
        rulingPlanet: "Sao Thổ",
        stars: [
            { name: "Deneb Algedi", x: 480, y: 450, brightness: 6 },
            { name: "Dabih", x: 460, y: 470, brightness: 5 },
            { name: "Nashira", x: 500, y: 430, brightness: 5 }
        ]
    },
    aquarius: {
        name: "Bảo Bình",
        nameEn: "Aquarius",
        symbol: "♒",
        season: "winter",
        dates: { start: { month: 1, day: 20 }, end: { month: 2, day: 18 } },
        description: "Chòm sao của người mang nước, biểu tượng cho sự độc lập và sáng tạo.",
        traits: "Độc lập, sáng tạo, nhân đạo, tiến bộ",
        element: "Khí",
        rulingPlanet: "Sao Thiên Vương",
        stars: [
            { name: "Sadalsuud", x: 550, y: 380, brightness: 7 },
            { name: "Sadalmelik", x: 520, y: 360, brightness: 6 },
            { name: "Skat", x: 580, y: 400, brightness: 5 }
        ]
    },
    pisces: {
        name: "Song Ngư",
        nameEn: "Pisces",
        symbol: "♓",
        season: "winter",
        dates: { start: { month: 2, day: 19 }, end: { month: 3, day: 20 } },
        description: "Chòm sao của hai con cá, biểu tượng cho sự nhạy cảm và trực giác.",
        traits: "Nhạy cảm, trực giác, từ bi, sáng tạo",
        element: "Thủy",
        rulingPlanet: "Sao Hải Vương",
        stars: [
            { name: "Alrescha", x: 120, y: 350, brightness: 5 },
            { name: "Fum al Samakah", x: 100, y: 380, brightness: 4 },
            { name: "Delta Piscium", x: 80, y: 360, brightness: 4 }
        ]
    }
};

// Các chòm sao khác (không phải cung hoàng đạo)
const otherConstellations = {
    ursa_major: {
        name: "Đại Hùng",
        nameEn: "Ursa Major",
        season: "spring",
        description: "Chòm sao của gấu lớn, nổi tiếng với Bắc Đẩu Thất Tinh.",
        stars: [
            { name: "Dubhe", x: 200, y: 100, brightness: 8 },
            { name: "Merak", x: 250, y: 120, brightness: 7 },
            { name: "Phecda", x: 300, y: 140, brightness: 7 },
            { name: "Megrez", x: 350, y: 130, brightness: 6 },
            { name: "Alioth", x: 400, y: 120, brightness: 8 },
            { name: "Mizar", x: 450, y: 110, brightness: 7 },
            { name: "Alkaid", x: 500, y: 100, brightness: 8 }
        ]
    },
    cassiopeia: {
        name: "Tiên Hậu",
        nameEn: "Cassiopeia",
        season: "autumn",
        description: "Chòm sao hình chữ W, dễ nhận biết trên bầu trời đêm.",
        stars: [
            { name: "Schedar", x: 600, y: 80, brightness: 7 },
            { name: "Caph", x: 580, y: 100, brightness: 6 },
            { name: "Gamma Cas", x: 620, y: 120, brightness: 6 },
            { name: "Ruchbah", x: 640, y: 140, brightness: 5 },
            { name: "Segin", x: 660, y: 160, brightness: 4 }
        ]
    },
    orion: {
        name: "Thợ Săn",
        nameEn: "Orion",
        season: "winter",
        description: "Một trong những chòm sao dễ nhận biết nhất, với ba sao thắt lưng nổi tiếng.",
        stars: [
            { name: "Betelgeuse", x: 300, y: 200, brightness: 9 },
            { name: "Rigel", x: 400, y: 350, brightness: 9 },
            { name: "Bellatrix", x: 250, y: 220, brightness: 7 },
            { name: "Mintaka", x: 320, y: 280, brightness: 7 },
            { name: "Alnilam", x: 350, y: 290, brightness: 8 },
            { name: "Alnitak", x: 380, y: 300, brightness: 7 }
        ]
    }
};

// Class chính của ứng dụng
class StarMapApp {
    constructor() {
        this.canvas = document.getElementById('starMapCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentConstellation = null;
        this.userBirthDate = null;
        this.userZodiac = null;
        
        this.init();
    }

    init() {
        // Thiết lập canvas
        this.setupCanvas();
        
        // Khởi tạo event listeners
        this.setupEventListeners();
        
        // Hiển thị danh sách chòm sao
        this.displayConstellationGrid();
        
        // Vẽ bản đồ sao mặc định
        this.drawDefaultStarMap();
    }

    setupCanvas() {
        // Đảm bảo canvas có kích thước phù hợp
        const container = this.canvas.parentElement;
        this.canvas.width = container.offsetWidth - 40;
        this.canvas.height = 400;
        
        // Thiết lập style
        this.canvas.style.cursor = 'crosshair';
    }

    setupEventListeners() {
        // Tìm kiếm chòm sao
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.searchConstellation();
        });

        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchConstellation();
            }
        });

        // Tạo bản đồ sao theo ngày sinh
        document.getElementById('generateMapBtn').addEventListener('click', () => {
            this.generatePersonalStarMap();
        });

        // Lọc theo mùa
        document.getElementById('seasonSelect').addEventListener('change', (e) => {
            this.filterBySeason(e.target.value);
        });

        // Click trên canvas
        this.canvas.addEventListener('click', (e) => {
            this.handleCanvasClick(e);
        });

        // Responsive canvas
        window.addEventListener('resize', () => {
            this.setupCanvas();
            this.redrawCurrentMap();
        });
    }

    searchConstellation() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
        if (!searchTerm) return;

        // Tìm trong cung hoàng đạo
        let found = Object.values(constellations).find(constellation => 
            constellation.name.toLowerCase().includes(searchTerm) ||
            constellation.nameEn.toLowerCase().includes(searchTerm)
        );

        // Tìm trong các chòm sao khác
        if (!found) {
            found = Object.values(otherConstellations).find(constellation => 
                constellation.name.toLowerCase().includes(searchTerm) ||
                constellation.nameEn.toLowerCase().includes(searchTerm)
            );
        }

        if (found) {
            this.showConstellationDetails(found);
            this.drawConstellation(found);
            this.showMessage(`Đã tìm thấy chòm sao: ${found.name}`, 'success');
        } else {
            this.showMessage('Không tìm thấy chòm sao phù hợp', 'error');
        }
    }

    generatePersonalStarMap() {
        const birthDate = document.getElementById('birthDate').value;
        if (!birthDate) {
            this.showMessage('Vui lòng nhập ngày sinh của bạn', 'error');
            return;
        }

        this.userBirthDate = new Date(birthDate);
        this.userZodiac = this.getZodiacSign(this.userBirthDate);
        
        if (this.userZodiac) {
            this.showZodiacInfo(this.userZodiac);
            this.drawPersonalStarMap();
            this.showMessage(`Bản đồ sao của bạn đã được tạo! Cung hoàng đạo: ${this.userZodiac.name}`, 'success');
        }
    }

    getZodiacSign(date) {
        const month = date.getMonth() + 1;
        const day = date.getDate();

        for (const [key, constellation] of Object.entries(constellations)) {
            const start = constellation.dates.start;
            const end = constellation.dates.end;
            
            // Xử lý trường hợp cuối năm/đầu năm (Ma Kết)
            if (start.month > end.month) {
                if ((month === start.month && day >= start.day) || 
                    (month === end.month && day <= end.day)) {
                    return constellation;
                }
            } else {
                if ((month === start.month && day >= start.day) || 
                    (month === end.month && day <= end.day) ||
                    (month > start.month && month < end.month)) {
                    return constellation;
                }
            }
        }
        return null;
    }

    filterBySeason(season) {
        const filteredConstellations = season === 'all' ? 
            Object.values(constellations) : 
            Object.values(constellations).filter(c => c.season === season);

        this.displayFilteredConstellations(filteredConstellations);
    }

    displayFilteredConstellations(constellationList) {
        const grid = document.getElementById('constellationGrid');
        grid.innerHTML = '';

        constellationList.forEach(constellation => {
            const card = this.createConstellationCard(constellation);
            grid.appendChild(card);
        });
    }

    displayConstellationGrid() {
        const grid = document.getElementById('constellationGrid');
        grid.innerHTML = '';

        // Hiển thị cung hoàng đạo
        Object.values(constellations).forEach(constellation => {
            const card = this.createConstellationCard(constellation);
            grid.appendChild(card);
        });

        // Hiển thị các chòm sao khác
        Object.values(otherConstellations).forEach(constellation => {
            const card = this.createConstellationCard(constellation);
            grid.appendChild(card);
        });
    }

    createConstellationCard(constellation) {
        const card = document.createElement('div');
        card.className = 'constellation-card';
        
        card.innerHTML = `
            <h4>${constellation.symbol || '⭐'} ${constellation.name}</h4>
            <p><strong>${constellation.nameEn}</strong></p>
            <p>${constellation.description}</p>
            ${constellation.element ? `<p><strong>Nguyên tố:</strong> ${constellation.element}</p>` : ''}
        `;

        card.addEventListener('click', () => {
            this.showConstellationDetails(constellation);
            this.drawConstellation(constellation);
        });

        return card;
    }

    showConstellationDetails(constellation) {
        const infoDiv = document.getElementById('constellationInfo');
        
        let detailsHTML = `
            <h4>${constellation.symbol || '⭐'} ${constellation.name} (${constellation.nameEn})</h4>
            <p><strong>Mô tả:</strong> ${constellation.description}</p>
        `;

        if (constellation.traits) {
            detailsHTML += `<p><strong>Đặc điểm:</strong> ${constellation.traits}</p>`;
        }

        if (constellation.element) {
            detailsHTML += `<p><strong>Nguyên tố:</strong> ${constellation.element}</p>`;
        }

        if (constellation.rulingPlanet) {
            detailsHTML += `<p><strong>Hành tinh cai trị:</strong> ${constellation.rulingPlanet}</p>`;
        }

        if (constellation.dates) {
            detailsHTML += `<p><strong>Thời gian:</strong> ${constellation.dates.start.day}/${constellation.dates.start.month} - ${constellation.dates.end.day}/${constellation.dates.end.month}</p>`;
        }

        detailsHTML += `<p><strong>Số lượng sao chính:</strong> ${constellation.stars.length}</p>`;

        infoDiv.innerHTML = detailsHTML;
        this.currentConstellation = constellation;
    }

    showZodiacInfo(zodiac) {
        const zodiacDiv = document.getElementById('zodiacInfo');
        
        const zodiacHTML = `
            <div class="zodiac-card">
                <h4>${zodiac.symbol} ${zodiac.name} (${zodiac.nameEn})</h4>
                <p><strong>Nguyên tố:</strong> ${zodiac.element}</p>
                <p><strong>Hành tinh cai trị:</strong> ${zodiac.rulingPlanet}</p>
                <p><strong>Đặc điểm tính cách:</strong> ${zodiac.traits}</p>
                <p><strong>Thời gian:</strong> ${zodiac.dates.start.day}/${zodiac.dates.start.month} - ${zodiac.dates.end.day}/${zodiac.dates.end.month}</p>
                <p><strong>Mô tả:</strong> ${zodiac.description}</p>
            </div>
        `;

        zodiacDiv.innerHTML = zodiacHTML;
    }

    drawDefaultStarMap() {
        this.clearCanvas();
        this.drawBackground();
        
        // Vẽ một số chòm sao nổi bật
        const prominentConstellations = [
            constellations.leo,
            constellations.scorpio,
            otherConstellations.ursa_major
        ];

        prominentConstellations.forEach(constellation => {
            this.drawConstellationStars(constellation, 0.7);
        });

        this.drawMapInfo("Bản đồ sao tổng quan - Chọn ngày sinh để xem bản đồ cá nhân");
    }

    drawPersonalStarMap() {
        this.clearCanvas();
        this.drawBackground();

        if (this.userZodiac) {
            // Vẽ cung hoàng đạo của người dùng nổi bật
            this.drawConstellationStars(this.userZodiac, 1.0);
            
            // Vẽ các cung hoàng đạo khác với độ mờ
            Object.values(constellations).forEach(constellation => {
                if (constellation !== this.userZodiac) {
                    this.drawConstellationStars(constellation, 0.3);
                }
            });

            this.drawMapInfo(`Bản đồ sao cá nhân - Cung ${this.userZodiac.name} được tô sáng`);
        }
    }

    drawConstellation(constellation) {
        this.clearCanvas();
        this.drawBackground();
        this.drawConstellationStars(constellation, 1.0);
        this.drawConstellationLines(constellation);
        this.drawMapInfo(`Chòm sao ${constellation.name} (${constellation.nameEn})`);
    }

    drawConstellationStars(constellation, opacity = 1.0) {
        if (!constellation.stars) return;

        constellation.stars.forEach(star => {
            this.drawStar(star.x, star.y, star.brightness, opacity);
            
            // Vẽ tên sao cho các sao sáng
            if (star.brightness >= 7) {
                this.drawStarLabel(star.x, star.y, star.name, opacity);
            }
        });
    }

    drawConstellationLines(constellation) {
        if (!constellation.stars || constellation.stars.length < 2) return;

        this.ctx.strokeStyle = `rgba(255, 215, 0, 0.6)`;
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();

        // Kết nối các sao theo thứ tự
        for (let i = 0; i < constellation.stars.length - 1; i++) {
            const star1 = constellation.stars[i];
            const star2 = constellation.stars[i + 1];
            
            if (i === 0) {
                this.ctx.moveTo(star1.x, star1.y);
            }
            this.ctx.lineTo(star2.x, star2.y);
        }

        this.ctx.stroke();
    }

    drawStar(x, y, brightness, opacity = 1.0) {
        const radius = Math.max(2, brightness * 0.8);
        const alpha = opacity;

        // Vẽ halo
        const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, radius * 3);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.8})`);
        gradient.addColorStop(0.5, `rgba(255, 215, 0, ${alpha * 0.4})`);
        gradient.addColorStop(1, `rgba(255, 215, 0, 0)`);

        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius * 3, 0, Math.PI * 2);
        this.ctx.fill();

        // Vẽ sao chính
        this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();

        // Vẽ tia sáng cho sao sáng
        if (brightness >= 8) {
            this.drawStarRays(x, y, radius, alpha);
        }
    }

    drawStarRays(x, y, radius, alpha) {
        this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
        this.ctx.lineWidth = 1;

        const rayLength = radius * 4;
        const numRays = 4;

        for (let i = 0; i < numRays; i++) {
            const angle = (i * Math.PI * 2) / numRays;
            const startX = x + Math.cos(angle) * radius;
            const startY = y + Math.sin(angle) * radius;
            const endX = x + Math.cos(angle) * rayLength;
            const endY = y + Math.sin(angle) * rayLength;

            this.ctx.beginPath();
            this.ctx.moveTo(startX, startY);
            this.ctx.lineTo(endX, endY);
            this.ctx.stroke();
        }
    }

    drawStarLabel(x, y, name, opacity = 1.0) {
        this.ctx.fillStyle = `rgba(255, 215, 0, ${opacity * 0.8})`;
        this.ctx.font = '10px Orbitron';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(name, x, y - 15);
    }

    drawBackground() {
        // Vẽ nền gradient
        const gradient = this.ctx.createRadialGradient(
            this.canvas.width / 2, this.canvas.height / 2, 0,
            this.canvas.width / 2, this.canvas.height / 2, this.canvas.width / 2
        );
        gradient.addColorStop(0, '#1a1a3a');
        gradient.addColorStop(1, '#0c0c2e');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Vẽ các sao nền ngẫu nhiên
        this.drawBackgroundStars();
    }

    drawBackgroundStars() {
        const numStars = 50;
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';

        for (let i = 0; i < numStars; i++) {
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const radius = Math.random() * 1.5 + 0.5;

            this.ctx.beginPath();
            this.ctx.arc(x, y, radius, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    drawMapInfo(text) {
        document.getElementById('mapDescription').textContent = text;
    }

    handleCanvasClick(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        // Kiểm tra xem có click vào sao nào không
        if (this.currentConstellation && this.currentConstellation.stars) {
            const clickedStar = this.currentConstellation.stars.find(star => {
                const distance = Math.sqrt((x - star.x) ** 2 + (y - star.y) ** 2);
                return distance <= star.brightness;
            });

            if (clickedStar) {
                this.showStarDetails(clickedStar);
            }
        }
    }

    showStarDetails(star) {
        const message = `Sao ${star.name} - Độ sáng: ${star.brightness}/10`;
        this.showMessage(message, 'success');
    }

    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    redrawCurrentMap() {
        if (this.userZodiac) {
            this.drawPersonalStarMap();
        } else if (this.currentConstellation) {
            this.drawConstellation(this.currentConstellation);
        } else {
            this.drawDefaultStarMap();
        }
    }

    showMessage(text, type = 'success') {
        // Tạo thông báo tạm thời
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = text;

        const container = document.querySelector('.container');
        container.insertBefore(messageDiv, container.firstChild);

        // Tự động xóa sau 3 giây
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Khởi tạo ứng dụng khi DOM đã sẵn sàng
document.addEventListener('DOMContentLoaded', () => {
    new StarMapApp();
});
