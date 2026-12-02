/*
 * Featured projects. Every statement about Shaf's role follows his December 2026 CV and statement of intent.
 * The explainer graphics are illustrations of each workflow, not live analysis. The open-data walk-throughs further
 * down some project pages were computed for this site and are not project results; each page says so.
 */

export type ExplainerKey = 'forest' | 'unccd' | 'nfms' | 'movesmart' | 'geollm'

export type Project = {
  slug: string
  title: string
  short: string
  /** One line for cards. */
  tagline: string
  badges: string[]
  question: string
  summary: string
  role: string
  context: string
  when: string
  problem: string
  did: string[]
  facts: { label: string; value: string }[]
  tools: string[]
  links?: { label: string; href: string }[]
  explainer: ExplainerKey
  /** Whether the page has an open-data walk-through (components/stories). */
  walkthrough?: string
}

export const projects: Project[] = [
  {
    slug: 'forest-carbon-activity-data',
    title: 'Measuring forest loss and degradation for a UN forest-carbon study',
    short: 'Forest-carbon study',
    tagline: 'Turning eight years of satellite imagery into the activity data behind a national forest-carbon report.',
    badges: ['Lead author (1 of 5)', 'Report to the UN', 'Deep learning'],
    question: 'How much forest did four landscapes lose, thin or regain between 2016 and 2024, and how certain are those numbers?',
    summary:
      'A UNOPS-funded study for Pakistan’s Ministry of Climate Change needed consistent measures of forest change to support carbon accounting. I led the technical analysis and built the remote sensing workflow in Python that turned imagery from three years into land-cover change, forest disturbance and canopy change.',
    role: 'GIS Expert and one of five named lead authors. Led the technical analysis.',
    context: 'GISPLUS Total Solutions · funded by UNOPS for Pakistan’s Ministry of Climate Change',
    when: 'Since June 2025, at GISPLUS',
    problem:
      'Forest loss is easy to see from space; degradation is not. A forest can stay forest on the map while its canopy thins, and carbon estimates depend on catching both. The numbers also had to be consistent across years and landscapes, and traceable for review by the UN and the government.',
    did: [
      'Acquired and prepared imagery for 2016, 2020 and 2024, filling cloud gaps by fusing radar (SAR) with optical data.',
      'Trained temporal deep learning classifiers (TempCNN and L-TAE) on Collect Earth and field reference samples to map land cover in IPCC classes, and mapped deforestation with transition analysis in Python and ArcGIS Pro.',
      'Assessed degradation with a Random Forest canopy-cover model for each date, counting a decline between canopy-density classes only above set thresholds of change and patch size, and validated it against a random sample of high-resolution imagery.',
      'Applied the method across four ecologically distinct landscapes and delivered traceable datasets that were combined with field inventories for IPCC-aligned carbon accounting, with QA/QC, uncertainty assessment and validation with UNOPS and government stakeholders.',
    ],
    facts: [
      { label: 'Years', value: '2016, 2020, 2024' },
      { label: 'Landscapes', value: 'Four, ecologically distinct' },
      { label: 'Classifiers', value: 'TempCNN, L-TAE, Random Forest' },
      { label: 'Output', value: 'Final report submitted to the UN' },
    ],
    tools: ['Python', 'SAR and optical imagery', 'SAR–optical fusion', 'TempCNN', 'L-TAE', 'Random Forest', 'Collect Earth', 'ArcGIS Pro'],
    explainer: 'forest',
    walkthrough: 'An open-data illustration of the same steps on a test area near Murree.',
  },
  {
    slug: 'unccd-2026-national-reporting',
    title: 'Mapping land degradation and drought for Pakistan’s 2026 UNCCD report',
    short: 'UNCCD 2026 reporting',
    tagline: 'A national assessment at 30 m instead of 250–300 m: a first for Pakistan’s reporting.',
    badges: ['Team lead', 'National first: 30 m', 'SDG 15.3.1'],
    question: 'How much of Pakistan’s land is degraded or under drought, where, and who is exposed?',
    summary:
      'I lead the GIS and remote sensing component of Pakistan’s 2026 national reporting to the UN Convention to Combat Desertification, with IUCN Pakistan. My team is assessing land degradation, drought and the people exposed to both across the whole country.',
    role: 'GIS Expert and geospatial team lead',
    context: 'GISPLUS Total Solutions · support to IUCN Pakistan',
    when: 'Ongoing, since 2025',
    problem:
      'The default global data for this reporting is 250 to 300 m per pixel, too coarse to show how degradation varies between neighbouring places. The results also have to be consistent, well documented and understood by the provinces that review them.',
    did: [
      'Coordinate national assessments of land degradation, Land Degradation Neutrality, SDG Indicator 15.3.1 and drought.',
      'Replaced the default 250 to 300 m global data with 30 m data, a first for Pakistan’s reporting, and ran the analysis on a NUST supercomputer node.',
      'Guide the team in preparing, reviewing and interpreting geospatial datasets and Trends.Earth outputs, with a focus on methodological consistency, quality control and clear documentation.',
      'Designed and delivered provincial workshops showing government and technical staff how Earth-observation data are used to assess degradation and how to review the results.',
    ],
    facts: [
      { label: 'Resolution', value: '30 m (default: 250–300 m)' },
      { label: 'Coverage', value: 'All of Pakistan' },
      { label: 'Compute', value: 'NUST supercomputer node' },
      { label: 'Indicators', value: 'SDG 15.3.1, LDN, drought, exposure' },
    ],
    tools: ['Trends.Earth', 'SDG 15.3.1', 'Python', 'QA/QC', 'High-performance computing'],
    explainer: 'unccd',
    walkthrough: 'An open-data illustration of how the three SDG 15.3.1 measures combine, on a test area in Cholistan.',
  },
  {
    slug: 'national-forest-monitoring-system',
    title: 'Delivering national forest data on the web: Pakistan’s NFMS',
    short: 'National Forest Monitoring System',
    tagline: 'A raster pipeline that turns large Earth-observation layers into fast, reviewable web maps.',
    badges: ['Data engineering', 'Live platform'],
    question: 'How can large national forest datasets be checked and served so that anyone can explore them quickly in a browser?',
    summary:
      'Pakistan’s National Forest Monitoring System is an operational Next.js platform for forest-monitoring, land-cover and climate-reporting information. In the development team, I was responsible for the raster-data and map-delivery workflow.',
    role: 'Geospatial data engineering and WebGIS development',
    context: 'GISPLUS Total Solutions',
    when: 'Since June 2025, at GISPLUS',
    problem:
      'National rasters arrive in different formats, grids and projections, and they are far too large to send to a browser as they are. Unchecked layers that do not line up, or load slowly, make a platform hard to trust and hard to use.',
    did: [
      'Developed a Python and GDAL pipeline that harmonises incoming rasters, runs systematic QA/QC and prepares consistent datasets for publication.',
      'Converted validated rasters into optimised MBTiles, published them through a tile server and integrated the map services into the Next.js application.',
      'Turned large Earth-observation outputs into responsive layers for researchers, government institutions and decision-makers.',
    ],
    facts: [
      { label: 'Pipeline', value: 'Python, GDAL' },
      { label: 'Delivery', value: 'MBTiles, tile server' },
      { label: 'Platform', value: 'Next.js' },
    ],
    tools: ['Python', 'GDAL', 'MBTiles', 'Tile server', 'Next.js'],
    links: [{ label: 'nfmspak.org', href: 'https://www.nfmspak.org/' }],
    explainer: 'nfms',
    walkthrough: 'The pipeline rebuilt with two open national layers, and a live map made from it.',
  },
  {
    slug: 'move-smart',
    title: 'Move SMART: routing people through cooler streets',
    short: 'Move SMART',
    tagline: 'A year-long study of heat, shade and how people move through Islamabad, selected for COP29.',
    badges: ['COP29 selection', 'Grade A', 'Four-member team'],
    question:
      'How do the urban heat island, humidity, wind, sun angle and shade shape how people move through Islamabad, and how can that be measured?',
    summary:
      'My final-year design project at NUST, supervised by Dr. Salman Atif at IGIS. We combined satellite images, street-level photos, building data, street networks and readings from sensors we built ourselves, mapped where trees grow and how they cool the air, and used it to find cooler walking routes.',
    role: 'Co-developer in a four-member research team',
    context: 'NUST · Final-year design project, Bachelor of Geoinformatics Engineering',
    when: '2024 – 2025',
    problem:
      'Navigation apps pick the shortest path, which often follows the hottest roads. To route people by comfort, heat and shade have to be measured street by street, not only from satellites.',
    did: [
      'Built a Google Earth Engine workflow with Landsat, Sentinel-2 and MODIS to derive vegetation, canopy and land-surface temperature. Found an urban heat island of up to 12 °C and an inverse relationship between vegetation and surface temperature (r = −0.72).',
      'Scored every road segment for comfort with AHP and PostGIS.',
      'Fine-tuned a tree-trunk detection model on 450 annotated images (about 75% mAP), detecting more than 1,200 trees.',
      'Built ESP32 and Raspberry Pi temperature and humidity sensors for ground readings, and combined everything with customised GraphHopper routing and 5–30 minute isochrones in a Next.js, Mapbox GL, FastAPI and PostGIS platform.',
      'Linked the results to Tangible Landscape (GRASS GIS with Kinect sensing) and virtual reality, so planners could add trees to a hotspot by hand and see the effect at once.',
    ],
    facts: [
      { label: 'Heat island', value: 'Up to 12 °C' },
      { label: 'Vegetation vs temperature', value: 'r = −0.72' },
      { label: 'Trees detected', value: '1,200+ (about 75% mAP)' },
      { label: 'Recognition', value: 'Grade A, both semesters; selected for COP29, Baku' },
    ],
    tools: ['Google Earth Engine', 'Landsat', 'Sentinel-2', 'MODIS', 'AHP', 'PostGIS', 'GraphHopper', 'ESP32', 'Raspberry Pi', 'Tangible Landscape', 'Next.js', 'Mapbox GL', 'FastAPI'],
    explainer: 'movesmart',
    walkthrough: 'Surface heat, its link with vegetation, comfort-weighted routes and walking areas, recomputed from open data.',
  },
  {
    slug: 'geollm',
    title: 'GeoLLM: asking a language model to do GIS',
    short: 'GeoLLM',
    tagline: 'Plain English in, geospatial code, maps and statistics out, and the question of whether to trust them.',
    badges: ['GeoAI', 'Course research', 'Four-member team'],
    question: 'Can a large language model answer geographic questions by writing and running its own analysis on real spatial data?',
    summary:
      'A Spring 2025 research project for the Spatial Decision Support Systems course at NUST. We built GeoGit Intelligence, a web platform that combines GeoLLM for running GIS tasks from plain-English requests, GeoHub for shared data storage and SpatialGit for version control of spatial data.',
    role: 'Co-developer in a four-member team',
    context: 'NUST · Course research project, Spatial Decision Support Systems',
    when: 'Spring 2025',
    problem:
      'Every result looked convincing. That raised the questions that now shape my research interests: why the model chose one method over another, how accurate its results were, and how to make them better.',
    did: [
      'Co-developed GeoGit Intelligence: GeoLLM for plain-English geoprocessing, GeoHub for shared data, and SpatialGit, a GeoGig-based version-control layer.',
      'Connected a React frontend and Flask backend to the DeepSeek R1 API, which turned each request into Python geospatial code that ran in a restricted environment and returned maps and statistics.',
      'Tested it on urban heat-island mapping, land-cover classification, Voronoi-based facility allocation, feature extraction in Islamabad and road-accident hotspot analysis.',
    ],
    facts: [
      { label: 'Model', value: 'DeepSeek R1 (API)' },
      { label: 'Stack', value: 'React, Flask, Python, GeoGig' },
      { label: 'Tested on', value: 'Five spatial tasks' },
    ],
    tools: ['DeepSeek R1', 'Python', 'React', 'Flask', 'GeoGig', 'GeoPandas'],
    explainer: 'geollm',
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
