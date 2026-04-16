document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observerの設定
    const observerOptions = {
        root: null, // ビューポートをルートとする
        rootMargin: '0px',
        threshold: 0.15 // 要素が15%見えたらコールバック実行
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // target要素に 'is-visible' クラスを付与してアニメーションを発火
                entry.target.classList.add('is-visible');
                // 一度表示されたら監視を終了する（必要に応じて）
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // .fade-in クラスを持つすべての要素を監視
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
});
