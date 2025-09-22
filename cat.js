const petCards = document.querySelectorAll('.pet-card');

// Filter function
function filterPets() {
  const breed = document.getElementById('breedSelect').value;
  const age = document.getElementById('ageSelect').value;
  const size = document.getElementById('sizeSelect').value;
  const gender = document.getElementById('genderSelect').value;
  const color = document.getElementById('colorSelect').value;

  petCards.forEach(card => {
    const matchesBreed = (breed === "any" || card.dataset.breed === breed);
    const matchesAge = (age === "any" || card.dataset.age === age);
    const matchesSize = (size === "any" || card.dataset.size === size);
    const matchesGender = (gender === "any" || card.dataset.gender === gender);
    const matchesColor = (color === "any" || card.dataset.color === color);

    if (matchesBreed && matchesAge && matchesSize && matchesGender && matchesColor) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// Attach filter to all dropdowns
document.querySelectorAll('.filters select').forEach(select => {
  select.addEventListener('change', filterPets);
});

// Modal functionality
const modal = document.getElementById("petModal");
const modalImg = document.getElementById("modalImg");
const modalName = document.getElementById("modalName");
const modalDetails = document.getElementById("modalDetails");
const modalDistance = document.getElementById("modalDistance");
const closeBtn = document.querySelector(".close");

petCards.forEach(card => {
  card.addEventListener('click', () => {
    modal.style.display = "block";
    modalImg.src = card.querySelector('img').src;
    modalName.textContent = card.querySelector('h4').textContent;
    modalDetails.textContent = card.querySelectorAll('p')[0].textContent;
    modalDistance.textContent = card.querySelectorAll('p')[1].textContent;
  });
});

closeBtn.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
