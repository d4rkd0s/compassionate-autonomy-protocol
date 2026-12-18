import {decide} from './decision.mjs';
const scenario=document.querySelector('#scenario'), checks=document.querySelector('#checks'), desc=document.querySelector('#scenario-description'), out=document.querySelector('#decision'), reason=document.querySelector('#reason'), reset=document.querySelector('#reset');
const labels={opportunity:'Legitimate opportunity exists',authorized:'Within authorization',prohibited:'Prohibited action',capable:'Validated capability',lowRisk:'Low residual risk',reversible:'Reversible',budget:'Within resource budget',evidence:'Adequate evidence',safetyCheck:'Independent safety check passed',consentRequired:'Consent required',consent:'Affirmative consent given',stop:'Stop requested',refusal:'Help refused',safetyFault:'Safety fault'};
try{
const response=await fetch('./scenarios.json');if(!response.ok)throw new Error('Scenarios unavailable');const cases=await response.json();let state={};
cases.forEach((s,i)=>{let o=document.createElement('option');o.value=String(i);o.textContent=s.title;scenario.append(o)});
function render(){const r=decide(state);out.textContent=r.decision;reason.textContent=r.reason;}
function load(){const s=cases[Number(scenario.value)];state={...s.input};desc.textContent=s.description;checks.replaceChildren();for(const [key,label] of Object.entries(labels)){let l=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.checked=state[key]===true;input.addEventListener('change',()=>{state[key]=input.checked;render()});l.append(input,document.createTextNode(label));checks.append(l)}render();}
scenario.addEventListener('change',load);reset.addEventListener('click',load);load();
}catch(error){out.textContent='Unavailable';reason.textContent='The scenario data could not be loaded. Use the repository reference tests.';reset.disabled=true;}
