// 명함 인터랙션 기능
class BusinessCard {
    constructor() {
        this.card = document.querySelector('.business-card');
        this.flipBtn = document.getElementById('flip-btn');
        this.printBtn = document.getElementById('print-btn');
        this.isFlipped = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.addHoverEffects();
    }
    
    bindEvents() {
        // 카드 클릭으로 뒤집기
        this.card.addEventListener('click', () => {
            this.flipCard();
        });
        
        // 뒤집기 버튼
        this.flipBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.flipCard();
        });
        
        // 인쇄 버튼
        this.printBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.printCard();
        });
        
        // 키보드 이벤트
        document.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                this.flipCard();
            }
            if (e.key === 'p' || e.key === 'P') {
                e.preventDefault();
                this.printCard();
            }
        });
    }
    
    flipCard() {
        this.isFlipped = !this.isFlipped;
        
        if (this.isFlipped) {
            this.card.classList.add('flipped');
            this.flipBtn.textContent = '앞면 보기';
        } else {
            this.card.classList.remove('flipped');
            this.flipBtn.textContent = '뒷면 보기';
        }
        
        // 부드러운 애니메이션을 위한 지연
        setTimeout(() => {
            this.addFlipAnimation();
        }, 50);
    }
    
    addFlipAnimation() {
        this.card.style.transition = 'transform 0.6s ease-in-out';
        
        setTimeout(() => {
            this.card.style.transition = '';
        }, 600);
    }
    
    printCard() {
        // 인쇄 전에 카드를 앞면으로 설정
        if (this.isFlipped) {
            this.flipCard();
            setTimeout(() => {
                window.print();
            }, 100);
        } else {
            window.print();
        }
    }
    
    addHoverEffects() {
        // 카드에 마우스 오버 시 미세한 회전 효과
        this.card.addEventListener('mouseenter', () => {
            this.card.style.transition = 'all 0.3s ease';
        });
        
        this.card.addEventListener('mouseleave', () => {
            this.card.style.transition = 'all 0.3s ease';
        });
    }
}

// QR 코드 생성 기능 (간단한 패턴)
class QRCodeGenerator {
    constructor() {
        this.generateQRPattern();
    }
    
    generateQRPattern() {
        const qrPattern = document.querySelector('.qr-pattern');
        if (!qrPattern) return;
        
        // 간단한 QR 패턴 생성
        const size = 40;
        const pattern = this.createPattern(size);
        
        qrPattern.style.background = pattern;
    }
    
    createPattern(size) {
        const gridSize = 8;
        const cellSize = size / gridSize;
        let pattern = '';
        
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                const isBlack = (i + j) % 3 === 0 || (i * j) % 5 === 0;
                const x = j * cellSize;
                const y = i * cellSize;
                
                if (isBlack) {
                    pattern += `linear-gradient(45deg, transparent ${x}px ${y}px, white ${x}px ${y}px, white ${x + cellSize}px ${y + cellSize}px, transparent ${x + cellSize}px ${y + cellSize}px),`;
                }
            }
        }
        
        return pattern.slice(0, -1) || 'linear-gradient(45deg, transparent 40%, white 40%, white 60%, transparent 60%)';
    }
}

// 명함 정보 편집 기능
class CardEditor {
    constructor() {
        this.editMode = false;
        this.originalContent = {};
        this.init();
    }
    
    init() {
        this.makeEditable();
        this.addEditButton();
    }
    
    makeEditable() {
        const editableElements = [
            { selector: '.name', type: 'text' },
            { selector: '.name-eng', type: 'text' },
            { selector: '.position', type: 'text' },
            { selector: '.department', type: 'text' },
            { selector: '.contact-text', type: 'text' }
        ];
        
        editableElements.forEach(({ selector, type }) => {
            const element = document.querySelector(selector);
            if (element) {
                element.setAttribute('contenteditable', 'true');
                element.addEventListener('blur', () => this.saveContent());
                element.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        element.blur();
                    }
                });
            }
        });
    }
    
    addEditButton() {
        const controls = document.querySelector('.controls');
        const editBtn = document.createElement('button');
        editBtn.textContent = '편집하기';
        editBtn.id = 'edit-btn';
        editBtn.addEventListener('click', () => this.toggleEditMode());
        controls.appendChild(editBtn);
    }
    
    toggleEditMode() {
        this.editMode = !this.editMode;
        const editBtn = document.getElementById('edit-btn');
        
        if (this.editMode) {
            editBtn.textContent = '편집 완료';
            editBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
            this.highlightEditable();
        } else {
            editBtn.textContent = '편집하기';
            editBtn.style.background = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
            this.removeHighlight();
        }
    }
    
    highlightEditable() {
        const editableElements = document.querySelectorAll('[contenteditable="true"]');
        editableElements.forEach(el => {
            el.style.outline = '2px dashed #007bff';
            el.style.backgroundColor = '#f8f9fa';
        });
    }
    
    removeHighlight() {
        const editableElements = document.querySelectorAll('[contenteditable="true"]');
        editableElements.forEach(el => {
            el.style.outline = 'none';
            el.style.backgroundColor = 'transparent';
        });
    }
    
    saveContent() {
        // 로컬 스토리지에 저장
        const cardData = {
            name: document.querySelector('.name').textContent,
            nameEng: document.querySelector('.name-eng').textContent,
            position: document.querySelector('.position').textContent,
            department: document.querySelector('.department').textContent,
            phone: document.querySelector('.contact-item:nth-child(1) .contact-text').textContent,
            email: document.querySelector('.contact-item:nth-child(2) .contact-text').textContent
        };
        
        localStorage.setItem('businessCardData', JSON.stringify(cardData));
    }
    
    loadContent() {
        const savedData = localStorage.getItem('businessCardData');
        if (savedData) {
            const data = JSON.parse(savedData);
            document.querySelector('.name').textContent = data.name;
            document.querySelector('.name-eng').textContent = data.nameEng;
            document.querySelector('.position').textContent = data.position;
            document.querySelector('.department').textContent = data.department;
            document.querySelector('.contact-item:nth-child(1) .contact-text').textContent = data.phone;
            document.querySelector('.contact-item:nth-child(2) .contact-text').textContent = data.email;
        }
    }
}

// 애니메이션 효과
class AnimationEffects {
    constructor() {
        this.init();
    }
    
    init() {
        this.addCardAnimations();
        this.addButtonEffects();
    }
    
    addCardAnimations() {
        const card = document.querySelector('.business-card');
        
        // 카드 등장 애니메이션
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, 100);
    }
    
    addButtonEffects() {
        const buttons = document.querySelectorAll('.controls button');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-2px) scale(1.05)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) scale(1)';
            });
            
            button.addEventListener('mousedown', () => {
                button.style.transform = 'translateY(0) scale(0.95)';
            });
            
            button.addEventListener('mouseup', () => {
                button.style.transform = 'translateY(-2px) scale(1.05)';
            });
        });
    }
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', () => {
    new BusinessCard();
    new QRCodeGenerator();
    new CardEditor();
    new AnimationEffects();
    
    // 저장된 데이터 로드
    const editor = new CardEditor();
    editor.loadContent();
});

// 반응형 처리
window.addEventListener('resize', () => {
    const card = document.querySelector('.business-card');
    if (window.innerWidth < 480) {
        card.style.transform = 'scale(0.9)';
    } else {
        card.style.transform = 'scale(1)';
    }
});
