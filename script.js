const students = [
  {id:1,name:"Aarav Mehta",email:"aarav.mehta@example.com",course:"Computer Science",year:"Year 3",active:true},
  {id:2,name:"Aditi Sharma",email:"aditi.sharma@example.com",course:"Business",year:"Year 2",active:true},
  {id:3,name:"Rohan Patil",email:"rohan.patil@example.com",course:"Engineering",year:"Year 4",active:true},
  {id:4,name:"Neha Joshi",email:"neha.joshi@example.com",course:"Design",year:"Year 1",active:false},
  {id:5,name:"Ishaan Kulkarni",email:"ishaan.k@example.com",course:"Computer Science",year:"Year 2",active:true},
  {id:6,name:"Sara Khan",email:"sara.khan@example.com",course:"Business",year:"Year 3",active:true}
];
const rows=document.getElementById("studentRows"), search=document.getElementById("searchInput");
const initials=name=>name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
function render(){
 const q=search.value.toLowerCase();
 const filtered=students.filter(s=>(s.name+" "+s.email+" "+s.course).toLowerCase().includes(q));
 rows.innerHTML=filtered.map(s=>`<tr><td><div class="student-cell"><span class="student-avatar">${initials(s.name)}</span><span>${s.name}<small class="student-email">${s.email}</small></span></div></td><td>${s.course}</td><td>${s.year}</td><td><span class="status ${s.active?"":"inactive"}">${s.active?"Active":"Inactive"}</span></td><td><button class="delete-btn" data-id="${s.id}" aria-label="Delete ${s.name}">Delete</button></td></tr>`).join("") || '<tr><td colspan="5">No matching students found.</td></tr>';
 document.getElementById("totalCount").textContent=students.length;
 document.getElementById("activeCount").textContent=students.filter(s=>s.active).length;
 document.getElementById("resultCount").textContent=`${filtered.length} student${filtered.length===1?"":"s"}`;
}
search.addEventListener("input",render);
rows.addEventListener("click",e=>{const id=Number(e.target.dataset.id);if(id&&confirm("Delete this student record?")){const i=students.findIndex(s=>s.id===id);if(i>-1)students.splice(i,1);render();}});
const dialog=document.getElementById("studentDialog");
document.getElementById("addBtn").addEventListener("click",()=>dialog.showModal());
document.getElementById("closeBtn").addEventListener("click",()=>dialog.close());
document.getElementById("cancelBtn").addEventListener("click",()=>dialog.close());
document.getElementById("studentForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);students.push({id:Date.now(),name:f.get("name"),email:f.get("email"),course:f.get("course"),year:f.get("year"),active:true});e.target.reset();dialog.close();render();});
document.getElementById("today").textContent=new Intl.DateTimeFormat("en-IN",{dateStyle:"medium"}).format(new Date());
render();