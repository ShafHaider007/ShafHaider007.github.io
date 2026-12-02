import { asset } from '@/lib/paths'

/*
 * Every statement about Shaf comes from one of two documents he supplied (December 2026):
 *   CV  = Muhammad_Shaf_Haider_CV.pdf (copied to public/Shaf_Haider_CV.pdf)
 *   SOI = his statement of intent for graduate study
 * The site is a general portfolio, so it names no target university or faculty.
 * Text in [NEEDS REAL CONTENT: …] is missing information that only Shaf can supply.
 */

export const NEEDS = '[NEEDS REAL CONTENT'
export const isPlaceholder = (s?: string) => !!s && s.includes(NEEDS)

export const profile = {
  name: 'Shaf Haider',
  fullName: 'Muhammad Shaf Haider',
  headline: 'Geoinformatics Engineer · Remote Sensing and GeoAI for Environmental Monitoring',
  role: 'GIS Expert',
  employer: 'GISPLUS Total Solutions (Pvt.) Ltd.',
  employerShort: 'GISPLUS',
  employerHref: 'https://www.gisplus.net/',
  location: 'Islamabad, Pakistan',
  email: 'shaf.shafheidar@gmail.com',
  degree: 'Bachelor of Geoinformatics Engineering',
  university: 'National University of Sciences and Technology (NUST)',
  status: 'Applying to M.S. programs in Geography for Fall 2027',
  cvPdf: asset('/Shaf_Haider_CV.pdf'),
  cv: asset('/Shaf_Haider_CV.pdf'),
  coords: '33.6844° N, 73.0479° E',
  summary:
    'I use satellite data and GeoAI to measure how land changes: forests that thin, drylands that degrade, cities that heat up. Since June 2025 I have led a team of seven on two national projects in Pakistan. I am applying to M.S. programs in Geography for Fall 2027.',
  current:
    'GIS Expert at GISPLUS, Islamabad. One of five lead authors of a UNOPS-funded forest-carbon report to the UN, and geospatial team lead for Pakistan’s 2026 UNCCD reporting.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shaf-haider-51412b231' },
    { label: 'GitHub', href: 'https://github.com/ShafHaider007' },
  ],
}

/** Home-page introduction, adapted from the statement of intent. */
export const statement = [
  'I use satellite data and GeoAI to measure how land changes: forests that thin, drylands that degrade, cities that heat up. Since June 2025 I have led a team of seven on two national projects in Pakistan: a forest-carbon study for the UN and the country’s 2026 report to the UNCCD.',
  'That work taught me that convincing maps are not always correct ones. I want to learn how to test geospatial analyses before anyone relies on them, and to understand the changes on the ground they try to measure.',
]

/** Static highlight tiles. Each value is a fact from the CV or statement. */
export const highlights = [
  { value: '1 of 5', label: 'lead authors of a UNOPS-funded forest-carbon report submitted to the UN' },
  { value: '30 m', label: 'national data in Pakistan’s UNCCD reporting, replacing 250–300 m defaults: a first for the country' },
  { value: 'COP29', label: 'final-year project selected from across NUST for COP29 in Baku' },
  { value: 'Team of 7', label: 'led on two national projects since June 2025' },
  { value: '12 °C', label: 'urban heat island found in Islamabad, with r = −0.72 against vegetation' },
  { value: 'GeoLLM', label: 'a language model that writes and runs its own geospatial code' },
]

/** Facts band on the home page. `count` animates the number. */
export const facts = [
  { value: '1 of 5', label: 'lead authors of a UNOPS-funded forest-carbon report submitted to the UN', count: false },
  { value: '30 m', label: 'national data in Pakistan’s UNCCD reporting, replacing 250–300 m defaults: a first', count: true },
  { value: 'COP29', label: 'final-year project selected from across NUST for COP29 in Baku', count: false },
  { value: '7', label: 'people in the team I lead on two national projects', count: true },
]

/* ---------------- research interests ---------------- */

export type Interest = {
  id: 'verify' | 'forest' | 'people'
  question: string
  summary: string
  background: string
  gap: string
  aim: string
  approach: string
  project: string
  projectLabel: string
}

export const interests: Interest[] = [
  {
    id: 'verify',
    question: 'How can GeoAI check its own results?',
    summary:
      'Language models can now run spatial analyses on their own, and every result looks convincing. I want to build systems that test their answers before anyone relies on them.',
    background:
      'In GeoLLM, a 2025 course project, our model turned plain-English requests into geospatial code and maps. Later, on Pakistan’s UNCCD report, I saw a small change in a classification threshold move thousands of hectares between degraded and intact.',
    gap: 'In satellite-based environmental analysis the right method often depends on the place and the data, and an automated system rarely says how sure it is or why it chose one method over another.',
    aim: 'I want to work on GeoAI that checks its own results, so that automated land and hazard analyses come with evidence of how far they can be trusted.',
    approach: 'A first step: an agent that runs the same land or hazard analysis two ways and flags the places where the results disagree.',
    project: 'geollm',
    projectLabel: 'GeoLLM',
  },
  {
    id: 'forest',
    question: 'Why do some forests thin or recover faster than others?',
    summary:
      'A forest can stay forest on the map while its canopy thins. I want to follow degradation and recovery with satellite time series, over larger areas and longer periods than field plots can reach.',
    background:
      'In a UNOPS-funded forest-carbon study for Pakistan’s Ministry of Climate Change, forest loss was easy to see in the satellite data but degradation was not: only field plots showed how much had been lost.',
    gap: 'Slow canopy loss and recovery are hard to see from space, and the reasons they differ from place to place, such as past land use, are not well understood.',
    aim: 'I want to find out why some forests recover faster than others, and whether past land use is part of the answer.',
    approach: 'Follow forest cover and carbon with satellite time series, compare them with field plots, and look at where degradation and recovery begin and what came before.',
    project: 'forest-carbon-activity-data',
    projectLabel: 'Forest-carbon study',
  },
  {
    id: 'people',
    question: 'Do satellite measures of land change match what happens on the ground and to people?',
    summary:
      'Seen at 30 m, degradation and drought fall very unevenly across places and people. I want to understand what drives those differences and how well satellite indicators capture them.',
    background:
      'For Pakistan’s 2026 report to the UNCCD, my team is assessing land degradation, drought and the people exposed to both across the whole country, with 30 m data instead of the default 250–300 m global data.',
    gap: 'Satellite indicators of degradation and restoration are rarely checked against field plots and household data, and the drivers of uneven exposure, such as land use, climate and policy, are hard to separate.',
    aim: 'I want to build satellite indicators of land change and restoration that work alongside field and household data, and learn the social methods needed to explain the differences.',
    approach: 'Start by testing where satellite measures of recovery agree with field plots and community surveys, and what the gaps reveal.',
    project: 'unccd-2026-national-reporting',
    projectLabel: 'UNCCD 2026 reporting',
  },
]

/** Home-page research questions, built from the interests above. */
export type Question = { id: Interest['id']; question: string; body: string[]; evidence: string; project: string }
export const questions: Question[] = interests.map((q) => ({
  id: q.id,
  question: q.question,
  body: [q.background, `${q.aim} ${q.approach}`],
  evidence: `From ${q.projectLabel}`,
  project: q.project,
}))

/* ---------------- other projects ---------------- */

export const otherProjects: { title: string; detail: string; tags: string[]; links?: { label: string; href: string }[] }[] = [
  {
    title: 'National Spatial Data Infrastructure research',
    detail:
      'Technical research for the Survey of Pakistan’s NSDI feasibility study: governance structures, interoperability standards, data-sharing models and sustainable financing for a national spatial-data framework.',
    tags: ['Governance', 'Interoperability', 'Policy'],
  },
  {
    title: 'WebGIS for spatial property intelligence',
    detail:
      'Geospatial features for two production Next.js platforms serving DHA Islamabad–Rawalpindi and DHA Lahore: interactive maps and property search linked to verified records, seller dashboards and realtor tools.',
    tags: ['Next.js', 'Web mapping'],
    links: [
      { label: 'DHA Islamabad–Rawalpindi', href: 'https://dhamarketplace.com/' },
      { label: 'DHA Lahore', href: 'https://digitalauction.dhalahore.org/' },
    ],
  },
  {
    title: 'Offline mobile GIS for field data',
    detail:
      'Three Kotlin mobile GIS apps built on ArcGIS Online services, the Mapbox SDK and device GPS, with offline location capture for reliable field mapping where the network is weak.',
    tags: ['Kotlin', 'ArcGIS Online', 'Mapbox'],
  },
]

/* ---------------- outputs ---------------- */

export type Output = {
  kind: string
  title: string
  authors?: string
  year: string
  status: string
  where?: string
  detail: string
  link?: { label: string; href: string }
}

export const outputs: Output[] = [
  {
    kind: 'Report',
    title: '[NEEDS REAL CONTENT: exact title of the UNOPS-funded forest-carbon report]',
    authors: 'Shaf Haider is one of five named lead authors. [NEEDS REAL CONTENT: full author list in published order]',
    year: '[NEEDS REAL CONTENT: year]',
    status: 'Final report submitted to the UN.',
    where: 'Funded by UNOPS for Pakistan’s Ministry of Climate Change. Prepared at GISPLUS Total Solutions.',
    detail: 'Led the technical analysis and developed the complete geospatial activity-data workflow.',
    link: { label: 'Forest-carbon study', href: '/projects/forest-carbon-activity-data/' },
  },
  {
    kind: 'National reporting',
    title: 'Pakistan’s 2026 national reporting to the UNCCD',
    year: '2026',
    status: '[NEEDS REAL CONTENT: current status, for example in preparation or submitted]',
    where: 'GISPLUS Total Solutions, supporting IUCN Pakistan.',
    detail: 'GIS expert and geospatial team lead for land degradation, Land Degradation Neutrality, SDG Indicator 15.3.1 and drought.',
    link: { label: 'UNCCD 2026 reporting', href: '/projects/unccd-2026-national-reporting/' },
  },
  {
    kind: 'Workshops',
    title: 'Provincial workshops on satellite-based land degradation assessment and the Trends.Earth workflow',
    year: '[NEEDS REAL CONTENT: dates]',
    status: 'Designed and delivered.',
    where: '[NEEDS REAL CONTENT: provinces and organisers]',
    detail: 'Explained to government and technical stakeholders how Earth-observation data are used to assess land degradation, and how to review the results.',
  },
  {
    kind: 'Final-year design project',
    title:
      'Urban Mobility and Urban Microclimate: A Live Tool for Best Urban Routes in the Wake of Growing Urban Heat Island Phenomena',
    year: '2025',
    status: 'Grade A in both semesters. Selected from across NUST for COP29 in Baku, where the supervisor presented it.',
    where: 'NUST, four-member team, supervised by Dr. Salman Atif (IGIS).',
    detail: 'Presented on this site as Move SMART.',
    link: { label: 'Move SMART', href: '/projects/move-smart/' },
  },
  {
    kind: 'Course research project',
    title: 'GeoLLM: Natural-Language Geoprocessing with a Large Language Model',
    year: '2025',
    status: 'Completed, Spring 2025.',
    where: 'Spatial Decision Support Systems course, NUST, four-member team.',
    detail: 'Co-developed GeoGit Intelligence, which combines GeoLLM, GeoHub and SpatialGit.',
    link: { label: 'GeoLLM', href: '/projects/geollm/' },
  },
]

export const platforms: { name: string; href: string; host: string; project?: string }[] = [
  { name: 'National Forest Monitoring System', href: 'https://www.nfmspak.org/', host: 'nfmspak.org', project: 'national-forest-monitoring-system' },
  { name: 'DHA Marketplace (DHA Islamabad–Rawalpindi)', href: 'https://dhamarketplace.com/', host: 'dhamarketplace.com' },
  { name: 'DHA Lahore digital auction', href: 'https://digitalauction.dhalahore.org/', host: 'digitalauction.dhalahore.org' },
]

/* ---------------- experience ---------------- */

export type Role = { org: string; orgHref?: string; title: string; place: string; period: string; points: string[] }

export const experience: Role[] = [
  {
    org: 'GISPLUS Total Solutions (Pvt.) Ltd.',
    orgHref: 'https://www.gisplus.net/',
    title: 'GIS Expert',
    place: 'Islamabad',
    period: 'Jun 2025 – present',
    points: [
      'Lead a team of seven on two national projects.',
      'One of five lead authors of a UNOPS-funded forest-carbon report for Pakistan’s Ministry of Climate Change; led the technical analysis.',
      'Geospatial team lead for Pakistan’s 2026 national reporting to the UNCCD, with IUCN Pakistan.',
      'Built the raster and map-delivery workflow for Pakistan’s National Forest Monitoring System.',
    ],
  },
  {
    org: 'National University of Sciences and Technology (NUST)',
    title: 'Final-year design project: Move SMART',
    place: 'Islamabad',
    period: '2024 – 2025',
    points: [
      'Four-member team supervised by Dr. Salman Atif at IGIS. Grade A in both semesters; selected for COP29 in Baku.',
      'Heat- and shade-aware pedestrian routing from satellite data, street photos, home-built sensors and street networks.',
    ],
  },
  {
    org: 'Institute of Geographical Information Systems (IGIS), NUST',
    title: 'GIS Research Intern',
    place: 'Islamabad',
    period: 'Jul – Aug 2023',
    points: [
      'Seven-week internship on an NCGSA-funded IoT project monitoring invasive Dengue and Zika vectors.',
      'Developed WebGIS and computer-vision components with GeoServer and OpenCV.',
    ],
  },
]

/* ---------------- methods and skills ---------------- */

export const methodColumns = [
  { slug: 'forest-carbon-activity-data', short: 'Forest carbon' },
  { slug: 'unccd-2026-national-reporting', short: 'UNCCD' },
  { slug: 'national-forest-monitoring-system', short: 'NFMS' },
  { slug: 'move-smart', short: 'Move SMART' },
  { slug: 'geollm', short: 'GeoLLM' },
]

/** Methods each project used, as stated in the CV. Values are column indexes into methodColumns. */
export const methods: { name: string; used: number[] }[] = [
  { name: 'Deep learning land-cover classification (TempCNN, L-TAE)', used: [0] },
  { name: 'SAR–optical fusion for cloud gaps', used: [0] },
  { name: 'Change and transition analysis', used: [0] },
  { name: 'Canopy-cover modelling and forest degradation', used: [0] },
  { name: 'Land degradation and drought (SDG 15.3.1, Trends.Earth)', used: [1] },
  { name: 'Accuracy assessment, QA/QC and uncertainty', used: [0, 1, 2] },
  { name: 'Vegetation indices and land-surface temperature', used: [3] },
  { name: 'Object detection (tree trunks)', used: [3] },
  { name: 'Multi-criteria analysis (AHP) and routing', used: [3] },
  { name: 'Raster pipelines and tiling (GDAL, MBTiles)', used: [2] },
  { name: 'LLM-generated geoprocessing', used: [4] },
  { name: 'Web platforms (Next.js, React, FastAPI, Flask)', used: [2, 3, 4] },
]

export const tools = [
  {
    group: 'Remote sensing and Earth observation',
    items: ['Sentinel-1/2', 'Landsat', 'MODIS', 'SAR–optical fusion', 'Multi-temporal LULC classification', 'Change detection', 'Forest degradation', 'Spectral unmixing', 'REDD+ activity data', 'SDG 15.3.1 (Trends.Earth)', 'Accuracy assessment'],
  },
  { group: 'Machine learning and GeoAI', items: ['TempCNN', 'L-TAE', 'Random Forest', 'XGBoost', 'Object detection', 'PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV'] },
  { group: 'GIS and spatial data', items: ['ArcGIS Pro', 'ArcGIS Enterprise', 'QGIS', 'Google Earth Engine', 'GRASS GIS', 'Collect Earth', 'GDAL', 'GeoPandas', 'PostGIS', 'GeoServer'] },
  { group: 'Programming', items: ['Python', 'R', 'JavaScript / TypeScript', 'SQL'] },
  { group: 'WebGIS and deployment', items: ['Next.js', 'React', 'Mapbox GL', 'Leaflet', 'OpenLayers', 'FastAPI', 'Django REST Framework', 'Docker', 'AWS', 'Git'] },
]

/* ---------------- education ---------------- */

export const education = {
  school: 'National University of Sciences and Technology (NUST), Islamabad',
  dept: 'School of Civil and Environmental Engineering',
  degree: 'Bachelor of Geoinformatics Engineering',
  period: '2021 – 2025',
  awarded: '13 June 2025',
  grade: '3.49 / 4.00',
  project:
    'Urban Mobility and Urban Microclimate: A Live Tool for Best Urban Routes in the Wake of Growing Urban Heat Island Phenomena',
  thesis:
    'Urban Mobility and Urban Microclimate: A Live Tool for Best Urban Routes in the Wake of Growing Urban Heat Island Phenomena',
  aGrades: ['Geography', 'Digital Mapping and Image Processing', 'Geosciences', 'Spatial Databases', 'Web GIS', 'Fundamentals of Urban Planning', 'Probability and Statistics', 'Linear Algebra', 'Numerical Analysis', 'Data Structures and Algorithms', 'Final Year Design Project I and II'],
  core: ['Introduction to Remote Sensing', 'GIS Programming', 'Spatial Data Analysis', 'Machine Learning', 'Spatial Decision Support Systems', 'Big Data Analytics', 'Photogrammetry', 'Cartography and Map Production'],
  coursework: [
    'Remote Sensing',
    'GIS Programming',
    'Spatial Data Analysis',
    'Digital Mapping and Image Processing',
    'Machine Learning',
    'Spatial Databases',
    'Big Data Analytics',
    'Spatial Decision Support Systems',
  ],
}

/* ---------------- data credits ---------------- */

export const credits = [
  'Contains modified Copernicus Sentinel data (2017–2025), processed for this site.',
  'Landsat 8 data courtesy of the U.S. Geological Survey.',
  'ESA WorldCover 2021 © ESA WorldCover project, CC BY 4.0.',
  'Hansen/UMD/Google/USGS/NASA Global Forest Change, CC BY 4.0.',
  'Copernicus DEM GLO-90 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA.',
  'Streets and buildings from Overture Maps Foundation, including data © OpenStreetMap contributors (ODbL).',
]
