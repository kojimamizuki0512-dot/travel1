document.addEventListener('DOMContentLoaded', () => {
    // スムーズスクロール
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            window.scrollTo({
                top: target.offsetTop - 80, // ヘッダーの高さを考慮
                behavior: 'smooth'
            });
        });
    });

    // スクロール時の要素表示アニメーション
    const revealElements = document.querySelectorAll('.reveal');
    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // お問い合わせフォーム送信機能（実際のサーバーサイドの処理が必要です）
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        formStatus.textContent = '送信中...';

        setTimeout(() => {
            formStatus.textContent = 'お問い合わせありがとうございます。内容を確認後、改めてご連絡いたします。';
            form.reset();
        }, 2000);
    });
});