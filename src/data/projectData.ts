export interface PainPoint {
  id: string;
  title: string;
  description: string;
  metricTag: string;
}

export interface CorePrinciple {
  title: string;
  description: string;
  accent: 'sage' | 'amber' | 'sky' | 'violet';
}

export interface Persona {
  id: string;
  code: string;
  roleLabel: string;
  title: string;
  image: string;
  bio: string;
  tags: string[];
  wants: string[];
  frustrations: string[];
  relatedFeatures: string[];
}

export interface ProcessStage {
  step: string;
  phase: string;
  title: string;
  description: string;
  accent: string;
  badgeClass: string;
}

export interface UCDStage {
  step: string;
  title: string;
  detail: string;
  output: string;
}

export type FeaturePillar =
  | 'All'
  | 'Discover & Decide'
  | 'Request & Follow Through'
  | 'Personalize'
  | 'Operate';

export interface FeatureItem {
  id: string;
  title: string;
  pillar: Exclude<FeaturePillar, 'All'>;
  priority: 'HIGH' | 'MEDIUM' | 'CORE';
  code: string;
  shortDesc: string;
  userStory: string;
  acceptanceCriteria: string[];
  wireframe?: string;
  highlightNote?: string;
}

export interface CompetitorRow {
  capability: string;
  mop: 'yes' | 'no' | 'unverified';
  mayday: 'yes' | 'no' | 'unverified';
  helpoo: 'yes' | 'no' | 'unverified';
  ma3ak: 'yes' | 'no' | 'unverified';
  leader: 'yes' | 'no' | 'unverified';
  smartFuel: 'yes';
}

export const PAIN_POINTS: PainPoint[] = [
  {
    id: '01',
    title: 'Unknown Availability',
    description:
      'Drivers arrive at a station only to discover that their required fuel grade is temporarily out of stock.',
    metricTag: 'STOCK BLINDNESS',
  },
  {
    id: '02',
    title: 'Uncertain Waiting Time',
    description:
      'Physical proximity does not predict total stop duration when station queues are heavily congested.',
    metricTag: 'QUEUE FRICTION',
  },
  {
    id: '03',
    title: 'Fragmented Information',
    description:
      'Station status, available services, accepted payment options, and optimal routes are scattered across sources.',
    metricTag: 'DATA SILOS',
  },
  {
    id: '04',
    title: 'Fuel-Range Uncertainty',
    description:
      'With low fuel on city or highway routes, drivers struggle to judge whether remaining fuel covers the distance to a valid station.',
    metricTag: 'RANGE ANXIETY',
  },
  {
    id: '05',
    title: 'Reactive Assistance',
    description:
      'When fuel runs out or a breakdown occurs, drivers must search separately under stress for external roadside help.',
    metricTag: 'DISCONNECTED RESCUE',
  },
];

export const CORE_PRINCIPLES: CorePrinciple[] = [
  {
    title: 'Clarity',
    description:
      'Distinguish confirmed station facts from estimated fuel range or unavailable data at every touchpoint.',
    accent: 'sky',
  },
  {
    title: 'Trust',
    description:
      'Make service availability, unified national pricing, and timestamped data freshness completely transparent.',
    accent: 'amber',
  },
  {
    title: 'Continuity',
    description:
      'Keep station discovery, roadside requests, payments, notifications, and order history seamlessly connected.',
    accent: 'violet',
  },
  {
    title: 'Safety',
    description:
      'Never imply guaranteed driving range, unverified provider coverage, or unconfirmed arrival times.',
    accent: 'sage',
  },
];

export const PERSONAS: Persona[] = [
  {
    id: 'p01',
    code: 'P01',
    roleLabel: 'DAILY CITY DRIVER',
    title: 'City Commuter',
    image: '/assets/personas/city-commuter.jpg',
    bio: 'Uses a car for recurring city journeys and needs to choose a suitable station without unnecessary detours or long queues.',
    tags: ['Daily city trips', 'Nearby station choice', 'Fuel availability & congestion'],
    wants: [
      'Know whether the needed fuel type is available before travelling.',
      'Compare distance, congestion, and station services at a glance.',
      'Reach directions quickly and save frequently used stations.',
    ],
    frustrations: [
      'Arriving only to discover the required fuel grade is unavailable.',
      'Wasting valuable commute time moving between crowded stations.',
      'Finding station information scattered across different sources.',
    ],
    relatedFeatures: ['02 Station Intelligence', '09 Favorites', '11 Fuel Prices'],
  },
  {
    id: 'p02',
    code: 'P02',
    roleLabel: 'FREQUENT TRAVEL / LONG-DISTANCE',
    title: 'Long-Distance Driver',
    image: '/assets/personas/long-distance-driver.jpg',
    bio: 'Covers longer highway trips where remaining fuel-range awareness, route decisions, and dependable roadside rescue are critical.',
    tags: ['Long-distance journeys', 'Vehicle-aware planning', 'Roadside assistance'],
    wants: [
      'Estimate remaining range using saved vehicle specifications.',
      'Compare the estimate against suitable stations along the route.',
      'Request area-available assistance and follow confirmed status.',
    ],
    frustrations: [
      'Uncertainty about how far remaining fuel will realistically last.',
      'Difficulty finding reliable help while away from familiar areas.',
      'Unclear provider availability or arrival timing during stress.',
    ],
    relatedFeatures: ['01 Smart Fuel Prediction', '03 Roadside Assistance', '04 Vehicle Management', '08 Orders'],
  },
  {
    id: 'p03',
    code: 'P03',
    roleLabel: 'PRIVATE CAR OWNER',
    title: 'Private Car Owner',
    image: '/assets/personas/private-car-owner.jpg',
    bio: 'Checks vehicle specifications, station amenities, and transparent EGP costs before deciding on a station or requesting support.',
    tags: ['Personal vehicle use', 'Vehicle profile', 'Station & service details'],
    wants: [
      'Keep vehicle specifications stored for accurate app services.',
      'Review station services and accepted payment methods beforehand.',
      'Access saved stations, order records, and post-service feedback.',
    ],
    frustrations: [
      'Vehicle and station information spread across multiple tools.',
      'Uncertainty whether a requested service is available in the area.',
      'Inability to confirm costs or payment arrangements in advance.',
    ],
    relatedFeatures: ['02 Station Intelligence', '04 Vehicle Management', '05 Profile', '07 Payment'],
  },
  {
    id: 'p04',
    code: 'P04',
    roleLabel: 'STATION OPERATIONS',
    title: 'Station Supervisor',
    image: '/assets/personas/station-supervisor.jpg',
    bio: 'The station-side operational representative who keeps live fuel stock updated and dispatches assistance matching real resources.',
    tags: ['Station operations', 'Assigned requests', 'Service availability'],
    wants: [
      'Update fuel availability, congestion, operational status, and services fast.',
      'Review each assigned request against station capability and resources.',
      'Accept, assign, or reject requests and sync confirmed status updates.',
    ],
    frustrations: [
      'Manual updates take time during peak station rush hours.',
      'Incoming requests for services the station cannot currently fulfill.',
      'Outdated availability data creating friction with arriving drivers.',
    ],
    relatedFeatures: ['13 Station Dashboard', '02 Station Intelligence', '03 Assistance', '06 Notifications'],
  },
];

export const DRIVER_JOURNEY_STAGES: ProcessStage[] = [
  {
    step: '01',
    phase: 'DISCOVER',
    title: 'Find nearby stations',
    description:
      'Search nearby stations and inspect live fuel availability, congestion levels, operational status, and amenities.',
    accent: '#60A5FA',
    badgeClass: 'bg-sky-400/15 text-sky-300 border-sky-400/30',
  },
  {
    step: '02',
    phase: 'DECIDE',
    title: 'Check if the range is enough',
    description:
      'Scan your fuel gauge and compare station distance against vehicle-aware estimated range and confirmed stock.',
    accent: '#E6A445',
    badgeClass: 'bg-amberfuel-400/15 text-amberfuel-300 border-amberfuel-400/30',
  },
  {
    step: '03',
    phase: 'ACT',
    title: 'Navigate or request help',
    description:
      'Route directly to the best-fit station or dispatch area-available emergency roadside assistance in minimal steps.',
    accent: '#A78BFA',
    badgeClass: 'bg-violet-400/15 text-violet-300 border-violet-400/30',
  },
  {
    step: '04',
    phase: 'FOLLOW THROUGH',
    title: 'Stay informed',
    description:
      'Track confirmed service status, complete transparent EGP payment, review order history, and share feedback.',
    accent: '#9CC17E',
    badgeClass: 'bg-sage-400/15 text-sage-300 border-sage-400/30',
  },
];

export const UCD_METHODOLOGY: UCDStage[] = [
  {
    step: 'PHASE 01',
    title: 'Understand Context of Use',
    detail:
      'Study when, where, why, and under what pressure Egyptian drivers aged 18–60 search for stations or roadside support across 6 demographic segments.',
    output: 'Survey + Semi-Structured Interviews (Drivers & Station Supervisors)',
  },
  {
    step: 'PHASE 02',
    title: 'Specify User Requirements',
    detail:
      'Translate validated pain points into information hierarchy, operational transparency rules, error-recovery paths, and strict trust boundaries.',
    output: 'Personas, Scenarios, Feature Prioritization & Competitive SWOT',
  },
  {
    step: 'PHASE 03',
    title: 'Design Connected Solutions',
    detail:
      'Architect 13 unified modules spanning Driver mobile experience, Station Supervisor dispatch dashboard, and National Admin governance.',
    output: 'User Flows, Sitemap, Acceptance Criteria & Complete Wireframes',
  },
  {
    step: 'PHASE 04',
    title: 'Evaluate & Validate',
    detail:
      'Test navigation, single-tap emergency flows, gauge-scan clarity, and data-uncertainty states against real drivers before scaling.',
    output: 'Usability Testing & Iterative Prototype Refinement',
  },
];

export const SEVEN_UX_FACTORS = [
  { name: 'Useful', desc: 'Solves real fuel & roadside pain' },
  { name: 'Usable', desc: 'Minimal steps under road stress' },
  { name: 'Findable', desc: 'Instant prices, stock & SOS' },
  { name: 'Credible', desc: 'Timestamped, verified data' },
  { name: 'Desirable', desc: 'Calm, reassuring guidance' },
  { name: 'Accessible', desc: 'Clear for ages 18–60+' },
  { name: 'Valuable', desc: 'Ecosystem value for all roles' },
];

export const FEATURES: FeatureItem[] = [
  {
    id: '01',
    title: 'Smart Fuel Prediction',
    pillar: 'Discover & Decide',
    priority: 'HIGH',
    code: 'US-01',
    shortDesc:
      'Scan your car’s fuel gauge with the camera to estimate remaining range and compare it directly against reachable stations.',
    userStory:
      'As a driver, I want to scan my car’s fuel gauge and receive an estimate of my remaining driving range, so that I can know whether I have enough fuel to reach a nearby station or need emergency fuel delivery.',
    acceptanceCriteria: [
      'Open Smart Fuel Check, capture a fuel gauge photo, review, and retake if unclear.',
      'Analyze the gauge image with saved vehicle specs to estimate remaining driving range.',
      'Compare estimated range against distance to suitable nearby stations with confirmed fuel.',
      'Recommend nearby reachable stations if sufficient, or emergency Fuel Delivery if insufficient.',
    ],
    wireframe: '/assets/wireframes/01-smart-fuel-prediction.png',
    highlightNote: 'Clearly distinguishes estimated driving range from guaranteed reachability.',
  },
  {
    id: '02',
    title: 'Real-Time Station Intelligence',
    pillar: 'Discover & Decide',
    priority: 'HIGH',
    code: 'US-02',
    shortDesc:
      'Interactive map showing nearby stations with confirmed fuel grades, live queue congestion, accepted payments, and amenities.',
    userStory:
      'As a driver, I want to find nearby fuel stations and view their fuel availability, congestion levels, operational status, and available services, so that I can choose the most suitable station and avoid unnecessary travel or waiting.',
    acceptanceCriteria: [
      'Display nearby stations on an interactive map with manual search fallback if GPS is denied.',
      'Filter stations by fuel grade, live stock availability, low wait time, and services.',
      'Inspect detailed station cards: operational status, congestion, accepted payment methods, and amenities.',
      'Launch turn-by-turn directions directly to the chosen station.',
    ],
    wireframe: '/assets/wireframes/02-station-intelligence.png',
  },
  {
    id: '03',
    title: 'Emergency Roadside Assistance',
    pillar: 'Request & Follow Through',
    priority: 'HIGH',
    code: 'US-03',
    shortDesc:
      'Rapid multi-service rescue dispatch for Fuel Delivery, Breakdown, Battery, Flat Tire, and Towing from verified nearby providers.',
    userStory:
      'As a stranded driver, I want a clear, fast roadside assistance flow covering fuel delivery, breakdown, battery, flat tire, and towing with confirmed provider matching and status tracking.',
    acceptanceCriteria: [
      'Support dedicated flows for Fuel Delivery, Vehicle Breakdown, Battery, Flat Tire, and Towing.',
      'Detect or manually select location and display only services actually available in the user’s area.',
      'Match nearest suitable participating station or roadside provider with explicit request confirmation.',
      'Track confirmed lifecycle states: Pending → Accepted → On the Way → Arrived → Completed, with fallback options.',
    ],
    wireframe: '/assets/wireframes/03-roadside-assistance.png',
    highlightNote: 'Only displays live vehicle tracking when verified location telemetry exists.',
  },
  {
    id: '04',
    title: 'Vehicle Management',
    pillar: 'Discover & Decide',
    priority: 'HIGH',
    code: 'US-04',
    shortDesc:
      'Select make, model, year, and variant from the vehicle database to power accurate tank capacity and consumption calculations.',
    userStory:
      'As a driver, I want to select my vehicle from the application’s vehicle database, so that the system can retrieve my vehicle specifications and use them to provide more accurate fuel range estimations.',
    acceptanceCriteria: [
      'Search database by make, model, year, and drivetrain/fuel variant.',
      'Automatically retrieve fuel type, tank capacity, and average consumption specs.',
      'Manage multiple vehicles in a personal garage and designate one active vehicle.',
      'Gracefully warn when specs are incomplete and allow manual retry on connection errors.',
    ],
    wireframe: '/assets/wireframes/04-vehicle-management.png',
  },
  {
    id: '05',
    title: 'User Account & Profile',
    pillar: 'Personalize',
    priority: 'HIGH',
    code: 'US-05',
    shortDesc:
      'Secure registration, sign-in, and profile management uniting your vehicles, favorites, orders, and preferences.',
    userStory:
      'As a driver, I want to create an account, sign in, and manage my personal profile, so that my vehicles, favorites, orders, and preferences stay securely synchronized.',
    acceptanceCriteria: [
      'Validate registration and login inputs with clear inline error feedback and retry.',
      'View and edit supported profile fields with confirmation feedback.',
      'Keep saved vehicles, favorite stations, order history, and notification preferences linked.',
      'Prevent unauthorized access and cleanly terminate session on sign-out.',
    ],
    wireframe: '/assets/wireframes/05-user-account.png',
  },
  {
    id: '06',
    title: 'Confirmed Event Notifications',
    pillar: 'Request & Follow Through',
    priority: 'HIGH',
    code: 'US-06',
    shortDesc:
      'Timely alerts strictly for verified dispatch milestones, provider arrival, payment outcomes, and order updates.',
    userStory:
      'As a driver, I want notifications about my emergency assistance requests, payment updates, and important order activities, so that I stay informed without constantly watching the screen.',
    acceptanceCriteria: [
      'Trigger alerts exclusively for confirmed events (Received, Accepted, On the Way, Completed, Payment).',
      'Respect device permissions with granular in-app category preferences and unread state badges.',
      'Deep-link directly from each alert to its related order or payment screen.',
      'Never emit unconfirmed order or payment statuses.',
    ],
    wireframe: '/assets/wireframes/06-notifications.png',
  },
  {
    id: '07',
    title: 'Delivery Payment (EGP)',
    pillar: 'Request & Follow Through',
    priority: 'HIGH',
    code: 'US-07',
    shortDesc:
      'Transparent cost breakdown in Egyptian Pounds using unified national fuel pricing, supporting enabled COD and online gateways.',
    userStory:
      'As a driver requesting emergency assistance, I want to review the applicable service cost and choose an available payment method, so that I understand the exact total in EGP before confirming.',
    acceptanceCriteria: [
      'Calculate fuel cost transparently using national fuel price × requested quantity.',
      'Itemize delivery/service fees separately in EGP and show only enabled payment methods.',
      'Track Cash on Delivery as Awaiting Collection until authorized confirmation.',
      'Prevent duplicate billing on online retries and generate verifiable payment receipts.',
    ],
    wireframe: '/assets/wireframes/07-delivery-payment.png',
  },
  {
    id: '08',
    title: 'Order History & Management',
    pillar: 'Request & Follow Through',
    priority: 'MEDIUM',
    code: 'US-08',
    shortDesc:
      'Unified timeline of active and completed roadside orders with status tracking, receipts, cancellations, and rating links.',
    userStory:
      'As a driver, I want to view and manage my current and previous assistance requests, so that I can track ongoing dispatch and review completed services anytime.',
    acceptanceCriteria: [
      'List active and historical requests with reference ID, service type, station/provider, and payment state.',
      'Show latest confirmed status and live tracking only when active telemetry exists.',
      'Provide cancellation flow based on current stage policy and clear empty/error states.',
      'Connect eligible completed orders directly to Ratings & Feedback.',
    ],
    wireframe: '/assets/wireframes/08-order-history.png',
  },
  {
    id: '09',
    title: 'Favorite Stations',
    pillar: 'Personalize',
    priority: 'CORE',
    code: 'US-09',
    shortDesc:
      'Bookmark trusted stations from station details for instant one-tap status checks on recurring daily routes.',
    userStory:
      'As a daily commuter, I want to save preferred fuel stations to a Favorites list so I can check their live stock and congestion without searching repeatedly.',
    acceptanceCriteria: [
      'Add or remove stations directly from station details with duplicate prevention.',
      'Keep favorites account-linked and surface live operational status on each card.',
      'Display helpful guidance when the favorites list is empty.',
    ],
  },
  {
    id: '10',
    title: 'Ratings & Feedback',
    pillar: 'Personalize',
    priority: 'CORE',
    code: 'US-10',
    shortDesc:
      'Verified post-service rating and issue reporting tied exclusively to eligible completed orders and station visits.',
    userStory:
      'As a driver, I want to rate completed fuel delivery or station interactions and submit optional feedback to improve network quality.',
    acceptanceCriteria: [
      'Unlock ratings only for eligible completed orders or station visits.',
      'Support structured rating scores, issue categories, and optional driver notes.',
      'Confirm receipt cleanly with retry handling on network failures.',
    ],
  },
  {
    id: '11',
    title: 'Unified National Fuel Prices',
    pillar: 'Discover & Decide',
    priority: 'HIGH',
    code: 'US-11',
    shortDesc:
      'Centralized official Egypt fuel pricing across Gasoline 80, 92, 95, Diesel, and CNG with clear last-updated timestamps.',
    userStory:
      'As a driver in Egypt, I want to view the unified national prices of all supported fuel types, so that I know the current official price regardless of which station I visit.',
    acceptanceCriteria: [
      'Display unified national rates for Gasoline 80, Gasoline 92, Gasoline 95, Diesel, and CNG.',
      'Pull exclusively from a centralized national pricing source with effective date & timestamp.',
      'Clearly label previously stored prices as outdated if verification is temporarily unavailable.',
      'Keep per-station stock availability clearly separated from national pricing.',
    ],
    wireframe: '/assets/wireframes/11-fuel-prices.png',
  },
  {
    id: '12',
    title: 'Admin Governance Dashboard',
    pillar: 'Operate',
    priority: 'HIGH',
    code: 'US-12',
    shortDesc:
      'Centralized national command center for managing station records, provider networks, official fuel prices, and complaints.',
    userStory:
      'As a system administrator, I want to monitor and manage the station network, station records, delivery operations, and user feedback from a central dashboard.',
    acceptanceCriteria: [
      'Enforce strict role-based permissions for station records, providers, and audit trails.',
      'Govern centralized national fuel prices — isolated from ordinary station operator edits.',
      'Monitor live network requests, complaints, quality feedback, and operational reports.',
    ],
  },
  {
    id: '13',
    title: 'Station Supervisor Dashboard',
    pillar: 'Operate',
    priority: 'HIGH',
    code: 'US-13',
    shortDesc:
      'Real-time station control panel enabling supervisors to update live stock, queue load, and accept/dispatch mobile help.',
    userStory:
      'As a Station Supervisor, I want to manage my station’s operational information, fuel availability, services, delivery vehicles, and emergency requests.',
    acceptanceCriteria: [
      'Authenticate to assigned station and update fuel stock, congestion, status, and payment options live.',
      'Review incoming emergency requests against real team and vehicle availability.',
      'Accept and assign vehicles or reject with transparent reasons, syncing updates network-wide.',
    ],
  },
];

export const COMPETITOR_ROWS: CompetitorRow[] = [
  { capability: 'Station discovery', mop: 'yes', mayday: 'no', helpoo: 'no', ma3ak: 'yes', leader: 'no', smartFuel: 'yes' },
  { capability: 'Emergency fuel delivery', mop: 'no', mayday: 'yes', helpoo: 'yes', ma3ak: 'yes', leader: 'yes', smartFuel: 'yes' },
  { capability: 'Towing / battery / tire support', mop: 'no', mayday: 'yes', helpoo: 'yes', ma3ak: 'yes', leader: 'yes', smartFuel: 'yes' },
  { capability: 'Traffic & road intelligence', mop: 'no', mayday: 'no', helpoo: 'no', ma3ak: 'yes', leader: 'no', smartFuel: 'yes' },
  { capability: 'Live station stock & queue congestion', mop: 'unverified', mayday: 'unverified', helpoo: 'unverified', ma3ak: 'unverified', leader: 'unverified', smartFuel: 'yes' },
  { capability: 'AI fuel-range prediction', mop: 'no', mayday: 'no', helpoo: 'no', ma3ak: 'no', leader: 'no', smartFuel: 'yes' },
  { capability: 'Unified national fuel-price view', mop: 'no', mayday: 'no', helpoo: 'no', ma3ak: 'no', leader: 'no', smartFuel: 'yes' },
  { capability: 'Station-linked dispatch & dashboards', mop: 'unverified', mayday: 'unverified', helpoo: 'unverified', ma3ak: 'unverified', leader: 'unverified', smartFuel: 'yes' },
];
