(function () {
    const courseNames = {
        "MOD-BUR02": "Excel débutant",
        "MOD-BUR02-WORD": "Bureautique Word & Excel",
        "MOD-INF01": "Initiation à l'informatique",
        "MOD-IA04": "Utilisation de l'IA",
        "MOD-PRO03": "CV & lettres de motivation"
    };
    const suggestions = {
        "MOD-BUR02": ["Comment utiliser SOMME ?", "Comment filtrer une liste ?", "Comment fixer une cellule ?"],
        "MOD-BUR02-WORD": ["Comment structurer un document Word ?", "Comment organiser les données Excel ?", "Comment exporter en PDF ?"],
        "MOD-INF01": ["Comment classer mes fichiers ?", "Comment copier du texte ?", "Comment reconnaître un site sûr ?"],
        "MOD-IA04": ["Comment écrire un bon prompt ?", "Comment vérifier une réponse IA ?", "Quelles données ne pas partager ?"],
        "MOD-PRO03": ["Comment analyser une offre ?", "Comment décrire une expérience ?", "Comment nommer mon CV PDF ?"]
    };
    const stopWords = new Set("avec dans pour que qui quoi comment quel quelle quels quelles est sont une des les aux par sur du de la le un et ou en au a ce cette ces mon ma mes votre vos son sa ses faire utiliser utiliserai puis après avant peut doit faut tout tous pas plus bien depuis vers être avoir".split(" "));
    const normalize = (text) => String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const tokenize = (text) => normalize(text).match(/[a-z0-9]+/g)?.filter((word) => word.length > 2 && !stopWords.has(word)) || [];
    const courseId = document.body.dataset.course || "";
    const courseName = courseNames[courseId] || "ce module";
    const sourceItems = [...document.querySelectorAll(".session-item, .course-path-item")];
    const lessons = sourceItems.map((element, index) => {
        const title = element.querySelector("h3")?.textContent.trim() || `Leçon ${index + 1}`;
        const details = element.querySelector(".lesson-content, .course-path-lesson");
        const summary = element.querySelector(".session-copy > p, .course-path-copy > p")?.textContent.trim() || "";
        const text = (details?.textContent || summary || element.textContent).replace(/\s+/g, " ").trim();
        if (!element.id) element.id = `assistant-lesson-${index + 1}`;
        return { element, title, text, tokens: new Set(tokenize(`${title} ${summary} ${text}`)) };
    }).filter((lesson) => lesson.tokens.size);

    const launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "module-assistant-launcher";
    launcher.setAttribute("aria-controls", "moduleAssistantPanel");
    launcher.setAttribute("aria-expanded", "false");
    launcher.innerHTML = '<i class="bi bi-chat-dots-fill" aria-hidden="true"></i><span>Poser une question</span>';
    const panel = document.createElement("section");
    panel.className = "module-assistant-panel";
    panel.id = "moduleAssistantPanel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", `Aide pédagogique : ${courseName}`);
    panel.hidden = true;
    panel.innerHTML = `<header class="module-assistant-header"><span class="module-assistant-avatar"><i class="bi bi-mortarboard-fill" aria-hidden="true"></i></span><div class="module-assistant-heading"><strong>Aide du module</strong><small>${courseName} · réponses tirées du cours</small></div><button class="module-assistant-close" type="button" aria-label="Fermer l'aide"><i class="bi bi-x-lg" aria-hidden="true"></i></button></header><div class="module-assistant-messages" id="moduleAssistantMessages" role="log" aria-live="polite"></div><div class="module-assistant-suggestions" aria-label="Questions suggérées"></div><form class="module-assistant-form"><input type="text" maxlength="300" placeholder="Écrivez votre question…" aria-label="Votre question" required><button type="submit" aria-label="Envoyer la question"><i class="bi bi-send-fill" aria-hidden="true"></i></button></form><div class="module-assistant-privacy">Aide locale au cours : votre question n'est envoyée à aucun service externe.</div>`;
    document.body.append(launcher, panel);

    const messages = panel.querySelector(".module-assistant-messages");
    const input = panel.querySelector("input");
    const suggestionsBox = panel.querySelector(".module-assistant-suggestions");
    const closeButton = panel.querySelector(".module-assistant-close");
    const addMessage = (text, isUser) => {
        const message = document.createElement("div");
        message.className = `module-assistant-message${isUser ? " is-user" : ""}`;
        message.textContent = text;
        messages.append(message);
        messages.scrollTop = messages.scrollHeight;
        return message;
    };
    const addWelcome = () => addMessage(`Bonjour ! Je peux vous aider à retrouver une explication dans le contenu de ${courseName}. Posez une question ou choisissez un exemple ci-dessous.`, false);
    addWelcome();
    (suggestions[courseId] || ["Quels sont les objectifs de ce module ?", "Où trouver l'activité pratique ?"]).forEach((question) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.textContent = question;
        chip.addEventListener("click", () => ask(question));
        suggestionsBox.append(chip);
    });

    function findLesson(question) {
        const terms = [...new Set(tokenize(question))];
        if (!terms.length) return null;
        const ranked = lessons.map((lesson) => {
            let score = 0;
            for (const term of terms) {
                const found = [...lesson.tokens].some((word) => word === term || (term.length > 4 && (word.startsWith(term) || term.startsWith(word))));
                if (found) score += lesson.title.toLowerCase().includes(term) ? 3 : 1;
            }
            const phrase = normalize(lesson.title);
            if (phrase && normalize(question).includes(phrase)) score += 5;
            return { ...lesson, score, coverage: score / terms.length };
        }).sort((a, b) => b.score - a.score);
        return ranked[0]?.score >= 1 ? ranked[0] : null;
    }

    function ask(question) {
        const cleaned = question.trim();
        if (!cleaned) return;
        addMessage(cleaned, true);
        input.value = "";
        const normalizedQuestion = normalize(cleaned);
        if (/^(bonjour|salut|hello|bonsoir)\b/.test(normalizedQuestion)) {
            addMessage(`Bonjour ! Posez-moi une question sur le contenu de ${courseName}, par exemple sur une formule, une étape ou un exercice.`, false);
            return;
        }
        const match = findLesson(cleaned);
        if (!match) {
            addMessage(`Je n'ai pas trouvé de passage assez proche dans le cours de ${courseName}. Essayez avec un mot-clé du module ou une des questions suggérées. Cette aide répond uniquement à partir des leçons affichées ici.`, false);
            return;
        }
        const excerpt = match.text.length > 850 ? `${match.text.slice(0, 847).trimEnd()}…` : match.text;
        addMessage(`Dans « ${match.title} » :\n${excerpt}`, false);
        const link = document.createElement("a");
        link.className = "module-assistant-source";
        link.href = `#${match.element.id}`;
        link.textContent = `Ouvrir la leçon « ${match.title} » →`;
        link.addEventListener("click", () => {
            const details = match.element.querySelector("details");
            if (details) details.open = true;
            panel.hidden = true;
            launcher.setAttribute("aria-expanded", "false");
        });
        messages.append(link);
        messages.scrollTop = messages.scrollHeight;
    }

    launcher.addEventListener("click", () => {
        panel.hidden = false;
        launcher.setAttribute("aria-expanded", "true");
        input.focus();
    });
    closeButton.addEventListener("click", () => {
        panel.hidden = true;
        launcher.setAttribute("aria-expanded", "false");
        launcher.focus();
    });
    panel.querySelector("form").addEventListener("submit", (event) => {
        event.preventDefault();
        ask(input.value);
    });
})();
