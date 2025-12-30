window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const t = Math.min(scrollTop / maxScroll, 1);

    const topStart = [255, 0, 0];
    const topEnd   = [255, 105, 180];

    const bottomStart = [135, 206, 250];
    const bottomEnd   = [216, 180, 254];

    const lerp = (a, b, t) => Math.round(a + (b - a) * t);

    const c1 = `rgb(${lerp(topStart[0], bottomStart[0], t)},
                    ${lerp(topStart[1], bottomStart[1], t)},
                    ${lerp(topStart[2], bottomStart[2], t)})`;

    const c2 = `rgb(${lerp(topEnd[0], bottomEnd[0], t)},
                    ${lerp(topEnd[1], bottomEnd[1], t)},
                    ${lerp(topEnd[2], bottomEnd[2], t)})`;

    document.body.style.background =
        `linear-gradient(135deg, ${c1}, ${c2})`;
});
