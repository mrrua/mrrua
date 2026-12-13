// Replay the static screen: type each command, then reveal its output.
(function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lines = [...document.querySelectorAll('#screen > *')];
    lines.forEach(l => l.classList.add('hidden'));

    const wait = ms => new Promise(r => setTimeout(r, ms));

    async function typeCmd(el) {
        const cmd = el.querySelector('.cmd');
        const full = cmd.textContent;
        cmd.textContent = '';
        el.classList.remove('hidden');
        const cur = document.createElement('span');
        cur.className = 'cursor';
        el.appendChild(cur);
        await wait(350);
        for (const ch of full) {
            cmd.textContent += ch;
            await wait(45 + Math.random() * 50);
        }
        await wait(250);
        cur.remove();
    }

    (async () => {
        await wait(300);
        for (const el of lines) {
            if (el.querySelector('.cmd')) {
                await typeCmd(el);
            } else {
                el.classList.remove('hidden');
                await wait(el.classList.contains('gap') ? 0 : 90);
            }
        }
    })();
})();
