window.TIERS = [
  { amount: 100,      name: 'Citizen',     desc: 'A name on the public ledger.' },
  { amount: 1000,     name: 'Patron',      desc: 'A pledger of the first quarter.' },
  { amount: 10000,    name: 'Benefactor',  desc: 'Funds one cubic foot of demolition.' },
  { amount: 100000,   name: 'Steward',     desc: 'Funds a single floor of buyout.' },
  { amount: 1000000,  name: 'Cornerstone', desc: 'A founding member of the trust.' },
  { amount: 10000000, name: 'Skyline',     desc: 'A permanent inscription on the plaque.' }
];

window.ACTS = [
  {
    n: 'I',
    title: 'Acquire the Parcel',
    body: 'Negotiate a private buyout of 262 Fifth Avenue from its current development entity at fair-market value, including unbuilt floors, mechanical infrastructure, and the underlying lot.',
    meta: 'Estimated $620M · 9 months'
  },
  {
    n: 'II',
    title: 'Demolish in Full',
    body: 'Conduct a controlled, top-down deconstruction. Salvage steel and stone for civic reuse. Restore the lot to grade. The Empire State silhouette returns clean against the southern sky.',
    meta: 'Estimated $90M · 14 months'
  },
  {
    n: 'III',
    title: 'Lock the Air Rights',
    body: 'Transfer the parcel and its development rights into a perpetual civic trust. Cap the buildable envelope at six stories, masonry only, by deed restriction enforceable in perpetuity.',
    meta: 'Estimated $40M legal · forever'
  },
  {
    n: 'IV',
    title: 'Open a Public Garden',
    body: 'Convert the cleared lot into a small, free, year-round public garden with sightlines aligned to the Empire State spire. A bronze plaque names every pledger of the buyout.',
    meta: 'Estimated $50M · 18 months'
  }
];

window.FACTS = [
  { stat: '1,250 ft', label: 'Empire State Building', body: 'Completed in 1931. The world\u2019s tallest building for forty years and the cultural anchor of the New York skyline.' },
  { stat: '860 ft',   label: '262 Fifth Avenue',      body: 'A pencil-thin residential supertall under construction on a lot less than 50 feet wide. Visible from Madison Square north.' },
  { stat: '$800M',    label: 'Buyout Goal',           body: 'Acquisition, demolition, legal trust formation, and public garden construction, fully funded by civic pledge.' },
  { stat: '50 ft',    label: 'Lot Width',             body: 'The parcel is narrower than a brownstone block, yet rises taller than the Chrysler Building\u2019s crown.' },
  { stat: 'In Perpetuity', label: 'Air Rights Cap',   body: 'A deed restriction limits the lot to a six-story masonry envelope, enforceable forever and reviewable by no developer.' },
  { stat: '0',        label: 'Towers Obstructing',    body: 'After demolition, no structure on the parcel will rise above the existing block\u2019s pre-2020 cornice line.' }
];

// Seed the public ledger with believable founding pledgers so the page feels lived-in.
window.SEED_LEDGER = [
  { name: 'A. Stieglitz',         city: 'Manhattan',       amount: 1000000 },
  { name: 'M. Iqram',             city: 'New York',        amount: 250000 },
  { name: 'The Flatiron Society', city: 'Manhattan',       amount: 500000 },
  { name: 'J. Kortina',           city: 'Brooklyn',        amount: 100000 },
  { name: 'P. Steinway',          city: 'Astoria',         amount: 25000 },
  { name: 'L. Hoffman',           city: 'Park Slope',      amount: 10000 },
  { name: 'R. Caro',              city: 'Manhattan',       amount: 5000 },
  { name: 'E. White (estate)',    city: 'Manhattan',       amount: 10000 },
  { name: 'The Skyscraper Museum',city: 'Battery Park',    amount: 250000 },
  { name: 'D. Childs',            city: 'Manhattan',       amount: 50000 },
  { name: 'Friends of the High Line', city: 'Chelsea',     amount: 100000 },
  { name: 'A. Cuomo',             city: 'Queens',          amount: 1000 },
  { name: 'Anonymous Patron',     city: 'Upper East Side', amount: 2000000 },
  { name: 'S. Calatrava',         city: 'Manhattan',       amount: 100000 },
  { name: 'The Roosevelt Heirs',  city: 'Hyde Park',       amount: 750000 },
  { name: 'M. Bloomberg',         city: 'Manhattan',       amount: 5000000 },
  { name: 'J. Jacobs Society',    city: 'West Village',    amount: 40000 },
  { name: 'R. Moses (apocrypha)', city: 'Long Island',     amount: 1 },
  { name: 'G. Vanderbilt III',    city: 'Manhattan',       amount: 500000 },
  { name: 'O. Wright Foundation', city: 'New York',        amount: 75000 },
  { name: 'P. Goldberger',        city: 'Manhattan',       amount: 5000 },
  { name: 'The Met Patrons',      city: 'Upper East Side', amount: 250000 },
  { name: 'D. Adjaye Studio',     city: 'Manhattan',       amount: 100000 },
  { name: 'The Astor Trust',      city: 'Manhattan',       amount: 1500000 },
  { name: 'F. L. Olmsted Soc.',   city: 'Brooklyn',        amount: 80000 }
];
