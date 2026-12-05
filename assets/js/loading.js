(function () {
    const startedAt = performance.now();
    const finish = () => window.setTimeout(() => document.documentElement.classList.remove("site-loading"), Math.max(0, 420 - (performance.now() - startedAt)));
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
})();
