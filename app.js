/* ==========================================================================
   Amit Bloomfield, Ambegaon — Pure Vanilla ES6+ HTML5 Application Logic
   Zero dependencies · Zero build step · Native <dialog>, IntersectionObserver,
   Constraint Validation API, and localStorage persistence.
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Project Data ---------- */
  const RESIDENCES = {
    '2bhk': {
      label: '2 BHK Residences',
      subtitle: 'Effortless Light & Proportion',
      carpetArea: '617 – 840 sq. ft.',
      indicativePrice: '₹66 L – ₹78 L*',
      orientation: 'East & Hill-View Facing Options',
      configuration: '2 Bedrooms · 2 Bathrooms · Deep Sit-Out Balcony',
      tagline:
        'Thoughtfully composed sanctuary homes designed for serene cross-ventilation and hillside calm.',
      description:
        'Every 2 BHK residence at Bloomfield frames the surrounding Ambegaon greenery through generous glazing and deep planted balconies. Clean architectural planning ensures zero wasted corridors, distinct living and private zones, and tranquil daylight from dawn to dusk.',
      image: './images/master-bedroom.jpg',
      alt: 'Sunlit 2 BHK master bedroom suite opening to a planted balcony at Amit Bloomfield',
      highlights: [
        'Cross-ventilated living & dining opening to a private sit-out',
        'Spacious master suite with dedicated wardrobe alcove',
        'Modular-ready kitchen with separate dry utility balcony',
        'Branded sanitaryware, concealed plumbing & anti-skid bath tiles',
        'Provision for inverter backup & high-speed fiber connectivity',
      ],
      zones: [
        { name: 'Living & Dining', size: "11'6\" × 19'0\"", note: 'Opens directly to sit-out balcony' },
        { name: 'Master Bedroom', size: "11'0\" × 13'6\"", note: 'En-suite bath & garden view window' },
        { name: 'Bedroom II', size: "10'0\" × 11'6\"", note: 'Ideal for family or sunlit study' },
        { name: 'Kitchen + Dry Deck', size: "8'0\" × 11'0\"", note: 'Ergonomic L-shaped layout' },
        { name: 'Sit-Out Balcony', size: "11'0\" × 4'6\"", note: 'Uninterrupted natural light' },
      ],
      specs: [
        { label: 'Flooring', value: 'Large-format vitrified tiles in living, dining & bedrooms' },
        { label: 'Windows', value: 'Anodized / powder-coated sliding doors with mosquito mesh' },
        { label: 'Doors', value: 'Designer laminated main door with digital lock readiness' },
        { label: 'Kitchen', value: 'Granite platform with stainless steel sink & glazed dado' },
      ],
    },
    '3bhk': {
      label: '3 BHK Residences',
      subtitle: 'Elevated Family Living',
      carpetArea: '782 – 1,200 sq. ft.',
      indicativePrice: '₹83 L – ₹1.25 Cr*',
      orientation: 'Corner & Podium-Facing Layouts',
      configuration: '3 Bedrooms · 3 Bathrooms · Dual Balconies',
      tagline:
        'Expansive corner residences blending Singaporean biophilic calm with generous entertaining spaces.',
      description:
        'Conceived for families who cherish breathing room, our 3 BHK residences pair a wide entertaining salon with three serene bedroom suites. Step onto your deep balcony overlooking the two-lakh-sq.-ft. landscaped podium and distant Sahyadri foothills.',
      image: './images/living-interior.jpg',
      alt: 'Expansive sunlit 3 BHK living room interior opening to a terrace balcony at Amit Bloomfield',
      highlights: [
        'Expansive foyer entry ensuring complete interior privacy',
        'Panoramic living-dining deck overlooking landscaped podium greens',
        'Three well-proportioned bedrooms with generous daylight',
        'Dedicated utility dry yard & ample concealed storage niches',
        'Two covered podium parking allocations on select residences',
      ],
      zones: [
        { name: 'Grand Living Salon', size: "13'6\" × 21'0\"", note: 'Connected dining & balcony deck' },
        { name: 'Primary Suite', size: "12'0\" × 14'6\"", note: 'Walk-in wardrobe niche & en-suite' },
        { name: 'Suite II', size: "11'0\" × 12'6\"", note: 'Corner window & attached bath' },
        { name: 'Suite III / Study', size: "10'6\" × 12'0\"", note: 'Flexible guest or studio suite' },
        { name: 'Kitchen & Utility', size: "9'0\" × 12'6\"", note: 'Parallel counter + service balcony' },
      ],
      specs: [
        { label: 'Flooring', value: 'Premium vitrified stone-finish flooring across living & suites' },
        { label: 'Glazing', value: 'Full-height sliding balcony doors with acoustic detailing' },
        { label: 'Bathrooms', value: 'Premium CP fittings, glass shower zone provision & solar hot water' },
        { label: 'Electrical', value: 'Modular switches, AC points in all bedrooms & living area' },
      ],
    },
    villa: {
      label: 'Luxury Villas',
      subtitle: 'Private Gated Enclave',
      carpetArea: 'Bespoke Township Plots',
      indicativePrice: 'On Private Request',
      orientation: 'Low-Density Tree-Lined Avenue',
      configuration: 'Multi-Level Private Villa · Landscaped Lawn · Terrace',
      tagline:
        'Architectural standalone residences uniting private lawn serenity with full township privileges.',
      description:
        'Tucked within the quietest enclave of Amit Bloomfield, a curated collection of luxury villas offers independent living without forfeiting security, community, or the 2 lakh sq. ft. amenity podium. Warm limestone facades, private lawns, and double-height living volumes create a timeless family estate.',
      image: './images/villa-enclave.jpg',
      alt: 'Contemporary luxury villa inside a lush gated enclave at Amit Bloomfield',
      highlights: [
        'Low-density tree-lined gated avenue within Bloomfield township',
        'Private front & rear landscaped gardens with outdoor deck',
        'Double-height living pavilion with abundant natural light',
        'Exclusive private parking bays & rooftop sit-out terrace',
        'Priority access to the semi-Olympic pool, clubhouse & concierge',
      ],
      zones: [
        { name: 'Private Garden Court', size: 'Wrap-around', note: 'Shaded deck & tropical planting' },
        { name: 'Double-Height Pavilion', size: 'Ground Level', note: 'Seamless indoor-outdoor entertaining' },
        { name: 'Family Lounge', size: 'First Level', note: 'Overlooks tree-lined avenue' },
        { name: 'Bedroom Suites', size: '3–4 Suites', note: 'Private balconies & quiet orientation' },
        { name: 'Terrace Conservatory', size: 'Top Level', note: 'Evening gatherings under the stars' },
      ],
      specs: [
        { label: 'Facade', value: 'Contemporary warm stone cladding with dark bronze louvers' },
        { label: 'Living Volume', value: 'Expansive glass pavilion opening directly onto private lawn' },
        { label: 'Security', value: 'Dedicated enclave entry within 24×7 gated township perimeter' },
        { label: 'Sustainability', value: 'Rainwater harvesting, solar water heating & native planting' },
      ],
    },
  };

  const AMENITIES = {
    wellness: {
      label: 'Water & Wellness',
      title: 'A Semi-Olympic Retreat Beneath the Sky',
      summary:
        'Anchored by a shimmering semi-Olympic swimming pool and sunken jacuzzi cove, the wellness deck invites unhurried mornings and golden-hour relaxation right inside your gated sanctuary.',
      image: './images/pool-amenity.jpg',
      alt: 'Semi-Olympic swimming pool and sunken jacuzzi deck at Amit Bloomfield',
      items: [
        { name: 'Semi-Olympic Swimming Pool', detail: 'Competition-length lap swimming surrounded by warm teak decks' },
        { name: 'Sunken Jacuzzi Cove', detail: 'Hydro-therapy relaxation alcove tucked amidst tropical palms' },
        { name: 'Kids’ Splash Pool', detail: 'Shallow, supervised water deck designed for young swimmers' },
        { name: 'Poolside Cabanas & Sun Deck', detail: 'Shaded linen loungers for tranquil weekend afternoons' },
      ],
    },
    active: {
      label: 'Sports & Active',
      title: 'Movement Framed by Emerald Greens',
      summary:
        'From a glass-walled wellness gymnasium to indoor squash and an outdoor skating rink, every generation finds an inspiring space to stay energized without leaving the township.',
      image: './images/wellness-gym.jpg',
      alt: 'Glass-walled wellness gymnasium overlooking lush gardens at Amit Bloomfield',
      items: [
        { name: 'Glass-Walled Gymnasium', detail: 'Curated cardio, strength & functional training overlooking gardens' },
        { name: 'Indoor Squash Court', detail: 'Climate-sheltered professional court for spirited matches' },
        { name: 'Skating Rink', detail: 'Dedicated smooth surface rink nestled within the podium edge' },
        { name: 'Jogging & Walking Loop', detail: 'Tree-shaded meandering trail weaving through the green campus' },
      ],
    },
    nature: {
      label: 'Nature & Leisure',
      title: 'Two Lakh Sq. Ft. of Singaporean Calm',
      summary:
        'Elevated entirely above vehicular movement, the expansive landscaped podium creates a car-free microclimate of cascading water courts, banyan groves, shaded pergolas, and quiet lawns.',
      image: './images/podium-garden.jpg',
      alt: 'Two lakh sq ft landscaped podium garden with stone walkways at Amit Bloomfield',
      items: [
        { name: 'Elevated Car-Free Podium', detail: 'Nearly 2,00,000 sq. ft. dedicated exclusively to recreation' },
        { name: 'Sculpted Water Courts', detail: 'Reflective ponds and gentle cascades softening ambient sound' },
        { name: 'Senior Citizen Sit-Outs', detail: 'Shaded timber pergolas and serene morning conversation decks' },
        { name: 'Children’s Adventure Lawn', detail: 'Safe, cushioned play zones framed by natural canopy' },
      ],
    },
    community: {
      label: 'Community & Living',
      title: 'The Grand Clubhouse & Effortless Security',
      summary:
        'Warm oak columns, travertine marble, and soaring glass create an inviting social heart for milestone celebrations, quiet reading hours, and effortless everyday peace of mind.',
      image: './images/clubhouse-lounge.jpg',
      alt: 'Double-height grand clubhouse lounge overlooking tropical garden at Amit Bloomfield',
      items: [
        { name: 'Grand Clubhouse & Hall', detail: 'Double-height lounge and multipurpose venue for gatherings' },
        { name: 'Indoor Games Salon', detail: 'Curated space for table tennis, billiards, chess & carrom' },
        { name: 'Multi-Level Podium Parking', detail: 'Ample covered resident & visitor parking off the main greens' },
        { name: '24×7 Security & CCTV', detail: 'Gated perimeter monitoring, intercom & high-speed elevators' },
      ],
    },
  };

  const CONNECTIVITY = {
    transit: [
      { name: 'Mumbai–Bengaluru Highway (NH 48)', time: '3 mins', distance: '0.8 km', note: 'Direct signal-free arterial access' },
      { name: 'Navale Bridge Junction', time: '5 mins', distance: '2.1 km', note: 'Fast link to Sinhagad Road & Kothrud' },
      { name: 'Katraj Tunnel / Pune–Satara Rd', time: '8 mins', distance: '3.6 km', note: 'Seamless southern corridor connectivity' },
      { name: 'Hinjewadi IT Park (via Bypass)', time: '32 mins', distance: '22 km', note: 'Uninterrupted highway commute' },
    ],
    education: [
      { name: 'Podar International School', time: '5 mins', distance: '1.8 km', note: 'CBSE & Cambridge curriculum' },
      { name: 'Aryans World School', time: '6 mins', distance: '2.2 km', note: 'K–12 holistic education campus' },
      { name: 'Indrayani School & College', time: '7 mins', distance: '2.6 km', note: 'Established local academic hub' },
      { name: 'Sinhagad Institute Campus', time: '10 mins', distance: '4.1 km', note: 'Renowned higher education cluster' },
    ],
    healthcare: [
      { name: 'Mayureshwar Hospital', time: '5 mins', distance: '2.0 km', note: 'Multi-specialty emergency & care' },
      { name: 'Bharati Vidyapeeth Hospital', time: '10 mins', distance: '4.2 km', note: 'Major tertiary teaching hospital' },
      { name: 'Navale Medical College & Hospital', time: '8 mins', distance: '3.1 km', note: 'Comprehensive diagnostics & ICU' },
    ],
    lifestyle: [
      { name: 'D-Mart Ambegaon', time: '5 mins', distance: '1.7 km', note: 'Supermarket & household essentials' },
      { name: 'Abhiruchi Mall & Multiplex', time: '12 mins', distance: '5.5 km', note: 'Shopping, dining & cinema' },
      { name: 'Rajiv Gandhi Zoological Park', time: '11 mins', distance: '4.9 km', note: '130-acre lakeside green sanctuary' },
    ],
    worship: [
      { name: 'BAPS Swaminarayan Mandir', time: '2 mins', distance: '0.5 km', note: 'Iconic stone temple right nearby' },
      { name: 'Jambhulwadi Lake Precinct', time: '9 mins', distance: '3.8 km', note: 'Scenic morning walk & hills' },
    ],
  };

  const GALLERY = [
    {
      title: 'Twilight Elevation & Reflecting Court',
      category: 'Architecture',
      caption: 'Singaporean-inspired vertical greenery glowing softly against Ambegaon’s evening hills.',
      image: './images/hero-bloomfield.jpg',
      wide: true,
    },
    {
      title: 'Semi-Olympic Pool & Jacuzzi',
      category: 'Wellness',
      caption: 'Morning light dancing across the teak-lined lap pool and tropical alcove.',
      image: './images/pool-amenity.jpg',
    },
    {
      title: 'The Elevated Podium Gardens',
      category: 'Landscape',
      caption: 'Curved stone walkways weaving through cascading water features and mature palms.',
      image: './images/podium-garden.jpg',
    },
    {
      title: 'Sunlit 3 BHK Living Salon',
      category: 'Interiors',
      caption: 'Floor-to-ceiling glazing blurring the line between calm interiors and green horizons.',
      image: './images/living-interior.jpg',
      wide: true,
    },
    {
      title: 'Private Villa Enclave',
      category: 'Villas',
      caption: 'Limestone, dark bronze louvers, and manicured private lawns inside the gated campus.',
      image: './images/villa-enclave.jpg',
    },
    {
      title: 'Grand Clubhouse Lounge',
      category: 'Community',
      caption: 'Double-height fluted oak lounge opening directly to the emerald garden deck.',
      image: './images/clubhouse-lounge.jpg',
    },
    {
      title: 'Master Suite Sanctuary',
      category: 'Interiors',
      caption: 'Organic ivory linen, warm oak millwork, and private balcony hill breezes.',
      image: './images/master-bedroom.jpg',
    },
    {
      title: 'Glass-Walled Wellness Studio',
      category: 'Active Living',
      caption: 'Contemporary fitness pavilion bathed in natural daylight and garden views.',
      image: './images/wellness-gym.jpg',
    },
  ];

  /* ---------- State ---------- */
  let currentResKey = localStorage.getItem('bloomfield_res_tab') || '3bhk';
  if (!RESIDENCES[currentResKey]) currentResKey = '3bhk';
  let currentGalleryIdx = 0;

  /* ---------- Header Scroll & Parallax ---------- */
  const header = document.getElementById('site-header');
  const heroMedia = document.getElementById('hero-media');
  let ticking = false;

  const updateScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 56);
    if (heroMedia && y < window.innerHeight * 1.2) {
      heroMedia.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScroll();

  /* ---------- Mobile Drawer ---------- */
  const drawer = document.getElementById('mobile-drawer');
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');

  const setDrawerOpen = (open) => {
    if (!drawer || !menuToggle) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuToggle?.addEventListener('click', () => setDrawerOpen(true));
  menuClose?.addEventListener('click', () => setDrawerOpen(false));
  drawer?.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ---------- Residences Tabs & Native <dialog> Specs ---------- */
  const resPanel = document.getElementById('residence-panel');
  const resTabs = document.querySelectorAll('[data-residence-tab]');

  const renderResidence = (key, animate = false) => {
    const data = RESIDENCES[key];
    if (!data || !resPanel) return;

    currentResKey = key;
    localStorage.setItem('bloomfield_res_tab', key);

    resTabs.forEach((btn) => {
      const active = btn.getAttribute('data-residence-tab') === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const apply = () => {
      document.getElementById('res-image').src = data.image;
      document.getElementById('res-image').alt = data.alt;
      document.getElementById('res-subtitle').textContent = data.subtitle;
      document.getElementById('res-label').textContent = data.label;
      document.getElementById('res-area').textContent = data.carpetArea;
      document.getElementById('res-price').textContent = data.indicativePrice;
      document.getElementById('res-orientation').textContent = data.orientation;
      document.getElementById('res-config').textContent = data.configuration;
      document.getElementById('res-tagline').textContent = data.tagline;
      document.getElementById('res-desc').textContent = data.description;

      const list = document.getElementById('res-highlights');
      list.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
      resPanel.classList.remove('is-swapping');
    };

    if (animate) {
      resPanel.classList.add('is-swapping');
      setTimeout(apply, 180);
    } else {
      apply();
    }
  };

  resTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-residence-tab');
      if (key && key !== currentResKey) renderResidence(key, true);
    });
  });

  renderResidence(currentResKey, false);

  /* Specs Modal */
  const specsDialog = document.getElementById('specs-dialog');
  const openSpecsModal = () => {
    const data = RESIDENCES[currentResKey];
    if (!data || !specsDialog) return;

    document.getElementById('specs-dialog-title').textContent = data.label;
    document.getElementById('specs-dialog-sub').textContent = `${data.configuration} · ${data.carpetArea}`;
    document.getElementById('specs-zones').innerHTML = data.zones
      .map(
        (z) => `
        <div class="zone-row">
          <strong>${z.name}</strong>
          <div class="zone-meta">
            <span class="zone-size">${z.size}</span>
            <span class="zone-note">${z.note}</span>
          </div>
        </div>`
      )
      .join('');
    document.getElementById('specs-materials').innerHTML = data.specs
      .map(
        (s) => `
        <div class="spec-card">
          <span>${s.label}</span>
          <p>${s.value}</p>
        </div>`
      )
      .join('');

    specsDialog.showModal();
  };

  document.getElementById('open-specs-btn')?.addEventListener('click', openSpecsModal);
  document.getElementById('open-specs-btn-2')?.addEventListener('click', openSpecsModal);

  const selectUnitAndScroll = (unitLabel) => {
    const radio = document.querySelector(`input[name="unit"][value="${unitLabel}"]`);
    if (radio) radio.checked = true;
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  document.getElementById('enquire-unit-btn')?.addEventListener('click', () => {
    selectUnitAndScroll(RESIDENCES[currentResKey].label);
  });

  document.getElementById('dialog-brochure-btn')?.addEventListener('click', () => {
    specsDialog?.close();
    selectUnitAndScroll(RESIDENCES[currentResKey].label);
  });

  /* ---------- Amenities Tabs ---------- */
  const amenityPanel = document.getElementById('amenity-panel');
  const amenityTabs = document.querySelectorAll('[data-amenity-tab]');

  const renderAmenity = (key, animate = false) => {
    const data = AMENITIES[key];
    if (!data || !amenityPanel) return;

    amenityTabs.forEach((btn) => {
      const active = btn.getAttribute('data-amenity-tab') === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const apply = () => {
      document.getElementById('amenity-image').src = data.image;
      document.getElementById('amenity-image').alt = data.alt;
      document.getElementById('amenity-caption').textContent = `${data.label} · Bloomfield Township`;
      document.getElementById('amenity-title').textContent = data.title;
      document.getElementById('amenity-summary').textContent = data.summary;
      document.getElementById('amenity-list').innerHTML = data.items
        .map(
          (item, i) => `
          <li>
            <span class="num">0${i + 1}</span>
            <div>
              <h4>${item.name}</h4>
              <p>${item.detail}</p>
            </div>
          </li>`
        )
        .join('');
      amenityPanel.classList.remove('is-swapping');
    };

    if (animate) {
      amenityPanel.classList.add('is-swapping');
      setTimeout(apply, 180);
    } else {
      apply();
    }
  };

  amenityTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-amenity-tab');
      if (key) renderAmenity(key, true);
    });
  });

  renderAmenity('wellness', false);

  /* ---------- Gallery & Native <dialog> Lightbox ---------- */
  const galleryGrid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox-dialog');

  const updateLightbox = () => {
    const item = GALLERY[currentGalleryIdx];
    if (!item) return;
    document.getElementById('lightbox-img').src = item.image;
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-cat').textContent = item.category;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-desc').textContent = item.caption;
    document.getElementById('lightbox-counter').textContent = `${String(currentGalleryIdx + 1).padStart(2, '0')} / ${String(GALLERY.length).padStart(2, '0')}`;
  };

  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY.map(
      (item, idx) => `
      <button type="button" class="gallery-card${item.wide ? ' is-wide' : ''}" data-gallery-idx="${idx}" aria-label="View ${item.title}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" />
        <div class="gallery-scrim"></div>
        <div class="gallery-meta">
          <span>${item.category}</span>
          <strong>${item.title}</strong>
          <p>${item.caption}</p>
        </div>
      </button>`
    ).join('');

    galleryGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-gallery-idx]');
      if (!card || !lightbox) return;
      currentGalleryIdx = Number(card.getAttribute('data-gallery-idx'));
      updateLightbox();
      lightbox.showModal();
    });
  }

  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    currentGalleryIdx = (currentGalleryIdx - 1 + GALLERY.length) % GALLERY.length;
    updateLightbox();
  });

  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    currentGalleryIdx = (currentGalleryIdx + 1) % GALLERY.length;
    updateLightbox();
  });

  /* Close buttons & backdrop click for all native dialogs */
  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.getAttribute('data-close-dialog'))?.close();
    });
  });

  [specsDialog, lightbox].forEach((dlg) => {
    dlg?.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.open) return;
    if (e.key === 'ArrowRight') {
      currentGalleryIdx = (currentGalleryIdx + 1) % GALLERY.length;
      updateLightbox();
    } else if (e.key === 'ArrowLeft') {
      currentGalleryIdx = (currentGalleryIdx - 1 + GALLERY.length) % GALLERY.length;
      updateLightbox();
    }
  });

  /* ---------- Connectivity Filter Tabs ---------- */
  const connList = document.getElementById('connectivity-list');
  const connTabs = document.querySelectorAll('[data-conn-tab]');

  const renderConnectivity = (key) => {
    const places = CONNECTIVITY[key];
    if (!places || !connList) return;

    connTabs.forEach((btn) => {
      const active = btn.getAttribute('data-conn-tab') === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    connList.innerHTML = places
      .map(
        (p) => `
        <div class="conn-row">
          <div>
            <h3>${p.name}</h3>
            <p>${p.note}</p>
          </div>
          <div class="conn-meta">
            <span class="conn-dist">${p.distance}</span>
            <span class="conn-time">${p.time}</span>
          </div>
        </div>`
      )
      .join('');
  };

  connTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-conn-tab');
      if (key) renderConnectivity(key);
    });
  });

  renderConnectivity('transit');

  /* ---------- Lead Submission (FormSubmit → propsmartrealty@gmail.com) & Anti-Spam ---------- */
  const LEAD_ENDPOINT = 'https://formsubmit.co/ajax/propsmartrealty@gmail.com';
  const WHATSAPP_NUMBER = '912067641111'; /* Replace with your PropSmart Realty WhatsApp mobile number (with country code, no +) */
  const formLoadedAt = Date.now();
  const RATE_LIMIT_KEY = 'bloomfield_last_submit_ts';
  const RATE_LIMIT_MS = 60000;

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (ch) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])
    );

  const buildWhatsappUrl = (unit = 'Amit Bloomfield') => {
    const msg = `Hi, I am interested in ${unit} at Amit Bloomfield, Ambegaon Budruk, Pune. Please share the brochure, floor plans, and latest pricing.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  const wireLeadForm = ({ formEl, feedbackEl, successEl, successMsgEl, sourceLabel }) => {
    if (!formEl) return;

    formEl.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(formEl);

      /* 1. Honeypot trap — block automated bots */
      if (String(fd.get('companyWebsite') || '').trim() !== '') {
        feedbackEl.textContent = 'Submission rejected by spam protection.';
        return;
      }

      /* 2. Minimum human interaction time gate */
      if (Date.now() - formLoadedAt < 1800) {
        feedbackEl.textContent = 'Please take a moment to review your details before submitting.';
        return;
      }

      /* 3. Rate limiting (1 submission per 60s per browser) */
      try {
        const lastTs = Number(localStorage.getItem(RATE_LIMIT_KEY) || '0');
        if (lastTs && Date.now() - lastTs < RATE_LIMIT_MS) {
          const waitSec = Math.ceil((RATE_LIMIT_MS - (Date.now() - lastTs)) / 1000);
          feedbackEl.textContent = `Please wait ${waitSec}s before submitting another request.`;
          return;
        }
      } catch {
        /* ignore restricted storage */
      }

      /* 4. Native HTML5 constraint validation */
      if (!formEl.checkValidity()) {
        feedbackEl.textContent = 'Please enter your full name and a valid 10-digit mobile number.';
        formEl.reportValidity();
        return;
      }

      const name = String(fd.get('fullName') || '').trim().slice(0, 120);
      const phone = String(fd.get('phone') || '').trim().slice(0, 20);
      const email = String(fd.get('email') || '').trim().slice(0, 120);
      const visitDate = String(fd.get('visitDate') || '');
      const unit = String(fd.get('unit') || '3 BHK Residences').trim().slice(0, 40);
      const notes = String(fd.get('notes') || '').trim().slice(0, 400);

      const submitBtn = formEl.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn?.innerHTML;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Enquiry…';
      }
      feedbackEl.textContent = '';

      const payload = {
        _subject: `New Lead: Amit Bloomfield — ${unit} (${name})`,
        _template: 'table',
        _captcha: 'false',
        Source: sourceLabel,
        Name: name,
        Phone: phone,
        Email: email || 'Not provided',
        Configuration: unit,
        'Preferred Visit Date': visitDate || 'Not specified',
        Notes: notes || 'None',
        Project: 'Amit Bloomfield, Ambegaon Budruk, Pune (MahaRERA P52100005644)',
        Submitted: new Date().toISOString(),
      };

      let sentRemotely = false;
      try {
        const res = await fetch(LEAD_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        sentRemotely = res.ok;
      } catch {
        sentRemotely = false;
      }

      /* Always record locally as backup */
      try {
        const existing = JSON.parse(localStorage.getItem('bloomfield_inquiries') || '[]');
        existing.push({ name, phone, email, visitDate, unit, notes, source: sourceLabel, sentRemotely, submittedAt: payload.Submitted });
        localStorage.setItem('bloomfield_inquiries', JSON.stringify(existing));
        localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
      } catch {
        /* ignore restricted storage */
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }

      formEl.hidden = true;
      const deliveryNote = sentRemotely
        ? 'Your details have been sent to <strong>propsmartrealty@gmail.com</strong>.'
        : 'Your request is saved locally. For immediate response, please <a href="mailto:propsmartrealty@gmail.com">email propsmartrealty@gmail.com</a> or use WhatsApp.';
      successMsgEl.innerHTML = `Thank you, <strong>${escapeHtml(name)}</strong>. Our advisor for <strong>${escapeHtml(unit)}</strong> will reach out at <strong>${escapeHtml(phone)}</strong>.<br /><small>${deliveryNote}</small>`;
      successEl.hidden = false;
    });
  };

  /* Wire Main Private Viewing Form */
  const mainForm = document.getElementById('viewing-form');
  const mainSuccess = document.getElementById('form-success');
  wireLeadForm({
    formEl: mainForm,
    feedbackEl: document.getElementById('form-feedback'),
    successEl: mainSuccess,
    successMsgEl: document.getElementById('form-success-msg'),
    sourceLabel: 'Main Private Viewing Form',
  });

  document.getElementById('reset-form-btn')?.addEventListener('click', () => {
    mainForm?.reset();
    mainSuccess.hidden = true;
    mainForm.hidden = false;
  });

  /* Wire Welcome Enquiry Modal Form */
  const welcomeDialog = document.getElementById('welcome-enquiry-dialog');
  wireLeadForm({
    formEl: document.getElementById('modal-viewing-form'),
    feedbackEl: document.getElementById('modal-form-feedback'),
    successEl: document.getElementById('modal-form-success'),
    successMsgEl: document.getElementById('modal-form-success-msg'),
    sourceLabel: 'On-Load Enquiry Modal',
  });

  /* Close & backdrop click for welcome dialog */
  welcomeDialog?.addEventListener('click', (e) => {
    if (e.target === welcomeDialog) welcomeDialog.close();
  });

  /* Sync WhatsApp URL in modal whenever user picks a unit */
  document.querySelectorAll('#modal-viewing-form input[name="unit"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const waLink = document.getElementById('modal-whatsapp-link');
      if (waLink) waLink.href = buildWhatsappUrl(radio.value);
    });
  });

  /* Auto-open welcome enquiry modal once per session on website load */
  const WELCOME_KEY = 'bloomfield_welcome_shown';
  try {
    if (!sessionStorage.getItem(WELCOME_KEY) && welcomeDialog) {
      setTimeout(() => {
        const anyOpen = specsDialog?.open || lightbox?.open;
        if (!anyOpen && !welcomeDialog.open) {
          welcomeDialog.showModal();
          sessionStorage.setItem(WELCOME_KEY, '1');
        }
      }, 1200);
    }
  } catch {
    /* ignore restricted sessionStorage */
  }

  /* ---------- IntersectionObserver Scroll Reveals & Nav Spy ---------- */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  const navLinks = Array.from(document.querySelectorAll('.primary-nav a'));
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  document.querySelectorAll('main section[id]').forEach((sec) => spyObserver.observe(sec));

  /* Dynamic copyright year */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
