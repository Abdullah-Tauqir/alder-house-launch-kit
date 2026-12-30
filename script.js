// Alder House Launch Kit — local demo only; no network submission or server storage.
const plans = [
["Studio A","Studio","Not listed",478],["Studio Aa","Studio","Not listed",493],["Studio B","Studio","Not listed",491],["Studio C","Studio","Not listed",487],["Studio E","Studio","Not listed",453],["Studio F","Studio","Not listed",517],
["1-A","One bedroom","1",803],["1-Ax","One bedroom","1",793],["1-B","One bedroom","1",784],["1-C","One bedroom","1",786],["1-D","One bedroom","1",792],["1-E","One bedroom","1",723],["1-F","One bedroom","1",734],["1-G","One bedroom","1",683],["1-H","One bedroom","1",734],["1i-A","One bedroom","1",571],["1i-B","One bedroom","1",623],["1i-C","One bedroom","1",654],["1i-D","One bedroom","1",661],["1i-E","One bedroom","1",745],["1i-F","One bedroom","1",630],["1i-G","One bedroom","1",805],["1i-H","One bedroom","1",804],["1d-A","One bedroom","1",812],["1d-B","One bedroom","2",1033],["1d-C","One bedroom","2",764],["1di-A","One bedroom","2",987],["1di-B","One bedroom","2",994],["1di-C","One bedroom","1",949],
["2-A","Two bedroom","2",937],["2-B","Two bedroom","2",792],["2-C","Two bedroom","2",1024],["2-D","Two bedroom","2",959],["2-Dx","Two bedroom","2",943],["2-E","Two bedroom","2",931],["2-F","Two bedroom","2",1121],["2-G","Two bedroom","2",1121],["2-H","Two bedroom","2",950],["2-J","Two bedroom","2",1001],["2i-A","Two bedroom","2",897],["2i-B","Two bedroom","2",877],["2i-C","Two bedroom","2",850],["2i-D","Two bedroom","2",955],["2i-E","Two bedroom","2",769],["2i-F","Two bedroom","2",885]
];
const tbody=document.getElementById("plan-rows");
if(tbody){plans.forEach(p=>{const tr=document.createElement("tr");p.forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.appendChild(td)});tbody.appendChild(tr);});}
const form=document.getElementById("interest-form");
const result=document.getElementById("form-result");
const submittedEmails=new Set(); // current page session only
if(form){form.addEventListener("submit",e=>{
 e.preventDefault(); result.className=""; result.textContent="";
 const name=document.getElementById("full-name").value.trim();
 const email=document.getElementById("email").value.trim();
 const home=document.getElementById("home-type").value;
 const emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 if(!name||!email||!home){result.className="error";result.textContent="Please complete your name, email address and preferred home type.";return;}
 if(!emailOk){result.className="error";result.textContent="Please enter a valid email address, such as name@example.com.";return;}
 const normalized=email.toLowerCase();
 if(submittedEmails.has(normalized)){result.className="error";result.textContent="This email has already been submitted in this demo session. Please check the existing entry.";return;}
 submittedEmails.add(normalized);
 result.className="success";result.textContent=`Thank you, ${name}. Your demo interest has been recorded in this page session only. No email was sent.`;
 form.reset();
});}
