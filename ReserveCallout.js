// Scriptable widget. Set widget parameter to domicile, e.g. ORD.
const zones={BOS:"America/New_York",CLT:"America/New_York",DCA:"America/New_York",DFW:"America/Chicago",JFK:"America/New_York",LGA:"America/New_York",LAX:"America/Los_Angeles",MIA:"America/New_York",ORD:"America/Chicago",PHL:"America/New_York",PHX:"America/Phoenix"};
const base=(args.widgetParameter||"ORD").trim().toUpperCase();
const zone=zones[base]||zones.ORD;
const n=new Date(),rounded=Math.ceil(n.getTime()/60000)*60000;
const w=new ListWidget();w.backgroundColor=new Color("#101d32");w.setPadding(12,12,12,12);
function add(s,size,color,bold=false){const t=w.addText(s);t.font=bold?Font.boldSystemFont(size):Font.systemFont(size);t.textColor=new Color(color);return t}
function fmt(d){return new Intl.DateTimeFormat("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(d)}
function day(d){return new Intl.DateTimeFormat("en-US",{timeZone:zone,weekday:"short",month:"short",day:"numeric"}).format(d)}
add("RESERVE CALLOUT · "+(zones[base]?base:"ORD"),11,"#b8c9dc",true);w.addSpacer(5);
const d14=new Date(rounded+14*3600000),d12=new Date(rounded+12*3600000);
add("14H · "+day(d14),11,"#ff7777",true);add(fmt(d14),32,"#ffffff",true);w.addSpacer(4);
add("12H · "+fmt(d12)+" · "+day(d12),12,"#cbd5e1",true);w.addSpacer();
add("As of "+fmt(n)+" local",10,"#b8c9dc");add("Notice only · verify exceptions",9,"#b8c9dc");
w.refreshAfterDate=new Date(n.getTime()+60000);w.url="https://gameraviator.github.io/Reserve-Callout/";
if(config.runsInWidget)Script.setWidget(w);else await w.presentSmall();Script.complete();