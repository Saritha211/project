document.addEventListener('DOMContentLoaded', () => {
  const petCards = Array.from(document.querySelectorAll('.pet-card'));

  // Set badges
  petCards.forEach(card => {
    const badge = card.querySelector('.type-badge');
    if (badge) badge.textContent = card.dataset.type;
  });

  // Filter function
  function filterPets() {
    const type = document.getElementById('typeSelect').value.toLowerCase();
    const breed = document.getElementById('breedInput').value.toLowerCase();
    const age = document.getElementById('ageSelect').value;
    const size = document.getElementById('sizeSelect').value;
    const gender = document.getElementById('genderSelect').value;
    const color = document.getElementById('colorSelect').value.toLowerCase();

    petCards.forEach(card => {
      const matchesType = (type === "any" || card.dataset.type.toLowerCase() === type);
      const matchesBreed = (breed === "" || card.dataset.breed.toLowerCase().includes(breed));
      const matchesAge = (age === "any" || card.dataset.age === age);
      const matchesSize = (size === "any" || card.dataset.size === size);
      const matchesGender = (gender === "any" || card.dataset.gender === gender);
      const matchesColor = (color === "any" || card.dataset.color.toLowerCase() === color);

      card.style.display = (matchesType && matchesBreed && matchesAge && matchesSize && matchesGender && matchesColor) ? "block" : "none";
    });

    sortPets(); // Sort after filtering
  }

  // Sorting function
  function sortPets() {
    const sortBy = document.getElementById('sortSelect').value;
    const petList = document.getElementById('petList');
    let visibleCards = petCards.filter(card => card.style.display !== "none");

    if (sortBy === "distance") {
      visibleCards.sort((a, b) => {
        const distA = parseInt(a.querySelectorAll('p')[1].textContent) || 0;
        const distB = parseInt(b.querySelectorAll('p')[1].textContent) || 0;
        return distA - distB;
      });
    } else if (sortBy === "age") {
      const ageOrder = ["Baby","Young","Adult","Senior"];
      visibleCards.sort((a,b) => ageOrder.indexOf(a.dataset.age) - ageOrder.indexOf(b.dataset.age));
    }

    visibleCards.forEach(card => petList.appendChild(card));
  }

  // Attach filter & sort listeners
  document.querySelectorAll('.filters select, .filters input').forEach(el => {
    el.addEventListener('input', filterPets);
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

  closeBtn.onclick = () => modal.style.display = "none";
  window.onclick = event => { if(event.target === modal) modal.style.display = "none"; }
});
