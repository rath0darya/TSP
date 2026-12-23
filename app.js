(() => {
  "use strict";
  const STORAGE_KEY = "village-telecom-survey-v1";
  const translations = {
    en: {
      privateLabel:"Your entries stay on this device",publicSnapshot:"PUBLIC SNAPSHOT",communityTitle:"Village statistics",publicData:"PUBLIC DATA",communitySurveys:"community surveys",communityPeople:"People recorded",communityConnections:"Prepaid connections",communityOperatorMix:"Community operator mix",loadingStats:"Loading public statistics…",statsUnavailable:"Public statistics are not available yet.",statsUpdateNote:"Public totals are aggregated; individual submissions are not displayed.",statsUpdated:"Last updated",navSurvey:"Survey",navDashboard:"Dashboard",navAbout:"About",startSurvey:"Start survey",heroCaption:"FIELD DATA · COMMUNITY POWERED",surveyIntro:"A few details help map the everyday network experience.",thisDevice:"THIS DEVICE",aboutEyebrow:"WHY IT MATTERS",memberStatus:"HOUSEHOLD NODE",aboutProject:"About this project ↗",eyebrow:"COMMUNITY CONNECTIVITY PROJECT",heroTitle:'A better signal starts with <em>your voice.</em>',heroText:"Share your household’s mobile network experience. Your feedback helps build a clearer picture of connectivity in the village.",pointOne:"No account needed",pointTwo:"English & Telugu",pointThree:"About 3 minutes",prototypeTitle:"Important: browser-only survey",prototypeText:"This site is hosted on GitHub Pages. Entries are stored only in this browser on this device; they are not sent to a central server or visible to an administrator. Clearing browser data will remove them.",surveyEyebrow:"THE VILLAGE PULSE",surveyTitle:"Household survey",stepLabel:"STEP",householdTitle:"Household details",villageLabel:"Village name *",mandalLabel:"Mandal / town",districtLabel:"District *",householdLabel:"Household reference (optional)",privacyHint:"Please do not enter Aadhaar numbers, phone numbers, or other sensitive identifiers.",membersTitle:"Family members & connections",addMember:"Add member",memberName:"Member name / initials *",ageGroup:"Age group",simConnections:"SIM connections",addSim:"Add SIM",connectionLabel:"CONNECTION",operator:"Operator *",technology:"Network technology",signalQuality:"Signal strength",internetExperience:"Internet experience",callQuality:"Call quality",problems:"Problems noticed",comments:"Additional comments (optional)",consentText:"I agree to save this survey on this device for local review.",submitSurvey:"Save survey on this device",localSnapshot:"LOCAL SNAPSHOT",dashboardTitle:"Your dashboard",savedSurveys:"surveys saved here",peopleRecorded:"People recorded",connectionsRecorded:"Connections recorded",operatorMix:"Operator mix",noData:"No local entries yet. Complete the survey to see your summary.",exportCsv:"Export this device’s data (CSV)",clearData:"Clear local data",whyTitle:"Why this survey?",whyText:"Real experiences help identify weak coverage, dropped calls, slow data and areas that need better connectivity.",whyFoot:"One household can report multiple members and multiple SIM connections.",footerText:"Community connectivity • English / తెలుగు"
    },
    te: {
      privateLabel:"మీ వివరాలు ఈ పరికరంలోనే ఉంటాయి",publicSnapshot:"బహిరంగ గణాంకాలు",communityTitle:"గ్రామ గణాంకాలు",publicData:"బహిరంగ సమాచారం",communitySurveys:"సమాజ సర్వేలు",communityPeople:"నమోదైన వ్యక్తులు",communityConnections:"ప్రీపెయిడ్ కనెక్షన్లు",communityOperatorMix:"ఆపరేటర్ వివరాలు",loadingStats:"బహిరంగ గణాంకాలు లోడ్ అవుతున్నాయి…",statsUnavailable:"బహిరంగ గణాంకాలు ప్రస్తుతం అందుబాటులో లేవు.",statsUpdateNote:"మొత్తం గణాంకాలు మాత్రమే చూపబడతాయి; వ్యక్తిగత వివరాలు చూపబడవు.",statsUpdated:"చివరిగా నవీకరించబడింది",navSurvey:"సర్వే",navDashboard:"డాష్‌బోర్డ్",navAbout:"గురించి",startSurvey:"సర్వే ప్రారంభించండి",heroCaption:"క్షేత్రస్థాయి సమాచారం · సమాజం కోసం",surveyIntro:"రోజువారీ నెట్‌వర్క్ అనుభవాన్ని అర్థం చేసుకోవడానికి కొన్ని వివరాలు నమోదు చేయండి.",thisDevice:"ఈ పరికరం",aboutEyebrow:"ఇది ఎందుకు ముఖ్యం",memberStatus:"కుటుంబ సభ్యుడు",aboutProject:"ఈ ప్రాజెక్ట్ గురించి ↗",eyebrow:"సామూహిక కనెక్టివిటీ ప్రాజెక్ట్",heroTitle:'మెరుగైన నెట్‌వర్క్‌కు <em>మీ అభిప్రాయమే ఆధారం.</em>',heroText:"మీ కుటుంబ మొబైల్ నెట్‌వర్క్ అనుభవాన్ని పంచుకోండి. గ్రామంలోని కనెక్టివిటీ పరిస్థితిని అర్థం చేసుకోవడానికి మీ అభిప్రాయం సహాయపడుతుంది.",pointOne:"లాగిన్ అవసరం లేదు",pointTwo:"ఇంగ్లీష్ & తెలుగు",pointThree:"సుమారు 3 నిమిషాలు",prototypeTitle:"ముఖ్య గమనిక: బ్రౌజర్‌లో మాత్రమే సర్వే",prototypeText:"ఈ వెబ్‌సైట్ GitHub Pages‌లో ఉంది. మీరు నమోదు చేసిన వివరాలు ఈ పరికరంలోని ఈ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతాయి. సర్వర్‌కు పంపబడవు; నిర్వాహకుడికి కనిపించవు. బ్రౌజర్ డేటాను తొలగిస్తే వివరాలు కూడా తొలగిపోతాయి.",surveyEyebrow:"మన గ్రామ కనెక్టివిటీ",surveyTitle:"కుటుంబ సర్వే",stepLabel:"దశ",householdTitle:"కుటుంబ వివరాలు",villageLabel:"గ్రామం పేరు *",mandalLabel:"మండలం / పట్టణం",districtLabel:"జిల్లా *",householdLabel:"ఇంటి గుర్తింపు (ఐచ్ఛికం)",privacyHint:"ఆధార్ నంబర్లు, ఫోన్ నంబర్లు లేదా ఇతర సున్నితమైన వివరాలను నమోదు చేయవద్దు.",membersTitle:"కుటుంబ సభ్యులు & కనెక్షన్లు",addMember:"సభ్యుడిని చేర్చండి",memberName:"సభ్యుడి పేరు / అక్షరాలు *",ageGroup:"వయస్సు వర్గం",simConnections:"సిమ్ కనెక్షన్లు",addSim:"సిమ్ చేర్చండి",connectionLabel:"కనెక్షన్",operator:"నెట్‌వర్క్ ఆపరేటర్ *",technology:"నెట్‌వర్క్ టెక్నాలజీ",signalQuality:"సిగ్నల్ స్థాయి",internetExperience:"ఇంటర్నెట్ అనుభవం",callQuality:"కాల్ నాణ్యత",problems:"ఎదురైన సమస్యలు",comments:"అదనపు వ్యాఖ్యలు (ఐచ్ఛికం)",consentText:"స్థానికంగా పరిశీలించడానికి ఈ పరికరంలో సర్వేను సేవ్ చేయడానికి అంగీకరిస్తున్నాను.",submitSurvey:"ఈ పరికరంలో సర్వేను సేవ్ చేయండి",localSnapshot:"స్థానిక వివరాలు",dashboardTitle:"మీ డాష్‌బోర్డ్",savedSurveys:"సర్వేలు ఇక్కడ సేవ్ అయ్యాయి",peopleRecorded:"నమోదైన వ్యక్తులు",connectionsRecorded:"నమోదైన కనెక్షన్లు",operatorMix:"ఆపరేటర్ల వివరాలు",noData:"ఇంకా వివరాలు లేవు. సారాంశం చూడటానికి సర్వేను పూర్తి చేయండి.",exportCsv:"ఈ పరికరంలోని డేటాను CSVగా డౌన్‌లోడ్ చేయండి",clearData:"స్థానిక డేటాను తొలగించండి",whyTitle:"ఈ సర్వే ఎందుకు?",whyText:"బలహీనమైన కవరేజ్, కాల్ కట్ అవడం, నెమ్మదైన ఇంటర్నెట్ వంటి సమస్యలను గుర్తించడానికి నిజమైన అనుభవాలు సహాయపడతాయి.",whyFoot:"ఒక కుటుంబం నుంచి పలువురు సభ్యులు, ఒక్కొక్కరికి అనేక సిమ్ కనెక్షన్లు నమోదు చేయవచ్చు.",footerText:"గ్రామ కనెక్టివిటీ • English / తెలుగు"
    }
  };
  let language = "en";
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const escapeCsv = value => '"' + String(value ?? "").replace(/"/g, '""') + '"';
  function readData(){ try { const parsed=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]"); return Array.isArray(parsed)?parsed:[]; } catch { return []; } }
  function saveData(data){ localStorage.setItem(STORAGE_KEY,JSON.stringify(data)); }
  function translate(){
    document.documentElement.lang=language==="te"?"te":"en";
    document.body.classList.toggle("telugu",language==="te");
    $$("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[language][key])el.innerHTML=translations[language][key];});
    $("#languageToggle").textContent=language==="en"?"తెలుగు":"English";
    $$("option[data-en]").forEach(option=>option.textContent=option.dataset[language]);
    refreshMemberLabels();
  }
  function localizeTemplate(root){
    $$("[data-i18n]",root).forEach(el=>{const key=el.dataset.i18n;if(translations[language][key])el.textContent=translations[language][key];});
  }
  function addConnection(container){
    const fragment=$("#connectionTemplate").content.cloneNode(true);
    const card=$(".connection-card",fragment);
    localizeTemplate(card);
    $(".remove-connection",card).addEventListener("click",()=>{card.remove();renumberConnections(container);});
    container.append(fragment);
    renumberConnections(container);
  }
  function renumberConnections(container){
    $$(".connection-card",container).forEach((card,i)=>{$(".connection-top span",card).textContent=(language==="te"?"కనెక్షన్ ":"CONNECTION ")+(i+1);});
  }
  function addMember(){
    const fragment=$("#memberTemplate").content.cloneNode(true);
    const card=$(".member-card",fragment), connections=$(".connections",card);
    localizeTemplate(card);
    $(".remove-member",card).addEventListener("click",()=>{if($$(".member-card").length>1){card.remove();refreshMemberLabels();}else{alert(language==="te"?"కనీసం ఒక కుటుంబ సభ్యుడు అవసరం.":"At least one family member is required.");}});
    $(".add-connection",card).addEventListener("click",()=>addConnection(connections));
    addConnection(connections);
    $("#members").append(fragment);
    refreshMemberLabels();
  }
  function refreshMemberLabels(){
    $$(".member-card").forEach((card,i)=>{$(".member-index",card).textContent=(language==="te"?"సభ్యుడు ":"MEMBER ")+String(i+1).padStart(2,"0");});
    $$(".connection-card").forEach(card=>{const label=$(".connection-top span",card);if(label)label.textContent=language==="te"?"కనెక్షన్":"CONNECTION";});
  }
  function collectForm(){
    return {
      createdAt:new Date().toISOString(),
      village:$('[name="village"]').value.trim(),
      mandal:$('[name="mandal"]').value.trim(),
      district:$('[name="district"]').value.trim(),
      household:$('[name="household"]').value.trim(),
      members:$$(".member-card").map(card=>({
        name:$(".member-name",card).value.trim(),
        age:$(".member-age",card).value,
        connections:$$(".connection-card",card).map(c=>({
          operator:$(".operator",c).value,technology:$(".technology",c).value,
          signal:$(".signal",c).value,internet:$(".internet",c).value,calls:$(".calls",c).value,
          problem:$(".problem",c).value,comments:$(".comments",c).value.trim()
        }))
      }))
    };
  }
  function renderDashboard(){
    const data=readData(), members=data.reduce((n,s)=>n+s.members.length,0), connections=data.reduce((n,s)=>n+s.members.reduce((m,p)=>m+p.connections.length,0),0);
    $("#surveyCount").textContent=data.length;$("#peopleCount").textContent=members;$("#connectionCount").textContent=connections;
    const counts={Jio:0,Airtel:0,Vi:0,BSNL:0,Other:0};
    data.forEach(s=>s.members.forEach(m=>m.connections.forEach(c=>{if(Object.hasOwn(counts,c.operator))counts[c.operator]++;})));
    const total=Object.values(counts).reduce((a,b)=>a+b,0), holder=$("#operatorBars");holder.replaceChildren();
    if(!total){const p=document.createElement("p");p.className="empty-state";p.textContent=translations[language].noData;holder.append(p);return;}
    Object.entries(counts).forEach(([name,count])=>{const line=document.createElement("div");line.className="operator-line";const label=document.createElement("span");label.textContent=name;const track=document.createElement("div");track.className="bar-track";const fill=document.createElement("div");fill.className="bar-fill";fill.style.width=(count/total*100)+"%";track.append(fill);const value=document.createElement("strong");value.textContent=count;line.append(label,track,value);holder.append(line);});
  }
  async function renderCommunityStats(){
    const ids=["publicSurveyCount","publicPeopleCount","publicConnectionCount"];
    try{
      const response=await fetch("data/stats.json",{cache:"no-store"});
      if(!response.ok)throw new Error("stats unavailable");
      const stats=await response.json();
      $(`#${ids[0]}`).textContent=Number(stats.surveys||0).toLocaleString();
      $(`#${ids[1]}`).textContent=Number(stats.people||0).toLocaleString();
      $(`#${ids[2]}`).textContent=Number(stats.connections||0).toLocaleString();
      const holder=$("#publicOperatorBars");holder.replaceChildren();
      const counts=stats.operatorCounts||{};
      const entries=["Jio","Airtel","Vi","BSNL","Other"].map(name=>[name,Number(counts[name]||0)]);
      const total=entries.reduce((sum,item)=>sum+item[1],0);
      if(!total){const p=document.createElement("p");p.className="empty-state";p.textContent=translations[language].statsUnavailable;holder.append(p);}
      else entries.forEach(([name,count])=>{const line=document.createElement("div");line.className="operator-line";const label=document.createElement("span");label.textContent=name;const track=document.createElement("div");track.className="bar-track";const fill=document.createElement("div");fill.className="bar-fill";fill.style.width=(count/total*100)+"%";track.append(fill);const value=document.createElement("strong");value.textContent=count.toLocaleString();line.append(label,track,value);holder.append(line);});
      const updated=$("#statsUpdated");
      if(stats.updatedAt){const date=new Date(stats.updatedAt);if(!Number.isNaN(date.getTime()))updated.textContent=translations[language].statsUpdated+": "+date.toLocaleString(language==="te"?"te-IN":"en-IN");}
    }catch(error){
      ids.forEach(id=>{$("#"+id).textContent="—";});
      const holder=$("#publicOperatorBars");holder.replaceChildren();const p=document.createElement("p");p.className="empty-state";p.textContent=translations[language].statsUnavailable;holder.append(p);
    }
  }
  function exportCsv(){
    const data=readData();if(!data.length){alert(language==="te"?"ఎగుమతి చేయడానికి స్థానిక డేటా లేదు.":"There is no local data to export.");return;}
    const headers=["Created at","Village","Mandal","District","Household reference","Member","Age group","Operator","Technology","Signal","Internet","Call quality","Problem","Comments"];
    const rows=[headers];
    data.forEach(s=>s.members.forEach(m=>m.connections.forEach(c=>rows.push([s.createdAt,s.village,s.mandal,s.district,s.household,m.name,m.age,c.operator,c.technology,c.signal,c.internet,c.calls,c.problem,c.comments]))));
    const csv="\uFEFF"+rows.map(row=>row.map(escapeCsv).join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="village-telecom-local-survey.csv";document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
  }
  $("#languageToggle").addEventListener("click",()=>{language=language==="en"?"te":"en";translate();renderDashboard();});
  $("#addMember").addEventListener("click",addMember);
  $("#surveyForm").addEventListener("submit",event=>{
    event.preventDefault();if(!event.currentTarget.reportValidity())return;
    const survey=collectForm();if(!survey.members.length||survey.members.some(m=>!m.name||!m.connections.length||m.connections.some(c=>!c.operator))){$("#formStatus").textContent=language==="te"?"ప్రతి సభ్యుడికి పేరు మరియు ఆపరేటర్ ఎంచుకున్న కనీసం ఒక సిమ్ అవసరం.":"Each member needs a name and at least one connection with an operator selected.";return;}
    const data=readData();data.push(survey);
    try{saveData(data);}catch{$("#formStatus").textContent=language==="te"?"ఈ బ్రౌజర్‌లో నిల్వ స్థలం సరిపోలేదు.":"This browser does not have enough storage to save the survey.";return;}
    event.currentTarget.reset();$("#members").replaceChildren();addMember();$("#formStatus").textContent=language==="te"?"సర్వే ఈ పరికరంలో విజయవంతంగా సేవ్ అయింది.":"Survey saved on this device.";renderDashboard();
  });
  $("#exportCsv").addEventListener("click",exportCsv);
  $("#clearData").addEventListener("click",()=>{const message=language==="te"?"ఈ పరికరంలోని అన్ని స్థానిక సర్వేలను తొలగించాలా?":"Delete all survey entries stored on this device?";if(confirm(message)){localStorage.removeItem(STORAGE_KEY);renderDashboard();$("#formStatus").textContent=language==="te"?"స్థానిక డేటా తొలగించబడింది.":"Local data cleared."; }});
  addMember();renderDashboard();translate();renderCommunityStats();
})();