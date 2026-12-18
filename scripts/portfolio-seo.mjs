import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const origin='https://averymoon.co';
const rows=[
['/','Avery Moon | Systems, Research & Environmental Science','A collection of my work in operations, systems improvement, knowledge management and environmental research, alongside independent projects and writing.'],
['/about/','About Avery Moon | Operations & Research','My background in operations leadership and systems development, and my interests in climate adaptation, conservation, geospatial research and AI.'],
['/contact/','Contact Avery Moon','Get in touch with Avery Moon about research, operations, knowledge management, technology or potential collaborations.'],
['/built-systems/','Operations Systems & Knowledge Management | Avery Moon',"Systems and learning resources I've developed for workforce planning, inventory management, production scheduling and employee development."],
['/research-writing/','Research & Writing | Avery Moon','Research and independent projects on environmental science, wildfire smoke, seasonal ecology, human geography, political economy and literature.'],
...[
['workforce-capability-planning','Workforce Capability Planning','A workforce planning system that tracks employee qualifications, identifies staffing coverage gaps and informs cross-training across nine departments.'],
['material-procurement-planning','Material Procurement & Planning','A material requirements planning system that forecasts demand and schedules purchases up to 18 months in advance, with weekly inventory reviews.'],
['production-planning-scheduling','Production Planning & Scheduling','A manufacturing scheduling system that accounts for production requirements, routing constraints and material returning from external processing.'],
['training-certification-system','Employee Training & Certification System','A structured employee training program with individual training plans, competency standards, onboarding requirements and certification assessments.'],
['equipment-reliability-downtime','Equipment Reliability & Downtime Analysis','An equipment downtime reporting system that uses standardized failure classifications and Pareto analysis to identify maintenance priorities.'],
['production-supplies-replenishment','Production Supplies & Inventory Replenishment','An inventory management system that combines physical counts, purchasing records, demand forecasts and reorder criteria for production supplies.'],
['operational-quality-bootcamps','Operational Quality Bootcamps','Four training programs I developed and facilitated for approximately 75 operations managers, covering defect analysis, inventory accuracy and quality reporting.'],
['multilingual-visual-guides','Multilingual Visual Reference Guides','Workstation reference guides in English, Spanish, French and Haitian Creole that help employees identify and report inventory exceptions.']
].map(([s,t,d])=>['/built-systems/'+s+'/',t+' | Avery Moon',d,'CreativeWork']),
['/selected-projects/latino-family-center/','Learning Resources for the Latino Family Center | Avery Moon',"A 2019 service-learning project developing children's art and STEM curricula and collecting educational supplies for the YWCA Latino Family Center in High Point.",'CreativeWork'],
...[
['mount-rainier-wildflowers','Mount Rainier Wildflowers & Snowmelt','An analysis of Mount Rainier wildflower phenology using MeadoWatch observations from 2013–2019 to examine relationships between snowmelt and flowering dates.'],
['beyond-the-burn','Beyond the Burn: Wildfire Smoke & Solar Energy','An investigation of Canadian wildfire smoke in July 2026 using satellite imagery, surface radiation measurements, solar generation and air quality records.'],
['mapping-educational-access','Mapping Educational Access & Student Mobility','A 2018 GIS research project examining school bus routes, attendance boundaries and student reassignment policies in Guilford County, North Carolina.'],
['environmental-justice-nc-hog-farms','Environmental Justice & NC Hog Farming','Research on industrial hog farming in eastern North Carolina, examining waste management, environmental exposure, public health and regulatory alternatives.'],
['women-climate-change-egypt','Women and Climate Change in Egypt',"A 2017 position paper examining women's vulnerability to climate change in Egypt through water security, agricultural livelihoods and access to resources."],
['class-belonging-american-dream','Bread Givers: Class, Belonging & the American Dream','A close reading of Anzia Yezierska’s Bread Givers, examining class, language, education and belonging in relation to the American Dream.']
].map(([s,t,d])=>['/research-writing/'+s+'/',t+' | Avery Moon',d,'Article']),
['/research-writing/archived-publications/','Published Research & Academic Articles | Avery Moon','Selected articles published in High Point University’s Innovation journal from 2020–2021, covering political economy, national identity and popular culture.','CollectionPage'],
...[
['dominican-republic-haiti','A Comparative Economic Analysis of the Dominican Republic and Haiti','A comparative study of economic development in the Dominican Republic and Haiti, examining economic history, inequality, corruption and major industries.',2020,8,55,66,'41134183',['Avery Moon','Jennifer Urena']],
['american-canadian-national-identity','The Differences Between American and Canadian National Identity','A comparative study using Pew Research Center data and logistic regression to examine perceptions of national identity in the United States and Canada.',2020,8,40,54,'41134182',['Avery Moon']],
['hip-hop-american-dream',"Let's Hip-Hop Our Way to the American Dream",'A literature review examining the history of hip-hop and its relationship to American ideals of prosperity, socioeconomic inequality and social mobility.',2021,9,33,41,'41134191',['Avery Moon']],
['lyricism-values-socioeconomic-status','Parallelism Between Lyricism, American Values, and Socioeconomic Status','A study using linguistic analysis software (LIWC) to examine changes in artists’ lyrical themes before and after achieving commercial success.',2021,9,42,57,'41134192',['Avery Moon']]
].map(([s,t,d,year,volume,start,end,id,authors])=>['/research-writing/'+s+'/',t+' | Avery Moon',d,'ScholarlyArticle',{t,year,volume,start,end,id,authors}])
];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const meta=(key,value,attr='name')=>'<meta '+attr+'="'+esc(key)+'" content="'+esc(value)+'">';
const person={'@type':'Person','@id':origin+'/#person',name:'Avery Moon',url:origin+'/about/'};
export default function portfolioSEO(){return {name:'portfolio-seo',hooks:{'astro:build:done':async({dir,logger})=>{
const root=fileURLToPath(dir);
const manifest=JSON.parse(await readFile(new URL('../migration-manifest.json',import.meta.url),'utf8'));
for(const [route,title,description,type,publication] of rows){
const file=join(root,route.slice(1),'index.html');
const html=await readFile(file,'utf8');
const url=origin+route;
const image=manifest.find(x=>x.route===route)?.social;
if(!image)throw Error('Missing social manifest: '+route);
const graph=[person,{'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Avery Moon',publisher:{'@id':person['@id']}}];
const entity={'@type':type|| (route==='/about/'?'AboutPage':route==='/contact/'?'ContactPage':'WebPage'),'@id':url+'#page',url,name:publication?.t||title.replace(/ \| Avery Moon$/,''),description,isPartOf:{'@id':origin+'/#website'}};
if(type==='Article'||type==='CreativeWork'||publication)entity.author={'@id':person['@id']};
if(route==='/about/'||route==='/')entity.about={'@id':person['@id']};
let citations='';
if(publication){
const p=publication,journal='Innovation: Journal of Creative and Scholarly Works';
Object.assign(entity,{headline:p.t,author:p.authors.map(name=>name==='Avery Moon'?{'@id':person['@id']}:{'@type':'Person',name}),datePublished:String(p.year),pageStart:p.start,pageEnd:p.end,sameAs:'https://www.jstor.org/stable/community.'+p.id,isPartOf:{'@type':'PublicationVolume',volumeNumber:p.volume,isPartOf:{'@type':'Periodical',name:journal,publisher:{'@type':'Organization',name:'High Point University'}}}});
citations=[meta('citation_title',p.t),...p.authors.map(a=>meta('citation_author',a)),meta('citation_publication_date',p.year),meta('citation_journal_title',journal),meta('citation_volume',p.volume),meta('citation_firstpage',p.start),meta('citation_lastpage',p.end),meta('citation_public_url',url)].join('\n');
}
graph.push(entity);
const tags=['<title>'+esc(title)+'</title>',meta('description',description),'<link rel="canonical" href="'+url+'">',...Object.entries({title,description,url,image,type:type==='Article'||publication?'article':'website',site_name:'Avery Moon'}).map(([k,v])=>meta('og:'+k,v,'property')),...Object.entries({card:'summary_large_image',title,description,image}).map(([k,v])=>meta('twitter:'+k,v)),citations,'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>'].join('\n');
let count=0;
const updated=html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i,head=>{count++;return head.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi,'').replace(/<meta\b[^>]*>/gi,tag=>/\b(?:name|property)\s*=\s*["'](?:description|og:[^"']+|twitter:[^"']+|citation_[^"']+)["']/i.test(tag)?'':tag).replace(/<link\b[^>]*>/gi,tag=>/\brel\s*=\s*["']canonical["']/i.test(tag)?'':tag).replace(/<\/head>/i,tags+'\n</head>');});
if(count!==1)throw Error('Missing head: '+route);
await writeFile(file,updated.replace(/<\/head>/i, '<link rel="stylesheet" href="/responsive-refinements.css">\n<script defer src="/responsive-refinements.js"></script>\n</head>'));
}
logger.info('Applied metadata to '+rows.length+' portfolio routes');
}}};}
