export function outdoorRouteStatus(project,required=project.cart.some(item=>Number(item.id)>=64&&Number(item.id)<=79)){
 const distance=project.outdoorSupplyDistance??0;
 const metres=project.routes.reduce((sum,route)=>sum+route.metres,0);
 const validDistance=Number.isFinite(distance)&&distance>0&&distance<=10000;
 const valid=!required||(validDistance&&Math.round(metres*100)>Math.round((distance+1)*100));
 const message=!validDistance?'Enter how many metres away the power supply is.':valid?`${metres} m of routes from a supply ${distance} m away. Includes more than 1 m extra for terminations and cavity wall passes.`:`Routes total ${metres} m. Add route sections totalling more than ${distance+1} m: the ${distance} m supply distance plus more than 1 m for terminations and cavity wall passes.`;
 return {required,distance,metres,valid,message};
}
