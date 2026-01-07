// 모바일 네비게이션 토글
const mobileNavToggle = document.getElementById('mobileNavToggle');
const sidebar = document.getElementById('sidebar');
const navLinks = document.querySelectorAll('.nav-link');

if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', () => {
        mobileNavToggle.classList.toggle('active');
        sidebar.classList.toggle('active');
    });
}

// 네비게이션 링크 클릭 시 모바일 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            mobileNavToggle.classList.remove('active');
            sidebar.classList.remove('active');
        }
    });
});

// 외부 클릭 시 모바일 메뉴 닫기
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !mobileNavToggle.contains(e.target)) {
            mobileNavToggle.classList.remove('active');
            sidebar.classList.remove('active');
        }
    }
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 20;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 현재 섹션에 따른 네비게이션 활성화
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// 스크롤 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 애니메이션 대상 요소들
const animateElements = document.querySelectorAll('.section, .about-content, .personality-section, .experience-wrapper, .philosophy-wrapper, .future-item');

animateElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// 탭 기능
const tabButtons = document.querySelectorAll('.tab-button');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // 모든 탭 버튼과 패널 비활성화
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));
        
        // 클릭한 탭 활성화
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// 페이지 로드 시 초기 애니메이션
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// 스크롤 진행률에 따른 사이드바 스타일 변경
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        sidebar.style.backgroundColor = 'rgba(10, 25, 47, 0.95)';
    } else {
        sidebar.style.backgroundColor = 'rgba(10, 25, 47, 0.85)';
    }
    
    lastScroll = currentScroll;
});

// 타이핑 효과 (선택사항)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 히어로 섹션 타이핑 효과 적용 (선택사항)
// const heroGreeting = document.querySelector('.hero-greeting');
// if (heroGreeting) {
//     const originalText = heroGreeting.textContent;
//     typeWriter(heroGreeting, originalText, 50);
// }
