export const links = {
  email: 'shaf.shafheidar@gmail.com',
  upwork: 'https://www.upwork.com/freelancers/~01dd03774d51f241c2',
  linkedin: 'https://www.linkedin.com/in/shaf-haider-51412b231',
  github: 'https://github.com/ShafHaider007',
}

/** Each relationship is stated exactly; none of these is a personal endorsement. */
export const orgs = [
  { name: 'GISPLUS', role: 'My employer. GIS Expert since June 2025.', href: 'https://www.gisplus.net/' },
  { name: 'Ministry of Climate Change, Pakistan', role: 'Client for the forest emissions study.', href: 'https://mocc.gov.pk/' },
  { name: 'UNOPS', role: 'Funded the forest emissions study.', href: 'https://www.unops.org/' },
  { name: 'UNCCD', role: 'Receives Pakistan’s 2026 national report.', href: 'https://www.unccd.int/' },
  { name: 'IUCN Pakistan', role: 'Supported on the UNCCD reporting.', href: 'https://iucn.org/' },
  { name: 'Survey of Pakistan', role: 'Research for the national spatial data study.', href: 'https://www.surveyofpakistan.gov.pk/' },
  { name: 'Mottainai Recycling, Nigeria', role: 'Freelance client through Upwork.', href: 'https://mottainai.africa/' },
  { name: 'NUST', role: 'Degree, final-year project and research internship.', href: 'https://nust.edu.pk/' },
]

export const services = [
  ['Remote sensing', 'I turn optical and radar imagery into land cover, change and environmental indicators.', 'Used in the forest and UNCCD work'],
  ['GeoAI and machine learning', 'I train deep learning and Random Forest models that classify land, detect objects and measure change.', 'TempCNN, L\u2011TAE, Random Forest, PyTorch'],
  ['Spatial analysis', 'I combine many factors on one surface to show where something is best placed, or most at risk.', 'Suitability, accessibility, density, AHP'],
  ['Spatial data engineering', 'I build the pipelines and databases that keep every layer clean, aligned and ready to use.', 'Python, GDAL, PostGIS, GeoServer'],
  ['Web GIS', 'I build interactive maps and dashboards, from the database to the browser.', 'Next.js, Mapbox GL, Leaflet, OpenLayers'],
  ['Mobile GIS', 'I build Android apps for field teams that keep working without a connection.', 'Kotlin, ArcGIS Maps SDK, Mapbox SDK'],
] as const

export const forest = {
  title: 'Jurisdictional Forest Reference Emission Level (JFREL)',
  what: 'A study of how much carbon is emitted when forest is cleared or degraded. I worked on it as GIS Expert, from field work to final maps, and was a lead author of the report submitted to the UN.',
  steps: [
    ['The study', '', ''],
    ['Field work', 'Field work with foresters', 'I joined the foresters in the field. Sample plots recorded the condition of the forest and gave us reference data to train the models and check the maps.'],
    ['Land cover', 'Land cover mapping with AI', 'I fused radar with optical imagery to fill cloud gaps, then trained TempCNN and L\u2011TAE deep learning models to map land cover for 2016, 2020 and 2024.'],
    ['Forest change', 'Deforestation and degradation', 'Comparing the maps showed where forest was cleared. A Random Forest canopy model showed where it was still forest but had lost density.'],
    ['Emissions', 'Estimating the emissions', 'Each area of change was combined with carbon data from the field inventory, following IPCC methods, with accuracy and uncertainty checks.'],
  ],
  role: 'GIS Expert and one of five lead authors',
  client: 'GISPLUS for the Ministry of Climate Change, funded by UNOPS',
  part: 'All activity data, the remote sensing workflow, field work with foresters, and the report',
  tools: 'Python, PyTorch, Random Forest, SAR and optical imagery, Collect Earth, ArcGIS Pro',
} as const

export type Project = { id: string; title: string; role: string; client: string; what: string; how: string[]; tools: string; link?: [string, string] }
export const projects: Project[] = [
  {
    id: 'unccd',
    title: 'UNCCD 2026 National Reporting',
    role: 'GIS Expert and Geospatial Team Lead',
    client: 'GISPLUS, supporting IUCN Pakistan',
    what: 'I lead the GIS and remote sensing component: land degradation, SDG 15.3.1 and drought for the whole country.',
    how: ['Replaced the 250–300 m global defaults with 30 m data', 'Combined land cover, productivity and soil carbon', 'Ran national analysis on a supercomputer node', 'Trained provincial teams to review the maps'],
    tools: 'Trends.Earth, Python, high-performance computing',
  },
  {
    id: 'nfms',
    title: 'National Forest Monitoring System',
    role: 'Geospatial data engineering and web GIS',
    client: 'GISPLUS',
    what: 'I built the raster and map delivery workflow for Pakistan’s national forest platform.',
    how: ['Aligned and checked incoming rasters with GDAL', 'Converted them to compact MBTiles', 'Served the tiles to a Next.js application'],
    tools: 'Python, GDAL, MBTiles, Next.js',
    link: ['Visit nfmspak.org', 'https://www.nfmspak.org/'],
  },
  {
    id: 'mottainai',
    title: 'Field Apps and Routing for Mottainai',
    role: 'GIS expert and Android developer, freelance',
    client: 'Mottainai Recycling, Nigeria, through Upwork',
    what: 'I ran the company’s ArcGIS Online and built the tools its customers, drivers and field managers use.',
    how: ['Three Kotlin apps with offline location capture', 'Multi-stop routing on a self-hosted GraphHopper engine', 'ArcGIS Online services behind pickup and dispatch'],
    tools: 'Kotlin, ArcGIS Maps SDK, Mapbox SDK, GraphHopper',
    link: ['Visit mottainai.africa', 'https://mottainai.africa/'],
  },
  {
    id: 'move',
    title: 'Move SMART: Climate‑Aware Routing',
    role: 'Co-developer in a team of four',
    client: 'NUST final-year project, selected for COP29',
    what: 'A routing system that weighs heat and shade as well as distance.',
    how: ['Heat and vegetation layers from Google Earth Engine', 'Tree detection with a fine-tuned vision model', 'Street comfort scores with AHP and PostGIS', 'Ground readings from sensors we built'],
    tools: 'Earth Engine, PostGIS, GraphHopper, FastAPI, Next.js',
  },
  {
    id: 'geollm',
    title: 'GeoLLM: GIS in Plain English',
    role: 'Co-developer in a team of four',
    client: 'NUST course project',
    what: 'A language model that writes GIS code from a request, runs it in a sandbox and returns a map.',
    how: ['Requests turned into Python by DeepSeek R1', 'Restricted execution environment', 'Version control for spatial data'],
    tools: 'DeepSeek R1, Python, React, Flask, GeoGig',
  },
]

export const more = [
  ['DHA property platforms', 'Map search and verified property records on two live Next.js platforms, with the GISPLUS team.'],
  ['National Spatial Data Infrastructure', 'Research on governance, standards and data sharing for the Survey of Pakistan.'],
]

export const career = [
  ['2025 – now', 'GIS Expert, GISPLUS', 'Lead a team of seven on national forest and land projects.'],
  ['2021 – now', 'Freelance GIS Expert, Upwork', 'GIS administration, field apps and routing, including for Mottainai Recycling.'],
  ['2023', 'GIS Research Intern, IGIS NUST', 'Web GIS and computer vision for a disease-monitoring project.'],
  ['2021 – 2025', 'Bachelor of Geoinformatics Engineering, NUST', 'National University of Sciences and Technology.'],
]

export const tools = [
  ['GIS', 'ArcGIS Pro, ArcGIS Enterprise, QGIS, GRASS GIS, Google Earth Engine'],
  ['GeoAI', 'PyTorch, TensorFlow, scikit-learn, XGBoost, OpenCV'],
  ['Data', 'Python, R, SQL, GDAL, GeoPandas, PostGIS, GeoServer'],
  ['Web and mobile', 'TypeScript, Next.js, Mapbox GL, Leaflet, OpenLayers, FastAPI, Django, Kotlin'],
  ['Deployment', 'Docker, AWS, Git'],
]
