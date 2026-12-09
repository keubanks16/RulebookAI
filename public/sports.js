// The sports The Rulebook AI knows about. The app and the Worker both read this list.
// To add a sport: add its rules file in public/rules/, its prompt file in src/sports/,
// register it in src/sports/index.js, then set live: true here.
// The iPhone app downloads this list and the rules from the Worker (/api/catalog and
// /api/rules/<sport>) each time it opens, so a push to main updates the rules and sports
// in the app without a new App Store build.
export const SPORTS = [
  { id: 'baseball', name: 'Baseball', icon: '⚾', live: true },
  { id: 'softball', name: 'Softball', icon: '🥎', live: true },
  { id: 'basketball', name: 'Basketball', icon: '🏀', live: true },
  { id: 'football', name: 'Football', icon: '🏈', live: false },
  { id: 'soccer', name: 'Soccer', icon: '⚽', live: false },
  { id: 'volleyball', name: 'Volleyball', icon: '🏐', live: false },
];

// All 50 states, for the State picker. A rules entry with state: 'TX' (or states: ['TX', 'OK'])
// shows under those states; entries without a state are national and show for every state.
export const STATES = [
  { id: 'AL', name: 'Alabama' },
  { id: 'AK', name: 'Alaska' },
  { id: 'AZ', name: 'Arizona' },
  { id: 'AR', name: 'Arkansas' },
  { id: 'CA', name: 'California' },
  { id: 'CO', name: 'Colorado' },
  { id: 'CT', name: 'Connecticut' },
  { id: 'DE', name: 'Delaware' },
  { id: 'FL', name: 'Florida' },
  { id: 'GA', name: 'Georgia' },
  { id: 'HI', name: 'Hawaii' },
  { id: 'ID', name: 'Idaho' },
  { id: 'IL', name: 'Illinois' },
  { id: 'IN', name: 'Indiana' },
  { id: 'IA', name: 'Iowa' },
  { id: 'KS', name: 'Kansas' },
  { id: 'KY', name: 'Kentucky' },
  { id: 'LA', name: 'Louisiana' },
  { id: 'ME', name: 'Maine' },
  { id: 'MD', name: 'Maryland' },
  { id: 'MA', name: 'Massachusetts' },
  { id: 'MI', name: 'Michigan' },
  { id: 'MN', name: 'Minnesota' },
  { id: 'MS', name: 'Mississippi' },
  { id: 'MO', name: 'Missouri' },
  { id: 'MT', name: 'Montana' },
  { id: 'NE', name: 'Nebraska' },
  { id: 'NV', name: 'Nevada' },
  { id: 'NH', name: 'New Hampshire' },
  { id: 'NJ', name: 'New Jersey' },
  { id: 'NM', name: 'New Mexico' },
  { id: 'NY', name: 'New York' },
  { id: 'NC', name: 'North Carolina' },
  { id: 'ND', name: 'North Dakota' },
  { id: 'OH', name: 'Ohio' },
  { id: 'OK', name: 'Oklahoma' },
  { id: 'OR', name: 'Oregon' },
  { id: 'PA', name: 'Pennsylvania' },
  { id: 'RI', name: 'Rhode Island' },
  { id: 'SC', name: 'South Carolina' },
  { id: 'SD', name: 'South Dakota' },
  { id: 'TN', name: 'Tennessee' },
  { id: 'TX', name: 'Texas' },
  { id: 'UT', name: 'Utah' },
  { id: 'VT', name: 'Vermont' },
  { id: 'VA', name: 'Virginia' },
  { id: 'WA', name: 'Washington' },
  { id: 'WV', name: 'West Virginia' },
  { id: 'WI', name: 'Wisconsin' },
  { id: 'WY', name: 'Wyoming' },
];

// What the Ask screen needs for each live sport.
export const ASK = {
  baseball: {
    rules: './rules/baseball.js',
    // Rule books a coach can ask under. "other" = the event isn't listed.
    orgs: ['usssa', 'pg', 'pbr', 'tg', 'tc', 'ft', 'ncs', 'ripken', 'gs', 'g7', 'gmb', 'dyn', 'tl', 'sga', 'usssaga', 'usssafl', 'usssala', 'usssaca', 'gsms', 'gsla', 'tctxb', 'pgkc', 'dn', 'neaau', 'wvst', 'sdvfw', 'hcyp', 'bcb', 'nfhs', 'other'],
    orgNames: { nfhs: 'NFHS (high school rules)', other: 'Other / not sure' },
    ages: ['6U', '7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U', 'High school'],
    // Ages where the app asks coach pitch or kid pitch. 6U is always coach pitch and 9U and up is always kid pitch.
    pitchAges: ['7U', '8U'],
    // Ages that are always coach pitch.
    coachOnly: ['6U'],
    placeholder: 'Runner on first, one out. Batter hits a pop-up to short, the runner bumps into the shortstop while he’s under the ball…',
    searchHint: 'balk',
  },
  softball: {
    rules: './rules/softball.js',
    orgs: ['tctx', 'txglory', 'afinvite', 'igam', 'usssatx', 'gsfp', 'usssaca', 'fpn', 'usssaoh', 'usssapa', 'usssaga', 'usssamd', 'dn', 'tlsb', 'usssaia', 'usssail', 'usssamo', 'usssala', 'usssaok', 'usssatn', 'tc', 'alliance', 'topclub', 'pg', 'tg', 'ncs', 'tge', 'usasb', 'usssa', 'nfhs', 'other'],
    orgNames: { nfhs: 'NFHS Softball (high school rules)', other: 'Other / not sure' },
    ages: ['8U', '10U', '12U', '14U', '16U', '18U', 'High school'],
    // 8U softball is played both ways, so the app asks.
    pitchAges: ['8U'],
    coachOnly: [],
    placeholder: 'Runner on first, one out. She leaves the base before the pitcher lets go of the ball and the batter singles to right…',
    searchHint: 'run rule',
    nfhsChip: 'NFHS Softball',
    nfhsWord: 'softball',
  },
  basketball: {
    rules: './rules/basketball.js',
    orgs: ['aauboys', 'aaugirls', 'eybl', 'jreybl', 'usssanc', 'ghsa', 'ncaa', 'nfhs', 'other'],
    orgNames: { nfhs: 'NFHS Basketball (high school rules)', other: 'Other / not sure' },
    ages: ['8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', 'High school'],
    pitchAges: [],
    coachOnly: [],
    placeholder: 'Down 1 with 6 seconds left. Our guard drives, the defender slides over and they collide just outside the restricted area…',
    official: 'referee',
    callLabel: 'What the referee called (optional)',
    callPlaceholder: 'Called a charge on our guard',
    searchHint: 'shot clock',
    nfhsChip: 'NFHS Basketball',
    nfhsWord: 'basketball',
    fallbackText: { nfhs: 'Falls back on the NFHS basketball book.', ncaa: 'Falls back on the NCAA women’s rules.', grade: 'Falls back on NFHS (grades 3–7) or NCAA women’s rules (grades 8–12).' },
  },
};
