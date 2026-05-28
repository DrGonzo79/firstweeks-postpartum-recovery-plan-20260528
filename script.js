const rows = [
  ['M. Rivera','5','feeding pain + low sleep','medium','needs review'],
  ['A. Chen','8','mood score drop','high','assigned'],
  ['T. Brooks','3','missed 2 check-ins','medium','outreach'],
  ['K. Patel','12','normal recovery note','low','auto-closed']
];
const tbody=document.getElementById('queue');
rows.forEach(([name,day,flag,severity,status])=>{
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${name}</td><td>${day}</td><td>${flag}</td><td><span class="pill ${severity==='high'?'high':severity==='medium'?'med':'low'}">${severity}</span></td><td>${status}</td>`;
  tbody.appendChild(tr);
});
