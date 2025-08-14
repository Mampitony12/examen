// Données locales simulant une réponse API
const messages = [
  {
    id: 361,
    content: "Updated message with more detailed content to satisfy the schema requirements.",
    userId: 2,
    createdAt: "2025-08-12T06:02:10.000Z",
    updatedAt: "2025-08-12T06:03:50.000Z",
    user: {
      id: 2,
      name: "Bob Dupont",
      username: "bob_d"
    }
  },
  {
    id: 362,
    content: "Deuxième message fictif, avec un autre auteur.",
    userId: 3,
    createdAt: "2025-08-13T08:15:00.000Z",
    updatedAt: "2025-08-13T08:20:00.000Z",
    user: {
      id: 3,
      name: "Alice Martin",
      username: "alice_m"
    }
  }
];

const messagesContainer = document.getElementById('messages');
const detailsContainer = document.getElementById('details');
const messageForm = document.getElementById('message-form');

// Afficher la liste des messages
function afficherMessages() {
  messagesContainer.innerHTML = '<h2><strong>Messages</strong></h2>';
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

// Fonction pour ajouter un nouveau message
function ajouterMessage(content, userId) {
  const newMessage = {
    id: messages.length + 1,
    content: content,
    userId: parseInt(userId),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: messages.find(msg => msg.userId === parseInt(userId))?.user || { 
      id: userId, 
      name: "Utilisateur inconnu", 
      username: "unknown" 
    }
  };
  messages.push(newMessage);
  afficherMessages();
}

// Gestion de la soumission du formulaire
messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const content = document.getElementById('message-content').value;
  const userId = document.getElementById('user-id').value;

  if (content.trim() === '') {
    alert('Le contenu du message ne peut pas être vide.');
    return;
  }

  ajouterMessage(content, userId);
  document.getElementById('message-content').value = '';
});

// Afficher les messages au chargement de la page
afficherMessages();