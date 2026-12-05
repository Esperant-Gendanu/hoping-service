(function () {
    const STORAGE_PREFIX = "hopingProgress:v1:";
    const currentUser = (() => {
        try { return JSON.parse(localStorage.getItem("currentUser") || "null"); }
        catch { return null; }
    })();

    function readAll() {
        if (!currentUser || !currentUser.id) return {};
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_PREFIX + currentUser.id) || "{}");
            return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
        }
        catch { return {}; }
    }

    function saveModule(moduleId, completedItems, totalItems) {
        const all = readAll();
        all[moduleId] = {
            ...(all[moduleId] || {}),
            completedItems: [...new Set(completedItems.map(String))],
            totalItems: Math.max(1, Number(totalItems) || 1)
        };
        localStorage.setItem(STORAGE_PREFIX + currentUser.id, JSON.stringify(all));
        window.dispatchEvent(new CustomEvent("hoping:progress-updated", { detail: { moduleId } }));
    }

    function getProfile(moduleId) {
        return readAll()[moduleId]?.profile || null;
    }

    function saveProfile(moduleId, profile) {
        const all = readAll();
        all[moduleId] = all[moduleId] || { completedItems: [], totalItems: 1 };
        all[moduleId].profile = profile;
        localStorage.setItem(STORAGE_PREFIX + currentUser.id, JSON.stringify(all));
    }

    function getQuizResult(moduleId) {
        return readAll()[moduleId]?.quizResult || null;
    }

    function saveQuizResult(moduleId, result) {
        const all = readAll();
        all[moduleId] = all[moduleId] || { completedItems: [], totalItems: 1 };
        if (result) all[moduleId].quizResult = result;
        else delete all[moduleId].quizResult;
        localStorage.setItem(STORAGE_PREFIX + currentUser.id, JSON.stringify(all));
        window.dispatchEvent(new CustomEvent("hoping:progress-updated", { detail: { moduleId } }));
    }

    function getModule(moduleId, totalItems) {
        const saved = readAll()[moduleId] || {};
        const total = Math.max(1, Number(totalItems || saved.totalItems) || 1);
        const items = Array.isArray(saved.completedItems) ? saved.completedItems : [];
        const completed = Math.min(items.length, total);
        return { completed, total, percent: Math.round(completed / total * 100) };
    }

    function trackSections(moduleId, sectionIds) {
        const saved = readAll()[moduleId] || {};
        const completedItems = new Set(Array.isArray(saved.completedItems) ? saved.completedItems : []);
        const total = sectionIds.length;

        function update() {
            const progress = getModule(moduleId, total);
            document.querySelectorAll("[data-course-progress-label]").forEach((label) => {
                label.textContent = `${progress.percent}%`;
            });
            document.querySelectorAll("[data-course-progress-bar]").forEach((bar) => {
                bar.style.width = `${progress.percent}%`;
                bar.setAttribute("aria-valuenow", String(progress.percent));
            });
        }

        sectionIds.forEach((sectionId) => {
            const section = document.getElementById(sectionId);
            if (!section) return;
            const button = document.createElement("button");
            button.type = "button";
            button.className = "btn btn-sm btn-outline-brand course-progress-toggle mt-3";
            button.setAttribute("aria-pressed", String(completedItems.has(sectionId)));

            const renderButton = () => {
                const done = completedItems.has(sectionId);
                button.innerHTML = done
                    ? '<i class="bi bi-check-circle me-1"></i> Étape terminée'
                    : '<i class="bi bi-circle me-1"></i> Marquer cette étape terminée';
                button.setAttribute("aria-pressed", String(done));
            };

            button.addEventListener("click", () => {
                if (completedItems.has(sectionId)) completedItems.delete(sectionId);
                else completedItems.add(sectionId);
                saveModule(moduleId, [...completedItems], total);
                renderButton();
                update();
            });
            renderButton();

            if (sectionId === "activites") {
                const column = document.createElement("div");
                column.className = "col-12 course-progress-action";
                column.append(button);
                section.append(column);
            } else if (sectionId === "support" && section.firstElementChild) {
                section.firstElementChild.append(button);
            } else {
                section.append(button);
            }
        });

        update();
    }

    window.HopingProgress = { readAll, saveModule, getModule, getProfile, saveProfile, getQuizResult, saveQuizResult, trackSections };
})();
