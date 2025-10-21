// 교육과정 데이터
const educationData = {
    courses: [
        { name: '전자책 제작 과정', popularity: 5, score: 5.0, type: '미디어', participants: 16 },
        { name: '북튜버 양성 과정', popularity: 5, score: 5.0, type: '미디어', participants: 16 },
        { name: '지식 크리에이터 아카데미', popularity: 4, score: 4.0, type: '미디어', participants: 16 },
        { name: '디지털 미디어 창작', popularity: 4, score: 4.0, type: '미디어', participants: 20 },
        { name: '크리에이터 입문 과정', popularity: 3, score: 3.0, type: '기초', participants: 20 }
    ],
    types: [
        { name: '미디어', count: 4, color: '#ff6b9d' },
        { name: '기초', count: 1, color: '#ff9a9e' }
    ],
    features: [
        { name: '수익성', value: 95, color: '#ff6b9d' },
        { name: '실용성', value: 90, color: '#ff9a9e' },
        { name: '창작성', value: 85, color: '#ffb74d' },
        { name: '소수정예', value: 80, color: '#4ecdc4' }
    ]
};

// 차트 초기화
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    initScrollAnimations();
    initTableInteractions();
});

// 차트 생성
function initCharts() {
    createPopularityChart();
    createTypeChart();
    createScoreChart();
}

// 인기도 차트
function createPopularityChart() {
    const ctx = document.getElementById('popularityChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: educationData.courses.map(course => course.name),
            datasets: [{
                label: '인기도',
                data: educationData.courses.map(course => course.popularity),
                backgroundColor: [
                    'rgba(255, 107, 157, 0.8)',
                    'rgba(255, 154, 158, 0.8)',
                    'rgba(255, 183, 77, 0.8)',
                    'rgba(78, 205, 196, 0.8)',
                    'rgba(102, 126, 234, 0.8)'
                ],
                borderColor: [
                    'rgba(255, 107, 157, 1)',
                    'rgba(255, 154, 158, 1)',
                    'rgba(255, 183, 77, 1)',
                    'rgba(78, 205, 196, 1)',
                    'rgba(102, 126, 234, 1)'
                ],
                borderWidth: 2,
                borderRadius: 10,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#ff6b9d',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `인기도: ${context.parsed.y}점`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 5,
                    ticks: {
                        stepSize: 1,
                        callback: function(value) {
                            return '⭐'.repeat(value);
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// 교육 유형별 차트
function createTypeChart() {
    const ctx = document.getElementById('typeChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: educationData.types.map(type => type.name),
            datasets: [{
                data: educationData.types.map(type => type.count),
                backgroundColor: educationData.types.map(type => type.color + '80'),
                borderColor: educationData.types.map(type => type.color),
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 14,
                            weight: '500'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#ff6b9d',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed}개 (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// 관심도 점수 차트
function createScoreChart() {
    const ctx = document.getElementById('scoreChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: educationData.courses.map(course => course.name),
            datasets: [{
                label: '관심도 점수',
                data: educationData.courses.map(course => course.score),
                borderColor: 'rgba(255, 107, 157, 1)',
                backgroundColor: 'rgba(255, 107, 157, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: 'rgba(255, 107, 157, 1)',
                pointBorderColor: 'white',
                pointBorderWidth: 3,
                pointRadius: 8,
                pointHoverRadius: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#ff6b9d',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `관심도: ${context.parsed.y}점`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 5,
                    ticks: {
                        stepSize: 1,
                        callback: function(value) {
                            return value + '점';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// 스크롤 애니메이션
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.chart-card, .details-section, .summary-section').forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
}

// 테이블 인터랙션
function initTableInteractions() {
    const table = document.getElementById('courseTable');
    const rows = table.querySelectorAll('tbody tr');
    
    rows.forEach((row, index) => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 5px 15px rgba(255, 107, 157, 0.3)';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
        
        // 클릭 시 상세 정보 표시
        row.addEventListener('click', function() {
            showCourseDetails(educationData.courses[index]);
        });
    });
}

// 교육과정 상세 정보 표시
function showCourseDetails(course) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${course.name}</h2>
            <div class="course-details">
                <div class="detail-item">
                    <strong>인기도:</strong> ${'⭐'.repeat(course.popularity)}
                </div>
                <div class="detail-item">
                    <strong>관심도 점수:</strong> ${course.score}점
                </div>
                <div class="detail-item">
                    <strong>교육 유형:</strong> ${course.type}
                </div>
                <div class="detail-item">
                    <strong>모집인원:</strong> ${course.participants}명
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 모달 스타일
    const style = document.createElement('style');
    style.textContent = `
        .modal {
            display: flex;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.5);
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background-color: white;
            margin: auto;
            padding: 30px;
            border-radius: 20px;
            width: 80%;
            max-width: 500px;
            position: relative;
            animation: slideIn 0.3s ease;
        }
        
        .close {
            color: #aaa;
            float: right;
            font-size: 28px;
            font-weight: bold;
            cursor: pointer;
            position: absolute;
            right: 20px;
            top: 20px;
        }
        
        .close:hover {
            color: #ff6b9d;
        }
        
        .course-details {
            margin-top: 20px;
        }
        
        .detail-item {
            margin: 10px 0;
            padding: 10px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    
    // 모달 닫기
    modal.querySelector('.close').onclick = function() {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    };
    
    modal.onclick = function(event) {
        if (event.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }
    };
}

// 차트 애니메이션 효과
function animateCharts() {
    const charts = document.querySelectorAll('canvas');
    charts.forEach((chart, index) => {
        chart.style.opacity = '0';
        chart.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            chart.style.transition = 'all 0.6s ease';
            chart.style.opacity = '1';
            chart.style.transform = 'scale(1)';
        }, index * 200);
    });
}

// 페이지 로드 시 애니메이션 실행
window.addEventListener('load', function() {
    setTimeout(animateCharts, 500);
});

// 반응형 차트 리사이즈
window.addEventListener('resize', function() {
    Chart.helpers.each(Chart.instances, function(chart) {
        chart.resize();
    });
});
