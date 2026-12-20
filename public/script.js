let current=0;
const steps=document.querySelectorAll('.step');
const brandSelect=document.getElementById('brandSelect');
const brands={
 Laptop:['H'+'P','De'+'ll','Len'+'ovo','PC Builder','Ac'+'er','As'+'us','Any Brand'],
 Printer:['H'+'P','Eps'+'on','Can'+'on','Broth'+'er','Any Brand'],
 Accessory:['Any Brand']
};
const details={
 Laptop:{labels:['RAM','Storage','Condition'],options:[['Not sure - advise me','8GB','16GB','32GB'],['Not sure - advise me','256GB SSD','512GB SSD','1TB SSD'],['New','Refurbished','Either is fine']]},
 Printer:{labels:['Colour or Black & White','Connection','Ink Type'],options:[['Colour','Black & White only','Both'],['Wi-Fi','USB Cable','Either'],['Ink Tank','Cartridge','Laser Toner','Not sure - advise me']]},
 Accessory:{labels:['Accessory Type','Compatibility','Condition'],options:[['Mouse / Keyboard','Charger','Bag','Monitor','Other'],['Laptop','Printer','PC','Not sure'],['New','Refurbished','Either is fine']]}
};
function fillSelect(id,items){const el=document.getElementById(id);el.innerHTML='';items.forEach(function(v){const o=document.createElement('option');o.value=v;o.textContent=v;el.appendChild(o);});}
function updateOptions(){
 const type=document.querySelector('input[name="productType"]:checked').value;
 brandSelect.innerHTML='';brands[type].forEach(function(b){const o=document.createElement('option');o.value=b;o.textContent=b;brandSelect.appendChild(o);});
 document.getElementById('label1').textContent=details[type].labels[0];
 document.getElementById('label2').textContent=details[type].labels[1];
 document.getElementById('label3').textContent=details[type].labels[2];
 fillSelect('detail1',details[type].options[0]);
 fillSelect('detail2',details[type].options[1]);
 fillSelect('detail3',details[type].options[2]);
}
document.querySelectorAll('input[name="productType"]').forEach(function(r){r.addEventListener('change',updateOptions);});
updateOptions();
function show(){
 steps.forEach((s,i)=>s.classList.toggle('active',i===current));
 document.getElementById('progress').innerText=`Step ${current+1} of ${steps.length}`;
 document.getElementById('prevBtn').style.display=current===0?'none':'inline-block';
 document.getElementById('nextBtn').style.display=current===steps.length-1?'none':'inline-block';
 document.getElementById('submitBtn').style.display=current===steps.length-1?'inline-block':'none';
}
document.getElementById('nextBtn').onclick=()=>{current++;show();};
document.getElementById('prevBtn').onclick=()=>{current--;show();};
show();
document.getElementById('quoteForm').onsubmit=async(e)=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(e.target));
 document.getElementById('msg').innerText='Sending your request...';
 const r=await fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const result=await r.json();
 document.getElementById('msg').innerText=result.success?
 'Thank you. A confirmation email has been sent to you. Once your request has been carefully assessed, you will receive a personalised quote with images of the recommended options.':
 'Failed: '+result.error;
};