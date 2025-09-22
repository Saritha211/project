document.addEventListener("DOMContentLoaded", () => {
  const petCards = document.querySelectorAll('.pet-card');
  const petList = document.querySelector('.pet-list');
  const breedSelect = document.getElementById('breedSelect');
  const ageSelect = document.getElementById('ageSelect');
  const sizeSelect = document.getElementById('sizeSelect');
  const genderSelect = document.getElementById('genderSelect');
  const colorSelect = document.getElementById('colorSelect');
  const sortSelect = document.getElementById('sortSelect');

  const modal = document.getElementById("dogModal");
  const modalImg = document.getElementById("modalImg");
  const modalName = document.getElementById("modalName");
  const modalDetails = document.getElementById("modalDetails");
  const modalDistance = document.getElementById("modalDistance");
  const closeBtn = document.querySelector(".modal .close");
  const closeFooterBtn = document.getElementById("closeBtn");
  const adoptBtn = document.getElementById("adoptBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentIndex = 0;

  // Filter pets
  function filterPets() {
    petCards.forEach(card => {
      const matchesBreed = (breedSelect.value === "any" || card.dataset.breed === breedSelect.value);
      const matchesAge = (ageSelect.value === "any" || card.dataset.age === ageSelect.value);
      const matchesSize = (sizeSelect.value === "any" || card.dataset.size === sizeSelect.value);
      const matchesGender = (genderSelect.value === "any" || card.dataset.gender === genderSelect.value);
      const matchesColor = (colorSelect.value === "any" || card.dataset.color === colorSelect.value);

      card.style.display = (matchesBreed && matchesAge && matchesSize && matchesGender && matchesColor) ? "block" : "none";
    });
  }

  [breedSelect, ageSelect, sizeSelect, genderSelect, colorSelect].forEach(sel => sel.addEventListener('change', filterPets));

  // Sort pets
  function sortPets() {
    let cards = Array.from(petList.children);
    if(sortSelect.value === 'newest') cards.reverse();
    else if(sortSelect.value === 'oldest') cards.sort((a,b)=>0);
    else if(sortSelect.value === 'random') cards.sort(()=>Math.random()-0.5);
    cards.forEach(card => petList.appendChild(card));
  }

  sortSelect.addEventListener('change', sortPets);

  // Modal functions
  function openModal(index) {
    const card = petCards[index];
    modal.style.display = "block";
    modalImg.src = card.querySelector('img').src;
    modalName.textContent = card.querySelector('h4').textContent;
    modalDetails.textContent = card.querySelectorAll('p')[0].textContent;
    modalDistance.textContent = card.querySelectorAll('p')[1].textContent;
    currentIndex = index;
  }

  function closeModal() {
    modal.style.display = "none";
  }

  petCards.forEach((card, index) => {
    card.addEventListener('click', () => openModal(index));
  });

  closeBtn.addEventListener('click', closeModal);
  closeFooterBtn.addEventListener('click', closeModal);

  adoptBtn.addEventListener('click', () => {
    alert(`You chose to adopt ${modalName.textContent}! 🐾`);
    closeModal();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + petCards.length) % petCards.length;
    openModal(currentIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % petCards.length;
    openModal(currentIndex);
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
});
