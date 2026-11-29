document.documentElement.classList.add("js");

const cityDescriptions = {
  lome: "Lomé est la capitale du Togo, sur la côte du golfe de Guinée.",
  kpalime:
    "Kpalimé se trouve dans la région des Plateaux, connue pour ses paysages naturels.",
  kara:
    "Kara est une grande ville du nord du Togo, dans une région associée aux festivités d’Evala.",
};

const cityInfo = document.getElementById("city-info");
const cityButtons = document.querySelectorAll("[data-city]");

cityInfo.textContent = "Sélectionne une ville pour en apprendre davantage.";

cityButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cityButtons.forEach((cityButton) => {
      cityButton.setAttribute("aria-pressed", String(cityButton === button));
    });
    cityInfo.textContent = cityDescriptions[button.dataset.city];
  });
});

const regions = {
  maritime: {
    description:
      "Ville principale : Lomé. La région Maritime se trouve au sud du pays, le long du golfe de Guinée.",
    map: "330px-Maritime_in_Togo_(2016).svg.png",
    alt: "Carte du Togo mettant en évidence la région Maritime en rouge.",
    source: "https://commons.wikimedia.org/wiki/File:Maritime_in_Togo_(2016).svg",
    title: "Maritime in Togo (2016)",
  },
  plateaux: {
    description:
      "Ville principale : Atakpamé. Kpalimé fait aussi partie des villes de la région des Plateaux.",
    map: "330px-Plateaux_in_Togo_(2016).svg.png",
    alt: "Carte du Togo mettant en évidence la région des Plateaux en rouge.",
    source: "https://commons.wikimedia.org/wiki/File:Plateaux_in_Togo_(2016).svg",
    title: "Plateaux in Togo (2016)",
  },
  centrale: {
    description:
      "Ville principale : Sokodé. La fête Adossa est associée aux traditions de cette ville.",
    map: "330px-Centrale_in_Togo_(2016).svg.png",
    alt: "Carte du Togo mettant en évidence la région Centrale en rouge.",
    source: "https://commons.wikimedia.org/wiki/File:Centrale_in_Togo_(2016).svg",
    title: "Centrale in Togo (2016)",
  },
  kara: {
    description:
      "Ville principale : Kara. La région est connue notamment pour Evala et le paysage culturel de Koutammakou.",
    map: "330px-Kara_in_Togo_(2016).svg.png",
    alt: "Carte du Togo mettant en évidence la région de Kara en rouge.",
    source: "https://commons.wikimedia.org/wiki/File:Kara_in_Togo_(2016).svg",
    title: "Kara in Togo (2016)",
  },
  savanes: {
    description:
      "Ville principale : Dapaong. La région des Savanes se situe dans le nord du Togo.",
    map: "330px-Savanes_in_Togo_(2016).svg.png",
    alt: "Carte du Togo mettant en évidence la région des Savanes en rouge.",
    source: "https://commons.wikimedia.org/wiki/File:Savanes_in_Togo_(2016).svg",
    title: "Savanes in Togo (2016)",
  },
};

const regionInfo = document.getElementById("region-info");
const regionButtons = document.querySelectorAll("[data-region]");
const regionMap = document.getElementById("region-map");
const regionMapSource = document.getElementById("region-map-source");
const regionMapStatus = document.getElementById("region-map-status");
const regionPosition = document.getElementById("region-position");
const previousRegionButton = document.getElementById("region-previous");
const nextRegionButton = document.getElementById("region-next");
const regionOrder = ["maritime", "plateaux", "centrale", "kara", "savanes"];
let selectedRegion = "maritime";

function showMapError() {
  regionMapStatus.textContent =
    "La carte n’a pas pu être chargée. Vérifie que les fichiers PNG sont présents avec le site.";
}

regionMap.addEventListener("error", showMapError);
if (regionMap.complete && regionMap.naturalWidth === 0) {
  showMapError();
}

function selectRegion(regionId) {
  const region = regions[regionId];
  selectedRegion = regionId;

  regionButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.region === regionId),
    );
  });
  regionInfo.textContent = region.description;
  regionMapStatus.textContent = "";
  regionMap.src = region.map;
  regionMap.alt = region.alt;
  regionMapSource.href = region.source;
  regionMapSource.textContent = region.title;
  regionPosition.textContent = `Carte ${regionOrder.indexOf(regionId) + 1} sur ${regionOrder.length} : ${regionId[0].toUpperCase()}${regionId.slice(1)}`;
}

regionButtons.forEach((button) => {
  button.addEventListener("click", () => selectRegion(button.dataset.region));
});

previousRegionButton.addEventListener("click", () => {
  const currentIndex = regionOrder.indexOf(selectedRegion);
  const previousIndex = (currentIndex - 1 + regionOrder.length) % regionOrder.length;
  selectRegion(regionOrder[previousIndex]);
});

nextRegionButton.addEventListener("click", () => {
  const currentIndex = regionOrder.indexOf(selectedRegion);
  const nextIndex = (currentIndex + 1) % regionOrder.length;
  selectRegion(regionOrder[nextIndex]);
});

selectRegion(selectedRegion);

const filterLabels = {
  tout: "tous les thèmes",
  villes: "Villes",
  traditions: "Traditions",
  gastronomie: "Gastronomie",
  arts: "Arts",
  tourisme: "Tourisme",
};

const filterButtons = document.querySelectorAll("[data-filter]");
const galleryItems = document.querySelectorAll(".gallery-item");
const galleryStatus = document.getElementById("gallery-status");

galleryStatus.textContent = `Photos visibles : ${galleryItems.length}.`;

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((filterButton) => {
      filterButton.setAttribute(
        "aria-pressed",
        String(filterButton === button),
      );
    });

    galleryItems.forEach((item) => {
      const isVisible = filter === "tout" || item.dataset.category === filter;
      item.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
      }
    });

    galleryStatus.textContent = `Photos visibles : ${visibleCount} (${filterLabels[filter]}).`;
  });
});

const questions = [
  {
    question: "Quelle est la capitale du Togo ?",
    choices: ["Kara", "Lomé", "Atakpamé", "Sokodé"],
    answer: 1,
    explanation: "Lomé est la capitale du Togo.",
  },
  {
    question: "Le Togo possède une côte sur le golfe de Guinée.",
    choices: ["Faux", "Vrai"],
    answer: 1,
    explanation:
      "Le sud du Togo donne sur le golfe de Guinée, dans l’océan Atlantique.",
  },
  {
    question: "Dans quelle ville la fête Adossa est-elle célébrée ?",
    choices: ["Kpalimé", "Sokodé", "Lomé", "Dapaong"],
    answer: 1,
    explanation: "Adossa est célébrée à Sokodé.",
  },
  {
    question: "Evala comprend des combats de lutte traditionnels.",
    choices: ["Vrai", "Faux"],
    answer: 0,
    explanation:
      "Les combats de lutte font partie des festivités traditionnelles d’Evala.",
  },
  {
    question: "Quel lieu togolais est inscrit au patrimoine mondial de l’UNESCO ?",
    choices: [
      "La plage de Lomé",
      "Le mont Agou",
      "Koutammakou",
      "Les cascades de Kpimé",
    ],
    answer: 2,
    explanation:
      "Le paysage culturel de Koutammakou, pays des Batammariba, est inscrit au patrimoine mondial de l’UNESCO.",
  },
];

const quizProgress = document.getElementById("quiz-progress");
const quizQuestion = document.getElementById("quiz-question");
const quizAnswers = document.getElementById("quiz-answers");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNext = document.getElementById("quiz-next");
const quizResult = document.getElementById("quiz-result");
const quizRestart = document.getElementById("quiz-restart");

let currentQuestion = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const question = questions[currentQuestion];
  answered = false;
  quizProgress.textContent = `Question ${currentQuestion + 1} sur ${questions.length}`;
  quizQuestion.textContent = question.question;
  quizQuestion.hidden = false;
  quizAnswers.replaceChildren();
  quizAnswers.hidden = false;
  quizFeedback.textContent = "";
  quizFeedback.hidden = false;
  quizResult.hidden = true;
  quizNext.hidden = true;
  quizRestart.hidden = true;

  question.choices.forEach((choice, index) => {
    const answerButton = document.createElement("button");
    answerButton.type = "button";
    answerButton.className = "quiz-answer";
    answerButton.textContent = choice;
    answerButton.addEventListener("click", () => selectAnswer(index));
    quizAnswers.append(answerButton);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  answered = true;
  const question = questions[currentQuestion];
  const isCorrect = selectedIndex === question.answer;

  if (isCorrect) {
    score += 1;
  }

  quizAnswers.querySelectorAll("button").forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) {
      button.classList.add("is-correct");
    } else if (index === selectedIndex) {
      button.classList.add("is-incorrect");
    }
  });

  const answerStatus = isCorrect
    ? "Bonne réponse."
    : `Pas tout à fait. La bonne réponse est : ${question.choices[question.answer]}.`;
  quizFeedback.textContent = `${answerStatus} ${question.explanation}`;
  quizNext.textContent =
    currentQuestion === questions.length - 1
      ? "Voir mon score"
      : "Question suivante";
  quizNext.hidden = false;
  quizNext.focus();
}

function showResult() {
  quizProgress.textContent = "Quiz terminé";
  quizQuestion.hidden = true;
  quizAnswers.hidden = true;
  quizNext.hidden = true;
  quizResult.textContent =
    score === questions.length
      ? `Bravo, sans faute ! Tu as obtenu ${score} sur ${questions.length}.`
      : `Tu as obtenu ${score} sur ${questions.length}. Tu peux recommencer pour améliorer ton score.`;
  quizResult.hidden = false;
  quizRestart.hidden = false;
  quizResult.focus();
}

quizNext.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    quizQuestion.focus();
  } else {
    showResult();
  }
});

quizRestart.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  renderQuestion();
  quizQuestion.focus();
});

document.querySelectorAll("audio[data-status]").forEach((audio) => {
  const status = document.getElementById(audio.dataset.status);
  audio.addEventListener("error", () => {
    status.textContent =
      "L’enregistrement ne peut pas être lu. Vérifie que le fichier audio est présent avec le site.";
  });
});

renderQuestion();
