// Dữ liệu các chòm sao và cung hoàng đạo với thông tin chi tiết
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
        mythology: {
            origin: "Hy Lạp cổ đại",
            story: "Chú cừu vàng trong thần thoại Jason và những người Argonauts. Cừu vàng này đã cứu Phrixus và Helle khỏi mẹ kế độc ác.",
            culturalSignificance: "Trong chiêm tinh học, Bạch Dương đại diện cho sự khởi đầu mới, năng lượng tiên phong và tinh thần lãnh đạo."
        },
        astronomy: {
            area: 441.4, // square degrees
            brightestStar: "Hamal (α Arietis)",
            distance: "66 light years",
            visibility: {
                bestMonths: [10, 11, 12, 1, 2],
                hemisphere: "Northern",
                latitude: { min: -60, max: 90 }
            }
        },
        stars: [
            { 
                name: "Hamal", 
                designation: "α Arietis",
                x: 150, y: 200, brightness: 8,
                magnitude: 2.0,
                spectralClass: "K2 III",
                distance: 66,
                temperature: 4480,
                color: "#ffaa66"
            },
            { 
                name: "Sheratan", 
                designation: "β Arietis",
                x: 180, y: 220, brightness: 6,
                magnitude: 2.64,
                spectralClass: "A5 V",
                distance: 60,
                temperature: 8000,
                color: "#ffffff"
            },
            { 
                name: "Mesarthim", 
                designation: "γ Arietis",
                x: 200, y: 180, brightness: 5,
                magnitude: 4.58,
                spectralClass: "A1p Si",
                distance: 164,
                temperature: 10000,
                color: "#aabbff"
            }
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
        mythology: {
            origin: "Hy Lạp và Babylon cổ đại",
            story: "Zeus biến thành bò đực trắng để dụ dỗ công chúa Europa. Chòm sao cũng liên quan đến câu chuyện về Minotaur.",
            culturalSignificance: "Biểu tượng của sức mạnh, sự kiên nhẫn và khả năng chịu đựng. Chứa cụm sao Pleiades nổi tiếng."
        },
        astronomy: {
            area: 797.2,
            brightestStar: "Aldebaran (α Tauri)",
            distance: "65 light years",
            visibility: {
                bestMonths: [11, 12, 1, 2, 3],
                hemisphere: "Both",
                latitude: { min: -90, max: 90 }
            },
            deepSkyObjects: ["Pleiades (M45)", "Hyades Cluster", "Crab Nebula (M1)"]
        },
        stars: [
            { 
                name: "Aldebaran", 
                designation: "α Tauri",
                x: 250, y: 250, brightness: 9,
                magnitude: 0.85,
                spectralClass: "K5 III",
                distance: 65,
                temperature: 3910,
                color: "#ff9966",
                note: "Mắt của con bò, sao khổng lồ đỏ"
            },
            { 
                name: "Elnath", 
                designation: "β Tauri",
                x: 300, y: 200, brightness: 7,
                magnitude: 1.68,
                spectralClass: "B7 III",
                distance: 131,
                temperature: 13824,
                color: "#aabbff"
            },
            { 
                name: "Alcyone", 
                designation: "η Tauri",
                x: 280, y: 230, brightness: 6,
                magnitude: 2.87,
                spectralClass: "B7 IIIe",
                distance: 370,
                temperature: 12300,
                color: "#aabbff",
                note: "Sao sáng nhất trong cụm Pleiades"
            }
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

// Moon Phase Calculator
class MoonPhaseCalculator {
    static getCurrentPhase() {
        const now = new Date();
        const newMoonRef = new Date('2025-01-13T22:27:00Z'); // Reference new moon
        const daysDiff = (now - newMoonRef) / (1000 * 60 * 60 * 24);
        const phase = (daysDiff % 29.53058867) / 29.53058867; // Synodic month
        
        return {
            phase: phase,
            name: this.getPhaseName(phase),
            illumination: this.getIllumination(phase),
            emoji: this.getPhaseEmoji(phase),
            angle: phase * 360,
            nextNewMoon: this.getNextNewMoon(now),
            nextFullMoon: this.getNextFullMoon(now)
        };
    }
    
    static getPhaseName(phase) {
        if (phase < 0.0625 || phase >= 0.9375) return "Trăng Mới";
        if (phase < 0.1875) return "Trăng Khuyết Đầu";
        if (phase < 0.3125) return "Trăng Tư Đầu";
        if (phase < 0.4375) return "Trăng Tàn";
        if (phase < 0.5625) return "Trăng Tròn";
        if (phase < 0.6875) return "Trăng Tàn Cuối";
        if (phase < 0.8125) return "Trăng Tư Cuối";
        return "Trăng Khuyết Cuối";
    }
    
    static getPhaseEmoji(phase) {
        if (phase < 0.0625 || phase >= 0.9375) return "🌑";
        if (phase < 0.1875) return "🌒";
        if (phase < 0.3125) return "🌓";
        if (phase < 0.4375) return "🌔";
        if (phase < 0.5625) return "🌕";
        if (phase < 0.6875) return "🌖";
        if (phase < 0.8125) return "🌗";
        return "🌘";
    }
    
    static getIllumination(phase) {
        return Math.round((1 - Math.abs(2 * phase - 1)) * 100);
    }
    
    static getNextNewMoon(currentDate) {
        const ref = new Date('2025-01-13T22:27:00Z');
        const daysDiff = (currentDate - ref) / (1000 * 60 * 60 * 24);
        const cyclesComplete = Math.floor(daysDiff / 29.53058867);
        const nextNewMoon = new Date(ref.getTime() + (cyclesComplete + 1) * 29.53058867 * 24 * 60 * 60 * 1000);
        return nextNewMoon;
    }
    
    static getNextFullMoon(currentDate) {
        const nextNew = this.getNextNewMoon(currentDate);
        const nextFull = new Date(nextNew.getTime() + 14.765 * 24 * 60 * 60 * 1000);
        return nextFull;
    }
}

// Spatial Audio System
class StarMapAudio {
    constructor() {
        this.audioContext = null;
        this.sounds = {};
        this.isEnabled = false;
        this.backgroundMusic = null;
        this.init();
    }

    async init() {
        try {
            // Tạo AudioContext sau user interaction để tránh autoplay policy
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.setupAudioNodes();
            this.createSounds();
        } catch (error) {
            console.log('Web Audio API not supported:', error);
        }
    }

    setupAudioNodes() {
        // Master volume control
        this.masterGain = this.audioContext.createGain();
        this.masterGain.gain.value = 0.3;
        this.masterGain.connect(this.audioContext.destination);

        // Reverb for spatial effect
        this.convolver = this.audioContext.createConvolver();
        this.convolver.connect(this.masterGain);
        
        // Create impulse response for reverb
        this.createReverbImpulse();
    }

    createReverbImpulse() {
        const length = this.audioContext.sampleRate * 2; // 2 seconds
        const impulse = this.audioContext.createBuffer(2, length, this.audioContext.sampleRate);
        
        for (let channel = 0; channel < 2; channel++) {
            const channelData = impulse.getChannelData(channel);
            for (let i = 0; i < length; i++) {
                channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
            }
        }
        
        this.convolver.buffer = impulse;
    }

    createSounds() {
        // Star click sound
        this.sounds.starClick = this.createStarClickSound();
        
        // Constellation reveal sound
        this.sounds.constellationReveal = this.createConstellationSound();
        
        // UI interaction sounds
        this.sounds.uiClick = this.createUIClickSound();
        this.sounds.uiHover = this.createUIHoverSound();
    }

    createStarClickSound() {
        return {
            play: (frequency = 800, duration = 0.3) => {
                if (!this.isEnabled || !this.audioContext) return;

                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                const filter = this.audioContext.createBiquadFilter();

                // Configure oscillator
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.3, this.audioContext.currentTime + duration);

                // Configure filter for warmth
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(2000, this.audioContext.currentTime);

                // Configure gain envelope
                gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                gainNode.gain.rapidRampToValueAtTime(0.2, this.audioContext.currentTime + 0.01);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

                // Connect nodes
                oscillator.connect(filter);
                filter.connect(gainNode);
                gainNode.connect(this.convolver);
                gainNode.connect(this.masterGain);

                // Start and stop
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + duration);
            }
        };
    }

    createConstellationSound() {
        return {
            play: (constellation) => {
                if (!this.isEnabled || !this.audioContext) return;

                // Play a chord based on constellation characteristics
                const baseFreq = this.getConstellationFrequency(constellation);
                const chord = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2]; // Major chord

                chord.forEach((freq, index) => {
                    setTimeout(() => {
                        this.sounds.starClick.play(freq, 0.8);
                    }, index * 100);
                });
            }
        };
    }

    createUIClickSound() {
        return {
            play: () => {
                if (!this.isEnabled || !this.audioContext) return;

                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(1200, this.audioContext.currentTime);

                gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                gainNode.gain.rapidRampToValueAtTime(0.1, this.audioContext.currentTime + 0.01);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.1);

                oscillator.connect(gainNode);
                gainNode.connect(this.masterGain);

                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.1);
            }
        };
    }

    createUIHoverSound() {
        return {
            play: () => {
                if (!this.isEnabled || !this.audioContext) return;

                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime);

                gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                gainNode.gain.rapidRampToValueAtTime(0.05, this.audioContext.currentTime + 0.01);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.15);

                oscillator.connect(gainNode);
                gainNode.connect(this.masterGain);

                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.15);
            }
        };
    }

    getConstellationFrequency(constellation) {
        // Map constellation properties to musical frequencies
        const frequencies = {
            aries: 261.63,     // C4
            taurus: 293.66,    // D4
            gemini: 329.63,    // E4
            cancer: 349.23,    // F4
            leo: 392.00,       // G4
            virgo: 440.00,     // A4
            libra: 493.88,     // B4
            scorpio: 523.25,   // C5
            sagittarius: 587.33, // D5
            capricorn: 659.25, // E5
            aquarius: 698.46,  // F5
            pisces: 783.99     // G5
        };

        return frequencies[constellation?.nameEn?.toLowerCase()] || 440;
    }

    playAmbientSound() {
        if (!this.isEnabled || !this.audioContext) return;

        // Create subtle ambient cosmic sound
        const duration = 30; // 30 seconds loop
        
        const oscillator1 = this.audioContext.createOscillator();
        const oscillator2 = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        oscillator1.type = 'sine';
        oscillator1.frequency.setValueAtTime(60, this.audioContext.currentTime);
        
        oscillator2.type = 'triangle';
        oscillator2.frequency.setValueAtTime(90, this.audioContext.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, this.audioContext.currentTime);

        gainNode.gain.setValueAtTime(0.02, this.audioContext.currentTime);

        oscillator1.connect(filter);
        oscillator2.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.masterGain);

        oscillator1.start(this.audioContext.currentTime);
        oscillator2.start(this.audioContext.currentTime);
        
        oscillator1.stop(this.audioContext.currentTime + duration);
        oscillator2.stop(this.audioContext.currentTime + duration);

        // Loop ambient sound
        setTimeout(() => {
            if (this.isEnabled) {
                this.playAmbientSound();
            }
        }, duration * 1000);
    }

    enable() {
        this.isEnabled = true;
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
        this.playAmbientSound();
    }

    disable() {
        this.isEnabled = false;
        if (this.audioContext && this.audioContext.state === 'running') {
            this.audioContext.suspend();
        }
    }

    setVolume(volume) {
        if (this.masterGain) {
            this.masterGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
        }
    }
}

// Enhanced Mobile Touch Handler
class MobileTouchHandler {
    constructor(canvas, app) {
        this.canvas = canvas;
        this.app = app;
        this.touchStartPos = null;
        this.lastTouchDistance = null;
        this.lastTouchTime = 0;
        this.tapCount = 0;
        this.zoomLevel = 1;
        this.panOffset = { x: 0, y: 0 };
        this.maxZoom = 3;
        this.minZoom = 0.5;
        
        this.setupTouchEvents();
    }

    setupTouchEvents() {
        // Prevent default touch behaviors
        this.canvas.style.touchAction = 'none';
        
        this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
        this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
        this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: false });
        
        // Add wheel event for desktop scroll zoom
        this.canvas.addEventListener('wheel', this.handleWheel.bind(this), { passive: false });
    }

    handleTouchStart(event) {
        event.preventDefault();
        
        const now = Date.now();
        const touches = event.touches;
        
        if (touches.length === 1) {
            const touch = touches[0];
            this.touchStartPos = {
                x: touch.clientX,
                y: touch.clientY,
                time: now
            };
            
            // Double tap detection
            if (now - this.lastTouchTime < 300) {
                this.tapCount++;
            } else {
                this.tapCount = 1;
            }
            this.lastTouchTime = now;
            
        } else if (touches.length === 2) {
            // Initialize pinch gesture
            this.lastTouchDistance = this.getTouchDistance(touches);
            this.touchStartPos = null; // Disable panning during pinch
        }
    }

    handleTouchMove(event) {
        event.preventDefault();
        
        const touches = event.touches;
        
        if (touches.length === 1 && this.touchStartPos) {
            // Single finger - pan
            this.handlePan(touches[0]);
        } else if (touches.length === 2) {
            // Two fingers - pinch to zoom
            this.handlePinchZoom(touches);
        }
    }

    handleTouchEnd(event) {
        event.preventDefault();
        
        const now = Date.now();
        
        if (this.touchStartPos && event.changedTouches.length === 1) {
            const touch = event.changedTouches[0];
            const deltaTime = now - this.touchStartPos.time;
            const deltaX = Math.abs(touch.clientX - this.touchStartPos.x);
            const deltaY = Math.abs(touch.clientY - this.touchStartPos.y);
            
            // Check for tap (not drag)
            if (deltaTime < 300 && deltaX < 10 && deltaY < 10) {
                if (this.tapCount === 2) {
                    // Double tap - reset zoom
                    this.resetZoom();
                } else {
                    // Single tap - handle click
                    this.handleCanvasTap(touch);
                }
            }
        }
        
        // Reset tracking variables
        this.touchStartPos = null;
        this.lastTouchDistance = null;
        
        // Reset tap count after delay
        setTimeout(() => {
            this.tapCount = 0;
        }, 300);
    }

    handlePan(touch) {
        if (!this.touchStartPos) return;
        
        const deltaX = touch.clientX - this.touchStartPos.x;
        const deltaY = touch.clientY - this.touchStartPos.y;
        
        // Update pan offset
        this.panOffset.x += deltaX * 0.5;
        this.panOffset.y += deltaY * 0.5;
        
        // Update touch start position for continuous panning
        this.touchStartPos.x = touch.clientX;
        this.touchStartPos.y = touch.clientY;
        
        // Apply pan effect (visual feedback)
        this.applyTransform();
        
        // Play UI interaction sound
        if (this.app.audioEnabled && Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
            this.app.audioSystem.sounds.uiHover.play();
        }
    }

    handlePinchZoom(touches) {
        const currentDistance = this.getTouchDistance(touches);
        
        if (this.lastTouchDistance) {
            const zoomFactor = currentDistance / this.lastTouchDistance;
            const newZoomLevel = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoomLevel * zoomFactor));
            
            if (newZoomLevel !== this.zoomLevel) {
                this.zoomLevel = newZoomLevel;
                this.applyTransform();
                
                // Play zoom sound
                if (this.app.audioEnabled) {
                    const frequency = 400 + (this.zoomLevel * 200);
                    this.app.audioSystem.sounds.starClick.play(frequency, 0.1);
                }
                
                // Unlock touch master achievement on first zoom/pan
                if (this.app && !this.app.achievements.touchMaster.unlocked) {
                    this.app.unlockAchievement('touchMaster');
                }
            }
        }
        
        this.lastTouchDistance = currentDistance;
    }

    handleWheel(event) {
        event.preventDefault();
        
        const zoomFactor = event.deltaY > 0 ? 0.9 : 1.1;
        const newZoomLevel = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoomLevel * zoomFactor));
        
        if (newZoomLevel !== this.zoomLevel) {
            this.zoomLevel = newZoomLevel;
            this.applyTransform();
            
            // Play zoom sound
            if (this.app.audioEnabled) {
                const frequency = 400 + (this.zoomLevel * 200);
                this.app.audioSystem.sounds.starClick.play(frequency, 0.1);
            }
        }
    }

    handleCanvasTap(touch) {
        // Convert touch coordinates to canvas coordinates
        const rect = this.canvas.getBoundingClientRect();
        const x = (touch.clientX - rect.left - this.panOffset.x) / this.zoomLevel;
        const y = (touch.clientY - rect.top - this.panOffset.y) / this.zoomLevel;
        
        // Create synthetic mouse event for compatibility with existing click handler
        const syntheticEvent = {
            clientX: touch.clientX,
            clientY: touch.clientY,
            preventDefault: () => {},
            stopPropagation: () => {}
        };
        
        // Call existing canvas click handler
        this.app.handleCanvasClick(syntheticEvent);
    }

    getTouchDistance(touches) {
        const touch1 = touches[0];
        const touch2 = touches[1];
        
        return Math.sqrt(
            Math.pow(touch2.clientX - touch1.clientX, 2) +
            Math.pow(touch2.clientY - touch1.clientY, 2)
        );
    }

    applyTransform() {
        // Apply CSS transform for smooth visual feedback
        this.canvas.style.transform = `translate(${this.panOffset.x}px, ${this.panOffset.y}px) scale(${this.zoomLevel})`;
        this.canvas.style.transformOrigin = 'center';
        
        // Update zoom indicator
        this.updateZoomIndicator();
        
        // Redraw if needed (throttled)
        clearTimeout(this.redrawTimeout);
        this.redrawTimeout = setTimeout(() => {
            this.app.redrawCurrentMap();
        }, 100);
    }

    resetZoom() {
        this.zoomLevel = 1;
        this.panOffset = { x: 0, y: 0 };
        this.applyTransform();
        
        // Play reset sound
        if (this.app.audioEnabled) {
            this.app.audioSystem.sounds.constellationReveal.play({ nameEn: 'reset' });
        }
        
        this.app.showMessage('🔄 Đã reset zoom và pan', 'success');
    }

    updateZoomIndicator() {
        let indicator = document.getElementById('zoomIndicator');
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.id = 'zoomIndicator';
            indicator.className = 'zoom-indicator';
            document.querySelector('.star-map-container').appendChild(indicator);
        }
        
        indicator.textContent = `🔍 ${Math.round(this.zoomLevel * 100)}%`;
        indicator.style.opacity = '1';
        
        // Hide indicator after delay
        clearTimeout(this.indicatorTimeout);
        this.indicatorTimeout = setTimeout(() => {
            indicator.style.opacity = '0';
        }, 2000);
    }

    getZoomLevel() {
        return this.zoomLevel;
    }

    getPanOffset() {
        return { ...this.panOffset };
    }
}

// Class chính của ứng dụng
class StarMapApp {
    constructor() {
        this.canvas = document.getElementById('starMapCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentConstellation = null;
        this.userBirthDate = null;
        this.userZodiac = null;
        this.moonPhase = null;
        this.planetPositions = null;
        this.audioSystem = new StarMapAudio();
        this.audioEnabled = false;
        this.touchHandler = null;
        
        // GPS Location for accurate sky positioning
        this.userLocation = { lat: 40.7128, lng: -74.0060 }; // Default to NYC
        this.locationAccuracy = null;
        this.locationPermission = false;
        
        // Achievement System
        this.achievements = {
            firstConstellation: { name: 'Người khám phá đầu tiên', description: 'Xem chòm sao đầu tiên', unlocked: false, emoji: '⭐' },
            zodiacExplorer: { name: 'Nhà nghiên cứu cung hoàng đạo', description: 'Xem tất cả 12 cung hoàng đạo', unlocked: false, emoji: '♌' },
            nightOwl: { name: 'Cú đêm', description: 'Sử dụng app vào ban đêm (22h-6h)', unlocked: false, emoji: '🦉' },
            locationMaster: { name: 'Thạo địa lý', description: 'Chia sẻ vị trí để có trải nghiệm chính xác', unlocked: false, emoji: '🌍' },
            audioEnthusiast: { name: 'Người yêu âm thanh', description: 'Bật âm thanh và nghe tiếng sao', unlocked: false, emoji: '🎵' },
            themeCollector: { name: 'Sưu tầm chủ đề', description: 'Thử tất cả các chủ đề giao diện', unlocked: false, emoji: '🎨' },
            mythologyBuff: { name: 'Tín đồ thần thoại', description: 'Đọc câu chuyện thần thoại của 10 chòm sao', unlocked: false, emoji: '📚' },
            personalMap: { name: 'Bản đồ cá nhân', description: 'Tạo bản đồ sao theo ngày sinh', unlocked: false, emoji: '🎂' },
            touchMaster: { name: 'Bậc thầy cử chỉ', description: 'Sử dụng zoom và pan trên mobile', unlocked: false, emoji: '👆' },
            completionist: { name: 'Người hoàn hảo', description: 'Mở khóa tất cả thành tựu khác', unlocked: false, emoji: '🏆' }
        };
        this.discoveredConstellations = new Set();
        this.viewedZodiacSigns = new Set();
        this.mythologyReads = new Set();
        this.themesUsed = new Set(['space']);
        
        // Theme System
        this.themes = {
            space: {
                name: 'Không gian',
                primary: '#ffd700',
                secondary: '#ffffff',
                background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
                cardBg: 'rgba(255, 255, 255, 0.05)',
                emoji: '🌌'
            },
            aurora: {
                name: 'Cực quang',
                primary: '#00ff88',
                secondary: '#88ffcc',
                background: 'linear-gradient(135deg, #001122 0%, #003344 50%, #004466 100%)',
                cardBg: 'rgba(0, 255, 136, 0.05)',
                emoji: '🌈'
            },
            sunset: {
                name: 'Hoàng hôn',
                primary: '#ff6b35',
                secondary: '#ffaa77',
                background: 'linear-gradient(135deg, #2d1b69 0%, #11101d 50%, #7b2cbf 100%)',
                cardBg: 'rgba(255, 107, 53, 0.05)',
                emoji: '🌅'
            },
            moon: {
                name: 'Ánh trăng',
                primary: '#c0c0c0',
                secondary: '#e0e0e0',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d44 50%, #3e3e5e 100%)',
                cardBg: 'rgba(192, 192, 192, 0.05)',
                emoji: '🌙'
            }
        };
        this.currentTheme = 'space';
        
        // Screenshot & Sharing System
        this.shareData = {
            constellation: null,
            location: null,
            date: null,
            theme: 'space'
        };
        
        // Accessibility System
        this.keyboardNavigationIndex = 0;
        this.navigableElements = [];
        this.announcements = document.getElementById('announcements');
        
        // Performance Optimization System
        this.performanceSettings = {
            enableStarCulling: true,
            maxStarsRendered: 1000,
            enableSmoothAnimations: true,
            renderQuality: 'high', // low, medium, high
            enableParticleEffects: true,
            memoryOptimization: true
        };
        this.renderCache = new Map();
        this.animationFrameId = null;
        this.lastRenderTime = 0;
        this.frameRate = 60;
        this.frameInterval = 1000 / this.frameRate;
        
        this.init();
    }

    init() {
        // Thiết lập canvas
        this.setupCanvas();
        
        // Khởi tạo event listeners
        this.setupEventListeners();
        
        // Hiển thị danh sách chòm sao
        this.displayConstellationGrid();
        
        // Khởi tạo real-time data
        this.initializeRealTimeData();
        
        // Vẽ bản đồ sao mặc định
        this.drawDefaultStarMap();
        
        // Bắt đầu real-time updates
        this.startRealTimeUpdates();
        
        // Request user location for accurate sky positioning
        this.requestUserLocation();
        
        // Initialize theme system
        this.initializeThemeSystem();
        
        // Load saved achievements and initialize achievement system
        this.loadAchievements();
        this.initializeAchievementSystem();
        
        // Initialize sharing system
        this.initializeSharingSystem();
        
        // Initialize accessibility features
        this.initializeAccessibility();
        
        // Initialize performance optimization
        this.initializePerformanceOptimization();
    }

    initializeRealTimeData() {
        // Lấy thông tin pha mặt trăng hiện tại
        this.moonPhase = MoonPhaseCalculator.getCurrentPhase();
        
        // Hiển thị thông tin mặt trăng
        this.displayMoonPhase();
    }

    startRealTimeUpdates() {
        // Cập nhật dữ liệu real-time mỗi 5 phút
        setInterval(() => {
            this.moonPhase = MoonPhaseCalculator.getCurrentPhase();
            this.displayMoonPhase();
        }, 5 * 60 * 1000);
    }

    displayMoonPhase() {
        // Tìm hoặc tạo moon phase container
        let moonContainer = document.getElementById('moonPhaseContainer');
        if (!moonContainer) {
            moonContainer = document.createElement('div');
            moonContainer.id = 'moonPhaseContainer';
            moonContainer.className = 'moon-phase-container';
            
            // Thêm vào header
            const header = document.querySelector('.header');
            header.appendChild(moonContainer);
        }

        moonContainer.innerHTML = `
            <div class="moon-phase-info">
                <h4>🌙 Pha Mặt Trăng Hiện Tại</h4>
                <div class="moon-phase-details">
                    <span class="moon-emoji">${this.moonPhase.emoji}</span>
                    <div class="moon-text">
                        <p><strong>${this.moonPhase.name}</strong></p>
                        <p>Độ sáng: ${this.moonPhase.illumination}%</p>
                        <p>Trăng tròn tiếp theo: ${this.formatDate(this.moonPhase.nextFullMoon)}</p>
                    </div>
                </div>
            </div>
        `;
    }

    formatDate(date) {
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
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

        // Audio controls
        this.setupAudioControls();

        // Enhanced mobile touch controls
        this.touchHandler = new MobileTouchHandler(this.canvas, this);
    }

    setupAudioControls() {
        // Create audio toggle button
        const audioToggle = document.createElement('button');
        audioToggle.id = 'audioToggle';
        audioToggle.className = 'audio-toggle';
        audioToggle.innerHTML = '🔇 Âm thanh';
        audioToggle.title = 'Bật/tắt âm thanh';

        // Add to controls panel
        const controlsPanel = document.querySelector('.controls-panel');
        const audioSection = document.createElement('div');
        audioSection.className = 'audio-section';
        audioSection.appendChild(audioToggle);
        controlsPanel.appendChild(audioSection);

        // Audio toggle functionality
        audioToggle.addEventListener('click', () => {
            this.toggleAudio();
        });

        // Enable audio on first user interaction
        document.addEventListener('click', () => {
            if (!this.audioEnabled) {
                this.enableAudio();
            }
        }, { once: true });
    }

    toggleAudio() {
        if (this.audioEnabled) {
            this.disableAudio();
        } else {
            this.enableAudio();
        }
    }

    enableAudio() {
        this.audioEnabled = true;
        this.audioSystem.enable();
        
        const audioToggle = document.getElementById('audioToggle');
        audioToggle.innerHTML = '🔊 Âm thanh';
        audioToggle.classList.add('audio-enabled');
        
        this.showMessage('Âm thanh đã được bật! 🎵', 'success');
        
        // Unlock audio achievement
        this.unlockAchievement('audioEnthusiast');
    }

    disableAudio() {
        this.audioEnabled = false;
        this.audioSystem.disable();
        
        const audioToggle = document.getElementById('audioToggle');
        audioToggle.innerHTML = '🔇 Âm thanh';
        audioToggle.classList.remove('audio-enabled');
        
        this.showMessage('Âm thanh đã được tắt', 'success');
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
            
            // Unlock personal map achievement
            this.unlockAchievement('personalMap');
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
        
        // Add accessibility attributes
        card.setAttribute('role', 'listitem');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `${constellation.name} - ${constellation.description}`);
        
        card.innerHTML = `
            <h4>${constellation.symbol || '⭐'} ${constellation.name}</h4>
            <p><strong>${constellation.nameEn}</strong></p>
            <p>${constellation.description}</p>
            ${constellation.element ? `<p><strong>Nguyên tố:</strong> ${constellation.element}</p>` : ''}
        `;

        // Click and keyboard event handlers
        const handleActivation = () => {
            this.showConstellationDetails(constellation);
            this.drawConstellation(constellation);
            this.announceToScreenReader(`Đã chọn chòm sao ${constellation.name}`);
        };

        card.addEventListener('click', handleActivation);
        
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleActivation();
            }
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

        // Add mythology if available
        if (constellation.mythology) {
            detailsHTML += `
                <div class="mythology-section">
                    <h5>🏛️ Thần thoại</h5>
                    <p><strong>Nguồn gốc:</strong> ${constellation.mythology.origin}</p>
                    <p><strong>Câu chuyện:</strong> ${constellation.mythology.story}</p>
                </div>
            `;
        }

        // Add astronomy data if available
        if (constellation.astronomy) {
            detailsHTML += `
                <div class="astronomy-section">
                    <h5>🔭 Thông tin thiên văn</h5>
                    <p><strong>Diện tích:</strong> ${constellation.astronomy.area} độ vuông</p>
                    <p><strong>Sao sáng nhất:</strong> ${constellation.astronomy.brightestStar}</p>
                    ${constellation.astronomy.distance ? `<p><strong>Khoảng cách:</strong> ${constellation.astronomy.distance}</p>` : ''}
                </div>
            `;
        }

        detailsHTML += `<p><strong>Số lượng sao chính:</strong> ${constellation.stars.length}</p>`;

        infoDiv.innerHTML = detailsHTML;
        this.currentConstellation = constellation;

        // Play constellation reveal sound
        if (this.audioEnabled) {
            this.audioSystem.sounds.constellationReveal.play(constellation);
        }
        
        // Track constellation viewing for achievements
        const constellationKey = Object.keys(constellations).find(key => constellations[key] === constellation) ||
                                Object.keys(otherConstellations).find(key => otherConstellations[key] === constellation);
        if (constellationKey) {
            this.checkConstellationAchievements(constellationKey);
            
            // Check if mythology was viewed
            if (constellation.mythology) {
                this.checkMythologyAchievement(constellationKey);
            }
        }
        
        // Announce constellation details for screen readers
        setTimeout(() => {
            this.announceToScreenReader(`Hiển thị thông tin chi tiết cho chòm sao ${constellation.name}`);
        }, 200);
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
        let message = `⭐ Sao ${star.name}`;
        
        if (star.designation) {
            message += ` (${star.designation})`;
        }
        
        message += `\n• Độ sáng: ${star.brightness}/10`;
        
        if (star.magnitude) {
            message += `\n• Cấp sao: ${star.magnitude}`;
        }
        
        if (star.spectralClass) {
            message += `\n• Phân loại quang phổ: ${star.spectralClass}`;
        }
        
        if (star.distance) {
            message += `\n• Khoảng cách: ${star.distance} năm ánh sáng`;
        }

        this.showMessage(message, 'success');

        // Play star click sound with frequency based on star properties
        if (this.audioEnabled) {
            const frequency = 200 + (star.brightness * 100); // Map brightness to frequency
            this.audioSystem.sounds.starClick.play(frequency, 0.4);
        }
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

    // Performance Optimization Methods
    initializePerformanceOptimization() {
        // Detect device capabilities
        this.detectDeviceCapabilities();
        
        // Setup performance monitoring
        this.setupPerformanceMonitoring();
        
        // Initialize render optimizations
        this.initializeRenderOptimizations();
        
        // Setup memory management
        this.setupMemoryManagement();
        
        // Create performance settings UI
        this.createPerformanceSettingsUI();
    }

    detectDeviceCapabilities() {
        // Detect device type and adjust settings
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        
        // Check WebGL support
        const hasWebGL = !!gl;
        
        // Check device memory (if available)
        const deviceMemory = navigator.deviceMemory || 4; // Default to 4GB
        
        // Check if mobile device
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        // Check hardware concurrency
        const cores = navigator.hardwareConcurrency || 2;
        
        // Adjust performance settings based on capabilities
        if (isMobile || deviceMemory < 4 || cores < 4) {
            this.performanceSettings.renderQuality = 'medium';
            this.performanceSettings.maxStarsRendered = 500;
            this.performanceSettings.enableParticleEffects = false;
        }
        
        if (deviceMemory < 2) {
            this.performanceSettings.renderQuality = 'low';
            this.performanceSettings.maxStarsRendered = 250;
            this.performanceSettings.enableSmoothAnimations = false;
        }
        
        console.log('Device capabilities detected:', {
            hasWebGL,
            deviceMemory,
            isMobile,
            cores,
            adjustedSettings: this.performanceSettings
        });
    }

    setupPerformanceMonitoring() {
        // FPS monitoring
        this.fpsCounter = {
            frames: 0,
            lastTime: performance.now(),
            fps: 0
        };

        // Memory usage monitoring (if available)
        this.memoryMonitor = {
            lastCheck: performance.now(),
            checkInterval: 5000 // Check every 5 seconds
        };

        // Performance observer for long tasks
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.duration > 50) { // Tasks longer than 50ms
                        console.warn('Long task detected:', entry.duration + 'ms');
                        this.handleLongTask(entry);
                    }
                }
            });
            observer.observe({ entryTypes: ['longtask'] });
        }
    }

    handleLongTask(entry) {
        // Automatically reduce quality if long tasks detected
        if (this.performanceSettings.renderQuality === 'high') {
            this.performanceSettings.renderQuality = 'medium';
            this.showMessage('🔧 Đã tự động giảm chất lượng render để cải thiện hiệu suất', 'info');
        }
    }

    initializeRenderOptimizations() {
        // Create offscreen canvas for caching
        this.offscreenCanvas = document.createElement('canvas');
        this.offscreenCtx = this.offscreenCanvas.getContext('2d');
        
        // Setup render caching
        this.setupRenderCaching();
        
        // Initialize star culling system
        this.initializeStarCulling();
        
        // Setup smooth animations with requestAnimationFrame
        this.setupSmoothAnimations();
    }

    setupRenderCaching() {
        // Cache constellation patterns
        this.constellationCache = new Map();
        
        // Cache star positions
        this.starPositionCache = new Map();
        
        // Cache background gradients
        this.backgroundCache = new Map();
    }

    initializeStarCulling() {
        // Create spatial index for stars
        this.starSpatialIndex = new Map();
        
        // Viewport culling boundaries
        this.viewportBounds = {
            left: 0,
            right: this.canvas.width,
            top: 0,
            bottom: this.canvas.height
        };
    }

    setupSmoothAnimations() {
        // Animation queue system
        this.animationQueue = [];
        this.isAnimating = false;
    }

    optimizedRender() {
        const now = performance.now();
        
        // Throttle rendering based on frame rate
        if (now - this.lastRenderTime < this.frameInterval) {
            if (this.animationFrameId) {
                requestAnimationFrame(() => this.optimizedRender());
            }
            return;
        }
        
        this.lastRenderTime = now;
        
        // Update FPS counter
        this.updateFPSCounter(now);
        
        // Check memory usage periodically
        this.checkMemoryUsage(now);
        
        // Perform culling
        const visibleStars = this.cullStars();
        
        // Render with optimizations
        this.renderOptimized(visibleStars);
        
        // Continue animation loop if needed
        if (this.isAnimating) {
            this.animationFrameId = requestAnimationFrame(() => this.optimizedRender());
        }
    }

    updateFPSCounter(now) {
        this.fpsCounter.frames++;
        
        if (now - this.fpsCounter.lastTime >= 1000) {
            this.fpsCounter.fps = Math.round(this.fpsCounter.frames * 1000 / (now - this.fpsCounter.lastTime));
            this.fpsCounter.frames = 0;
            this.fpsCounter.lastTime = now;
            
            // Update FPS display if it exists
            this.updateFPSDisplay();
        }
    }

    checkMemoryUsage(now) {
        if (now - this.memoryMonitor.lastCheck < this.memoryMonitor.checkInterval) {
            return;
        }
        
        this.memoryMonitor.lastCheck = now;
        
        // Check if performance memory API is available
        if (performance.memory) {
            const memUsed = performance.memory.usedJSHeapSize / 1048576; // MB
            const memLimit = performance.memory.jsHeapSizeLimit / 1048576; // MB
            const usage = (memUsed / memLimit) * 100;
            
            // If memory usage is high, trigger cleanup
            if (usage > 80) {
                this.performMemoryCleanup();
            }
            
            // Update memory display if it exists
            this.updateMemoryDisplay(memUsed, usage);
        }
    }

    cullStars() {
        if (!this.performanceSettings.enableStarCulling) {
            return this.getAllStars();
        }
        
        const visibleStars = [];
        const bounds = this.viewportBounds;
        
        // Get all stars and check visibility
        const allStars = this.getAllStars();
        
        for (const star of allStars) {
            if (this.isStarVisible(star, bounds)) {
                visibleStars.push(star);
                
                // Limit number of rendered stars
                if (visibleStars.length >= this.performanceSettings.maxStarsRendered) {
                    break;
                }
            }
        }
        
        return visibleStars;
    }

    getAllStars() {
        // Combine all constellation stars
        const allStars = [];
        
        Object.values(constellations).forEach(constellation => {
            constellation.stars.forEach(star => {
                allStars.push({ ...star, constellation: constellation.name });
            });
        });
        
        Object.values(otherConstellations).forEach(constellation => {
            constellation.stars.forEach(star => {
                allStars.push({ ...star, constellation: constellation.name });
            });
        });
        
        return allStars;
    }

    isStarVisible(star, bounds) {
        // Simple bounds checking
        return star.x >= bounds.left && 
               star.x <= bounds.right && 
               star.y >= bounds.top && 
               star.y <= bounds.bottom;
    }

    renderOptimized(visibleStars) {
        const ctx = this.ctx;
        const quality = this.performanceSettings.renderQuality;
        
        // Clear canvas efficiently
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Render background with caching
        this.renderBackgroundCached(ctx, quality);
        
        // Render stars with quality settings
        this.renderStarsOptimized(ctx, visibleStars, quality);
        
        // Render constellation lines with optimization
        if (this.currentConstellation) {
            this.renderConstellationOptimized(ctx, this.currentConstellation, quality);
        }
    }

    renderBackgroundCached(ctx, quality) {
        const cacheKey = `bg_${quality}_${this.currentTheme}`;
        
        if (this.backgroundCache.has(cacheKey)) {
            const cachedBg = this.backgroundCache.get(cacheKey);
            ctx.putImageData(cachedBg, 0, 0);
            return;
        }
        
        // Render background based on quality level
        const theme = this.themes[this.currentTheme];
        
        if (quality === 'low') {
            ctx.fillStyle = theme.primary;
            ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        } else {
            // Render gradient background
            const gradient = ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height);
            gradient.addColorStop(0, this.extractGradientColor(theme.background, 0));
            gradient.addColorStop(0.5, this.extractGradientColor(theme.background, 1));
            gradient.addColorStop(1, this.extractGradientColor(theme.background, 2));
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
        
        // Cache the background
        if (this.performanceSettings.memoryOptimization) {
            const imageData = ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
            this.backgroundCache.set(cacheKey, imageData);
        }
    }

    renderStarsOptimized(ctx, stars, quality) {
        const starSize = quality === 'low' ? 1 : quality === 'medium' ? 2 : 3;
        
        ctx.fillStyle = '#ffffff';
        
        // Batch render stars for better performance
        ctx.beginPath();
        
        for (const star of stars) {
            if (quality === 'low') {
                ctx.fillRect(star.x, star.y, starSize, starSize);
            } else {
                ctx.arc(star.x, star.y, starSize, 0, 2 * Math.PI);
            }
        }
        
        if (quality !== 'low') {
            ctx.fill();
        }
    }

    renderConstellationOptimized(ctx, constellation, quality) {
        const lineWidth = quality === 'low' ? 1 : quality === 'medium' ? 2 : 3;
        const theme = this.themes[this.currentTheme];
        
        ctx.strokeStyle = theme.primary;
        ctx.lineWidth = lineWidth;
        ctx.globalAlpha = quality === 'low' ? 0.6 : 0.8;
        
        // Draw constellation lines
        ctx.beginPath();
        for (let i = 0; i < constellation.stars.length - 1; i++) {
            const star1 = constellation.stars[i];
            const star2 = constellation.stars[i + 1];
            
            ctx.moveTo(star1.x, star1.y);
            ctx.lineTo(star2.x, star2.y);
        }
        ctx.stroke();
        
        ctx.globalAlpha = 1;
    }

    performMemoryCleanup() {
        // Clear render caches
        this.renderCache.clear();
        this.constellationCache.clear();
        this.starPositionCache.clear();
        
        // Keep only recent background cache entries
        if (this.backgroundCache.size > 5) {
            const entries = Array.from(this.backgroundCache.entries());
            entries.slice(0, -3).forEach(([key]) => {
                this.backgroundCache.delete(key);
            });
        }
        
        // Force garbage collection if available
        if (window.gc) {
            window.gc();
        }
        
        this.showMessage('🧹 Đã dọn dẹp bộ nhớ', 'info');
    }

    createPerformanceSettingsUI() {
        // Create performance panel
        const perfPanel = document.createElement('div');
        perfPanel.className = 'performance-panel';
        perfPanel.innerHTML = `
            <h4>⚡ Hiệu suất</h4>
            <div class="performance-controls">
                <div class="perf-setting">
                    <label for="renderQuality">Chất lượng render:</label>
                    <select id="renderQuality" onchange="starMapApp.changeRenderQuality(this.value)">
                        <option value="low">Thấp</option>
                        <option value="medium">Trung bình</option>
                        <option value="high" selected>Cao</option>
                    </select>
                </div>
                <div class="perf-setting">
                    <label>
                        <input type="checkbox" id="starCulling" onchange="starMapApp.toggleStarCulling(this.checked)" checked>
                        Star Culling
                    </label>
                </div>
                <div class="perf-setting">
                    <label>
                        <input type="checkbox" id="smoothAnimations" onchange="starMapApp.toggleSmoothAnimations(this.checked)" checked>
                        Animations mượt
                    </label>
                </div>
                <div class="perf-info">
                    <div class="fps-display">FPS: <span id="fpsValue">--</span></div>
                    <div class="memory-display">Memory: <span id="memoryValue">--</span></div>
                </div>
            </div>
        `;
        
        const controlsPanel = document.querySelector('.controls-panel');
        controlsPanel.appendChild(perfPanel);
    }

    changeRenderQuality(quality) {
        this.performanceSettings.renderQuality = quality;
        this.redrawCurrentMap();
        this.showMessage(`🎨 Đã chuyển chất lượng render: ${quality}`, 'info');
    }

    toggleStarCulling(enabled) {
        this.performanceSettings.enableStarCulling = enabled;
        this.redrawCurrentMap();
        this.showMessage(`${enabled ? '✅' : '❌'} Star culling ${enabled ? 'bật' : 'tắt'}`, 'info');
    }

    toggleSmoothAnimations(enabled) {
        this.performanceSettings.enableSmoothAnimations = enabled;
        this.redrawCurrentMap();
        this.showMessage(`${enabled ? '✅' : '❌'} Smooth animations ${enabled ? 'bật' : 'tắt'}`, 'info');
    }

    updateFPSDisplay() {
        const fpsElement = document.getElementById('fpsValue');
        if (fpsElement) {
            fpsElement.textContent = this.fpsCounter.fps;
            
            // Color code FPS
            if (this.fpsCounter.fps >= 50) {
                fpsElement.style.color = '#00ff00';
            } else if (this.fpsCounter.fps >= 30) {
                fpsElement.style.color = '#ffff00';
            } else {
                fpsElement.style.color = '#ff0000';
            }
        }
    }

    updateMemoryDisplay(memUsed, usage) {
        const memElement = document.getElementById('memoryValue');
        if (memElement) {
            memElement.textContent = `${memUsed.toFixed(1)}MB (${usage.toFixed(1)}%)`;
            
            // Color code memory usage
            if (usage < 60) {
                memElement.style.color = '#00ff00';
            } else if (usage < 80) {
                memElement.style.color = '#ffff00';
            } else {
                memElement.style.color = '#ff0000';
            }
        }
    }

    startPerformanceOptimizedRendering() {
        this.isAnimating = true;
        this.animationFrameId = requestAnimationFrame(() => this.optimizedRender());
    }

    stopPerformanceOptimizedRendering() {
        this.isAnimating = false;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    // Accessibility Methods
    initializeAccessibility() {
        // Setup keyboard navigation
        this.setupKeyboardNavigation();
        
        // Setup screen reader announcements
        this.setupScreenReaderSupport();
        
        // Setup focus management
        this.setupFocusManagement();
        
        // Add ARIA live region updates
        this.setupLiveRegions();
    }

    setupKeyboardNavigation() {
        // Canvas keyboard navigation
        this.canvas.addEventListener('keydown', (e) => {
            this.handleCanvasKeyboard(e);
        });

        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleGlobalKeyboard(e);
        });

        // Update navigable elements
        this.updateNavigableElements();
    }

    handleCanvasKeyboard(e) {
        switch (e.key) {
            case 'Enter':
            case ' ':
                e.preventDefault();
                // Simulate click at center of focused constellation
                if (this.currentConstellation) {
                    this.announceToScreenReader(`Đã chọn ${this.currentConstellation.name}`);
                }
                break;
                
            case 'ArrowUp':
            case 'ArrowDown':
            case 'ArrowLeft':
            case 'ArrowRight':
                e.preventDefault();
                this.navigateConstellations(e.key);
                break;
                
            case 'Home':
                e.preventDefault();
                this.focusFirstConstellation();
                break;
                
            case 'End':
                e.preventDefault();
                this.focusLastConstellation();
                break;
                
            case 'Escape':
                e.preventDefault();
                this.clearSelection();
                break;
        }
    }

    handleGlobalKeyboard(e) {
        // Alt + number shortcuts for quick navigation
        if (e.altKey && !e.ctrlKey && !e.shiftKey) {
            switch (e.key) {
                case '1':
                    e.preventDefault();
                    document.getElementById('searchInput').focus();
                    this.announceToScreenReader('Đã chuyển đến ô tìm kiếm');
                    break;
                case '2':
                    e.preventDefault();
                    document.getElementById('birthDate').focus();
                    this.announceToScreenReader('Đã chuyển đến ô ngày sinh');
                    break;
                case '3':
                    e.preventDefault();
                    this.canvas.focus();
                    this.announceToScreenReader('Đã chuyển đến bản đồ sao');
                    break;
                case '4':
                    e.preventDefault();
                    this.focusFirstConstellationCard();
                    this.announceToScreenReader('Đã chuyển đến danh sách chòm sao');
                    break;
            }
        }

        // Help shortcut
        if (e.key === 'F1') {
            e.preventDefault();
            this.showKeyboardHelp();
        }
    }

    navigateConstellations(direction) {
        const constellationKeys = Object.keys(constellations);
        let currentIndex = constellationKeys.findIndex(key => 
            constellations[key] === this.currentConstellation
        );

        switch (direction) {
            case 'ArrowUp':
            case 'ArrowLeft':
                currentIndex = Math.max(0, currentIndex - 1);
                break;
            case 'ArrowDown':
            case 'ArrowRight':
                currentIndex = Math.min(constellationKeys.length - 1, currentIndex + 1);
                break;
        }

        const newConstellation = constellations[constellationKeys[currentIndex]];
        if (newConstellation) {
            this.showConstellationDetails(newConstellation);
            this.announceToScreenReader(`Đã chuyển đến ${newConstellation.name}`);
        }
    }

    focusFirstConstellation() {
        const firstConstellation = Object.values(constellations)[0];
        if (firstConstellation) {
            this.showConstellationDetails(firstConstellation);
            this.announceToScreenReader(`Đã chuyển đến chòm sao đầu tiên: ${firstConstellation.name}`);
        }
    }

    focusLastConstellation() {
        const constellations_array = Object.values(constellations);
        const lastConstellation = constellations_array[constellations_array.length - 1];
        if (lastConstellation) {
            this.showConstellationDetails(lastConstellation);
            this.announceToScreenReader(`Đã chuyển đến chòm sao cuối cùng: ${lastConstellation.name}`);
        }
    }

    focusFirstConstellationCard() {
        const cards = document.querySelectorAll('.constellation-card');
        if (cards.length > 0) {
            cards[0].focus();
        }
    }

    clearSelection() {
        this.currentConstellation = null;
        document.getElementById('constellationInfo').innerHTML = 
            '<p>Click vào một chòm sao để xem thông tin chi tiết</p>';
        this.announceToScreenReader('Đã xóa lựa chọn chòm sao');
    }

    setupScreenReaderSupport() {
        // Announce constellation changes
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList' && 
                    mutation.target.id === 'constellationInfo') {
                    // Don't announce if it's just the default message
                    const text = mutation.target.textContent;
                    if (!text.includes('Click vào một chòm sao')) {
                        this.announceToScreenReader('Thông tin chòm sao đã được cập nhật');
                    }
                }
            });
        });

        const constellationInfo = document.getElementById('constellationInfo');
        if (constellationInfo) {
            observer.observe(constellationInfo, { childList: true, subtree: true });
        }
    }

    setupFocusManagement() {
        // Manage focus when modals open
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('constellation-card')) {
                // Set focus back to canvas after card interaction
                setTimeout(() => {
                    this.canvas.focus();
                }, 100);
            }
        });
    }

    setupLiveRegions() {
        // Create announcement element if it doesn't exist
        if (!this.announcements) {
            this.announcements = document.createElement('div');
            this.announcements.id = 'announcements';
            this.announcements.className = 'visually-hidden';
            this.announcements.setAttribute('aria-live', 'assertive');
            this.announcements.setAttribute('aria-atomic', 'true');
            document.body.appendChild(this.announcements);
        }
    }

    announceToScreenReader(message) {
        if (this.announcements) {
            // Clear and then set message to ensure it's announced
            this.announcements.textContent = '';
            setTimeout(() => {
                this.announcements.textContent = message;
            }, 100);
        }
    }

    updateNavigableElements() {
        this.navigableElements = [
            document.getElementById('searchInput'),
            document.getElementById('searchBtn'),
            document.getElementById('birthDate'),
            document.getElementById('generateMapBtn'),
            document.getElementById('seasonSelect'),
            this.canvas,
            ...document.querySelectorAll('.constellation-card')
        ].filter(el => el !== null);
    }

    showKeyboardHelp() {
        const helpModal = document.createElement('div');
        helpModal.className = 'keyboard-help-modal';
        helpModal.innerHTML = `
            <div class="help-modal-content" role="dialog" aria-labelledby="help-title" aria-modal="true">
                <h2 id="help-title">🔠 Phím tắt</h2>
                <div class="help-sections">
                    <div class="help-section">
                        <h3>Điều hướng chung</h3>
                        <ul>
                            <li><kbd>Alt + 1</kbd> - Chuyển đến ô tìm kiếm</li>
                            <li><kbd>Alt + 2</kbd> - Chuyển đến ô ngày sinh</li>
                            <li><kbd>Alt + 3</kbd> - Chuyển đến bản đồ sao</li>
                            <li><kbd>Alt + 4</kbd> - Chuyển đến danh sách chòm sao</li>
                            <li><kbd>F1</kbd> - Hiển thị trợ giúp này</li>
                        </ul>
                    </div>
                    <div class="help-section">
                        <h3>Điều hướng bản đồ sao</h3>
                        <ul>
                            <li><kbd>↑ ↓ ← →</kbd> - Di chuyển giữa các chòm sao</li>
                            <li><kbd>Enter/Space</kbd> - Chọn chòm sao</li>
                            <li><kbd>Home</kbd> - Chòm sao đầu tiên</li>
                            <li><kbd>End</kbd> - Chòm sao cuối cùng</li>
                            <li><kbd>Escape</kbd> - Xóa lựa chọn</li>
                        </ul>
                    </div>
                </div>
                <button class="close-help-btn" onclick="starMapApp.closeKeyboardHelp()">
                    Đóng (Escape)
                </button>
            </div>
        `;

        document.body.appendChild(helpModal);
        setTimeout(() => helpModal.classList.add('show'), 100);
        
        // Focus on close button
        const closeBtn = helpModal.querySelector('.close-help-btn');
        closeBtn.focus();

        // Store reference for closing
        this.currentHelpModal = helpModal;

        // Close with Escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                this.closeKeyboardHelp();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }

    closeKeyboardHelp() {
        if (this.currentHelpModal) {
            this.currentHelpModal.classList.remove('show');
            setTimeout(() => {
                this.currentHelpModal.remove();
                this.currentHelpModal = null;
            }, 300);
        }
    }

    // Screenshot & Sharing Methods
    initializeSharingSystem() {
        // Create sharing panel
        const sharingPanel = document.createElement('div');
        sharingPanel.className = 'sharing-panel';
        sharingPanel.innerHTML = `
            <h4>📸 Chia sẻ bản đồ sao</h4>
            <div class="sharing-options">
                <button class="share-btn screenshot-btn" onclick="starMapApp.captureScreenshot()">
                    📷 Chụp ảnh
                </button>
                <button class="share-btn download-btn" onclick="starMapApp.downloadImage()">
                    💾 Tải xuống
                </button>
                <button class="share-btn social-btn" onclick="starMapApp.shareToSocial()">
                    🌐 Chia sẻ
                </button>
            </div>
            <div class="sharing-preview" id="sharingPreview" style="display: none;">
                <img id="previewImage" alt="Star Map Preview" />
                <div class="preview-actions">
                    <button class="copy-btn" onclick="starMapApp.copyToClipboard()">📋 Sao chép</button>
                    <button class="close-btn" onclick="starMapApp.closePreview()">❌ Đóng</button>
                </div>
            </div>
        `;
        
        const controlsPanel = document.querySelector('.controls-panel');
        controlsPanel.appendChild(sharingPanel);
    }

    async captureScreenshot() {
        try {
            // Update share data
            this.updateShareData();
            
            // Show loading
            this.showMessage('📸 Đang chụp ảnh...', 'info');
            
            // Create enhanced canvas for screenshot
            const screenshotCanvas = await this.createEnhancedScreenshot();
            
            // Convert to blob
            const blob = await this.canvasToBlob(screenshotCanvas);
            
            // Show preview
            this.showScreenshotPreview(screenshotCanvas.toDataURL());
            
            // Store for sharing
            this.currentScreenshot = {
                canvas: screenshotCanvas,
                blob: blob,
                dataUrl: screenshotCanvas.toDataURL('image/png')
            };
            
            this.showMessage('📸 Đã chụp ảnh thành công!', 'success');
            
            // Play capture sound
            if (this.audioEnabled) {
                this.audioSystem.playUISound('constellation');
            }
            
        } catch (error) {
            console.error('Screenshot error:', error);
            this.showMessage('❌ Không thể chụp ảnh', 'error');
        }
    }

    async createEnhancedScreenshot() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set high resolution
        canvas.width = 1200;
        canvas.height = 800;
        
        // Apply current theme background
        const theme = this.themes[this.currentTheme];
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        
        // Parse gradient from CSS
        if (theme.background.includes('linear-gradient')) {
            gradient.addColorStop(0, this.extractGradientColor(theme.background, 0));
            gradient.addColorStop(0.5, this.extractGradientColor(theme.background, 1));
            gradient.addColorStop(1, this.extractGradientColor(theme.background, 2));
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw main star map (scaled up)
        ctx.save();
        ctx.scale(canvas.width / this.canvas.width, canvas.height / this.canvas.height);
        ctx.drawImage(this.canvas, 0, 0);
        ctx.restore();
        
        // Add watermark and info
        this.addWatermarkToCanvas(ctx, canvas);
        
        return canvas;
    }

    extractGradientColor(gradientString, index) {
        // Simple gradient color extraction - fallback to theme colors
        const theme = this.themes[this.currentTheme];
        const colors = ['#0f0f23', '#1a1a2e', '#16213e']; // Default space theme
        return colors[index] || theme.primary;
    }

    addWatermarkToCanvas(ctx, canvas) {
        const theme = this.themes[this.currentTheme];
        
        // Add title
        ctx.fillStyle = theme.primary;
        ctx.font = 'bold 32px "Orbitron", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('🌟 Bản Đồ Sao Cá Nhân', canvas.width / 2, 50);
        
        // Add current constellation info
        if (this.currentConstellation) {
            ctx.fillStyle = theme.secondary;
            ctx.font = '24px "Orbitron", monospace';
            ctx.fillText(`${this.currentConstellation.symbol} ${this.currentConstellation.name}`, 
                        canvas.width / 2, 90);
        }
        
        // Add location and date
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '16px Arial, sans-serif';
        ctx.textAlign = 'left';
        
        const infoY = canvas.height - 80;
        const city = this.getCityFromCoordinates(this.userLocation.lat, this.userLocation.lng);
        ctx.fillText(`📍 ${city}`, 20, infoY);
        ctx.fillText(`📅 ${new Date().toLocaleDateString('vi-VN')}`, 20, infoY + 25);
        ctx.fillText(`🎨 Chủ đề: ${this.themes[this.currentTheme].name}`, 20, infoY + 50);
        
        // Add app attribution
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(255, 215, 0, 0.6)';
        ctx.font = '14px Arial, sans-serif';
        ctx.fillText('Tạo bởi Bản Đồ Sao ⭐', canvas.width - 20, canvas.height - 20);
    }

    canvasToBlob(canvas) {
        return new Promise((resolve) => {
            canvas.toBlob(resolve, 'image/png', 1.0);
        });
    }

    showScreenshotPreview(dataUrl) {
        const preview = document.getElementById('sharingPreview');
        const previewImg = document.getElementById('previewImage');
        
        previewImg.src = dataUrl;
        preview.style.display = 'block';
        
        // Smooth show animation
        setTimeout(() => preview.classList.add('show'), 100);
    }

    closePreview() {
        const preview = document.getElementById('sharingPreview');
        preview.classList.remove('show');
        setTimeout(() => {
            preview.style.display = 'none';
        }, 300);
    }

    downloadImage() {
        if (!this.currentScreenshot) {
            this.showMessage('⚠️ Vui lòng chụp ảnh trước', 'warning');
            return;
        }
        
        const link = document.createElement('a');
        const fileName = this.generateFileName();
        
        link.download = fileName;
        link.href = this.currentScreenshot.dataUrl;
        link.click();
        
        this.showMessage('💾 Đã tải xuống thành công!', 'success');
    }

    async shareToSocial() {
        if (!this.currentScreenshot) {
            this.showMessage('⚠️ Vui lòng chụp ảnh trước', 'warning');
            return;
        }
        
        const shareText = this.generateShareText();
        
        // Try Web Share API first
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [this.currentScreenshot.blob] })) {
            try {
                const file = new File([this.currentScreenshot.blob], this.generateFileName(), {
                    type: 'image/png'
                });
                
                await navigator.share({
                    title: '🌟 Bản Đồ Sao Cá Nhân',
                    text: shareText,
                    files: [file]
                });
                
                this.showMessage('🌐 Đã chia sẻ thành công!', 'success');
                return;
            } catch (error) {
                console.log('Web Share failed, falling back to manual share');
            }
        }
        
        // Fallback to manual sharing options
        this.showManualShareOptions(shareText);
    }

    showManualShareOptions(shareText) {
        const modal = document.createElement('div');
        modal.className = 'share-modal';
        modal.innerHTML = `
            <div class="share-modal-content">
                <h4>🌐 Chia sẻ bản đồ sao</h4>
                <p>Sao chép đường link hoặc văn bản để chia sẻ:</p>
                <textarea class="share-text" readonly>${shareText}</textarea>
                <div class="share-buttons">
                    <button onclick="starMapApp.copyShareText('${shareText.replace(/'/g, "\\'")}')" class="copy-text-btn">
                        📋 Sao chép văn bản
                    </button>
                    <button onclick="starMapApp.openSocialShare('facebook')" class="facebook-btn">
                        📘 Facebook
                    </button>
                    <button onclick="starMapApp.openSocialShare('twitter')" class="twitter-btn">
                        🐦 Twitter
                    </button>
                    <button onclick="starMapApp.closeShareModal()" class="close-modal-btn">
                        ❌ Đóng
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 100);
        this.currentShareModal = modal;
    }

    copyShareText(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showMessage('📋 Đã sao chép văn bản!', 'success');
        });
    }

    openSocialShare(platform) {
        const shareText = this.generateShareText();
        const url = window.location.href;
        
        let shareUrl = '';
        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(shareText)}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
                break;
        }
        
        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    }

    closeShareModal() {
        if (this.currentShareModal) {
            this.currentShareModal.classList.remove('show');
            setTimeout(() => {
                this.currentShareModal.remove();
                this.currentShareModal = null;
            }, 300);
        }
    }

    async copyToClipboard() {
        if (!this.currentScreenshot) return;
        
        try {
            const item = new ClipboardItem({
                'image/png': this.currentScreenshot.blob
            });
            
            await navigator.clipboard.write([item]);
            this.showMessage('📋 Đã sao chép ảnh vào clipboard!', 'success');
        } catch (error) {
            // Fallback for browsers that don't support clipboard images
            this.copyShareText(this.generateShareText());
        }
    }

    generateShareText() {
        const constellation = this.currentConstellation;
        const city = this.getCityFromCoordinates(this.userLocation.lat, this.userLocation.lng);
        const theme = this.themes[this.currentTheme].name;
        
        let shareText = '🌟 Khám phá bản đồ sao cá nhân của tôi! ';
        
        if (constellation) {
            shareText += `Đang ngắm ${constellation.symbol} ${constellation.name}. `;
        }
        
        shareText += `📍 Tại ${city} `;
        shareText += `🎨 Chủ đề ${theme} `;
        shareText += `⭐ #BanDoSao #ThienVanHoc`;
        
        return shareText;
    }

    generateFileName() {
        const date = new Date().toISOString().split('T')[0];
        const constellation = this.currentConstellation ? 
            `_${this.currentConstellation.nameEn}` : '';
        const theme = `_${this.currentTheme}`;
        
        return `StarMap${constellation}${theme}_${date}.png`;
    }

    updateShareData() {
        this.shareData = {
            constellation: this.currentConstellation,
            location: this.userLocation,
            date: new Date(),
            theme: this.currentTheme
        };
    }

    // Achievement System Methods
    initializeAchievementSystem() {
        // Create achievement panel
        const achievementPanel = document.createElement('div');
        achievementPanel.className = 'achievement-panel';
        achievementPanel.innerHTML = `
            <h4>🏆 Thành tựu (${this.getUnlockedCount()}/${Object.keys(this.achievements).length})</h4>
            <div class="achievement-grid">
                ${Object.entries(this.achievements).map(([key, achievement]) => `
                    <div class="achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}" 
                         title="${achievement.description}">
                        <span class="achievement-emoji">${achievement.emoji}</span>
                        <span class="achievement-name">${achievement.name}</span>
                    </div>
                `).join('')}
            </div>
            <div class="achievement-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${this.getProgressPercentage()}%"></div>
                </div>
                <span class="progress-text">${this.getProgressPercentage()}% hoàn thành</span>
            </div>
        `;
        
        const controlsPanel = document.querySelector('.controls-panel');
        controlsPanel.appendChild(achievementPanel);
        
        // Check initial achievements
        this.checkTimeBasedAchievements();
    }

    unlockAchievement(achievementKey) {
        if (this.achievements[achievementKey] && !this.achievements[achievementKey].unlocked) {
            this.achievements[achievementKey].unlocked = true;
            
            // Show achievement notification
            this.showAchievementNotification(this.achievements[achievementKey]);
            
            // Play achievement sound
            if (this.audioEnabled) {
                this.audioSystem.playUISound('constellation');
            }
            
            // Update achievement display
            this.updateAchievementDisplay();
            
            // Check for completionist achievement
            this.checkCompletionistAchievement();
            
            // Save to localStorage
            this.saveAchievements();
        }
    }

    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <span class="achievement-large-emoji">${achievement.emoji}</span>
                <div class="achievement-text">
                    <h4>🎉 Thành tựu mở khóa!</h4>
                    <p><strong>${achievement.name}</strong></p>
                    <p>${achievement.description}</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }

    updateAchievementDisplay() {
        const achievementPanel = document.querySelector('.achievement-panel');
        if (achievementPanel) {
            const newPanel = document.createElement('div');
            newPanel.className = 'achievement-panel';
            newPanel.innerHTML = `
                <h4>🏆 Thành tựu (${this.getUnlockedCount()}/${Object.keys(this.achievements).length})</h4>
                <div class="achievement-grid">
                    ${Object.entries(this.achievements).map(([key, achievement]) => `
                        <div class="achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}" 
                             title="${achievement.description}">
                            <span class="achievement-emoji">${achievement.emoji}</span>
                            <span class="achievement-name">${achievement.name}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="achievement-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${this.getProgressPercentage()}%"></div>
                    </div>
                    <span class="progress-text">${this.getProgressPercentage()}% hoàn thành</span>
                </div>
            `;
            
            achievementPanel.parentNode.replaceChild(newPanel, achievementPanel);
        }
    }

    getUnlockedCount() {
        return Object.values(this.achievements).filter(a => a.unlocked).length;
    }

    getProgressPercentage() {
        return Math.round((this.getUnlockedCount() / Object.keys(this.achievements).length) * 100);
    }

    checkCompletionistAchievement() {
        const otherAchievements = Object.keys(this.achievements).filter(key => key !== 'completionist');
        const allOthersUnlocked = otherAchievements.every(key => this.achievements[key].unlocked);
        
        if (allOthersUnlocked) {
            this.unlockAchievement('completionist');
        }
    }

    checkTimeBasedAchievements() {
        const hour = new Date().getHours();
        if (hour >= 22 || hour <= 6) {
            this.unlockAchievement('nightOwl');
        }
    }

    checkConstellationAchievements(constellationKey) {
        // Track discovered constellations
        if (!this.discoveredConstellations.has(constellationKey)) {
            this.discoveredConstellations.add(constellationKey);
            
            // First constellation achievement
            if (this.discoveredConstellations.size === 1) {
                this.unlockAchievement('firstConstellation');
            }
        }
        
        // Check zodiac achievements
        if (constellations[constellationKey]) {
            this.viewedZodiacSigns.add(constellationKey);
            if (this.viewedZodiacSigns.size === 12) {
                this.unlockAchievement('zodiacExplorer');
            }
        }
    }

    checkMythologyAchievement(constellationKey) {
        this.mythologyReads.add(constellationKey);
        if (this.mythologyReads.size >= 10) {
            this.unlockAchievement('mythologyBuff');
        }
    }

    saveAchievements() {
        const achievementData = {
            achievements: this.achievements,
            discoveredConstellations: Array.from(this.discoveredConstellations),
            viewedZodiacSigns: Array.from(this.viewedZodiacSigns),
            mythologyReads: Array.from(this.mythologyReads),
            themesUsed: Array.from(this.themesUsed)
        };
        localStorage.setItem('starMapAchievements', JSON.stringify(achievementData));
    }

    loadAchievements() {
        const saved = localStorage.getItem('starMapAchievements');
        if (saved) {
            const data = JSON.parse(saved);
            this.achievements = { ...this.achievements, ...data.achievements };
            this.discoveredConstellations = new Set(data.discoveredConstellations || []);
            this.viewedZodiacSigns = new Set(data.viewedZodiacSigns || []);
            this.mythologyReads = new Set(data.mythologyReads || []);
            this.themesUsed = new Set(data.themesUsed || ['space']);
        }
    }

    // Theme System Methods
    initializeThemeSystem() {
        // Create theme selector
        const themeSelector = document.createElement('div');
        themeSelector.className = 'theme-selector';
        themeSelector.innerHTML = `
            <h4>🎨 Chủ đề giao diện</h4>
            <div class="theme-options">
                ${Object.entries(this.themes).map(([key, theme]) => `
                    <button class="theme-btn ${key === this.currentTheme ? 'active' : ''}" 
                            onclick="starMapApp.changeTheme('${key}')"
                            title="${theme.name}">
                        ${theme.emoji}
                    </button>
                `).join('')}
            </div>
        `;
        
        const controlsPanel = document.querySelector('.controls-panel');
        controlsPanel.appendChild(themeSelector);
        
        // Apply current theme
        this.applyTheme(this.currentTheme);
    }

    changeTheme(themeName) {
        if (!this.themes[themeName]) return;
        
        this.currentTheme = themeName;
        this.applyTheme(themeName);
        
        // Track theme usage for achievements
        this.themesUsed.add(themeName);
        if (this.themesUsed.size >= 4) {
            this.unlockAchievement('themeCollector');
        }
        
        // Update active theme button
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[onclick="starMapApp.changeTheme('${themeName}')"]`).classList.add('active');
        
        // Play theme change sound
        if (this.audioEnabled) {
            this.audioSystem.playUISound('constellation');
        }
        
        this.showMessage(`🎨 Đã chuyển sang chủ đề: ${this.themes[themeName].name}`, 'success');
    }

    applyTheme(themeName) {
        const theme = this.themes[themeName];
        const root = document.documentElement;
        
        // Apply CSS custom properties
        root.style.setProperty('--primary-color', theme.primary);
        root.style.setProperty('--secondary-color', theme.secondary);
        root.style.setProperty('--background-gradient', theme.background);
        root.style.setProperty('--card-bg', theme.cardBg);
        
        // Update body background
        document.body.style.background = theme.background;
        
        // Animate theme transition
        document.body.style.transition = 'all 0.5s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 500);
        
        // Redraw canvas with new theme colors
        this.redrawCurrentMap();
    }

    // GPS Location Methods
    requestUserLocation() {
        if (!navigator.geolocation) {
            this.showMessage('Trình duyệt không hỗ trợ định vị GPS', 'error');
            return;
        }

        // Show loading message
        this.showMessage('Đang yêu cầu quyền truy cập vị trí...', 'info');

        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutes
        };

        navigator.geolocation.getCurrentPosition(
            (position) => this.onLocationSuccess(position),
            (error) => this.onLocationError(error),
            options
        );
    }

    onLocationSuccess(position) {
        this.userLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
        };
        this.locationAccuracy = position.coords.accuracy;
        this.locationPermission = true;

        // Show success message with location info
        const city = this.getCityFromCoordinates(this.userLocation.lat, this.userLocation.lng);
        this.showMessage(`📍 Vị trí đã được xác định: ${city}`, 'success');

        // Update location display
        this.updateLocationDisplay();

        // Redraw star map with accurate positioning
        this.redrawCurrentMap();

        // Enable location-based features
        this.enableLocationFeatures();
        
        // Unlock location achievement
        this.unlockAchievement('locationMaster');
    }

    onLocationError(error) {
        let message = 'Không thể xác định vị trí: ';
        
        switch(error.code) {
            case error.PERMISSION_DENIED:
                message += 'Người dùng từ chối chia sẻ vị trí';
                break;
            case error.POSITION_UNAVAILABLE:
                message += 'Thông tin vị trí không khả dụng';
                break;
            case error.TIMEOUT:
                message += 'Hết thời gian chờ định vị';
                break;
            default:
                message += 'Lỗi không xác định';
                break;
        }
        
        this.showMessage(message, 'warning');
        
        // Use default location but inform user
        this.showMessage('Sử dụng vị trí mặc định: New York, USA', 'info');
    }

    getCityFromCoordinates(lat, lng) {
        // Simple city mapping for common coordinates
        const cities = [
            { name: 'Hà Nội, Việt Nam', lat: 21.0285, lng: 105.8542, radius: 1 },
            { name: 'TP.HCM, Việt Nam', lat: 10.8231, lng: 106.6297, radius: 1 },
            { name: 'Đà Nẵng, Việt Nam', lat: 16.0471, lng: 108.2068, radius: 1 },
            { name: 'New York, USA', lat: 40.7128, lng: -74.0060, radius: 1 },
            { name: 'London, UK', lat: 51.5074, lng: -0.1278, radius: 1 },
            { name: 'Tokyo, Japan', lat: 35.6762, lng: 139.6503, radius: 1 },
            { name: 'Paris, France', lat: 48.8566, lng: 2.3522, radius: 1 }
        ];

        for (const city of cities) {
            const distance = this.calculateDistance(lat, lng, city.lat, city.lng);
            if (distance <= city.radius) {
                return city.name;
            }
        }

        return `${lat.toFixed(2)}°, ${lng.toFixed(2)}°`;
    }

    calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLng/2) * Math.sin(dLng/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }

    updateLocationDisplay() {
        // Create or update location display
        let locationDisplay = document.getElementById('locationDisplay');
        if (!locationDisplay) {
            locationDisplay = document.createElement('div');
            locationDisplay.id = 'locationDisplay';
            locationDisplay.className = 'location-display';
            
            const controlsPanel = document.querySelector('.controls-panel');
            controlsPanel.appendChild(locationDisplay);
        }

        const city = this.getCityFromCoordinates(this.userLocation.lat, this.userLocation.lng);
        const accuracy = this.locationAccuracy ? `±${Math.round(this.locationAccuracy)}m` : '';
        
        locationDisplay.innerHTML = `
            <div class="location-info">
                <h4>📍 Vị trí hiện tại</h4>
                <p><strong>${city}</strong></p>
                <p class="coordinates">${this.userLocation.lat.toFixed(4)}°N, ${Math.abs(this.userLocation.lng).toFixed(4)}°${this.userLocation.lng >= 0 ? 'E' : 'W'}</p>
                ${accuracy ? `<p class="accuracy">Độ chính xác: ${accuracy}</p>` : ''}
                <button onclick="starMapApp.requestUserLocation()" class="refresh-location-btn">🔄 Cập nhật vị trí</button>
            </div>
        `;
    }

    enableLocationFeatures() {
        // Add location-based features
        this.showMessage('✨ Đã kích hoạt các tính năng dựa trên vị trí!', 'success');
        
        // Could add features like:
        // - Local viewing times for celestial events
        // - Altitude/azimuth calculations
        // - Constellation visibility predictions
        // - Local astronomy clubs/observatories
    }

    // Calculate Local Sidereal Time for accurate star positioning
    calculateLocalSiderealTime(date = new Date()) {
        const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
        const j2000 = new Date(Date.UTC(2000, 0, 1, 12, 0, 0));
        const daysSinceJ2000 = (utc - j2000.getTime()) / (1000 * 60 * 60 * 24);
        
        // Greenwich Mean Sidereal Time
        let gmst = 18.697374558 + 24.06570982441908 * daysSinceJ2000;
        gmst = gmst % 24;
        if (gmst < 0) gmst += 24;
        
        // Local Sidereal Time
        const lst = (gmst + this.userLocation.lng / 15) % 24;
        return lst < 0 ? lst + 24 : lst;
    }
}

// Khởi tạo ứng dụng khi DOM đã sẵn sàng
let starMapApp;
document.addEventListener('DOMContentLoaded', () => {
    starMapApp = new StarMapApp();
});
