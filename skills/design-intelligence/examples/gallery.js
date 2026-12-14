'use strict';
const $=id=>document.getElementById(id);
const theme=$('theme');
theme.addEventListener('click',()=>{const dark=theme.getAttribute('aria-pressed')!=='true';document.documentElement.dataset.theme=dark?'dark':'light';theme.setAttribute('aria-pressed',String(dark));theme.textContent=dark?'Светлая тема':'Тёмная тема';});
const rows=[...$('rows').rows];
function filter(){const query=$('query').value.trim().toLocaleLowerCase('ru');let count=0;rows.forEach(row=>{row.hidden=!row.cells[0].textContent.toLocaleLowerCase('ru').includes(query);if(!row.hidden)count++;});$('count').textContent='Найдено: '+count;$('empty').hidden=count!==0;}
$('query').addEventListener('input',filter);$('reset').addEventListener('click',()=>{$('query').value='';filter();$('query').focus();});
$('request').addEventListener('submit',e=>{e.preventDefault();const supplier=$('supplier'),amount=$('amount');const badSupplier=!supplier.value.trim(),badAmount=!amount.validity.valid||!amount.value;for(const [el,bad,id] of [[supplier,badSupplier,'supplier-error'],[amount,badAmount,'amount-error']]){el.setAttribute('aria-invalid',String(bad));$(id).hidden=!bad;}
$('error').hidden=!(badSupplier||badAmount);if(badSupplier||badAmount){$('error').textContent='Проверьте отмеченные поля.';(badSupplier?supplier:amount).focus();return;}
$('out-supplier').textContent=supplier.value.trim();$('out-amount').textContent=new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:0}).format(Number(amount.value));$('request').hidden=true;$('review').hidden=false;$('success').textContent='';$('review-title').focus();});
$('edit').addEventListener('click',()=>{$('review').hidden=true;$('request').hidden=false;$('supplier').focus();});
$('confirm').addEventListener('click',()=>{$('review').hidden=true;$('request').reset();$('request').hidden=false;$('success').textContent='Учебная заявка подтверждена. Данные не отправлялись.';$('supplier').focus();});
