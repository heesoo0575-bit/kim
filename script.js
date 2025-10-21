// 고양이 상태 관리
class CatState {
    constructor() {
        this.hunger = 50;
        this.energy = 80;
        this.mood = 'happy';
        this.isSleeping = false;
        this.isPlaying = false;
    }

    updateHunger(change) {
        this.hunger = Math.max(0, Math.min(100, this.hunger + change));
        this.updateDisplay();
    }

    updateEnergy(change) {
        this.energy = Math.max(0, Math.min(100, this.energy + change));
        this.updateDisplay();
    }

    updateMood(newMood) {
        this.mood = newMood;
        this.updateMoodDisplay();
    }

    updateDisplay() {
        document.getElementById('hunger-level').textContent = this.hunger;
        document.getElementById('energy-level').textContent = this.energy;
    }

    updateMoodDisplay() {
        const moodElement = document.querySelector('.mood');
        const moodEmojis = {
            'happy': '😊 행복한 강아지',
            'sleepy': '😴 졸린 강아지',
            'hungry': '😋 배고픈 강아지',
            'playful': '🐶 장난꾸러기 강아지',
            'purring': '😌 만족한 강아지'
        };
        moodElement.textContent = moodEmojis[this.mood] || '😊 행복한 강아지';
    }
}

// 고양이 애니메이션 클래스
class CatAnimations {
    constructor() {
        this.cat = document.querySelector('.cat');
        this.catHead = document.querySelector('.cat-head');
        this.eyes = document.querySelectorAll('.eye');
        this.pupils = document.querySelectorAll('.pupil');
    }

    // 쓰다듬기 애니메이션
    pet() {
        this.cat.style.animation = 'purr 0.5s ease-in-out 3';
        this.catHead.style.animation = 'purr 0.5s ease-in-out 3';
        
        // 눈을 감았다 뜨는 애니메이션
        this.eyes.forEach(eye => {
            eye.style.animation = 'blink 0.3s ease-in-out 2';
        });

        setTimeout(() => {
            this.cat.style.animation = 'float 3s ease-in-out infinite';
            this.catHead.style.animation = '';
            this.eyes.forEach(eye => {
                eye.style.animation = 'blink 4s infinite';
            });
        }, 1500);
    }

    // 먹이주기 애니메이션
    feed() {
        this.cat.style.animation = 'eat 0.8s ease-in-out 2';
        
        // 눈이 반짝이는 효과
        this.eyes.forEach(eye => {
            eye.style.background = '#ffff99';
            setTimeout(() => {
                eye.style.background = 'white';
            }, 800);
        });

        setTimeout(() => {
            this.cat.style.animation = 'float 3s ease-in-out infinite';
        }, 1600);
    }

    // 놀아주기 애니메이션
    play() {
        this.cat.style.animation = 'happy-bounce 0.6s ease-in-out 3';
        
        // 눈이 커지는 효과
        this.eyes.forEach(eye => {
            eye.style.transform = 'scale(1.2)';
            setTimeout(() => {
                eye.style.transform = 'scale(1)';
            }, 1800);
        });

        // 동공이 움직이는 효과
        this.pupils.forEach(pupil => {
            pupil.style.animation = 'look-around 0.5s ease-in-out infinite';
            setTimeout(() => {
                pupil.style.animation = 'look-around 5s infinite';
            }, 1800);
        });

        setTimeout(() => {
            this.cat.style.animation = 'float 3s ease-in-out infinite';
        }, 1800);
    }

    // 잠자기 애니메이션
    sleep() {
        this.cat.style.animation = 'none';
        this.eyes.forEach(eye => {
            eye.style.animation = 'none';
            eye.style.transform = 'scaleY(0.1)';
        });
    }

    // 깨우기 애니메이션
    wakeUp() {
        this.cat.style.animation = 'float 3s ease-in-out infinite';
        this.eyes.forEach(eye => {
            eye.style.animation = 'blink 4s infinite';
            eye.style.transform = 'scaleY(1)';
        });
    }

    // 사랑 표현 애니메이션
    showLove() {
        this.cat.style.animation = 'purr 0.8s ease-in-out 2, happy-bounce 0.6s ease-in-out 2';
        this.catHead.style.animation = 'purr 0.8s ease-in-out 2';
        
        // 눈이 하트 모양으로 변하는 효과
        this.eyes.forEach(eye => {
            eye.style.background = 'linear-gradient(45deg, #ff6b9d, #ff8fab)';
            setTimeout(() => {
                eye.style.background = 'white';
            }, 1600);
        });

        setTimeout(() => {
            this.cat.style.animation = 'float 3s ease-in-out infinite';
            this.catHead.style.animation = '';
        }, 1600);
    }

    // 마법 효과 애니메이션
    magicEffect() {
        this.cat.style.animation = 'button-spin 1s ease-in-out, happy-bounce 0.6s ease-in-out 2';
        
        // 눈이 반짝이는 효과
        this.eyes.forEach(eye => {
            eye.style.background = 'linear-gradient(45deg, #ffd700, #ffed4e)';
            eye.style.boxShadow = '0 0 20px #ffd700';
            setTimeout(() => {
                eye.style.background = 'white';
                eye.style.boxShadow = 'none';
            }, 2000);
        });

        setTimeout(() => {
            this.cat.style.animation = 'float 3s ease-in-out infinite';
        }, 2000);
    }

    // 춤추기 애니메이션
    dance() {
        // 전체 고양이 춤 애니메이션
        this.cat.style.animation = 'dance 0.8s ease-in-out 6';
        
        // 머리 춤 애니메이션
        this.catHead.style.animation = 'dance-head 0.6s ease-in-out 8';
        
        // 몸 춤 애니메이션
        const catBody = document.querySelector('.cat-body');
        catBody.style.animation = 'dance-body 0.7s ease-in-out 7';
        
        // 꼬리 춤 애니메이션
        const tail = document.querySelector('.tail');
        tail.style.animation = 'dance-tail 0.5s ease-in-out 10';
        
        // 눈 춤 애니메이션
        this.eyes.forEach(eye => {
            eye.style.animation = 'dance-eyes 0.4s ease-in-out 12';
        });
        
        // 발 춤 애니메이션
        const paws = document.querySelectorAll('.paw');
        paws.forEach(paw => {
            paw.style.animation = 'dance-paws 0.6s ease-in-out 8';
        });
        
        // 5초 후 원래 애니메이션으로 복귀
        setTimeout(() => {
            this.cat.style.animation = 'float 3s ease-in-out infinite';
            this.catHead.style.animation = '';
            catBody.style.animation = '';
            tail.style.animation = 'tail-wag 2s ease-in-out infinite';
            this.eyes.forEach(eye => {
                eye.style.animation = 'blink 4s infinite';
            });
            paws.forEach(paw => {
                paw.style.animation = '';
            });
        }, 5000);
    }
}

// 사운드 효과 클래스
class SoundEffects {
    constructor() {
        this.audioContext = null;
        this.initAudio();
    }

    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    }

    // 고양이 소리 생성
    playSound(frequency, duration, type = 'sine') {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    // 멍멍 소리 (강아지)
    meow() {
        this.playSound(400, 0.3);
        setTimeout(() => this.playSound(350, 0.25), 150);
        setTimeout(() => this.playSound(400, 0.2), 350);
    }

    // 꼬리 흔들기 소리 (강아지)
    purr() {
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                this.playSound(200 + Math.random() * 80, 0.08, 'sawtooth');
            }, i * 150);
        }
    }

    // 먹이 소리
    eat() {
        this.playSound(400, 0.1);
        setTimeout(() => this.playSound(500, 0.1), 150);
        setTimeout(() => this.playSound(300, 0.1), 300);
    }

    // 춤 음악
    danceMusic() {
        // 리듬감 있는 춤 음악 생성
        const notes = [523, 659, 784, 659, 523, 440, 392, 440]; // C5, E5, G5, E5, C5, A4, G4, A4
        notes.forEach((note, index) => {
            setTimeout(() => {
                this.playSound(note, 0.2, 'square');
                // 하모니 추가
                if (index % 2 === 0) {
                    setTimeout(() => this.playSound(note * 1.5, 0.15, 'sine'), 50);
                }
            }, index * 200);
        });
        
        // 드럼 비트 추가
        setTimeout(() => this.playSound(100, 0.1, 'sawtooth'), 100);
        setTimeout(() => this.playSound(80, 0.1, 'sawtooth'), 300);
        setTimeout(() => this.playSound(120, 0.1, 'sawtooth'), 500);
        setTimeout(() => this.playSound(90, 0.1, 'sawtooth'), 700);
        setTimeout(() => this.playSound(110, 0.1, 'sawtooth'), 900);
        setTimeout(() => this.playSound(85, 0.1, 'sawtooth'), 1100);
    }
}

// 메인 애플리케이션 클래스
class CatApp {
    constructor() {
        this.catState = new CatState();
        this.animations = new CatAnimations();
        this.sounds = new SoundEffects();
        this.init();
    }

    init() {
        this.bindEvents();
        this.startAutoDecay();
        this.updateMoodBasedOnStats();
    }

    bindEvents() {
        // 버튼 이벤트 바인딩
        document.getElementById('pet-btn').addEventListener('click', () => this.pet());
        document.getElementById('feed-btn').addEventListener('click', () => this.feed());
        document.getElementById('play-btn').addEventListener('click', () => this.play());
        document.getElementById('dance-btn').addEventListener('click', () => this.dance());

        // 움직이는 버튼 이벤트 바인딩
        document.getElementById('love-btn').addEventListener('click', () => this.showLove());
        document.getElementById('magic-btn').addEventListener('click', () => this.magicEffect());

        // 고양이 클릭 이벤트
        document.querySelector('.cat').addEventListener('click', () => this.randomAction());
    }

    // 쓰다듬기
    pet() {
        this.animations.pet();
        this.sounds.purr();
        this.catState.updateMood('purring');
        this.catState.updateEnergy(5);
        
        // 3초 후 기분이 좋아짐
        setTimeout(() => {
            this.catState.updateMood('happy');
        }, 3000);
    }

    // 먹이주기
    feed() {
        this.animations.feed();
        this.sounds.eat();
        this.catState.updateHunger(-30);
        this.catState.updateMood('happy');
        this.catState.updateEnergy(10);
    }

    // 놀아주기
    play() {
        if (this.catState.energy < 20) {
            this.catState.updateMood('sleepy');
            return;
        }
        
        this.animations.play();
        this.sounds.meow();
        this.catState.updateEnergy(-15);
        this.catState.updateMood('playful');
        
        // 2초 후 기분이 좋아짐
        setTimeout(() => {
            this.catState.updateMood('happy');
        }, 2000);
    }

    // 춤추기
    dance() {
        if (this.catState.energy < 30) {
            this.catState.updateMood('sleepy');
            return;
        }
        
        this.animations.dance();
        this.sounds.danceMusic();
        this.catState.updateEnergy(-25);
        this.catState.updateMood('playful');
        
        // 5초 후 기분이 좋아짐
        setTimeout(() => {
            this.catState.updateMood('happy');
        }, 5000);
    }

    // 사랑 표현하기
    showLove() {
        this.animations.showLove();
        this.sounds.purr();
        this.catState.updateMood('purring');
        this.catState.updateEnergy(10);
        this.catState.updateHunger(-5);
        
        // 하트 이펙트 생성
        this.createHeartEffect();
        
        // 3초 후 기분이 좋아짐
        setTimeout(() => {
            this.catState.updateMood('happy');
        }, 3000);
    }

    // 마법 효과
    magicEffect() {
        this.animations.magicEffect();
        this.sounds.meow();
        this.catState.updateMood('playful');
        this.catState.updateEnergy(20);
        this.catState.updateHunger(-10);
        
        // 별 이펙트 생성
        this.createStarEffect();
        
        // 버튼 회전 애니메이션
        const magicBtn = document.getElementById('magic-btn');
        magicBtn.style.animation = 'button-spin 1s ease-in-out';
        setTimeout(() => {
            magicBtn.style.animation = 'float-buttons 4s ease-in-out infinite';
        }, 1000);
        
        // 2초 후 기분이 좋아짐
        setTimeout(() => {
            this.catState.updateMood('happy');
        }, 2000);
    }

    // 하트 이펙트 생성
    createHeartEffect() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💕';
                heart.style.position = 'absolute';
                heart.style.fontSize = '20px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '1000';
                heart.style.left = Math.random() * 400 + 'px';
                heart.style.top = Math.random() * 300 + 'px';
                heart.style.animation = 'heart-float 2s ease-out forwards';
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    document.body.removeChild(heart);
                }, 2000);
            }, i * 200);
        }
    }

    // 별 이펙트 생성
    createStarEffect() {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const star = document.createElement('div');
                star.innerHTML = '✨';
                star.style.position = 'absolute';
                star.style.fontSize = '16px';
                star.style.pointerEvents = 'none';
                star.style.zIndex = '1000';
                star.style.left = Math.random() * 400 + 'px';
                star.style.top = Math.random() * 300 + 'px';
                star.style.animation = 'star-sparkle 1.5s ease-out forwards';
                
                document.body.appendChild(star);
                
                setTimeout(() => {
                    document.body.removeChild(star);
                }, 1500);
            }, i * 100);
        }
    }

    // 랜덤 액션 (고양이 클릭 시)
    randomAction() {
        const actions = ['pet', 'play', 'dance'];
        const randomAction = actions[Math.floor(Math.random() * actions.length)];
        this[randomAction]();
    }

    // 자동 상태 감소
    startAutoDecay() {
        setInterval(() => {
            this.catState.updateHunger(2);
            this.catState.updateEnergy(-1);
            this.updateMoodBasedOnStats();
        }, 5000); // 5초마다
    }

    // 상태에 따른 기분 업데이트
    updateMoodBasedOnStats() {
        if (this.catState.hunger > 80) {
            this.catState.updateMood('hungry');
        } else if (this.catState.energy < 20) {
            this.catState.updateMood('sleepy');
            this.animations.sleep();
        } else if (this.catState.energy > 20 && this.catState.mood === 'sleepy') {
            this.animations.wakeUp();
            this.catState.updateMood('happy');
        } else if (this.catState.hunger < 30 && this.catState.energy > 50) {
            this.catState.updateMood('playful');
        } else if (this.catState.hunger < 50 && this.catState.energy > 30) {
            this.catState.updateMood('happy');
        }
    }
}

// 페이지 로드 시 앱 시작
document.addEventListener('DOMContentLoaded', () => {
    new CatApp();
});

// 추가 인터랙션 효과
document.addEventListener('mousemove', (e) => {
    const cat = document.querySelector('.cat');
    const rect = cat.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    
    // 고양이가 마우스를 따라 시선을 돌림
    const pupils = document.querySelectorAll('.pupil');
    pupils.forEach(pupil => {
        const moveX = Math.max(-5, Math.min(5, deltaX / 50));
        const moveY = Math.max(-3, Math.min(3, deltaY / 50));
        pupil.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
    });
});
