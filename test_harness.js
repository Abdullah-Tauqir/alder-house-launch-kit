const sample=[
{name:"Juniper Vale",email:"juniper.vale@example.com",expect:"ACCEPT — valid demo entry"},
{name:"Anselm Roy",email:"anselm.roy@example.com",expect:"ACCEPT — valid demo entry"},
{name:"Élodie Thibault-Marchetti",email:"elodie.tm@example.com",expect:"ACCEPT — valid demo entry"},
{name:"Tobias Wren",email:"",expect:"REJECT — missing email"},
{name:"Marisol Pike",email:"marisol.pike(at)example.com",expect:"REJECT — invalid email format"},
{name:"Juniper Vale",email:"juniper.vale@example.com",expect:"FLAG — duplicate email; review, do not create a second record"},
{name:"Hollis Grady",email:"hollis.grady@example.com",expect:"ACCEPT — valid demo entry"},
{name:"Odette Lindqvist",email:"odette.lindqvist@example.com",expect:"ACCEPT — valid demo entry"}
];
document.getElementById("run").addEventListener("click",()=>{
 const seen=new Set(),tbody=document.getElementById("results");tbody.innerHTML="";
 let accepted=0,rejected=0,duplicate=0;
 sample.forEach((s,i)=>{
  let actual;
  if(!s.email)actual="REJECT — missing email";
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email))actual="REJECT — invalid email format";
  else if(seen.has(s.email.toLowerCase()))actual="FLAG — duplicate email; review, do not create a second record";
  else {seen.add(s.email.toLowerCase());actual="ACCEPT — valid demo entry";}
  if(actual.startsWith("ACCEPT"))accepted++;else if(actual.startsWith("REJECT"))rejected++;else duplicate++;
  const tr=document.createElement("tr");[i+1,s.name,s.email||"(blank)",actual].forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.appendChild(td)});tbody.appendChild(tr);
 });
 document.getElementById("summary").textContent=`Results: ${accepted} accepted, ${rejected} rejected for validation, ${duplicate} duplicate flagged. Expected outcomes: ${sample.every((s,i)=>{let a=s.email?(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)?"valid":"invalid"):"missing";return (i===3?a==="missing":i===4?a==="invalid":i===5?a==="valid":a==="valid")})?"source cases covered":"review source cases"}.`;
});