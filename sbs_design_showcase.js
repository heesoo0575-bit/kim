// SBS 홈페이지 디자인 분석 JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initInteractions();
    initScrollEffects();
});

// 애니메이션 초기화
function initAnimations() {
    // 컬러 스와치 호버 효과
    const colorSwatches = document.querySelectorAll('.color-swatch');
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(10deg)';
            this.style.transition = 'all 0.3s ease';
        });
        
        swatch.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // 로고 애니메이션
    const logoCircles = document.querySelectorAll('.logo-circle');
    logoCircles.forEach(circle => {
        circle.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease-in-out';
        });
    });

    // 시스템 아이템 호버 효과
    const systemItems = document.querySelectorAll('.system-item');
    systemItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 인터랙션 초기화
function initInteractions() {
    // 네비게이션 메뉴
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 활성 상태 토글
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // 부드러운 스크롤 효과
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 버튼 클릭 효과
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // 리플 효과
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // 카드 클릭 효과
    const cards = document.querySelectorAll('.news-card, .channel-item');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// 스크롤 효과 초기화
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // 컬러 팔레트 순차 애니메이션
                if (entry.target.classList.contains('color-grid')) {
                    const colorItems = entry.target.querySelectorAll('.color-item');
                    colorItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
                
                // 채널 아이템 순차 애니메이션
                if (entry.target.classList.contains('channel-grid')) {
                    const channelItems = entry.target.querySelectorAll('.channel-item');
                    channelItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 150);
                    });
                }
            }
        });
    }, observerOptions);

    // 관찰할 요소들
    const elementsToObserve = document.querySelectorAll('.color-palette, .logo-analysis, .design-system, .anniversary-branding, .channel-designs, .ui-components, .responsive-design');
    elementsToObserve.forEach(element => {
        observer.observe(element);
    });
}

// CSS 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .color-item {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .channel-item {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .visible .color-item {
        opacity: 1;
        transform: translateY(0);
    }
    
    .visible .channel-item {
        opacity: 1;
        transform: translateY(0);
    }
    
    .main-nav a.active {
        background: rgba(255, 255, 255, 0.3);
        transform: translateY(-2px);
    }
    
    /* 호버 효과 개선 */
    .color-item:hover .color-swatch {
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    }
    
    .system-item:hover .system-icon {
        animation: bounce 0.6s ease;
    }
    
    @keyframes bounce {
        0%, 20%, 60%, 100% { transform: translateY(0); }
        40% { transform: translateY(-10px); }
        80% { transform: translateY(-5px); }
    }
    
    /* 디바이스 애니메이션 */
    .device:hover .device-screen {
        transform: scale(1.05);
        transition: transform 0.3s ease;
    }
    
    .device-screen {
        transition: transform 0.3s ease;
    }
    
    /* 로고 회전 효과 */
    .logo-circle:hover {
        animation: rotate 0.6s ease-in-out;
    }
    
    @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    /* 그라데이션 애니메이션 */
    .anniversary-branding {
        background: linear-gradient(-45deg, #FF6B00, #FF8E53, #00B4DB, #4FC3F7);
        background-size: 400% 400%;
        animation: gradientShift 8s ease infinite;
    }
    
    @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
    
    /* 텍스트 타이핑 효과 */
    .brand-analysis h1 {
        overflow: hidden;
        border-right: 2px solid #FF6B00;
        white-space: nowrap;
        animation: typing 3s steps(40, end), blink-caret 0.75s step-end infinite;
    }
    
    @keyframes typing {
        from { width: 0; }
        to { width: 100%; }
    }
    
    @keyframes blink-caret {
        from, to { border-color: transparent; }
        50% { border-color: #FF6B00; }
    }
`;

document.head.appendChild(style);

// 디바이스 미리보기 인터랙션
function initDevicePreview() {
    const devices = document.querySelectorAll('.device');
    
    devices.forEach(device => {
        device.addEventListener('mouseenter', function() {
            const screen = this.querySelector('.device-screen');
            screen.style.boxShadow = '0 0 20px rgba(255, 107, 0, 0.5)';
        });
        
        device.addEventListener('mouseleave', function() {
            const screen = this.querySelector('.device-screen');
            screen.style.boxShadow = 'none';
        });
    });
}

// 컬러 팔레트 복사 기능
function initColorCopy() {
    const colorItems = document.querySelectorAll('.color-item');
    
    colorItems.forEach(item => {
        item.addEventListener('click', function() {
            const colorCode = this.querySelector('p').textContent;
            navigator.clipboard.writeText(colorCode).then(() => {
                // 복사 성공 알림
                const notification = document.createElement('div');
                notification.textContent = `색상 코드 ${colorCode}가 복사되었습니다!`;
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #FF6B00;
                    color: white;
                    padding: 15px 20px;
                    border-radius: 10px;
                    z-index: 1000;
                    animation: slideIn 0.3s ease;
                `;
                
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.remove();
                }, 3000);
            });
        });
    });
}

// 초기화 함수들 실행
initDevicePreview();
initColorCopy();

// 스크롤 진행률 표시
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #FF6B00, #00B4DB);
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

initScrollProgress();
