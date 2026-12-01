import {validRoom,roomSummary,roomPrice,roomPriceBasis,rewireTotalLabel,rewireCircuitSummary,rewireCircuits,roomWorkArea} from './rewire.js?v=20261201-work-area';
import {socketIds,isLightingItem} from './project-options.js?v=20261127-controls-v1';
import { data } from './data.js?v=20261127-controls-v1';
export const money = value => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 2 }).format(value);
export const example = () => ({ version: 1, cart: [], rooms: [], routes: [], location: 0, area: 'Living room', additionalDescription: '', rewireNotes: '', projectType: '', jobReference: '', houseNumber: '', postcode: '', materials: 'included', cableRate: 0, allowance: 0, extras: 0, testing: 0, vat: 0 });
const finite = (value, min, max) => Number.isFinite(value) && value >= min && value <= max;
export function validState(s) {
  return s?.version === 1 && (s.rooms===undefined||(Array.isArray(s.rooms)&&s.rooms.length<=40&&s.rooms.every(validRoom))) && ['additionalDescription','rewireNotes'].every(k=>s[k]===undefined||(typeof s[k]==='string'&&s[k].length<=1000)) && (s.projectType===undefined||['','rewire'].includes(s.projectType)) && ['jobReference','houseNumber','postcode'].every(k=>s[k]===undefined||(typeof s[k]==='string'&&s[k].length<=(k==='postcode'?12:100))) && Array.isArray(s.cart) && s.cart.length <= 50 && s.cart.every(i => validOptions(i) && Number.isInteger(i.qty) && finite(i.qty, 1, 100) && (i.type === 'board' ? data.boards.some(b => b.ways === i.ways && b.ways <= 21) : i.type === 'fitting' && data.fixed.some(f => f.id === i.id && (!f.customerOnly || i.supply === 'customer')) && ['supply','customer'].includes(i.supply) && ['new','replace'].includes(i.mode))) && Array.isArray(s.routes) && s.routes.length <= 30 && s.routes.every(r => data.routes.some(d => d.id === r.id) && finite(r.metres, 0, 10000) && Number.isInteger(r.cables) && finite(r.cables,1,100)) && Number.isInteger(s.location) && data.travel[s.location] && (data.areas.includes(s.area)||(!!s.rooms?.length&&s.area===roomWorkArea(s.rooms))) && ['included','extra'].includes(s.materials) && ['cableRate','allowance','extras','testing','vat'].every(k => finite(s[k],0,k==='vat'?100:100000));
}
function validOptions(i){return (i.groupName===undefined||(typeof i.groupName==='string'&&i.groupName.length<=80))&&(i.switchesRequired===undefined||typeof i.switchesRequired==='boolean')&&(!i.switchesRequired||(isLightingItem(i.id)&&Number.isInteger(i.switchLocations)&&finite(i.switchLocations,1,10)&&['Standard','Dimmer','Smart'].includes(i.switchType)));}
export function itemDetails(item) {
  if (item.type === 'board') {
    const board = data.boards.find(b => b.ways === item.ways);
    return { name: `${board.ways}-way RCBO fuseboard`, basis: 'Supply, installation, testing & certification included', rate: board.price, total: board.price * item.qty };
  }
  const fitting = data.fixed.find(f => f.id === item.id);
  const supply=fitting.customerOnly?'customer':item.supply;
  const group=item.groupName?` · Group: ${item.groupName}`:'';
  const switches=item.switchesRequired?` · ${item.switchLocations} switch location${item.switchLocations===1?'':'s'} (${item.switchType}); switching quoted separately, excluded from total`:'';
  if(item.id==='33')return {name:fitting.name,basis:`£40 per group or cluster${group}`,rate:fitting[supply],total:fitting[supply]*item.qty};
  return { name: fitting.name, basis: `${supply === 'supply' ? 'Juswrk supplied' : 'Customer supplied'}${socketIds.includes(item.id) ? ` · ${item.mode === 'new' ? 'New socket outlet location/s' : 'Front replacement'}` : ''}${group}${switches}`, rate: fitting[supply], total: fitting[supply] * item.qty };
}
export function calculate(s) {
  const items = s.cart.map(itemDetails);
  const routeLines = s.routes.map(r => ({ ...r, ...data.routes.find(d => d.id === r.id), total: data.routes.find(d => d.id === r.id).rate * r.metres }));
  const fittings = items.reduce((sum,i) => sum + i.total,0);
  const routing = routeLines.reduce((sum,r) => sum + r.total,0);
  const metres = routeLines.reduce((sum,r) => sum + r.metres,0);
  const cableMetres = routeLines.reduce((sum,r) => sum + r.metres*r.cables,0) + s.allowance;
  const cable = s.materials === 'extra' ? s.cableRate : 0;
  const active = (s.rooms?.length||0)>0 || s.cart.length > 0 || metres > 0 || s.extras > 0 || s.testing > 0;
  const travel = active ? data.travel[s.location].price : 0;
  const roomLines=(s.rooms||[]).map(room=>({...room,pricing:roomPrice(room)}));
  const roomInstallation=roomLines.reduce((sum,room)=>sum+room.pricing.total,0);
  const subtotal = roomInstallation + fittings + routing + cable + travel + s.extras + s.testing;
  const vat = 0;
  return { items, routeLines, fittings, routing, metres, cableMetres, cable, travel, subtotal, vat, total: subtotal+vat, active, roomLines, roomInstallation, rewirePending:roomLines.some(room=>room.pricing.pending.length>0), switchingPending:s.cart.some(item=>item.switchesRequired) };
}

export function routeMix(routes) {
  const grouped = new Map();
  for (const route of routes) {
    if (route.metres <= 0) continue;
    const entry = grouped.get(route.id) ?? { id: route.id, name: route.name, metres: 0 };
    entry.metres += route.metres;
    grouped.set(route.id, entry);
  }
  const entries = [...grouped.values()];
  const total = entries.reduce((sum, entry) => sum + entry.metres, 0);
  if (!total) return [];
  const shares = entries.map(entry => {
    const exact = entry.metres / total * 1000;
    return { ...entry, tenths: Math.floor(exact), remainder: exact % 1 };
  });
  const unallocated = 1000 - shares.reduce((sum, share) => sum + share.tenths, 0);
  const ranked = [...shares].sort((a, b) => b.remainder - a.remainder);
  for (let index = 0; index < unallocated; index++) ranked[index].tenths += 1;
  return shares.map(share => ({ id: share.id, name: share.name, percentage: share.tenths / 10 }));
}

export function jobDetails(s) {
  return [`Job reference: ${s.jobReference?.trim()||'Not provided'}`,`Job address: ${[s.houseNumber?.trim(),s.postcode?.trim().toUpperCase()].filter(Boolean).join(', ')||'Not provided'}`];
}

export function quoteItems(cart) {
  const rows=[], grouped=new Map();
  for(const item of cart){
    if(item.type!=='fitting'||!socketIds.includes(item.id)){rows.push({...item});continue;}
    const key=JSON.stringify([item.id,item.supply,item.mode]);
    if(grouped.has(key))grouped.get(key).qty+=item.qty;
    else {const row={...item};grouped.set(key,row);rows.push(row);}
  }
  return rows;
}
export function normaliseProject(s) {
  return {...s,area:roomWorkArea(s.rooms||[])||(data.areas.includes(s.area)?s.area:'Living room'),rooms:(s.rooms||[]).map(room=>({...room,spotlights:room.spotlights??0})),extras:s.extras+s.testing,testing:0,vat:0,additionalDescription:s.additionalDescription|| (s.testing?'Previously agreed additional work':''),rewireNotes:s.rewireNotes||'',projectType:s.projectType||''};
}

export function quotationBlocks(s, date=new Date().toLocaleDateString('en-GB')) {
  const result=calculate(s), blocks=[{text:`${data.travel[s.location].name} · ${roomWorkArea(s.rooms||[])||s.area} · ${date}`},...jobDetails(s).map(text=>({text}))];
  if(s.projectType==='rewire')blocks.push({text:'House rewire scope · subject to survey and complete design confirmation'});
  if(s.rewireNotes)blocks.push({text:`House rewire notes: ${s.rewireNotes}`});
  if(s.rooms?.length){
    blocks.push({kind:'heading',text:'Room-by-room rewire installation'});
    for(const room of s.rooms){const price=roomPrice(room),basis=`${roomSummary(room)} · ${roomPriceBasis(room)}`,name=room.name;blocks.push({kind:'item',name,basis,price:price.total,text:`${name}\n${basis}\n${money(price.total)}`});}
    if(result.rewirePending)blocks.push({text:'Room extras listed as quoted separately are excluded from the total. Their price must be agreed before work.'});
    blocks.push({kind:'heading',text:'Fuseboard recommendation'},{text:rewireCircuitSummary(s.rooms)});
    const recommended=rewireCircuits(s.rooms),selectedBoards=s.cart.filter(item=>item.type==='board');
    if(selectedBoards.some(board=>board.ways<recommended.requiredWays))blocks.push({text:'Selected fuseboard is smaller than the preliminary circuit allowance, including the three spare circuits. Review the board selection before agreeing the project.'});
    blocks.push({text:'Rewire installation packages include the stated chasing allowances. Fuseboard, circuit design, testing/certification and any further work must be confirmed in the agreed project scope.'});
  }
  blocks.push({kind:'heading',text:'Selected priced items'});
  if(!s.cart.length)blocks.push({text:s.rooms?.length?'No separate fittings or fuseboard packages added.':'No fittings or fuseboard packages added. Choose a product and press Add to project to include it.'});
  for(const item of quoteItems(s.cart)){
    const d=itemDetails(item),name=`${item.qty} × ${d.name}`;
    blocks.push({kind:'item',name,basis:d.basis,price:d.total,item,text:`${name}\n${d.basis}\n${money(d.total)}`,socketId:item.type==='fitting'&&socketIds.includes(item.id)?item.id:undefined,qty:item.qty});
  }
  const routes=routeMix(result.routeLines);
  if(routes.length){
    const descriptions={'2':'using existing cabling','3':'clipped on the surface','4':'in conduit or trunking','5':'SWA cleated','6':'chased into walls, including making good','7':'through framed plasterboard','8':'through dot-and-dab plasterboard','9':'under floorboards','10':'through soft ground with SWA','11':'through the loft','12':'through saw-cut ground, including backfill'};
    blocks.push({kind:'heading',text:'Included routing · estimated mix'});
    for(const r of routes)blocks.push({text:`${r.percentage}% ${descriptions[r.id]||r.name}`});
    blocks.push({text:'Included in the project total. Route mix confirmed at survey.'});
  }
  for(const [name,basis,price] of [['Cable materials allowance','',result.cable],['Travel','',result.travel],['Agreed additional works',s.additionalDescription||'Description to be confirmed',s.extras]]){
    if(price||(name==='Agreed additional works'&&s.additionalDescription))blocks.push({kind:'item',name,basis,price,text:`${name}\n${basis}\n${money(price)}`});
  }
  blocks.push({kind:'total',name:rewireTotalLabel(result),price:result.total,text:`${rewireTotalLabel(result)}\n${money(result.total)}`});
  return blocks;
}
