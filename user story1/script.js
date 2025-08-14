// Données des messages (vous pourriez aussi les charger depuis une API)
const messages = [
  // ... (conservez ici votre tableau de messages existant)
];

const messagesContainer = document.getElementById('messages');
const detailsContainer = document.getElementById('details');

// Fonction pour afficher la liste des messages
function afficherListeMessages() {
  messagesContainer.innerHTML = '';
  
  messages.forEach(msg => {
    const div = document.createElement('div');
    div.className = 'message';
    div.textContent = `${msg.user.name} : ${msg.content}`;
    div.addEventListener('click', () => afficherDetails(msg));
    messagesContainer.appendChild(div);
  });
}

// Fonction pour afficher les détails d'un message
function afficherDetails(message) {
  const date = new Date(message.createdAt).toLocaleString('fr-FR');
  detailsContainer.innerHTML = `
    <h2>Détails du message</h2>
    <p><strong>Auteur :</strong> ${message.user.name} (${message.user.username})</p>
    <p><strong>Contenu :</strong> ${message.content}</p>
    <p><strong>Date :</strong> ${date}</p>
    <p><strong>ID :</strong> ${message.id}</p>
  `;
}

// Initialisation
afficherListeMessages();