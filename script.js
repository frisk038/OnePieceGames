const GAMES = [
  {
    id: "onepiecechallenge",
    title: "One Piece Challenge",
    emoji: "🏆",
    description: "Réponds aux questions sur l'univers One Piece. Es-tu un vrai nakama ?",
    url: "https://frisk038.github.io/onepiecechallenge/",
    color: "#e63946",
    tag: "Quiz",
  },
  {
    id: "mangabcd",
    title: "Manga BCD",
    emoji: "📖",
    description: "Identifie les planches du manga One Piece. Connais-tu chaque arc ?",
    url: "https://frisk038.github.io/mangabcd/",
    color: "#f4a261",
    tag: "Manga",
  },
  {
    id: "kaizokudle",
    title: "Kaizokudle",
    emoji: "🗺️",
    description: "Le Wordle des pirates ! Trouve le personnage One Piece en 6 essais.",
    url: "https://frisk038.github.io/kaizokudle/",
    color: "#2a9d8f",
    tag: "Wordle",
  },
  {
    id: "jollyrogeropc",
    title: "Jolly Roger OPC",
    emoji: "🏴‍☠️",
    description: "Reconnais le Jolly Roger de chaque équipage. À toi de jouer, capitaine !",
    url: "https://frisk038.github.io/jollyrogeropc/",
    color: "#264653",
    tag: "Emblèmes",
  },
  {
    id: "guesswhonepiece",
    title: "Guess Who One Piece",
    emoji: "🎭",
    description: "Devine le personnage caché grâce aux indices. Qui se cache derrière le masque ?",
    url: "https://frisk038.github.io/guesswhonepiece/",
    color: "#6a0dad",
    tag: "Devinette",
  },
  {
    id: "onepiecehair",
    title: "One Piece Hair",
    emoji: "💇",
    description: "Remplis la grille des couleurs de cheveux — hommes, femmes, utilisateurs de Fruits du Démon. Connais-tu chaque chevelure ?",
    url: "https://frisk038.github.io/onepiecehair/",
    color: "#c084fc",
    tag: "Couleurs",
  },
  {
    id: "onepieceposes",
    title: "One Piece Poses",
    emoji: "🕺",
    description: "Sans vous concerter, imitez la pose la plus iconique du personnage tiré au sort. Qui sera le plus en phase avec son nakama ?",
    url: "https://frisk038.github.io/onepieceposes/",
    color: "#f4a261",
    tag: "Party Game",
  },
  {
    id: "onepieceepiteth",
    title: "One Piece Épithète",
    emoji: "📜",
    description: "\"Le Roux\", \"L'Œil de Faucon\", \"La Jambe Noire\"... Retrouve le personnage derrière son épithète. 3 niveaux de difficulté !",
    url: "https://frisk038.github.io/onepieceepiteth/",
    color: "#f5c842",
    tag: "Devinette",
  },
];

function buildCard(game) {
  const article = document.createElement("article");
  article.className = "card";
  article.style.setProperty("--accent", game.color);

  article.innerHTML = `
    <div class="card-top">
      <span class="card-emoji" aria-hidden="true">${game.emoji}</span>
      <span class="card-tag">${game.tag}</span>
    </div>
    <div class="card-body">
      <h2>${game.title}</h2>
      <p>${game.description}</p>
    </div>
    <a class="card-btn" href="${game.url}" target="_blank" rel="noopener" aria-label="Jouer à ${game.title}">
      Jouer <span aria-hidden="true">→</span>
    </a>
  `;

  article.addEventListener("mouseenter", () => {
    article.style.transform = "translateY(-6px) scale(1.01)";
  });
  article.addEventListener("mouseleave", () => {
    article.style.transform = "";
  });

  return article;
}

const grid = document.getElementById("game-grid");
GAMES.forEach((game, i) => {
  const card = buildCard(game);
  card.style.animationDelay = `${i * 0.1}s`;
  grid.appendChild(card);
});
