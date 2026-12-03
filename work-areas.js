export const fireWorkAreas=Object.freeze(['Retail unit','Offices','Cold food outlet','Commercial kitchen','Restaurant','Off licence','Workshop','Garage facilities']);
export const validCustomWorkArea=s=>s.customWorkArea===true&&typeof s.area==='string'&&s.area.trim().length>0&&s.area.length<=100&&s.area===s.area.trim();
export const hasFireWork=s=>s.cart?.some(item=>item.type==='fitting'&&Number(item.id)>=41&&Number(item.id)<=63&&item.id!=='47'&&item.id!=='48'&&item.id!=='49');

export const workAreaChoices=(commercial,domesticAreas)=>commercial?[...fireWorkAreas]:[...domesticAreas];
