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

export type Project = { id: 'forest' | 'unccd' | 'nfms' | 'mottainai' | 'move' | 'geollm'; title: string; role: string; client: string; what: string; part?: string; link?: [string, string] }
export const projects: Project[] = [
  {
    id: 'forest',
    title: 'Jurisdictional Forest Reference Emission Level (JFREL)',
    what: 'A study of how much carbon is emitted when forest is cleared or degraded. I worked on it from field work to final maps.',
    role: 'GIS Expert and one of five lead authors of the report submitted to the UN',
    client: 'GISPLUS for the Ministry of Climate Change, funded by UNOPS',
    part: 'All activity data, the remote sensing workflow, field work and the report',
  },
  {
    id: 'unccd',
    title: 'UNCCD 2026 National Reporting',
    what: 'I lead the geospatial work behind Pakistan’s report on land degradation and drought. We replaced the 250–300 m global defaults with 30 m data and trained provincial teams to review the maps.',
    role: 'GIS Expert and Geospatial Team Lead',
    client: 'GISPLUS, supporting IUCN Pakistan',
  },
  {
    id: 'nfms',
    title: 'National Forest Monitoring System',
    what: 'I built the workflow that turns large forest rasters into fast web maps for Pakistan’s national forest platform.',
    role: 'Geospatial data engineering and web GIS',
    client: 'GISPLUS',
    link: ['Visit nfmspak.org', 'https://www.nfmspak.org/'],
  },
  {
    id: 'mottainai',
    title: 'Field Apps and Routing for Mottainai',
    what: 'I ran the company’s ArcGIS Online and built three Android apps for its customers, drivers and field managers.',
    role: 'GIS expert and Android developer, freelance',
    client: 'Mottainai Recycling, Nigeria, through Upwork',
    link: ['Visit mottainai.africa', 'https://mottainai.africa/'],
  },
  {
    id: 'move',
    title: 'Move SMART: Climate‑Aware Routing',
    what: 'A routing system that weighs heat and shade as well as distance.',
    role: 'Co-developer in a team of four',
    client: 'NUST final-year project, selected for COP29',
  },
  {
    id: 'geollm',
    title: 'GeoLLM: GIS in Plain English',
    what: 'Ask for a map in plain English. A language model writes the GIS code, runs it and returns the result.',
    role: 'Co-developer in a team of four',
    client: 'NUST course project',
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
