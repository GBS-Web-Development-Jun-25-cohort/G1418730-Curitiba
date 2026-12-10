/* =========================================================
   Curitiba City Guide - script.js
   External JavaScript file, loaded in the <head> of every page.
   All the code runs inside DOMContentLoaded, so it only starts
   after the HTML has loaded (same as the examples from class).

   1. Favourites (Save / Remove + menu counter)
   2. Filter by category        (Attractions)
   3. Search by name or keyword (Attractions)
   4. Show / hide details       (Attractions)
   5. Form validation           (Contact)
   6. Rotating hero images      (Home)
   7. Map of the attractions    (Attractions)
   8. Menu button               (phones and tablets)
   ========================================================= */


document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. FAVOURITES ---------- */

  // Name of the key used to keep the list in the browser (localStorage)
  const STORAGE_KEY = 'curitibaFavourites';

  // Reads the saved list (an array). If nothing was saved yet, returns an empty array.
  function getFavourites() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return [];
    }
    return JSON.parse(saved);
  }

  // Saves the array in the browser as text (JSON)
  function saveFavourites(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  // Checks if a place is already in the array
  function isSaved(id) {
    const found = getFavourites().filter(place => place.id === id);
    return found.length > 0;
  }

  // Updates the "My Places (n)" link in the menu, on every page
  function updateMenuCount() {
    const favLink = document.querySelector('nav a[href="favourites.html"]');
    if (favLink) {
      // The number is shown inside a small round badge
      favLink.innerHTML = `My Places <span class="nav-count">${getFavourites().length}</span>`;
    }
  }

  // Changes the Save button: text "Add to Favourites" / "Saved" and the aria-pressed attribute
  function setSavedState(button, saved) {
    button.setAttribute('aria-pressed', saved);
    button.innerText = saved ? 'Saved' : 'Add to Favourites';
  }

  // --- Attractions page: one "Add to Favourites" button inside each card ---
  const cards = document.querySelectorAll('.card-grid .card');

  cards.forEach(card => {
    const favButton = card.querySelector('.btn-fav');
    const id = card.getAttribute('data-id');

    // When the page opens, mark the places that were already saved
    setSavedState(favButton, isSaved(id));

    favButton.addEventListener('click', (ev) => {
      let list = getFavourites();

      if (isSaved(id)) {
        // Already saved: remove it from the array
        list = list.filter(place => place.id !== id);
        setSavedState(ev.target, false);
      } else {
        // Not saved yet: add the card information to the end of the array
        const image = card.querySelector('img');
        list.push({
          id: id,
          category: card.querySelector('.card-category').textContent,
          title: card.querySelector('.card-title').textContent,
          desc: card.querySelector('.card-desc').textContent,
          location: card.querySelector('.card-location').textContent,
          credit: card.querySelector('.photo-credit').textContent,
          img: image.getAttribute('src'),
          alt: image.getAttribute('alt')
        });
        setSavedState(ev.target, true);
      }

      saveFavourites(list);
      updateMenuCount();
    });
  });

  // --- My Places page: show the saved places ---
  const favList = document.getElementById('fav-list');

  function renderFavourites() {
    const list = getFavourites();
    const emptyState = document.getElementById('fav-empty');
    const favContent = document.getElementById('fav-content');

    // Show the empty state OR the list
    if (list.length === 0) {
      emptyState.removeAttribute('hidden');
      favContent.setAttribute('hidden', '');
    } else {
      emptyState.setAttribute('hidden', '');
      favContent.removeAttribute('hidden');
    }

    // In the empty state, the title "My Places" is hidden visually only (still read by screen readers)
    document.getElementById('fav-title').classList.toggle('visually-hidden', list.length === 0);

    // Sentence: "You have 1 saved attraction." / "You have 2 saved attractions."
    const word = list.length === 1 ? 'attraction' : 'attractions';
    document.getElementById('fav-summary').innerHTML = `You have <strong>${list.length}</strong> saved ${word}.`;

    // Clear the list and build it again, one card for each place
    favList.innerHTML = '';

    list.forEach(place => {
      // Create a new card
      const card = document.createElement('article');
      card.classList.add('card');

      // Photo with its credit
      const photo = document.createElement('div');
      photo.classList.add('card-photo');

      const img = document.createElement('img');
      img.setAttribute('src', place.img);
      img.setAttribute('alt', place.alt);
      photo.appendChild(img);

      if (place.credit) {
        const credit = document.createElement('span');
        credit.classList.add('photo-credit');
        credit.textContent = place.credit;
        photo.appendChild(credit);
      }

      // Box with the texts and the buttons
      const body = document.createElement('div');
      body.classList.add('card-body');

      const category = document.createElement('p');
      category.classList.add('card-category');
      category.textContent = place.category;

      const title = document.createElement('h2');
      title.classList.add('card-title');
      title.textContent = place.title;

      body.appendChild(category);
      body.appendChild(title);

      if (place.location) {
        const location = document.createElement('p');
        location.classList.add('card-location');
        location.textContent = place.location;
        body.appendChild(location);
      }

      // Buttons: View details (link to the card on the Attractions page) and Remove
      const actions = document.createElement('div');
      actions.classList.add('card-actions');

      const detailsLink = document.createElement('a');
      detailsLink.setAttribute('href', `attractions.html#${place.id}`);
      detailsLink.classList.add('btn', 'btn-map');
      detailsLink.setAttribute('aria-label', `View details of ${place.title}`);
      detailsLink.textContent = 'View details';

      const removeButton = document.createElement('button');
      removeButton.setAttribute('type', 'button');
      removeButton.classList.add('btn', 'btn-remove');
      removeButton.setAttribute('aria-label', `Remove ${place.title}`);
      removeButton.textContent = 'Remove';

      // Listen for clicks on the Remove button
      removeButton.addEventListener('click', () => {
        saveFavourites(getFavourites().filter(item => item.id !== place.id));
        updateMenuCount();
        renderFavourites();
      });

      actions.appendChild(detailsLink);
      actions.appendChild(removeButton);
      body.appendChild(actions);

      // Put the photo and the texts inside the card, then add the card to the list
      card.appendChild(photo);
      card.appendChild(body);
      favList.appendChild(card);
    });
  }

  // Only build the list on the My Places page (the other pages have no #fav-list)
  if (favList) {
    renderFavourites();
  }

  // On every page: update the menu counter
  updateMenuCount();


  /* ---------- 2 and 3. FILTER BY CATEGORY + SEARCH ----------
     The two work together: a card only appears if it matches
     the chosen category AND the text typed in the search box. */

  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchForm = document.getElementById('search-form');   // only exists on the Attractions page
  const searchInput = document.getElementById('search');
  const noResults = document.querySelector('.no-results');

  let currentFilter = 'all';
  let currentQuery = '';

  function applyFilters() {
    let visibleCount = 0;

    cards.forEach(card => {
      // 1. Category: "all" or the same value as the card's data-category
      const matchesCategory = currentFilter === 'all' || card.getAttribute('data-category') === currentFilter;

      // 2. Text: an array with the texts of the card, joined in one lowercase string
      const cardText = [
        card.querySelector('.card-title').textContent,
        card.querySelector('.card-desc').textContent,
        card.querySelector('.card-category').textContent,
        card.querySelector('.card-location').textContent
      ].join(' ').toLowerCase();
      const matchesText = cardText.includes(currentQuery);

      // Check whether the card matches
      if (matchesCategory && matchesText) {
        // Show matching cards
        card.style.display = '';
        visibleCount++;
      } else {
        // Hide cards that do not match
        card.style.display = 'none';
      }
    });

    // Message "No attractions match your search." only when no card is visible
    if (noResults) {
      if (visibleCount === 0) {
        noResults.removeAttribute('hidden');
      } else {
        noResults.setAttribute('hidden', '');
      }
    }
  }

  // --- Category buttons: ev.target tells which button was clicked ---
  filterButtons.forEach(button => {
    button.addEventListener('click', (ev) => {
      currentFilter = ev.target.getAttribute('data-filter');

      // Only the clicked button stays selected
      filterButtons.forEach(otherButton => {
        otherButton.classList.remove('active');
        otherButton.setAttribute('aria-pressed', 'false');
      });
      ev.target.classList.add('active');
      ev.target.setAttribute('aria-pressed', 'true');

      applyFilters();
    });
  });

  // --- Search (only on the Attractions page; the search on the Home page leads here) ---
  if (searchForm) {
    // Filters while the user types
    searchInput.addEventListener('input', () => {
      currentQuery = searchInput.value.trim().toLowerCase();
      applyFilters();
    });

    // The Search button does not reload the page
    searchForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      currentQuery = searchInput.value.trim().toLowerCase();
      applyFilters();
    });

    // Search sent by the Home page in the address: attractions.html?q=park
    const queryFromHome = new URLSearchParams(window.location.search).get('q');
    if (queryFromHome) {
      searchInput.value = queryFromHome;
      currentQuery = queryFromHome.trim().toLowerCase();
      applyFilters();
    }
  }


  /* ---------- 4. SHOW / HIDE DETAILS ---------- */

  const detailButtons = document.querySelectorAll('.btn-details');

  detailButtons.forEach(button => {
    button.addEventListener('click', (ev) => {
      // aria-controls holds the id of the details block of this card
      const details = document.getElementById(ev.target.getAttribute('aria-controls'));
      const isOpen = ev.target.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        details.setAttribute('hidden', '');
        ev.target.setAttribute('aria-expanded', 'false');
        ev.target.innerText = 'View details';
      } else {
        details.removeAttribute('hidden');
        ev.target.setAttribute('aria-expanded', 'true');
        ev.target.innerText = 'Hide details';
      }
    });
  });


  /* ---------- 5. FORM VALIDATION (Contact) ---------- */

  const enquiryForm = document.getElementById('enquiry-form');

  // Shows (or clears) the error message under a field
  function setFieldError(field, message) {
    const errorText = document.getElementById(`${field.id}-error`);
    errorText.innerText = message;

    if (message === '') {
      field.removeAttribute('aria-invalid');
    } else {
      field.setAttribute('aria-invalid', 'true');   // red border in the CSS
    }
  }

  if (enquiryForm) {
    const firstNameField = document.getElementById('firstname');
    const lastNameField = document.getElementById('lastname');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');
    const phoneField = document.getElementById('phone');
    const visitedGroup = document.getElementById('visited');
    const consentField = document.getElementById('consent');
    const messageCount = document.getElementById('message-count');
    const successBox = document.getElementById('form-success');
    const maxLength = 500;

    // Character counter under the message: updates while the user types
    function updateCount() {
      const left = maxLength - messageField.value.length;
      messageCount.innerText = `${left} characters left`;
    }

    messageField.addEventListener('input', updateCount);

    // Reset button: also clears the error messages and the counter
    enquiryForm.addEventListener('reset', () => {
      setFieldError(firstNameField, '');
      setFieldError(lastNameField, '');
      setFieldError(emailField, '');
      setFieldError(phoneField, '');
      setFieldError(visitedGroup, '');
      setFieldError(messageField, '');
      setFieldError(consentField, '');
      messageCount.innerText = `${maxLength} characters left`;
    });

    enquiryForm.addEventListener('submit', (ev) => {
      ev.preventDefault();   // stops the form from reloading the page
      successBox.setAttribute('hidden', '');

      const firstName = firstNameField.value.trim();
      const lastName = lastNameField.value.trim();
      const email = emailField.value.trim();
      const message = messageField.value.trim();
      const phone = phoneField.value.trim();
      const visited = enquiryForm.querySelector('input[name="visited"]:checked');
      const reply = enquiryForm.querySelector('input[name="reply"]:checked').value;

      // Simple email format: something@something.something
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // 1. First name
      if (firstName === '') {
        setFieldError(firstNameField, 'Please enter your first name.');
      } else if (firstName.length < 2) {
        setFieldError(firstNameField, 'Your first name must have at least 2 characters.');
      } else {
        setFieldError(firstNameField, '');
      }

      // 2. Last name
      if (lastName === '') {
        setFieldError(lastNameField, 'Please enter your last name.');
      } else if (lastName.length < 2) {
        setFieldError(lastNameField, 'Your last name must have at least 2 characters.');
      } else {
        setFieldError(lastNameField, '');
      }

      // 3. Email (same message as in the Figma design)
      if (email === '') {
        setFieldError(emailField, 'Please enter your email address.');
      } else if (!emailPattern.test(email)) {
        setFieldError(emailField, 'Please enter a valid email address.');
      } else {
        setFieldError(emailField, '');
      }

      // 4. Phone: only required if the visitor wants a reply by phone
      if (reply === 'phone' && phone === '') {
        setFieldError(phoneField, 'Please enter your phone number, so we can call you.');
      } else {
        setFieldError(phoneField, '');
      }

      // 5. Have you visited Curitiba before? (one option must be chosen)
      if (visited === null) {
        setFieldError(visitedGroup, 'Please choose one option.');
      } else {
        setFieldError(visitedGroup, '');
      }

      // 6. Message
      if (message === '') {
        setFieldError(messageField, 'Please write a message.');
      } else if (message.length < 10) {
        setFieldError(messageField, 'Your message must have at least 10 characters.');
      } else {
        setFieldError(messageField, '');
      }

      // 7. Consent checkbox
      if (!consentField.checked) {
        setFieldError(consentField, 'Please agree to be contacted about this enquiry.');
      } else {
        setFieldError(consentField, '');
      }

      // If there is an error, move the cursor to the first wrong field and stop here
      const firstInvalid = enquiryForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) {
        // A group of radio buttons cannot take the cursor, so we use its first option
        if (firstInvalid.tagName === 'FIELDSET') {
          firstInvalid.querySelector('input').focus();
        } else {
          firstInvalid.focus();
        }
        return;
      }

      // All correct: show the success message, hide the form and clear the fields
      document.getElementById('success-name').innerText = firstName;
      document.getElementById('success-email').innerText = email;
      successBox.removeAttribute('hidden');
      document.querySelector('.contact-layout').setAttribute('hidden', '');
      successBox.focus();
      enquiryForm.reset();
    });
  }


  /* ---------- 6. ROTATING HERO IMAGES (Home) ----------
     Based on the "Timer Functions" slides (Week 4, Session 2):
     an array of images, a function that shows the next one,
     and setInterval() to repeat it every few seconds.
     Extras: a caption with the photo credit, dots to choose a photo
     and a Pause button (accessibility: moving content can be stopped). */

  const heroImage = document.getElementById('myImages');   // only exists on the Home page

  if (heroImage) {
    // Array with the paths of the images
    const imageAr = [
      '../media/images/curitiba-skyline.webp',
      '../media/images/jardim-botanico.webp',
      '../media/images/parque-barigui.webp',
      '../media/images/opera-de-arame.webp',
      '../media/images/museu-oscar-niemeyer.webp',
      '../media/images/parque-tangua.webp'
    ];

    // Alternative text of each image, in the same order as imageAr
    const altAr = [
      'Aerial view of Curitiba with tall buildings and green areas',
      'Glass greenhouse of the Botanic Garden surrounded by formal gardens',
      'Capybaras resting by the lake in Barigui Park',
      'Aerial view of the Wire Opera House on a lake surrounded by forest',
      'The eye-shaped building of the Oscar Niemeyer Museum',
      'Aerial view of Tanguá Park with its garden and fountain'
    ];

    // Caption of each image (name and photo credit), in the same order
    const captionAr = [
      'Curitiba skyline · Photo: Diego Grandi / Dreamstime',
      'The Botanical Garden · Photo: Cristianlourenco / Dreamstime',
      'Barigui Park · Photo: Marcelo Harassen do Ó / Unsplash',
      'The Wire Opera House · Photo: Cristianlourenco / Dreamstime',
      'The Oscar Niemeyer Museum · Photo: Marcos Souza / Dreamstime',
      'Tanguá Park · Photo: Cristianlourenco / Dreamstime'
    ];

    const heroCaption = document.getElementById('hero-caption');
    const heroDots = document.querySelectorAll('.hero-dot');
    const pauseButton = document.getElementById('hero-pause');

    let currentIndex = 0;
    let isPaused = false;

    // Shows the image number "index": photo, alternative text, caption and dots
    function showImage(index) {
      currentIndex = index;
      heroImage.setAttribute('src', imageAr[currentIndex]);
      heroImage.setAttribute('alt', altAr[currentIndex]);
      heroCaption.innerText = captionAr[currentIndex];

      // Only the dot of this image is filled
      heroDots.forEach(dot => {
        const selected = Number(dot.getAttribute('data-index')) === currentIndex;
        dot.setAttribute('aria-pressed', selected);
      });
    }

    function chgImage() {
      // Increment the index to get the next image
      let nextIndex = currentIndex + 1;
      // If the index exceeds the array length, reset it to 0
      if (nextIndex >= imageAr.length) {
        nextIndex = 0;
      }
      showImage(nextIndex);
    }

    // Call chgImage every 5 seconds (5000 milliseconds)
    let intervalId = setInterval(chgImage, 5000);

    // Starts the timer again (only if the user has not paused it)
    function restartTimer() {
      clearInterval(intervalId);
      if (!isPaused) {
        intervalId = setInterval(chgImage, 5000);
      }
    }

    // Advanced activity: clicking the image shows the next one
    // and restarts the timer, so the new photo stays the full 5 seconds
    heroImage.addEventListener('click', () => {
      chgImage();
      restartTimer();
    });

    // Dots: each one shows its own photo
    heroDots.forEach(dot => {
      dot.addEventListener('click', (ev) => {
        showImage(Number(ev.target.getAttribute('data-index')));
        restartTimer();
      });
    });

    // Pause / Play button
    pauseButton.addEventListener('click', () => {
      isPaused = !isPaused;
      pauseButton.setAttribute('aria-pressed', isPaused);
      pauseButton.innerText = isPaused ? 'Play' : 'Pause';
      restartTimer();
    });

    // Accessibility: the rotation also pauses while the mouse is over the hero
    const hero = document.querySelector('.hero');

    hero.addEventListener('mouseenter', () => {
      clearInterval(intervalId);
    });

    hero.addEventListener('mouseleave', () => {
      restartTimer();
    });
  }

  /* ---------- 7. MAP OF THE ATTRACTIONS (Attractions) ----------
     The "Map" button of each card and the list "Show on the map"
     both change the Google Map to show the chosen place. */

  const attractionMap = document.getElementById('attraction-map');   // only exists on the Attractions page

  if (attractionMap) {
    const mapSelect = document.getElementById('map-select');
    const mapLinks = document.querySelectorAll('.map-link');

    // Changes the map to show this place
    function showOnMap(place) {
      attractionMap.setAttribute('src', `https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=15&output=embed`);
      attractionMap.setAttribute('title', `Map of ${place}`);
      mapSelect.value = place;   // the list shows the same place
    }

    // Listen for clicks on every "Map" button
    mapLinks.forEach(link => {
      link.addEventListener('click', () => {
        showOnMap(link.getAttribute('data-place'));
      });
    });

    // Listen for a new choice in the list
    mapSelect.addEventListener('change', () => {
      showOnMap(mapSelect.value);
    });
  }


  /* ---------- 8. MENU BUTTON (phones and tablets) ----------
     The button with three lines opens and closes the menu.
     aria-expanded tells screen readers if the menu is open. */

  const menuButton = document.querySelector('.menu-toggle');
  const mainMenu = document.getElementById('main-menu');

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      mainMenu.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    } else {
      mainMenu.classList.add('open');
      menuButton.setAttribute('aria-expanded', 'true');
      menuButton.setAttribute('aria-label', 'Close menu');
    }
  });

});
