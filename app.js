const icons = {
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  ads:'<path d="M3 17V9l13-5v16L3 15m13-6 4-2m-4 9 4 2M6 16l2 5h4l-2-4"/>',
  social:'<path d="M4 5h16v12H9l-5 4z"/><path d="M8 9h8M8 13h5"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2.5"/>',
  chart:'<path d="M4 20V4m0 16h17M8 15l4-5 4 2 5-7"/>'
};
const services = [
  {title:'Search Engine Optimization',icon:'search',short:'Improve how a website is found in organic search.',steps:['Review relevant search terms and page intent.','Check page titles, headings and content structure.','Outline improvements and monitor search visibility.']},
  {title:'Meta Ads',icon:'ads',short:'Plan targeted campaigns for Facebook and Instagram.',steps:['Define the campaign goal and audience.','Prepare creative and messaging variations.','Review campaign metrics and refine the next test.']},
  {title:'Google Ads',icon:'target',short:'Reach people actively searching for products or services.',steps:['Map relevant search intent to ad groups.','Draft focused ad copy and landing-page suggestions.','Plan conversion measurement and keyword review.']},
  {title:'Social Media Marketing',icon:'social',short:'Build a consistent, audience-focused social presence.',steps:['Review the brand voice and audience.','Create a content calendar with recurring themes.','Track engagement and adjust future content.']},
  {title:'Google Business Profile',icon:'pin',short:'Help local customers discover business information.',steps:['Review business details and relevant categories.','Plan useful updates and photo suggestions.','Develop a consistent approach to responding to reviews.']}
];
const ideas = [
  {title:'Local business discovery',icon:'pin',type:'Local SEO',short:'A sample plan for a neighborhood business seeking more local visibility.',steps:['Review the business profile and contact details.','Identify relevant local search terms.','Plan regular updates and review responses.']},
  {title:'Product launch campaign',icon:'ads',type:'Paid social',short:'A sample approach to introducing a new product on social platforms.',steps:['Define an audience and campaign objective.','Develop two creative directions for testing.','Choose engagement and conversion measures to review.']},
  {title:'Search campaign planning',icon:'chart',type:'Google Ads',short:'A sample search strategy for a service business looking for enquiries.',steps:['Group keywords by search intent.','Draft relevant ad messages and landing-page ideas.','Plan enquiry tracking and campaign review.']}
];
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>'}
const dialog = document.getElementById('detail');
function showDetail(item,label){
  document.getElementById('detail-label').textContent=label;
  document.getElementById('detail-title').textContent=item.title;
  document.getElementById('detail-description').textContent=item.short;
  const list=document.getElementById('detail-list');
  list.replaceChildren(...item.steps.map(step=>{const li=document.createElement('li');li.textContent=step;return li}));
  dialog.showModal();
}
function makeService(item,index){
  const card=document.createElement('article');
  card.className='service-card';
  card.innerHTML='<div class="card-top"><span class="service-icon">'+icon(item.icon)+'</span><span class="card-number">0'+(index+1)+'</span></div><h3>'+item.title+'</h3><p>'+item.short+'</p>';
  const button=document.createElement('button');
  button.className='text-button';button.textContent='View approach →';
  button.addEventListener('click',()=>showDetail(item,'Service approach'));
  card.append(button);return card;
}
function makeIdea(item,index){
  const card=document.createElement('article');card.className='work-card';
  card.innerHTML='<div class="work-visual v'+index+'"><span class="visual-icon">'+icon(item.icon)+'</span></div><div class="work-content"><span class="tag">Sample · '+item.type+'</span><h3>'+item.title+'</h3><p>'+item.short+'</p></div>';
  const button=document.createElement('button');button.className='text-button';button.textContent='Read strategy →';
  button.addEventListener('click',()=>showDetail(item,'Practice concept'));
  card.querySelector('.work-content').append(button);return card;
}
document.getElementById('service-grid').append(...services.map(makeService));
document.getElementById('work-grid').append(...ideas.map(makeIdea));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
const toggle=document.querySelector('.menu-toggle');
const nav=document.getElementById('navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}
toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));
});
const navLinks=[...nav.querySelectorAll('a')];
navLinks.forEach(link=>link.addEventListener('click',()=>{closeMenu();setActive(link.getAttribute('href').slice(1))}));
function setActive(id){
  navLinks.forEach(link=>{
    const active=link.getAttribute('href')==='#'+id;
    link.classList.toggle('active',active);
    if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
  });
}
const sections=[...document.querySelectorAll('main section[id]')];
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id)});
  },{rootMargin:'-20% 0px -55% 0px',threshold:0});
  sections.forEach(section=>observer.observe(section));
}
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
document.getElementById('year').textContent=new Date().getFullYear();
