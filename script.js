
const questions = [
    {
        question: "Dans quel webtoon apparaît Go Eunhyeok ?",
        reponses: [
            "True Beauty",
            "Operation: True Love",
            "Lovely Runner"
        ],
        bonneReponse: 1
    },
    {
        question: "Quel est le nom coréen de Go Eunhyeok ?",
        reponses: [
            "고은혁",
            "고은혁수",
            "백도화"
        ],
        bonneReponse: 0
    },
    {
        question: "Comment s'appelle l'héroïne du webtoon ?",
        reponses: [
            "Yun Ra-im",
            "Shim Su-ae",
            "Kang Minu"
        ],
        bonneReponse: 1
    },
    {
        question: "Qui est Baek Dohwa ?",
        reponses: [
            "Un personnage masculin important",
            "Le frère d'Eunhyeok",
            "Le père de Su-ae"
        ],
        bonneReponse: 0
    },
    {
        question: "Quel est le nom du mystérieux téléphone de Su-ae ?",
        reponses: [
            "Love Phone",
            "Jellypop",
            "Heart App"
        ],
        bonneReponse: 1
    }
];

let numeroQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const reponsesElement = document.getElementById("reponses");
const resultatElement = document.getElementById("resultat");
const suivantButton = document.getElementById("suivant");

function afficherQuestion() {
    const q = questions[numeroQuestion];

    questionElement.textContent = q.question;
    reponsesElement.innerHTML = "";
    resultatElement.textContent = "";
    suivantButton.style.display = "none";

    q.reponses.forEach((reponse, index) => {
        const bouton = document.createElement("button");

        bouton.textContent = reponse;
        bouton.onclick = () => repondre(index);

        reponsesElement.appendChild(bouton);
    });
}

function repondre(index) {
    const q = questions[numeroQuestion];
    const boutons = reponsesElement.querySelectorAll("button");

    boutons.forEach(bouton => bouton.disabled = true);

    if (index === q.bonneReponse) {
        score++;
        resultatElement.textContent = "Bonne réponse ! Bien joué !";
        resultatElement.style.color = "green";
    } else {
        resultatElement.textContent =
            "Mauvaise réponse ! La bonne réponse était : " +
            q.reponses[q.bonneReponse];

        resultatElement.style.color = "#a45e7a";
    }

    suivantButton.style.display = "block";

    if (numeroQuestion === questions.length - 1) {
        suivantButton.textContent = "Voir mon résultat";
    }
}

function questionSuivante() {
    numeroQuestion++;

    if (numeroQuestion < questions.length) {
        afficherQuestion();
    } else {
        afficherResultatFinal();
    }
}

function afficherResultatFinal() {
    questionElement.textContent = "Quiz terminé !";
    reponsesElement.innerHTML = "";

    resultatElement.textContent =
        "Tu as obtenu " + score + " / " + questions.length +
        " bonnes réponses !";

    suivantButton.textContent = "Recommencer le quiz";
    suivantButton.onclick = recommencerQuiz;
}

function recommencerQuiz() {
    numeroQuestion = 0;
    score = 0;

    suivantButton.onclick = questionSuivante;
    suivantButton.textContent = "Question suivante";

    afficherQuestion();
}

afficherQuestion();
