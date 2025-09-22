// JavaScript Example: Show a pop-up message when clicking on a restaurant card
const restaurantCards = document.querySelectorAll('.restaurant-card');

restaurantCards.forEach(card => {
  card.addEventListener('click', function() {
    alert('Restaurant selected: ' + card.querySelector('h3').innerText);
  });
});
