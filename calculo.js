const form=document.querySelector('form'), result=document.querySelector('output')
const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:3})
const ceil=n=>Math.ceil(n-1e-10)
const plural=(n,w)=>fmt(n)+' '+w+(n===1?'':'s')
function calculate([wrist,diameter,ease,count,pack,stock]){
 const each=ceil((wrist+ease)*10/diameter+Math.PI),total=each*count,buy=ceil(Math.max(0,total-stock)/pack)
 const inner=(each-Math.PI)*diameter/10
 return [each+' cuentas','Por pulsera · interior estimado de '+fmt(inner)+' cm',fmt(total)+' piezas para '+plural(count,'pulsera'),buy?'Compra '+plural(buy,'paquete')+' de '+pack:'Tienes suficientes piezas',plural(stock+buy*pack-total,'pieza')+' de reserva al terminar']
}
function refresh(){
 const fields=Array.from(form.querySelectorAll('input,select'))
 const invalid=fields.find(el=>!el.validity.valid)
 const rows=invalid?['Revisa la medida',invalid.labels[0].firstChild.textContent+' · '+invalid.validationMessage]:calculate(fields.map(el=>Number(el.value)))
 result.replaceChildren(...rows.map((text,i)=>{
 const el=document.createElement(i?'span':'strong')
 el.textContent=text
 return el
 }))
}
form.oninput=refresh
form.onreset=()=>setTimeout(refresh)
form.onsubmit=e=>{e.preventDefault();refresh();result.focus();result.scrollIntoView({block:'center'})}
document.querySelector('#print').onclick=()=>{if(form.reportValidity())window.print()}
refresh()
