(function () {
    const courses = {
        "MOD-BUR02": { name:"Bureautique Word & Excel", outcomes:"Créer des documents professionnels, des tableaux de calcul et des présentations claires.", lessons:[
            ["Organiser son espace de travail","Créer une arborescence simple, nommer ses fichiers et choisir le bon format de sauvegarde.","Créez un dossier de projet avec des sous-dossiers Documents, Tableaux et Exports. Utilisez un nom daté et descriptif. Gardez une copie modifiable et exportez en PDF quand la mise en page doit rester stable.","Créez les dossiers du projet et enregistrez un document Word ainsi qu'un classeur Excel."],
            ["Rédiger un document Word structuré","Utiliser les styles de titres, paragraphes, listes, tableaux et en-têtes.","Appliquez les styles Titre 1 et Titre 2 au lieu de modifier chaque titre manuellement. Les styles rendent le document cohérent et facilitent la création d'un sommaire automatique. Utilisez les listes pour les étapes et vérifiez les sauts de page.","Rédigez une note d'une page avec un titre, deux sections, une liste et un pied de page."],
            ["Mettre en page et partager un document","Préparer une page lisible, vérifier l'orthographe et produire un PDF fiable.","Réglez les marges et l'orientation avant les détails décoratifs. Vérifiez l'aperçu avant impression, les en-têtes et les pages orphelines. Le PDF est adapté au partage final ; conservez le fichier source pour les modifications.","Exportez votre note en PDF et comparez l'aperçu avec le document modifiable."],
            ["Construire un tableau Excel utile","Structurer les données en colonnes, appliquer les formats et transformer une liste en tableau.","Une ligne correspond à un enregistrement et une colonne à une information. Gardez un en-tête par colonne, évitez les lignes vides dans la liste et utilisez les formats nombre, date ou monnaie adaptés. Le tableau facilite le tri et l'ajout de données.","Créez un suivi de dépenses avec Date, Catégorie, Description et Montant."],
            ["Calculer et présenter les résultats","Employer des formules, fonctions de base, filtres et graphiques adaptés.","Les formules commencent par = et gagnent à référencer les cellules. SOMME et MOYENNE résument les valeurs. Triez une colonne en gardant les lignes ensemble, puis choisissez un graphique qui répond à une question claire.","Calculez le total et la moyenne de vos dépenses, filtrez une catégorie et créez un graphique."]]},
        "MOD-INF01": { name:"Initiation à l'informatique", outcomes:"Utiliser l'ordinateur avec autonomie, gérer ses fichiers et naviguer de façon plus sûre.", lessons:[
            ["Découvrir l'ordinateur et son environnement","Identifier les composants, les périphériques et les éléments du bureau.","L'unité centrale ou l'ordinateur portable exécute les programmes ; l'écran affiche le résultat. Le clavier et la souris servent à donner des instructions. Une fenêtre possède généralement une barre de titre, des boutons et une zone de contenu.","Repérez les ports, réglez le volume et ouvrez puis réduisez une fenêtre."],
            ["Utiliser le clavier et la souris","Saisir, sélectionner, copier, déplacer et corriger du texte.","Cliquez pour placer le curseur, double-cliquez pour sélectionner un mot et faites glisser pour sélectionner une zone. Ctrl+C copie, Ctrl+V colle, Ctrl+Z annule et Ctrl+S enregistre dans de nombreuses applications.","Saisissez un court texte, corrigez-le et copiez une phrase dans un second document."],
            ["Créer et ranger ses fichiers","Comprendre fichiers et dossiers, enregistrer et retrouver un document.","Un dossier regroupe des fichiers et d'autres dossiers. Donnez des noms explicites, classez les documents par activité ou année et vérifiez l'emplacement choisi dans la fenêtre Enregistrer sous.","Créez une structure Formation/Exercices et rangez-y un document nommé clairement."],
            ["Naviguer sur Internet","Utiliser un navigateur, reconnaître les onglets, liens et téléchargements.","La barre d'adresse permet d'ouvrir un site ou de lancer une recherche. Un cadenas indique une connexion chiffrée, mais ne garantit pas à lui seul que le site est honnête. Vérifiez l'adresse et la source avant de télécharger.","Ouvrez deux sites dans des onglets, revenez en arrière et identifiez l'adresse exacte."],
            ["Protéger ses comptes et ses données","Créer de bonnes habitudes de mot de passe et reconnaître les messages suspects.","Utilisez un mot de passe unique et long pour chaque compte, activez la double authentification quand elle existe et ne communiquez jamais un code de validation. Méfiez-vous des demandes urgentes et vérifiez l'expéditeur par un autre canal.","Repérez trois indices d'un courriel suspect et expliquez comment vous le vérifieriez."]]},
        "MOD-IA04": { name:"Utilisation de l'IA au quotidien", outcomes:"Rédiger des consignes efficaces, contrôler les réponses et utiliser l'IA avec discernement.", lessons:[
            ["Comprendre les outils d'IA générative","Savoir ce que l'outil peut produire et pourquoi une réponse doit être vérifiée.","Un assistant génératif propose du texte ou d'autres contenus à partir d'une consigne et de son contexte. Il peut se tromper, inventer une référence ou manquer d'informations récentes. Considérez sa réponse comme un brouillon à examiner.","Demandez un résumé d'un sujet familier et repérez deux éléments à vérifier."],
            ["Écrire une consigne précise","Donner un rôle, un objectif, le contexte, les contraintes et le format attendu.","Une demande utile précise le résultat visé, le public, les informations disponibles et les limites. Demandez à l'outil de poser des questions si une information manque. Ajoutez un exemple du ton ou de la structure souhaitée.","Transformez une demande vague en consigne avec contexte, format et critères de réussite."],
            ["Améliorer un texte et ses idées","Utiliser l'IA pour reformuler, structurer ou générer des pistes.","Fournissez un texte que vous êtes autorisé à partager, décrivez le lecteur et demandez une modification ciblée : simplifier, raccourcir ou clarifier. Comparez la proposition au texte original et conservez votre intention et votre voix.","Faites reformuler un courriel professionnel en version courte et polie, puis relisez-le."],
            ["Vérifier les faits et les sources","Contrôler les noms, chiffres, dates et liens avant de réutiliser une réponse.","Demandez des sources consultables, puis ouvrez-les et vérifiez qu'elles soutiennent réellement l'affirmation. Pour une information importante ou récente, comparez plusieurs sources fiables et distinguez le fait de l'interprétation.","Vérifiez une affirmation générée avec deux sources indépendantes et notez les écarts."],
            ["Protéger les données et finaliser un livrable","Éviter les informations sensibles et garder la responsabilité du résultat.","Ne collez pas de données personnelles, confidentielles ou professionnelles dans un service sans autorisation claire. Anonymisez un exemple si possible. Relisez, corrigez les erreurs et indiquez l'aide de l'IA quand le contexte le demande.","Produisez une fiche pratique d'une page, vérifiez-la et retirez toute donnée personnelle."]]},
        "MOD-PRO03": { name:"CV & lettres de motivation", outcomes:"Présenter un parcours lisible et adapter une candidature aux attentes d'un poste.", lessons:[
            ["Analyser une offre et cibler sa candidature","Repérer les missions, compétences et mots-clés essentiels du poste.","Séparez les compétences indispensables, les tâches quotidiennes et les qualités recherchées. Associez chaque exigence à une preuve réelle de votre parcours. Cette analyse aide à choisir les expériences les plus pertinentes sans recopier toute l'offre.","Surlignez cinq attentes d'une offre et reliez chacune à un exemple concret."],
            ["Construire un CV clair","Organiser les rubriques, choisir une mise en page et rendre les informations faciles à parcourir.","Placez les coordonnées et l'intitulé visé en évidence. Présentez les expériences dans un ordre cohérent, avec dates, fonction et organisation. Une page lisible et des titres explicites aident le recruteur à repérer rapidement votre profil.","Préparez les rubriques de votre CV et classez vos expériences de la plus récente à la plus ancienne."],
            ["Décrire ses expériences avec impact","Mettre en avant les actions, outils utilisés et résultats vérifiables.","Commencez une puce par un verbe d'action, précisez le contexte et ajoutez un résultat quand vous pouvez le mesurer. Remplacez les phrases génériques par des exemples : volume traité, délai respecté, équipe soutenue ou outil utilisé.","Réécrivez trois tâches en puces action-contexte-résultat sans inventer de chiffres."],
            ["Rédiger une lettre personnalisée","Relier votre motivation, vos compétences et les besoins de l'employeur.","Une lettre courte explique pourquoi ce poste vous intéresse, ce que vous pouvez apporter et quelle suite vous proposez. Appuyez chaque qualité par un exemple concret. Vérifiez le nom de l'entreprise, l'intitulé et les coordonnées avant l'envoi.","Rédigez trois paragraphes adaptés à une offre réelle et relisez les noms propres."],
            ["Finaliser et envoyer sa candidature","Relire, adapter les fichiers, préparer l'objet du message et effectuer un suivi professionnel.","Vérifiez orthographe, dates, cohérence des informations et lisibilité sur téléphone. Nommez les fichiers clairement, par exemple Nom_Prenom_CV.pdf. Dans le courriel, indiquez le poste, joignez les pièces attendues et gardez une copie de l'envoi.","Préparez un CV PDF, une lettre PDF et un courriel d'accompagnement prêt à relire."]]}
    };
    const quizzes = {
        "MOD-BUR02": [
            ["Quel outil convient pour rédiger une lettre structurée ?", ["Word", "Excel", "Calculatrice"], 0],
            ["À quoi servent les styles de titres dans Word ?", ["Créer un sommaire et garder une présentation cohérente", "Calculer les totaux", "Protéger le fichier contre toute modification"], 0],
            ["Quel format aide à préserver la mise en page lors du partage ?", ["PDF", "TXT", "CSV"], 0],
            ["Comment organiser une liste de données dans Excel ?", ["Une information par colonne, une entrée par ligne", "Tout écrire dans une seule cellule", "Laisser des lignes vides entre les entrées"], 0],
            ["Quel signe commence une formule Excel ?", ["=", "#", "?"], 0],
            ["À quoi sert un filtre dans un tableau ?", ["Afficher les lignes répondant à un critère", "Effacer définitivement les lignes", "Changer la taille de page"], 0]
        ],
        "MOD-INF01": [
            ["Qu'est-ce qu'un dossier informatique ?", ["Un élément qui sert à ranger des fichiers", "Un type de clavier", "Une page Internet"], 0],
            ["Quel raccourci sert généralement à copier ?", ["Ctrl+C", "Ctrl+P", "Ctrl+Z"], 0],
            ["Où faut-il vérifier l'emplacement d'un fichier enregistré ?", ["Dans la fenêtre Enregistrer sous", "Dans le réglage du volume", "Dans l'historique du clavier"], 0],
            ["Que permet un onglet de navigateur ?", ["Garder plusieurs pages ouvertes dans la même fenêtre", "Supprimer les téléchargements", "Réparer l'ordinateur"], 0],
            ["Le cadenas d'un site prouve-t-il que son contenu est honnête ?", ["Non, il indique surtout une connexion chiffrée", "Oui, toujours", "Seulement sur un téléphone"], 0],
            ["Que faire d'un code de validation reçu par SMS ?", ["Ne pas le communiquer à une personne qui le demande", "Le publier pour ne pas l'oublier", "L'envoyer à tout expéditeur de courriel"], 0]
        ],
        "MOD-IA04": [
            ["Comment faut-il considérer une réponse générée par l'IA ?", ["Comme une proposition à vérifier", "Comme une vérité garantie", "Comme une source officielle"], 0],
            ["Que rend une consigne plus utile ?", ["Le contexte, l'objectif et le format attendu", "Une demande sans précision", "Des informations contradictoires"], 0],
            ["Comment utiliser l'IA pour reformuler un texte ?", ["Indiquer le public et le changement souhaité, puis relire", "Copier le résultat sans le vérifier", "Demander de changer tous les faits"], 0],
            ["Que faire d'une référence proposée par l'IA ?", ["Ouvrir la source et vérifier qu'elle confirme l'affirmation", "La considérer comme vérifiée", "La remplacer par un chiffre inventé"], 0],
            ["Peut-on transmettre des données personnelles à un service IA sans vérifier les règles ?", ["Non, il faut respecter la confidentialité et les autorisations", "Oui, dans tous les cas", "Oui, si le texte est long"], 0],
            ["Qui reste responsable du livrable final ?", ["La personne qui le partage", "L'outil IA uniquement", "Le navigateur"], 0]
        ],
        "MOD-PRO03": [
            ["Quel est le premier objectif de l'analyse d'une offre ?", ["Repérer les missions et compétences recherchées", "Copier toute l'annonce dans le CV", "Retirer ses expériences"], 0],
            ["Comment rendre un CV facile à parcourir ?", ["Structurer les rubriques avec des titres clairs", "Utiliser plusieurs polices décoratives", "Mélanger les dates et les employeurs"], 0],
            ["Que devrait contenir une puce d'expérience convaincante ?", ["Une action, un contexte et un résultat vérifiable", "Une qualité sans exemple", "Une promesse non vérifiée"], 0],
            ["Comment personnaliser une lettre de motivation ?", ["Relier une expérience aux besoins du poste", "Envoyer exactement le même texte partout", "Omettre le nom du poste"], 0],
            ["Quel nom de fichier est le plus clair ?", ["Nom_Prenom_CV.pdf", "documentfinalfinal2.pdf", "nouveau.pdf"], 0],
            ["Que vérifier avant d'envoyer une candidature ?", ["Les coordonnées, les pièces jointes et l'orthographe", "Uniquement la couleur du logo", "Le volume sonore de l'ordinateur"], 0]
        ]
    };
    const body = document.body;
    const curriculumId = body.dataset.course === "MOD-BUR02-WORD" ? "MOD-BUR02" : body.dataset.course;
    const course = courses[curriculumId];
    if (!course) return;
    body.classList.add("course-module");
    const target = document.querySelector("main > .row.g-4");
    if (!target) return;
    const section = document.createElement("section");
    section.className = "course-path";
    section.setAttribute("aria-labelledby", "coursePathTitle");
    section.innerHTML = `<div class="course-path-head"><div><span class="course-path-kicker">PARCOURS GUIDÉ · ${course.name.toLocaleUpperCase("fr")}</span><h2 id="coursePathTitle">Les 5 étapes de votre formation</h2></div><span class="course-path-count" data-path-count>0 / 5 étapes terminées</span></div><div class="course-path-list"></div><div class="course-path-completion"><strong>Objectif final :</strong>${course.outcomes}</div><div class="course-path-quiz"><h3><i class="bi bi-award me-2"></i>Quiz de validation · 6 questions</h3><p>Réussite à partir de 4/6. Le badge niveau supérieur est attribué avec 6/6. Pour valider le module, terminez également toutes ses étapes.</p><form data-module-quiz></form><div class="course-quiz-result" data-quiz-result role="status" aria-live="polite"></div></div>`;
    const list = section.querySelector(".course-path-list");
    course.lessons.forEach(([title, summary, lesson, activity], index) => {
        const item = document.createElement("article");
        item.className = "course-path-item";
        item.innerHTML = `<span class="course-path-number">${String(index + 1).padStart(2, "0")}</span><div class="course-path-copy"><h3>${title}</h3><p>${summary}</p><details><summary>Lire le cours et faire l'activité</summary><div class="course-path-lesson"><p>${lesson}</p><p><strong>À faire :</strong> ${activity}</p></div></details></div><label class="course-path-check"><input type="checkbox" data-path-step="${index + 1}"><span>Terminé</span></label>`;
        list.append(item);
    });
    const quizForm = section.querySelector("[data-module-quiz]");
    const quizResult = section.querySelector("[data-quiz-result]");
    const questions = quizzes[curriculumId];
    questions.forEach(([question, choices, correct], index) => {
        const fieldset = document.createElement("fieldset");
        const legend = document.createElement("legend");
        legend.textContent = `${index + 1}. ${question}`;
        fieldset.append(legend);
        const order = [0, 1, 2].sort(() => Math.random() - .5);
        fieldset.dataset.correct = String(order.indexOf(correct));
        order.forEach((choiceIndex, optionIndex) => {
            const label = document.createElement("label");
            const input = document.createElement("input");
            input.type = "radio";
            input.name = `module-q${index + 1}`;
            input.value = String(optionIndex);
            input.required = optionIndex === 0;
            label.append(input, document.createTextNode(` ${choices[choiceIndex]}`));
            fieldset.append(label);
        });
        quizForm.append(fieldset);
    });
    const quizSubmit = document.createElement("button");
    quizSubmit.className = "btn btn-brand mt-3";
    quizSubmit.type = "submit";
    quizSubmit.innerHTML = '<i class="bi bi-check2-circle me-2"></i>Corriger le quiz';
    quizForm.append(quizSubmit);
    target.before(section);
    target.remove();
    const courseId = body.dataset.course;
    const hasProgressApi = window.HopingProgress && typeof window.HopingProgress.getModule === "function";
    const key = `hopingPath:v1:${courseId}:${(JSON.parse(localStorage.getItem("currentUser") || "{}" )).id || "guest"}`;
    let saved = [];
    try {
        saved = hasProgressApi
            ? (window.HopingProgress.readAll()[courseId]?.completedItems || []).map(String).filter(value => /^[1-5]$/.test(value))
            : JSON.parse(localStorage.getItem(key) || "[]");
    } catch { saved = []; }
    const boxes = [...section.querySelectorAll("[data-path-step]")];
    const update = () => {
        const done = boxes.filter(box => box.checked).length;
        section.querySelector("[data-path-count]").textContent = `${done} / ${boxes.length} étapes terminées`;
        const completed = boxes.filter(box => box.checked).map(box => box.dataset.pathStep);
        if (hasProgressApi) window.HopingProgress.saveModule(courseId, completed, boxes.length);
        else localStorage.setItem(key, JSON.stringify(completed));
    };
    boxes.forEach(box => { box.checked = saved.includes(box.dataset.pathStep); box.addEventListener("change", update); });
    update();
    const savedQuiz = hasProgressApi ? window.HopingProgress.getQuizResult(courseId) : null;
    const showQuizResult = (result) => {
        if (!result) return;
        const tier = result.score === 6 ? "Badge niveau supérieur" : result.score >= 4 ? "Badge de réussite" : "À réviser";
        quizResult.textContent = `${result.score}/6 · ${tier}${result.score < 4 ? " — révisez les étapes puis recommencez le quiz." : body.dataset.course === "MOD-BUR02-WORD" ? " — score enregistré pour ce parcours complémentaire." : " — le badge apparaîtra dans votre tableau de bord après validation du parcours."}`;
        quizResult.classList.add("is-visible");
        quizResult.classList.toggle("is-award", result.score >= 4);
    };
    showQuizResult(savedQuiz);
    quizForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!quizForm.reportValidity()) return;
        const answers = [...quizForm.querySelectorAll("fieldset")].map((fieldset) => fieldset.querySelector("input:checked").value);
        const score = answers.reduce((sum, answer, index) => sum + (Number(answer) === Number(quizForm.querySelectorAll("fieldset")[index].dataset.correct) ? 1 : 0), 0);
        const result = { score, total: 6, completedAt: new Date().toISOString() };
        if (hasProgressApi && typeof window.HopingProgress.saveQuizResult === "function") window.HopingProgress.saveQuizResult(courseId, result);
        showQuizResult(result);
    });
})();
