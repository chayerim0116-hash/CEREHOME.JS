// 1. Nav Runaway Hover Level 2 (JS 이벤트 연습)
// — 각 메뉴가 최대 3회 도망, 4번째 접근부터 정상 클릭 가능
var navItems = document.querySelectorAll('nav li');
var escapeCounts = Array.from({ length: navItems.length }, function () { return 0; });

navItems.forEach(function (item, index) {
    item.addEventListener('mouseenter', function () {
        // 3회 초과 시 더 이상 도망치지 않음
        if (escapeCounts[index] >= 3) return;

        escapeCounts[index]++;

        // 랜덤 이동 값 (x: -250~+250, y: 0~+300, rotate: -10~+10deg)
        var rx = (Math.random() * 500 - 250).toFixed(1);
        var ry = (Math.random() * 300).toFixed(1);
        var rr = (Math.random() * 20 - 10).toFixed(1);

        item.style.transform = 'translate(' + rx + 'px, ' + ry + 'px) rotate(' + rr + 'deg)';

        // 700ms 후 원위치 복귀
        setTimeout(function () {
            item.style.transform = '';
        }, 700);
    });
});

// 2. Header Scroll Effect
var header = document.querySelector('header');

window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 2. Banner Animation — 이미지 zoom-out + 텍스트 순차 등장
// window.load: 배너 이미지가 실제로 로드된 뒤 애니메이션 시작
window.addEventListener('load', function () {
    var mainAd = document.querySelector('.main_ad');
    if (mainAd) {
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                mainAd.classList.add('loaded');
            });
        });
    }
});

// 3. Scroll Fade-Up (IntersectionObserver)
window.addEventListener('DOMContentLoaded', function () {
    var fadeEls = document.querySelectorAll('.fade-up');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, { threshold: 0.15 });

        fadeEls.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        fadeEls.forEach(function (el) {
            el.classList.add('show');
        });
    }

    // 4. SIGNATURE PRODUCT 1~3번: Explosion Effect
    initSignatureExplosion();
});

function initSignatureExplosion() {
    // 2행 × 3열 조각 설정: top / left / background-position / 애니메이션 이름
    var pieceConfig = [
        { top: '0%',  left: '0%',        bgPos: '0% 0%',    anim: 'explodePiece1' },
        { top: '0%',  left: '33.3333%',  bgPos: '50% 0%',   anim: 'explodePiece2' },
        { top: '0%',  left: '66.6666%',  bgPos: '100% 0%',  anim: 'explodePiece3' },
        { top: '50%', left: '0%',        bgPos: '0% 100%',  anim: 'explodePiece4' },
        { top: '50%', left: '33.3333%',  bgPos: '50% 100%', anim: 'explodePiece5' },
        { top: '50%', left: '66.6666%',  bgPos: '100% 100%',anim: 'explodePiece6' }
    ];

    var explosionItems = document.querySelectorAll('.product li:nth-child(-n+3)');

    explosionItems.forEach(function (item) {
        item.addEventListener('mouseenter', function () {
            // 중복 실행 방지
            if (item.classList.contains('is-exploding')) return;
            item.classList.add('is-exploding');

            var hoverSpan = item.querySelector('.hover');

            // 현재 표시 중인 이미지(hover 상태 포함) 취득
            var bgImage = window.getComputedStyle(hoverSpan).backgroundImage;

            // 원본 이미지 숨김
            hoverSpan.style.opacity = '0';

            // 6개 조각 생성
            var pieces = pieceConfig.map(function (cfg) {
                var piece = document.createElement('span');
                piece.className = 'explosion-piece';
                piece.style.top             = cfg.top;
                piece.style.left            = cfg.left;
                piece.style.backgroundImage = bgImage;
                piece.style.backgroundPosition = cfg.bgPos;
                piece.style.animation =
                    cfg.anim + ' 0.9s cubic-bezier(0.22,1,0.36,1) 1';
                item.appendChild(piece);
                return piece;
            });

            // 애니메이션 종료 후 정리 (0.9s + 여유 50ms)
            setTimeout(function () {
                pieces.forEach(function (p) {
                    if (p.parentNode) p.parentNode.removeChild(p);
                });
                hoverSpan.style.opacity = '';
                item.classList.remove('is-exploding');
            }, 950);
        });
    });
}
