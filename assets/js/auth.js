const LOCAL_STUDENTS_KEY = "hopingStudentsData";

function normalizeStudentId(value) {
    return String(value || "").trim().toLocaleUpperCase("fr").replace(/\s+/g, "");
}

async function findStudent(inputId) {
    const localStudents = localStorage.getItem(LOCAL_STUDENTS_KEY);
    const normalizedId = normalizeStudentId(inputId);

    if (localStudents) {
        try {
            const parsedStudents = JSON.parse(localStudents);
            if (Array.isArray(parsedStudents)) {
                const localMatch = parsedStudents.find((student) => normalizeStudentId(student.id) === normalizedId);
                if (localMatch) return localMatch;
            }
        } catch (error) {
            localStorage.removeItem(LOCAL_STUDENTS_KEY);
        }
    }

    const response = await fetch("data/students.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Impossible de charger les données.");

    const publishedStudents = await response.json();
    if (!Array.isArray(publishedStudents)) throw new Error("La liste des apprenants est invalide.");
    return publishedStudents.find((student) => normalizeStudentId(student.id) === normalizedId) || null;
}

document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const inputId = document.getElementById("studentId").value.trim();
    const errorDiv = document.getElementById("errorMessage");
    errorDiv.classList.add("d-none");

    try {
        const student = await findStudent(inputId);

        if (student) {
            localStorage.setItem("currentUser", JSON.stringify(student));
            window.location.href = "dashboard.html";
        } else {
            errorDiv.textContent = "Identifiant incorrect. Veuillez vérifier auprès de votre formateur.";
            errorDiv.classList.remove("d-none");
        }
    } catch (err) {
        errorDiv.textContent = "Erreur technique lors de la vérification.";
        errorDiv.classList.remove("d-none");
    }
});
