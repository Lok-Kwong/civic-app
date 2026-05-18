export type CountyMeta = {
  id: string;
  name: string;
  seat: string;
  col?: number;
  row?: number;
  district: number | string;
  region: 'NW' | 'NE' | 'N' | 'METRO' | 'C' | 'E' | 'W' | 'SW' | 'S' | 'SE' | 'NONE';
};

export const GA_COUNTIES: CountyMeta[] = [
  { id: 'dade', name: 'Dade', seat: 'Trenton', col: 1, row: 0, district: 14, region: 'NW' },
  { id: 'catoosa', name: 'Catoosa', seat: 'Ringgold', col: 2, row: 0, district: 14, region: 'NW' },
  { id: 'fannin', name: 'Fannin', seat: 'Blue Ridge', col: 4, row: 0, district: 9, region: 'NE' },
  { id: 'union', name: 'Union', seat: 'Blairsville', col: 5, row: 0, district: 9, region: 'NE' },
  { id: 'rabun', name: 'Rabun', seat: 'Clayton', col: 7, row: 0, district: 9, region: 'NE' },
  { id: 'whitfield', name: 'Whitfield', seat: 'Dalton', col: 2, row: 1, district: 14, region: 'NW' },
  { id: 'pickens', name: 'Pickens', seat: 'Jasper', col: 3, row: 1, district: 11, region: 'N' },
  { id: 'hall', name: 'Hall', seat: 'Gainesville', col: 5, row: 1, district: 9, region: 'NE' },
  { id: 'floyd', name: 'Floyd', seat: 'Rome', col: 1, row: 2, district: 14, region: 'NW' },
  { id: 'cherokee', name: 'Cherokee', seat: 'Canton', col: 3, row: 2, district: 11, region: 'N' },
  { id: 'forsyth', name: 'Forsyth', seat: 'Cumming', col: 4, row: 2, district: 6, region: 'N' },
  { id: 'clarke', name: 'Clarke', seat: 'Athens', col: 6, row: 2, district: 10, region: 'NE' },
  { id: 'cobb', name: 'Cobb', seat: 'Marietta', col: 2, row: 3, district: 11, region: 'METRO' },
  { id: 'fulton', name: 'Fulton', seat: 'Atlanta', col: 3, row: 3, district: 5, region: 'METRO' },
  { id: 'gwinnett', name: 'Gwinnett', seat: 'Lawrenceville', col: 4, row: 3, district: 4, region: 'METRO' },
  { id: 'dekalb', name: 'DeKalb', seat: 'Decatur', col: 5, row: 3, district: 5, region: 'METRO' },
  { id: 'clayton', name: 'Clayton', seat: 'Jonesboro', col: 3, row: 4, district: 13, region: 'METRO' },
  { id: 'henry', name: 'Henry', seat: 'McDonough', col: 4, row: 4, district: 13, region: 'METRO' },
  { id: 'columbia', name: 'Columbia', seat: 'Evans', col: 8, row: 3, district: 12, region: 'E' },
  { id: 'richmond', name: 'Richmond', seat: 'Augusta', col: 8, row: 4, district: 12, region: 'E' },
  { id: 'muscogee', name: 'Muscogee', seat: 'Columbus', col: 1, row: 5, district: 3, region: 'W' },
  { id: 'bibb', name: 'Bibb', seat: 'Macon', col: 5, row: 5, district: 2, region: 'C' },
  { id: 'houston', name: 'Houston', seat: 'Warner Robins', col: 5, row: 6, district: 8, region: 'C' },
  { id: 'dougherty', name: 'Dougherty', seat: 'Albany', col: 3, row: 7, district: 2, region: 'SW' },
  { id: 'lowndes', name: 'Lowndes', seat: 'Valdosta', col: 5, row: 8, district: 8, region: 'S' },
  { id: 'chatham', name: 'Chatham', seat: 'Savannah', col: 8, row: 6, district: 1, region: 'SE' },
  { id: 'glynn', name: 'Glynn', seat: 'Brunswick', col: 8, row: 8, district: 1, region: 'SE' },
];

export const ZIP_LOOKUP: Record<string, string> = {
  '30301': 'fulton', '30302': 'fulton', '30303': 'fulton',
  '30030': 'dekalb', '30033': 'dekalb',
  '30060': 'cobb', '30062': 'cobb',
  '30043': 'gwinnett', '30046': 'gwinnett',
  '30606': 'clarke', '30605': 'clarke',
  '30901': 'richmond', '30904': 'richmond',
  '31201': 'bibb', '31204': 'bibb',
  '31401': 'chatham', '31405': 'chatham',
  '31601': 'lowndes',
  '31701': 'dougherty',
  '31901': 'muscogee',
};

export type Rep = {
  role: string;
  name: string;
  party: 'D' | 'R' | 'I';
  tenure: string;
  img: string;
};

export const REPS_BY_DISTRICT: Record<string | number, Rep[]> = {
  5: [
    { role: 'U.S. House',    name: 'Adaeze Okafor',    party: 'D', tenure: '3rd term',    img: '#c8624a' },
    { role: 'U.S. Senate',   name: 'Marisol Okonkwo',  party: 'D', tenure: '2nd term',    img: '#1d3a5f' },
    { role: 'U.S. Senate',   name: 'Hollis Beauchamp', party: 'R', tenure: '1st term',    img: '#7a5a3a' },
    { role: 'GA State Sen.', name: 'Tomás Vélez',      party: 'D', tenure: 'District 38', img: '#3d5e3a' },
    { role: 'GA State Rep.', name: 'Priya Ramanathan', party: 'D', tenure: 'District 92', img: '#5a3a4e' },
  ],
  default: [
    { role: 'U.S. House',    name: 'Jordan Whitlow',   party: 'R', tenure: '2nd term',    img: '#7a4a2a' },
    { role: 'U.S. Senate',   name: 'Marisol Okonkwo',  party: 'D', tenure: '2nd term',    img: '#1d3a5f' },
    { role: 'U.S. Senate',   name: 'Hollis Beauchamp', party: 'R', tenure: '1st term',    img: '#7a5a3a' },
    { role: 'GA State Sen.', name: 'Carrick Mendoza',  party: 'R', tenure: 'District 24', img: '#3d5e3a' },
    { role: 'GA State Rep.', name: 'Imani Whitfield',  party: 'D', tenure: 'District 71', img: '#5a3a4e' },
  ],
};

export type BillLevel = 'local' | 'state' | 'federal';

export type Bill = {
  id: string;
  level: BillLevel;
  title: string;
  chamber: string;
  sponsor: string;
  status: string;
  stage: number;
  introduced: string;
  vote: string;
  tldr: string;
  summary: string;
  why: string;
  against: string;
  tags: string[];
  upvotes: number;
  downvotes: number;
  yourDistrict: boolean;
  amendments: number;
};

export const BILLS: Bill[] = [
  {
    id: 'HB217',
    level: 'state',
    title: 'No-cost transit for under-25s on MARTA',
    chamber: 'GA House',
    sponsor: 'Rep. Priya Ramanathan (D)',
    status: 'In Committee',
    stage: 2,
    introduced: 'Apr 14, 2026',
    vote: 'Tue Jun 3',
    tldr: "Free MARTA rides for anyone 24 and under. Show ID, tap, done.",
    summary: "If you're 24 or younger, MARTA buses + trains would be free with a student/state ID. The state pays MARTA back for the lost fares using existing transit funds. Pilot runs for 2 years, then they decide if it stays.",
    why: "Targets the cohort most likely to use transit and most cost-sensitive. Reduces car dependency around Atlanta.",
    against: "MARTA already runs at a deficit. Critics say the state should fund service expansion before fare cuts.",
    tags: ['transit', 'youth', 'atlanta'],
    upvotes: 8421, downvotes: 612,
    yourDistrict: true,
    amendments: 47,
  },
  {
    id: 'SB44',
    level: 'state',
    title: 'Phone-free classrooms, K-12',
    chamber: 'GA Senate',
    sponsor: 'Sen. Carrick Mendoza (R)',
    status: 'Passed Senate',
    stage: 3,
    introduced: 'Feb 02, 2026',
    vote: 'House floor TBD',
    tldr: "Phones stay in lockers/pouches during the school day, every public school.",
    summary: "Public K-12 schools have to lock up student phones during class hours. Schools pick how (Yondr-style pouches, lockers, whatever). Emergencies + medical exceptions are fine. Districts that don't comply lose 5% of state funding.",
    why: "Test scores and reported attention are tanking. Other states (FL, IN) saw measurable improvement.",
    against: "Parents say they need to reach their kid. Equity concern about who pays for pouches.",
    tags: ['education', 'tech', 'k-12'],
    upvotes: 5102, downvotes: 8740,
    yourDistrict: true,
    amendments: 211,
  },
  {
    id: 'HR1099',
    level: 'federal',
    title: 'Student loan interest cap @ 4%',
    chamber: 'U.S. House',
    sponsor: 'Rep. Adaeze Okafor (D)',
    status: 'Introduced',
    stage: 1,
    introduced: 'May 01, 2026',
    vote: 'Committee mark-up pending',
    tldr: "Federal student loan rates can't go above 4%. Existing loans get refinanced down.",
    summary: "Caps interest on all new + existing federal student loans at 4%. If yours is higher right now, it drops automatically next billing cycle. Doesn't touch private loans. Treasury covers the gap.",
    why: "Average federal loan rate is ~6.5%. Compounding eats borrowers alive.",
    against: "CBO estimates ~$340B over 10 years. Doesn't address tuition itself.",
    tags: ['student-loans', 'finance', 'federal'],
    upvotes: 24180, downvotes: 1840,
    yourDistrict: false,
    amendments: 318,
  },
  {
    id: 'ATL-O-26-12',
    level: 'local',
    title: 'Late-night BeltLine lighting expansion',
    chamber: 'Atlanta City Council',
    sponsor: 'Council. Imani Whitfield',
    status: 'First Reading',
    stage: 1,
    introduced: 'Apr 28, 2026',
    vote: 'May 20',
    tldr: "Solar path lights along the Eastside + Westside BeltLine, on til 2am.",
    summary: "Adds 1,400+ solar-powered LED path lights to the BeltLine. Lights stay on 'til 2am, dimmed after midnight. Funded by hotel-motel tax revenue (no new tax). Construction starts late summer.",
    why: "Safety complaints are up 40%. Most BeltLine assaults happen after dark.",
    against: "Some residents along the corridor say it'll spill light into their bedrooms.",
    tags: ['atlanta', 'safety', 'infrastructure'],
    upvotes: 3299, downvotes: 287,
    yourDistrict: true,
    amendments: 19,
  },
  {
    id: 'HB408',
    level: 'state',
    title: 'Right-to-repair for farm + consumer tech',
    chamber: 'GA House',
    sponsor: 'Rep. Tomás Vélez (D)',
    status: 'In Committee',
    stage: 2,
    introduced: 'Mar 11, 2026',
    vote: 'June',
    tldr: "Manufacturers have to sell you parts + manuals to fix your own stuff.",
    summary: "If a company sells consumer electronics or farm equipment in GA, they have to make replacement parts, tools, and repair docs available to owners + independent shops — same prices they charge their own techs.",
    why: "Independent repair = cheaper fixes and less e-waste. Big in rural ag communities.",
    against: "Manufacturers say it weakens IP protection and warranty.",
    tags: ['consumer', 'agriculture', 'tech'],
    upvotes: 6730, downvotes: 410,
    yourDistrict: true,
    amendments: 88,
  },
  {
    id: 'SB119',
    level: 'state',
    title: 'Heat protections for outdoor workers',
    chamber: 'GA Senate',
    sponsor: 'Sen. Tomás Vélez (D)',
    status: 'Passed Senate',
    stage: 3,
    introduced: 'Jan 22, 2026',
    vote: 'House floor — Jun 10',
    tldr: "Mandatory water + shade + rest breaks once it hits 90°F outside.",
    summary: "Any outdoor worksite (construction, ag, delivery) must provide cool water, shaded rest area, and a 10-min break every 2 hours when the heat index is 90°F+. OSHA-style fines for non-compliance.",
    why: "GA had 14 heat-related worker deaths last year. Numbers climbing every summer.",
    against: "Industry groups say enforcement burden is heavy on small contractors.",
    tags: ['labor', 'climate', 'safety'],
    upvotes: 9120, downvotes: 1234,
    yourDistrict: true,
    amendments: 64,
  },
];

export type Amendment = { author: string; upvotes: number; text: string };

export const AMENDMENTS: Record<string, Amendment[]> = {
  HB217: [
    { author: 'mira_k', upvotes: 312, text: "Extend it to anyone under 30 — recent grads are broke too." },
    { author: 'jalen.atl', upvotes: 187, text: "Include rideshare to/from MARTA stations after 11pm for safety." },
    { author: 'sky_w', upvotes: 94, text: "Pilot should be 4 years not 2, you can't measure ridership shifts in 24 months." },
  ],
};

export const LEVEL_INFO: Record<BillLevel, { label: string; emoji: string }> = {
  local: { label: 'LOCAL · ATL', emoji: '🏙' },
  state: { label: 'STATE · GA', emoji: '🍑' },
  federal: { label: 'FEDERAL · US', emoji: '🇺🇸' },
};
