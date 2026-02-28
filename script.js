const promos = [
  {
    name: 'Mesolipo + Gluta IV Push (Lemon Bottle)',
    price: '₱2,499 underchin / ₱3,999 both arms',
    benefits: [
      'Helps contour and sculpt specific areas',
      'Supports breakdown of localized fat',
      'Non-surgical fat reduction option',
      'Ideal for small, resistant areas (chin, arms)',
      'Glowing & brightening skin',
      'Helps support detoxification'
    ]
  },
  {
    name: 'Tirzepatide + Gluta IV Push',
    price: '₱1,999 only (2.5 mg); +₱500 for 5 mg',
    benefits: [
      'Slower cravings',
      'Better appetite control',
      'Weight loss with proper diet and lifestyle',
      'Glowing & brightening skin',
      'Helps support detoxification'
    ]
  },
  {
    name: 'Mesolipo + Gluta IV Push (Aqualyx)',
    price: '₱3,499 for tummy',
    benefits: [
      'Targets stubborn fat areas',
      'Helps contour specific areas',
      'Supports fat metabolism',
      'Glowing & brightening skin',
      'Helps support detoxification'
    ]
  },
  {
    name: 'Gluta IV Push (Solo / With Companion)',
    price: '₱1,299 solo / ₱1,999 with companion (1+1)',
    benefits: [
      'Option 1: Pure Glutathione (supports liver detoxification, antioxidant therapy)',
      'Option 2: Glutamax (supports skin brightening)',
      'Option 3: Gluta Drip (+₱600)',
      'Glow starts from within'
    ]
  },
  {
    name: 'Scar & Acne Treatment',
    price: 'For appointment only (Saturday & Sunday)',
    benefits: [
      'Administered by Registered Nurse & Certified Aesthetician',
      'Assessment-first approach before treatment plan',
      'Personalized sessions based on skin condition'
    ]
  }
];

const ideas = [
  'Client history per session (weight, measurements, progress notes).',
  'Before/after photo tracking with consent checkbox.',
  'Auto follow-up reminders after every procedure.',
  'Daily slots calendar para iwas overbooking.',
  'Promo expiry tracker para madaling mag-post ng next campaign.'
];

const promoList = document.getElementById('promo-list');
const ideasList = document.getElementById('ideas-list');
const promoSelect = document.getElementById('preferredPromo');
const bookingForm = document.getElementById('email-booking-form');

function renderPromos() {
  promoList.innerHTML = '';
  promoSelect.innerHTML = '';

  promos.forEach((promo) => {
    const card = document.createElement('article');
    card.className = 'promo';
    card.innerHTML = `
      <h3>${promo.name}</h3>
      <p class="price">${promo.price}</p>
      <ul>${promo.benefits.map((item) => `<li>${item}</li>`).join('')}</ul>
      <small>Proper assessment required. Results may vary per person.</small>
    `;

    const option = document.createElement('option');
    option.value = promo.name;
    option.textContent = promo.name;

    promoList.appendChild(card);
    promoSelect.appendChild(option);
  });
}

function renderIdeas() {
  ideasList.innerHTML = '';

  ideas.forEach((idea) => {
    const item = document.createElement('article');
    item.className = 'idea-card';
    item.innerHTML = `<p>${idea}</p>`;
    ideasList.appendChild(item);
  });
}

function buildMailtoLink() {
  const businessEmail = document.getElementById('businessEmail').value.trim();
  const customerName = document.getElementById('customerName').value.trim();
  const contactNumber = document.getElementById('contactNumber').value.trim();
  const preferredPromo = document.getElementById('preferredPromo').value;
  const preferredDate = document.getElementById('preferredDate').value;
  const extraMessage = document.getElementById('extraMessage').value.trim();

  const subject = `Trim&Fit Booking Request - ${customerName}`;
  const body = [
    'Hello Trim&Fit,',
    '',
    'I would like to book a session with the following details:',
    `Name: ${customerName}`,
    `Contact Number: ${contactNumber}`,
    `Preferred Promo: ${preferredPromo}`,
    `Preferred Date: ${preferredDate}`,
    `Extra Message: ${extraMessage || 'N/A'}`,
    '',
    'Thank you!'
  ].join('\n');

  return `mailto:${encodeURIComponent(businessEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const mailtoLink = buildMailtoLink();
  window.location.href = mailtoLink;
});

renderPromos();
renderIdeas();
