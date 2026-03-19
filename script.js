const unforgiveBtn = document.getElementById('unforgive');
const forgiveBtn = document.querySelector('.forgive');

unforgiveBtn.addEventListener('mouseover', () => {
    const maxX = window.innerWidth - unforgiveBtn.offsetWidth;
    const maxY = window.innerHeight - unforgiveBtn.offsetHeight;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    unforgiveBtn.style.position = 'fixed';
    unforgiveBtn.style.left = `${randomX}px`;
    unforgiveBtn.style.top = `${randomY}px`;
});

forgiveBtn.addEventListener('click', () => {
    alert('我就知道你最好啦🥰！我们和好吧～');
});