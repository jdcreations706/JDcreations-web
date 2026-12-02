// INTEGRATION POINT: replace with Google Calendar / Cal.com availability if you want calendar sync.
export function generateSlots(){
  const times=(process.env.SLOT_TIMES||"11:00,12:00,15:00,16:00,17:00").split(",");const days:{date:string;times:string[]}[]=[];
  for(let i=1;days.length<10&&i<30;i++){const d=new Date(Date.now()+i*864e5);if(d.getDay()===0)continue;days.push({date:d.toISOString().slice(0,10),times})}
  return days}
export const slotKey=(date:string,time:string)=>`slots/${date}_${time.replace(":","")}.json`;
