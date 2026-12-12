const people=[
 {name:"Minjoo SUH",short:"Minjoo",role:"BPOQA",email:"minjoo.suh@aithoth.com"},
 {name:"Jisun YOO",short:"Jisun",role:"BPOQA",email:"ji-seon.yoo@aithoth.com"},
 {name:"Yun-seon PAK",short:"Yun-seon",role:"Labeler",email:"yun-seon.pak@aithoth.com"},
 {name:"Min-jeong KIM",short:"Min-jeong",role:"Labeler",email:"min-jeong.kim@aithoth.com"},
 {name:"Yoon-joo KWAK",short:"Yoon-joo",role:"Labeler",email:"yoon-joo.kwak@aithoth.com"}
];

// November 2026 schedule transcribed from the supplied KR Market roster.
// Training and Nesting are shown separately; monthly QA workdays count "Work" only.
const novemberCommonOff=[1,7,8,14,15,21,22];
const novemberTraining=[2,3,4,5,6,16,17,18,19,20];
const novemberNesting=[9,10,11,12,13];
const novemberLateStatus=[
 {off:[26,27],work:[23,24,25,28,29,30]}, // Minjoo SUH
 {off:[28,29],work:[23,24,25,26,27,30]}, // Jisun YOO
 {off:[26,27],work:[23,24,25,28,29,30]}, // Yun-seon PAK
 {off:[28,29],work:[23,24,25,26,27,30]}, // Min-jeong KIM
 {off:[24,25],work:[23,26,27,28,29,30]}  // Yoon-joo KWAK
];

// Updated December 2026 roster supplied in the latest message.
const decemberOff=[
 [3,4,10,11,18,19,24,25,31],       // Minjoo SUH: 22 workdays
 [1,6,12,13,17,20,26,27],          // Jisun YOO: 23 workdays
 [3,5,10,11,17,18,24,25,31],       // Yun-seon PAK: 22 workdays
 [4,6,12,13,19,20,26,27],         // Min-jeong KIM: 23 workdays
 [1,2,8,9,15,16,22,23,28]          // Yoon-joo KWAK: 22 workdays
];

// Updated January 2027 roster supplied by the KR Market team.
const januaryOff=[
 [7,8,14,15,21,22,28,29],          // Minjoo SUH: 23 workdays
 [1,3,9,10,16,17,23,24,30],        // Jisun YOO: 22 workdays
 [6,7,13,14,20,21,27,28],          // Yun-seon PAK: 23 workdays
 [1,2,8,9,15,16,22,23,29],         // Min-jeong KIM: 22 workdays
 [4,5,11,12,18,19,25,26]           // Yoon-joo KWAK: 23 workdays
];

// Korean public holidays shown on the team calendar. These labels do not alter work/off assignments.
// Shared schedules are saved to schedule-data.json when a pasted roster is applied.
let scheduleOverrides={};

// Korean statutory public holidays and substitute holidays for 2026–2027.
const legalHolidays={
 "2026-01-01":{name:"신정",type:"법정공휴일"},
 "2026-02-16":{name:"설날 연휴",type:"법정공휴일"},
 "2026-02-17":{name:"설날",type:"법정공휴일"},
 "2026-02-18":{name:"설날 연휴",type:"법정공휴일"},
 "2026-03-01":{name:"삼일절",type:"법정공휴일"},
 "2026-03-02":{name:"삼일절 대체공휴일",type:"법정공휴일"},
 "2026-05-01":{name:"노동절",type:"법정공휴일"},
 "2026-05-05":{name:"어린이날",type:"법정공휴일"},
 "2026-05-24":{name:"부처님오신날",type:"법정공휴일"},
 "2026-05-25":{name:"부처님오신날 대체공휴일",type:"법정공휴일"},
 "2026-06-03":{name:"전국동시지방선거",type:"법정공휴일"},
 "2026-06-06":{name:"현충일",type:"법정공휴일"},
 "2026-07-17":{name:"제헌절",type:"법정공휴일"},
 "2026-08-15":{name:"광복절",type:"법정공휴일"},
 "2026-08-17":{name:"광복절 대체공휴일",type:"법정공휴일"},
 "2026-09-24":{name:"추석 연휴",type:"법정공휴일"},
 "2026-09-25":{name:"추석",type:"법정공휴일"},
 "2026-09-26":{name:"추석 연휴",type:"법정공휴일"},
 "2026-10-03":{name:"개천절",type:"법정공휴일"},
 "2026-10-05":{name:"개천절 대체공휴일",type:"법정공휴일"},
 "2026-10-09":{name:"한글날",type:"법정공휴일"},
 "2026-12-25":{name:"성탄절",type:"법정공휴일"},
 "2027-01-01":{name:"신정",type:"법정공휴일"},
 "2027-02-06":{name:"설날 연휴",type:"법정공휴일"},
 "2027-02-07":{name:"설날",type:"법정공휴일"},
 "2027-02-08":{name:"설날 연휴",type:"법정공휴일"},
 "2027-02-09":{name:"설날 대체공휴일",type:"법정공휴일"},
 "2027-03-01":{name:"삼일절",type:"법정공휴일"},
 "2027-05-01":{name:"노동절",type:"법정공휴일"},
 "2027-05-03":{name:"노동절 대체공휴일",type:"법정공휴일"},
 "2027-05-05":{name:"어린이날",type:"법정공휴일"},
 "2027-05-13":{name:"부처님오신날",type:"법정공휴일"},
 "2027-06-06":{name:"현충일",type:"법정공휴일"},
 "2027-07-17":{name:"제헌절",type:"법정공휴일"},
 "2027-07-19":{name:"제헌절 대체공휴일",type:"법정공휴일"},
 "2027-08-15":{name:"광복절",type:"법정공휴일"},
 "2027-08-16":{name:"광복절 대체공휴일",type:"법정공휴일"},
 "2027-09-14":{name:"추석 연휴",type:"법정공휴일"},
 "2027-09-15":{name:"추석",type:"법정공휴일"},
 "2027-09-16":{name:"추석 연휴",type:"법정공휴일"},
 "2027-10-03":{name:"개천절",type:"법정공휴일"},
 "2027-10-04":{name:"개천절 대체공휴일",type:"법정공휴일"},
 "2027-10-09":{name:"한글날",type:"법정공휴일"},
 "2027-10-11":{name:"한글날 대체공휴일",type:"법정공휴일"},
 "2027-12-25":{name:"성탄절",type:"법정공휴일"},
 "2027-12-27":{name:"성탄절 대체공휴일",type:"법정공휴일"}
};
const fixedHolidayNames={
 "01-01":"신정","05-01":"노동절","05-05":"어린이날","06-06":"현충일",
 "07-17":"제헌절","08-15":"광복절","10-03":"개천절","10-09":"한글날","12-25":"성탄절"
};
function holidayFor(year,month,date){
 const monthText=String(month+1).padStart(2,"0");
 const dayText=String(date).padStart(2,"0");
 const key=String(year)+"-"+monthText+"-"+dayText;
 if(legalHolidays[key])return legalHolidays[key];
 const fixedName=fixedHolidayNames[monthText+"-"+dayText];
 return year>=2026&&fixedName?{name:fixedName,type:"법정공휴일"}:null;
}
function statusFor(year,month,date,index){
 const sharedKey=String(year)+"-"+String(month+1).padStart(2,"0");
 const sharedMonth=scheduleOverrides[sharedKey];
 const sharedStatuses=sharedMonth&&sharedMonth.members&&sharedMonth.members[index]&&sharedMonth.members[index].statuses;
 if(Array.isArray(sharedStatuses))return sharedStatuses[date-1]??null;
 if(year===2026&&month===10){
  if(novemberCommonOff.includes(date))return "OFF";
  if(novemberTraining.includes(date))return "Training";
  if(novemberNesting.includes(date))return "Nesting";
  const late=novemberLateStatus[index];
  if(late.off.includes(date))return "OFF";
  if(late.work.includes(date))return "Work";
  return null;
 }
 if(year===2026&&month===11){
  return decemberOff[index].includes(date)?"OFF":"Work";
 }
 if(year===2027&&month===0){
  return januaryOff[index].includes(date)?"OFF":"Work";
 }
 return null;
}

// 남성분 starts. The other five sit on a circle. Each block of six rounds is one
// distance around that circle, forward then reversed, so all 30 ordered pairs
// appear once and nobody is on duty two rounds in a row.
const rotationMembers=["남성분",...people.map(person=>person.short)];
const rotationRounds=[];
for(let step=0;step<5;step++){
 const pairs=[
  [0,1+step],
  [1+((step+1)%5),1+((step+4)%5)],
  [1+((step+2)%5),1+((step+3)%5)]
 ];
 pairs.forEach(([first,second])=>rotationRounds.push({first:rotationMembers[first],second:rotationMembers[second]}));
 pairs.forEach(([first,second])=>rotationRounds.push({first:rotationMembers[second],second:rotationMembers[first]}));
}

function rosterPresent(year,month,date){
 return people.every((_,index)=>{
  const status=statusFor(year,month,date,index);
  return status&&status!=="OFF";
 });
}
function rotationKey(year,month,date){
 return `${year}-${month}-${date}`;
}
function buildRotationPlan(){
 const start=new Date(2026,11,7);
 const end=new Date(2027,1,0);
 const byDate=new Map();
 const placed=[];
 const cursor=new Date(start);
 cursor.setDate(cursor.getDate()-cursor.getDay());
 let round=0;
 while(cursor<=end&&round<rotationRounds.length){
  let chosen=null;
  for(let offset=0;offset<7;offset++){
   const day=new Date(cursor);
   day.setDate(cursor.getDate()+offset);
   if(day<start||day>end) continue;
   if(rosterPresent(day.getFullYear(),day.getMonth(),day.getDate())){chosen=day;break;}
  }
  if(chosen){
   const entry={round,date:chosen,...rotationRounds[round]};
   byDate.set(rotationKey(chosen.getFullYear(),chosen.getMonth(),chosen.getDate()),entry);
   placed[round]=entry;
   round++;
  }
  cursor.setDate(cursor.getDate()+7);
 }
 return {byDate,placed};
}
let rotationPlan=buildRotationPlan();
