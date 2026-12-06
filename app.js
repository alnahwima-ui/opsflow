const demoRiders = [
  {id:1,name:"Samir Hassan",email:"samir@example.com",status:"Active",orders:128,completed:119},
  {id:2,name:"Noura Ali",email:"noura@example.com",status:"Active",orders:96,completed:91},
  {id:3,name:"Omar Khaled",email:"omar@example.com",status:"On leave",orders:74,completed:62},
  {id:4,name:"Lina Ahmed",email:"lina@example.com",status:"Active",orders:112,completed:105},
  {id:5,name:"Yousef Adel",email:"yousef@example.com",status:"Inactive",orders:53,completed:41}
];
const $ = s => document.querySelector(s);
let riders = JSON.parse(localStorage.getItem("opsflow-riders") || "null") || demoRiders;
let activities = JSON.parse(localStorage.getItem("opsflow-activity") || "null") || [
  {icon:"＋",title:"Demo workspace created",time:"Sample activity"},
  {icon:"✓",title:"Performance records loaded",time:"Sample activity"}
];
let editingId = null;
function persist(){localStorage.setItem("opsflow-riders",JSON.stringify(riders));localStorage.setItem("opsflow-activity",JSON.stringify(activities));}
function log(title){activities.unshift({icon:"↗",title,time:new Date().toLocaleString()});activities=activities.slice(0,8);persist();renderActivity();}
function render(){
  const active=riders.filter(r=>r.status==="Active").length;
  const orders=riders.reduce((n,r)=>n+r.orders,0),done=riders.reduce((n,r)=>n+r.completed,0);
  $("#activeCount").textContent=active;$("#totalCount").textContent=riders.length;$("#ordersCount").textContent=done;
  $("#completionRate").textContent=orders?Math.round(done/orders*100)+"%":"0%";
  const q=$("#search").value.toLowerCase(),f=$("#filter").value;
  const filtered=riders.filter(r=>(r.name+" "+r.email).toLowerCase().includes(q)&&(f==="all"||r.status===f));
  $("#riderRows").innerHTML=filtered.map(r=>{const pct=r.orders?Math.round(r.completed/r.orders*100):0;const cls=r.status==="On leave"?"leave":r.status==="Inactive"?"inactive":"";
    return `<tr><td><div class="person"><span class="person-avatar">${escapeHtml(r.name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase())}</span><span>${escapeHtml(r.name)}<small style="display:block;color:#9aa39c;font-weight:400;margin-top:3px">${escapeHtml(r.email||"No email")}</small></span></div></td><td><span class="status ${cls}">${escapeHtml(r.status)}</span></td><td>${r.orders}</td><td><span class="progress"><i style="width:${pct}%"></i></span>${pct}%</td><td><button class="row-actions" data-edit="${r.id}" aria-label="Edit ${escapeHtml(r.name)}">•••</button></td></tr>`}).join("");
  $("#empty").hidden=filtered.length!==0;$("#rowCount").textContent=`Showing ${filtered.length} of ${riders.length} riders`;
  document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>editRider(Number(b.dataset.edit))));
  renderActivity();
}
function renderActivity(){$("#activityList").innerHTML=activities.map(a=>`<div class="event"><span class="event-icon">${escapeHtml(a.icon)}</span><div>${escapeHtml(a.title)}<small>${escapeHtml(a.time)}</small></div></div>`).join("");}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
const dialog=$("#riderDialog"),form=$("#riderForm");
function openDialog(r){editingId=r?.id??null;$("#dialogTitle").textContent=r?"Edit rider":"Add a rider";form.elements.name.value=r?.name||"";form.elements.email.value=r?.email||"";form.elements.status.value=r?.status||"Active";form.elements.orders.value=r?.orders??0;dialog.showModal();}
function editRider(id){const r=riders.find(x=>x.id===id);if(!r)return;openDialog(r);}
$("#addButton").onclick=()=>openDialog();$("#addTop").onclick=()=>openDialog();
form.addEventListener("submit",e=>{e.preventDefault();const data={name:form.elements.name.value.trim(),email:form.elements.email.value.trim(),status:form.elements.status.value,orders:Number(form.elements.orders.value)||0};if(!data.name)return;
 if(editingId){const r=riders.find(x=>x.id===editingId);Object.assign(r,data,{completed:Math.min(r.completed,data.orders)});log(`Updated rider: ${data.name}`);}
 else{riders.push({id:Date.now(),...data,completed:0});log(`Added rider: ${data.name}`);}
 persist();render();dialog.close();});
$("#search").addEventListener("input",render);$("#filter").addEventListener("change",render);
$("#export").onclick=()=>{const rows=[["Name","Email","Status","Orders","Completed"],...riders.map(r=>[r.name,r.email,r.status,r.orders,r.completed])];const csv=rows.map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const a=document.createElement("a");a.href=url;a.download="opsflow-riders.csv";a.click();URL.revokeObjectURL(url);log("Exported rider directory to CSV");};
render();
