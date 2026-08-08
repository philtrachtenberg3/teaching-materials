/* ================================================================
   App logic — no need to edit this file to add materials.
   To add or change materials, open data/materials.js instead.
   ================================================================ */

const LEVEL_ORDER = ["1st ESO","2nd ESO","3rd ESO","4th ESO","1st Bachillerato","2nd Bachillerato"];

const FILTERS = [
  {key:"levels", group:"level", label:"Level"},
  {key:"topics", group:"topic", label:"Language focus"},
  {key:"type",   group:"type",  label:"Activity type"},
  {key:"skills", group:"skill", label:"Skill"}
];

const FORMAT_ICONS = {
  pdf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
  slides:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="13" rx="1.5"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',
  website:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
};
const FORMAT_LABEL = {pdf:"PDF",doc:"DOC",slides:"SLIDES",website:"WEBSITE"};

const state = {
  search:"",
  sort:"default",
  filters:{level:new Set(),topic:new Set(),type:new Set(),skill:new Set()}
};

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const asArray = v => Array.isArray(v) ? v : [v];

/* ---- collect unique values for a filter ---- */
function valuesFor(key){
  const set = new Set();
  materials.forEach(m => asArray(m[key]).forEach(v => set.add(v)));
  let arr = [...set];
  if(key === "levels"){
    arr.sort((a,b)=>{
      const ia=LEVEL_ORDER.indexOf(a), ib=LEVEL_ORDER.indexOf(b);
      return (ia<0?99:ia)-(ib<0?99:ib);
    });
  } else {
    arr.sort((a,b)=>a.localeCompare(b));
  }
  return arr;
}
function countFor(key,val){
  return materials.filter(m => asArray(m[key]).includes(val)).length;
}

/* ---- build the sidebar filter chips ---- */
function buildFilters(){
  const host = $("filterGroups");
  host.innerHTML = FILTERS.map(f=>{
    const chips = valuesFor(f.key).map(v=>
      `<button class="chip" data-group="${f.group}" data-value="${esc(v)}">
         ${esc(v)}<span class="n">${countFor(f.key,v)}</span>
       </button>`).join("");
    return `<div class="filter-group"><h3>${f.label}</h3><div class="chips">${chips}</div></div>`;
  }).join("");
  host.querySelectorAll(".chip").forEach(c=>{
    c.addEventListener("click",()=>toggleFilter(c.dataset.group,c.dataset.value));
  });
}

function toggleFilter(group,value){
  const set = state.filters[group];
  set.has(value) ? set.delete(value) : set.add(value);
  render();
}

function activeFilterCount(){
  return Object.values(state.filters).reduce((n,s)=>n+s.size,0);
}

/* ---- decide if a material passes current filters + search ---- */
function matches(m){
  for(const f of FILTERS){
    const sel = state.filters[f.group];
    if(sel.size){
      const vals = asArray(m[f.key]);
      if(![...sel].some(v=>vals.includes(v))) return false;
    }
  }
  if(state.search){
    const hay = [m.title,m.description,m.type,
      ...asArray(m.levels),...asArray(m.topics),
      ...asArray(m.skills),...asArray(m.tags),
      ...asArray(m.attachments).map(a=>a.label)
    ].join(" ").toLowerCase();
    if(!hay.includes(state.search)) return false;
  }
  return true;
}

/* ---- card markup ---- */
function cardHTML(m,i){
  const topics = asArray(m.topics).map(t=>
    `<button data-group="topic" data-value="${esc(t)}">${esc(t)}</button>`
  ).join(' &middot; ');
  const levels = asArray(m.levels).map(l=>
    `<button class="badge level" data-group="level" data-value="${esc(l)}">${esc(l)}</button>`).join("");
  const skills = asArray(m.skills).map(s=>
    `<button class="badge skill" data-group="skill" data-value="${esc(s)}">${esc(s)}</button>`).join("");
  const typeBadge =
    `<button class="badge type" data-group="type" data-value="${esc(m.type)}">${esc(m.type)}</button>`;
  const tags = asArray(m.tags).map(t=>
    `<button data-tag="${esc(t)}">#${esc(t)}</button>`).join("");

  const attachments = asArray(m.attachments);
  const formatTags = attachments.map(a=>
    `<span class="format-tag">${FORMAT_ICONS[a.format]||""}${FORMAT_LABEL[a.format]||""}</span>`
  ).join("");
  const links = attachments.map(a=>{
    const linked = a.url && a.url !== "#";
    const label = esc(a.label || FORMAT_LABEL[a.format] || "material");
    return linked
      ? `<a class="card-link" href="${esc(a.url)}" target="_blank" rel="noopener">
           Open ${label}
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"
                stroke-linecap="round"><path d="M7 17 17 7M9 7h8v8"/></svg>
         </a>`
      : `<span class="card-link disabled">${label} coming soon</span>`;
  }).join("");

  return `<article class="card" style="animation-delay:${Math.min(i,12)*40}ms">
    <div class="format-tags">${formatTags}</div>
    <div class="card-eyebrow">${topics}</div>
    <h3>${esc(m.title)}</h3>
    <p class="card-desc">${esc(m.description)}</p>
    <div class="card-meta">${levels}${typeBadge}${skills}</div>
    <div class="card-tags">${tags}</div>
    <div class="card-links">${links}</div>
  </article>`;
}

/* ---- sorting ---- */
function sortList(list){
  const arr = [...list];
  if(state.sort === "az"){
    arr.sort((a,b)=>a.title.localeCompare(b.title));
  } else if(state.sort === "level"){
    const rank = m => Math.min(...asArray(m.levels).map(l=>{
      const i = LEVEL_ORDER.indexOf(l); return i<0?99:i;
    }));
    arr.sort((a,b)=>rank(a)-rank(b) || a.title.localeCompare(b.title));
  }
  return arr;
}

/* ---- main render ---- */
function render(){
  // chip active states
  document.querySelectorAll(".chip").forEach(c=>{
    c.classList.toggle("active",state.filters[c.dataset.group].has(c.dataset.value));
  });

  const visible = sortList(materials.filter(matches));
  const total = materials.length;

  // results count
  $("resultsCount").innerHTML = visible.length === total
    ? `<strong>${total}</strong> materials`
    : `<strong>${visible.length}</strong> of ${total} materials`;

  // active filter pills
  const pills = [];
  Object.entries(state.filters).forEach(([group,set])=>{
    set.forEach(v=>pills.push(
      `<button class="active-pill" data-group="${group}" data-value="${esc(v)}">
         ${esc(v)}<span class="x">&times;</span></button>`));
  });
  if(state.search){
    pills.push(`<button class="active-pill" data-clear-search="1">
      "${esc(state.search)}"<span class="x">&times;</span></button>`);
  }
  $("activePills").innerHTML = pills.join("");

  // grid
  if(visible.length){
    $("grid").innerHTML = visible.map((m,i)=>cardHTML(m,i)).join("");
  } else {
    $("grid").innerHTML = `<div class="empty">
      <div class="mark">&hellip;</div>
      <h3>Nothing matches yet</h3>
      <p>Try fewer filters or a different keyword.</p>
      <button id="resetEmpty">Clear everything</button>
    </div>`;
    const r = $("resetEmpty");
    if(r) r.addEventListener("click",resetAll);
  }

  // clear button + mobile filter count
  const n = activeFilterCount();
  $("clearBtn").disabled = n===0 && !state.search;
  const fc = $("filterCount");
  if(n>0){ fc.hidden=false; fc.textContent=n; } else { fc.hidden=true; }

  wireCardActions();
}

/* ---- make badges / tags / topics inside cards interactive ---- */
function wireCardActions(){
  document.querySelectorAll("[data-group][data-value]").forEach(el=>{
    if(el.classList.contains("chip")) return;
    el.onclick = ()=>{
      if(el.classList.contains("active-pill")){
        state.filters[el.dataset.group].delete(el.dataset.value);
      } else {
        state.filters[el.dataset.group].add(el.dataset.value);
        window.scrollTo({top:0,behavior:"smooth"});
      }
      render();
    };
  });
  document.querySelectorAll("[data-tag]").forEach(el=>{
    el.onclick = ()=>{
      state.search = el.dataset.tag.toLowerCase();
      $("search").value = el.dataset.tag;
      window.scrollTo({top:0,behavior:"smooth"});
      render();
    };
  });
  document.querySelectorAll("[data-clear-search]").forEach(el=>{
    el.onclick = ()=>{ state.search=""; $("search").value=""; render(); };
  });
}

function resetAll(){
  state.search="";
  state.filters={level:new Set(),topic:new Set(),type:new Set(),skill:new Set()};
  $("search").value="";
  render();
}

/* ---- init ---- */
function init(){
  $("year").textContent = new Date().getFullYear();
  $("stat-count").textContent = materials.length;
  buildFilters();
  render();

  $("search").addEventListener("input",e=>{
    state.search = e.target.value.trim().toLowerCase();
    render();
  });
  $("sort").addEventListener("change",e=>{ state.sort=e.target.value; render(); });
  $("clearBtn").addEventListener("click",resetAll);
  $("filterToggle").addEventListener("click",()=>{
    const sb = $("sidebar");
    const open = sb.classList.toggle("open");
    $("filterToggle").setAttribute("aria-expanded",open);
  });
}
init();
