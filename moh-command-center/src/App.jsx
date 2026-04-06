import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════════

const DEFAULT_USE_CASES = [
  {id:1,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"CentRad Radiology Triage",desc:"Centralized AI-enabled radiology interpretation and triage",status:"Active",entity:"HHC",dataPre:"Gold-tier imaging data, DICOM integration",dataRAG:"AMBER",champion:"Not Assigned",readiness:3,action90:"Validate turnaround improvement at pilot sites",phase:"Phase 1",riskTier:"Tier 3",owner:""},
  {id:2,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"AI Coach",desc:"AI-powered clinical coaching and decision support",status:"Production",entity:"HHC",dataPre:"EHR integration, clinical guidelines database",dataRAG:"GREEN",champion:"Not Assigned",readiness:4,action90:"Deploy clinical champion at 2 pilot hospitals",phase:"Phase 1",riskTier:"Tier 2",owner:""},
  {id:3,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"Clinical LLM Assistant",desc:"LLM for clinical reasoning and evidence synthesis",status:"Not Started",entity:"DAIO",dataPre:"Arabic clinical corpus, Raqeem structured data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Commission Arabic clinical LLM assessment",phase:"Phase 1",riskTier:"Tier 2",owner:""},
  {id:4,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"Sepsis EWS",desc:"Real-time sepsis prediction and early warning",status:"Not Started",entity:"HHC",dataPre:"Continuous vitals streaming, lab data integration",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Identify pilot ICU, assess data availability",phase:"Phase 1",riskTier:"Tier 4",owner:""},
  {id:5,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"Diagnostic Imaging AI",desc:"AI-assisted diagnostic imaging beyond radiology",status:"Not Started",entity:"HHC",dataPre:"Multi-modal imaging data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Scope imaging modalities for Phase 2",phase:"Phase 2",riskTier:"Tier 3",owner:""},
  {id:6,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"Digital Pathology",desc:"AI for pathology slide analysis",status:"Not Started",entity:"HHC",dataPre:"Digitised pathology slides, WSI",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Assess pathology digitisation status",phase:"Phase 2",riskTier:"Tier 3",owner:""},
  {id:7,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"Ambient Documentation",desc:"Ambient clinical documentation in Arabic",status:"Not Started",entity:"DAIO/HHC",dataPre:"Arabic clinical LLM, Raqeem templates",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Procure/build Arabic ambient AI",phase:"Phase 2",riskTier:"Tier 2",owner:""},
  {id:8,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"Cardiology Risk",desc:"AI cardiovascular risk prediction",status:"Not Started",entity:"HHC",dataPre:"Cardiac imaging, clinical history, labs",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Map cardiac data in DataBank",phase:"Phase 2",riskTier:"Tier 3",owner:""},
  {id:9,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"Hospital at Home",desc:"AI-enabled remote patient monitoring",status:"Not Started",entity:"HHC",dataPre:"IoT device data, RPM infrastructure",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Assess RPM infrastructure",phase:"Phase 3",riskTier:"Tier 3",owner:""},
  {id:10,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"ED Triage",desc:"AI emergency department triage",status:"Not Started",entity:"HHC",dataPre:"Real-time ED data, triage protocols",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Regulatory pathway (SaMD Tier 3)",phase:"Phase 3",riskTier:"Tier 3",owner:""},
  {id:11,bf:"BF1",pillar:"P1: Clinical",domain:"D1",name:"Medication Safety",desc:"AI polypharmacy and drug interaction detection",status:"Not Started",entity:"HHC",dataPre:"Prescription data, interaction DBs",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Map prescribing data availability",phase:"Phase 3",riskTier:"Tier 4",owner:""},
  {id:12,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"AI Screening",desc:"Chronic disease risk screening (diabetes, HTN, CVD)",status:"Active",entity:"PHA",dataPre:"Primary care records, lab results",dataRAG:"AMBER",champion:"Not Assigned",readiness:3,action90:"Validate screening models",phase:"Phase 1",riskTier:"Tier 2",owner:""},
  {id:13,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"Chronic Disease Engines",desc:"Multi-year chronic disease risk stratification",status:"Not Started",entity:"PHA",dataPre:"Longitudinal patient data, claims",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Assess PHA longitudinal data",phase:"Phase 1",riskTier:"Tier 2",owner:""},
  {id:14,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"Outbreak Detection",desc:"Real-time infectious disease surveillance",status:"Not Started",entity:"PHA",dataPre:"HESN/Taqassi data",dataRAG:"AMBER",champion:"Not Assigned",readiness:2,action90:"Connect HESN to DataBank",phase:"Phase 2",riskTier:"Tier 2",owner:""},
  {id:15,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"Screening Optimisation",desc:"Dynamic screening scheduling",status:"Not Started",entity:"PHA",dataPre:"Screening programme data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Map screening programme data",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:16,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"Population Digital Twin",desc:"Simulation model for policy testing",status:"Not Started",entity:"MOH/PHA",dataPre:"Multi-source population data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Define minimum data requirements",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:17,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"Epidemiological Forecasting",desc:"Disease incidence prediction",status:"Not Started",entity:"PHA",dataPre:"Historical epi data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Assess epi data quality",phase:"Phase 2",riskTier:"Tier 2",owner:""},
  {id:18,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"Vaccination Gap",desc:"Detecting incomplete vaccination schedules",status:"Not Started",entity:"PHA/MOH",dataPre:"Vaccination records via Sehhaty",dataRAG:"AMBER",champion:"Not Assigned",readiness:2,action90:"Validate Sehhaty vaccination data",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:19,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"Maternal Health",desc:"High-risk pregnancy identification",status:"Not Started",entity:"PHA/HHC",dataPre:"Prenatal records, lab data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Map maternal health data",phase:"Phase 3",riskTier:"Tier 3",owner:""},
  {id:20,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"SDoH Modelling",desc:"Social determinants of health risk",status:"Not Started",entity:"PHA/MOH",dataPre:"Socioeconomic, census data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Identify SDoH data sources",phase:"Phase 3",riskTier:"Tier 1",owner:""},
  {id:21,bf:"BF2",pillar:"P2: Population",domain:"D2",name:"Environmental Exposure",desc:"Environmental health outcome links",status:"Not Started",entity:"PHA",dataPre:"Air quality, pollution data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Scope environmental data",phase:"Phase 3",riskTier:"Tier 1",owner:""},
  {id:22,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Talk To Your Data",desc:"Natural language health data queries",status:"Active",entity:"DAIO",dataPre:"DataBank APIs",dataRAG:"GREEN",champion:"N/A",readiness:4,action90:"Expand data product coverage",phase:"Phase 1",riskTier:"Tier 1",owner:""},
  {id:23,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Admin AI",desc:"Administrative automation",status:"In Progress",entity:"DAIO",dataPre:"Document corpus, templates",dataRAG:"AMBER",champion:"N/A",readiness:3,action90:"Expand document types",phase:"Phase 1",riskTier:"Tier 1",owner:""},
  {id:24,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Replier",desc:"Automated response generation",status:"MVP",entity:"DAIO",dataPre:"Communication templates",dataRAG:"AMBER",champion:"N/A",readiness:3,action90:"Pilot with 2 departments",phase:"Phase 1",riskTier:"Tier 1",owner:""},
  {id:25,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Classifier",desc:"Multi-source data classification",status:"Active",entity:"DAIO",dataPre:"Unstructured data feeds",dataRAG:"AMBER",champion:"N/A",readiness:3,action90:"Expand from 6 to 15 sources",phase:"Phase 1",riskTier:"Tier 1",owner:""},
  {id:26,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Cross Visitation",desc:"Cross-facility patient movement",status:"POC",entity:"HHC",dataPre:"Multi-facility visit data",dataRAG:"AMBER",champion:"Not Assigned",readiness:2,action90:"Scale to cluster level",phase:"Phase 1",riskTier:"Tier 1",owner:""},
  {id:27,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Bed Capacity",desc:"Bed management, discharge prediction",status:"MVP",entity:"HHC",dataPre:"Real-time bed status",dataRAG:"AMBER",champion:"Not Assigned",readiness:3,action90:"Deploy to 3 more hospitals",phase:"Phase 1",riskTier:"Tier 2",owner:""},
  {id:28,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Patient Flow",desc:"Patient routing, discharge prediction",status:"Not Started",entity:"HHC",dataPre:"ED, admission, discharge data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Scope as OIP Phase 1",phase:"Phase 1",riskTier:"Tier 2",owner:""},
  {id:29,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"OR Scheduling",desc:"Operating room optimisation",status:"Not Started",entity:"HHC",dataPre:"OR utilisation data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Map OR data availability",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:30,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Workforce Scheduling",desc:"Demand-driven dynamic staffing",status:"Not Started",entity:"HHC",dataPre:"Staffing data, demand patterns",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Assess workforce data systems",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:31,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Supply Chain Forecasting",desc:"Predictive procurement and inventory",status:"POC",entity:"HHC",dataPre:"Inventory, consumption data",dataRAG:"AMBER",champion:"Not Assigned",readiness:2,action90:"Connect to NUPCO data",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:32,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Predictive Pharmacy",desc:"Pharmacy stock optimisation",status:"POC",entity:"HHC",dataPre:"Pharmacy inventory, dispensing",dataRAG:"AMBER",champion:"Not Assigned",readiness:2,action90:"Link to prescribing patterns",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:33,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Contact Centre 937",desc:"AI virtual assistant for citizens",status:"MVP",entity:"DAIO",dataPre:"937 call data, knowledge base",dataRAG:"AMBER",champion:"N/A",readiness:3,action90:"Expand language and topics",phase:"Phase 2",riskTier:"Tier 2",owner:""},
  {id:34,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Finance & Budget AI",desc:"Budget forecasting",status:"Not Started",entity:"MOH",dataPre:"Financial data, budget history",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Scope financial data access",phase:"Phase 3",riskTier:"Tier 1",owner:""},
  {id:35,bf:"BF3",pillar:"P3: Operations",domain:"D3",name:"Fraud Detection",desc:"Anomalous billing detection",status:"Not Started",entity:"MOH",dataPre:"Claims data, billing patterns",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Assess claims data quality",phase:"Phase 3",riskTier:"Tier 2",owner:""},
  {id:36,bf:"BF4",pillar:"P4: Sustainability",domain:"D4",name:"AI-Enabled VBC",desc:"Episode cost-outcome estimation for VBC",status:"POC",entity:"MOH/CNHI",dataPre:"Claims + clinical + demographic",dataRAG:"RED",champion:"Not Assigned",readiness:2,action90:"CNHI data mapping. Cluster selection.",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:37,bf:"BF4",pillar:"P4: Sustainability",domain:"D4",name:"Cost Optimisation",desc:"High-cost pattern identification",status:"Not Started",entity:"MOH/HHC",dataPre:"Cost data, pathway data",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Map cost data per cluster",phase:"Phase 2",riskTier:"Tier 1",owner:""},
  {id:38,bf:"BF4",pillar:"P4: Sustainability",domain:"D4",name:"Long-Term Forecasting",desc:"Multi-decade demand simulation",status:"Not Started",entity:"MOH",dataPre:"Demographic trends, expenditure",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Scope demographic data",phase:"Phase 3",riskTier:"Tier 1",owner:""},
  {id:39,bf:"BF4",pillar:"P4: Sustainability",domain:"D4",name:"AI Maturity Index",desc:"AI readiness evaluation at all levels",status:"Not Started",entity:"MOH",dataPre:"Nadheej data, infrastructure",dataRAG:"AMBER",champion:"N/A",readiness:2,action90:"Design maturity framework",phase:"Phase 1",riskTier:"Tier 1",owner:""},
  {id:40,bf:"BF4",pillar:"P4: Sustainability",domain:"D4",name:"Asset Lifecycle",desc:"Predictive maintenance",status:"Not Started",entity:"HHC",dataPre:"Asset register, maintenance logs",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Assess asset management systems",phase:"Phase 3",riskTier:"Tier 1",owner:""},
  {id:41,bf:"BF4",pillar:"P4: Sustainability",domain:"D4",name:"PPP Readiness Scoring",desc:"Investment assessment for AI solutions",status:"Not Started",entity:"MOH",dataPre:"PPP framework, market analysis",dataRAG:"RED",champion:"Not Assigned",readiness:1,action90:"Define PPP evaluation criteria",phase:"Phase 3",riskTier:"Tier 1",owner:""},
];

const DEFAULT_DOMAINS = [
  {id:"D1",name:"Clinical Intelligence",mandate:"AI-augmented clinical decision-making across the care continuum",platform:"Cortex",local:"HHC, Private Sector",intl:"Specialist algorithm vendors",tech:"Cortex architecture specified. CentRad active. AI Coach production.",rag:"AMBER",deps:["D5","D6"]},
  {id:"D2",name:"Population Health",mandate:"Predictive prevention, risk stratification, surveillance at scale",platform:"DataBank + Cortex",local:"PHA, Lifera (genomics)",intl:"Epi modelling partnerships",tech:"AI Screening active. Most not started. PHA capacity uncertain.",rag:"RED",deps:["D5","D6","D4"]},
  {id:"D3",name:"Operational Intelligence",mandate:"Real-time resource optimisation, supply chain, workforce, patient flow",platform:"Foundry/OIP → Cortex",local:"Mobily, Lean (EMR)",intl:"Palantir",tech:"OIP Phase 0 scoped. TTYD active. Classifier active. Bed Capacity MVP.",rag:"AMBER",deps:["D5","D6"]},
  {id:"D4",name:"VBC & Financial",mandate:"Gravity centre. Outcomes-linked funding, capitation, cluster graduation",platform:"DataBank",local:"CNHI, HHC",intl:"Actuarial / health economics",tech:"VBC at POC. CNHI data not mapped. Graduation framework not designed.",rag:"RED",deps:["D2","D5","D6"]},
  {id:"D5",name:"Data Foundation",mandate:"DataBank, HC Ontology, data quality, interoperability standards",platform:"DataBank",local:"Lean, Mobily",intl:"Google, standards bodies",tech:"20 data products. 10 APIs. HC Ontology in progress. Maturity 1-2/5.",rag:"AMBER",deps:["D6"]},
  {id:"D6",name:"Governance & Enablement",mandate:"AI enablement layer. Talent, change management, model governance",platform:"Cross-cutting",local:"Lean, Humain, Mobily",intl:"Google, Palantir, SDAIA",tech:"DAIO established (25 FTE). Governance in dev. Champions not started.",rag:"AMBER",deps:[]},
];

const DEFAULT_ACTIONS = [
  {id:"T1",cat:"Threat",title:"Sovereignty-Accountability Gap",desc:"DAIO governs; HHC executes 21/41 use cases through different chain",why:"Governance determines whether strategy has teeth",how:"Define decision rights and consequences between DAIO and HHC",status:"Not Started",owner:"",target:"",p:1},
  {id:"T2",cat:"Threat",title:"Investment Quantum vs Ambition",desc:"41 use cases, 225 FTE, 30K clinicians — needs ring-fenced multi-year budget",why:"Annual allocation = reallocation risk",how:"Three-scenario financial model in MoF logic",status:"Not Started",owner:"",target:"",p:2},
  {id:"T3",cat:"Threat",title:"Genomics — Not Yet Activated",desc:"Centre is ancillary not strategic. UAE/Qatar moving aggressively",why:"Saudi's strongest differentiation at risk",how:"Integrate Lifera as flagship PPP into Domain 2",status:"Not Started",owner:"",target:"",p:3},
  {id:"T4",cat:"Threat",title:"HC Ontology — Moat or Gap",desc:"Determines platform independence vs vendor lock-in",why:"Layer 2 ownership = durable competitive advantage",how:"SNOMED CT + LOINC + OMOP CDM + FHIR R4. Stewardship Body.",status:"Not Started",owner:"",target:"",p:4},
  {id:"PA1",cat:"Priority Action",title:"Activate VBC as Financial Engine",desc:"Connect AI outcomes to CNHI capitation through cluster graduation",why:"Without this every use case is a cost centre",how:"CNHI data → pilot cluster → VBC model → financial mechanism",status:"Not Started",owner:"",target:"",p:5},
  {id:"PA2",cat:"Priority Action",title:"Establish AI Enablement Layer",desc:"Operational intelligence connecting strategy to execution",why:"Missing middle between vision and delivery",how:"Hybrid Dorsey model: AIHPO + distributed intelligence",status:"Not Started",owner:"",target:"",p:6},
  {id:"PA3",cat:"Priority Action",title:"Build HC Ontology on Open Standards",desc:"Semantic interoperability as MOH strategic moat",why:"Platform independence via owned ontology",how:"12-week scoping. Terminology Stewardship Body.",status:"Not Started",owner:"",target:"",p:7},
  {id:"PA4",cat:"Priority Action",title:"Elevate Genomics with Lifera",desc:"Genomics as core differentiator, Lifera as flagship PPP",why:"Risk of being overtaken by UAE/Qatar",how:"Lifera into Domain 2. DataBank genomic products.",status:"Not Started",owner:"",target:"",p:8},
  {id:"PA5",cat:"Priority Action",title:"Design Cluster Graduation Framework",desc:"Financial incentives tied to HHC lifecycle toward VBC",why:"Without incentives, participation voluntary",how:"Maturity stages → CNHI tiers → benchmarks",status:"Not Started",owner:"",target:"",p:9},
  {id:"PA6",cat:"Priority Action",title:"Adopt Dual Outcomes Lens",desc:"Outcome measures (Quintuple Aim) alongside output KPIs",why:"KPIs output-focused. 'So what?' unanswered",how:"Patient outcomes, experience, clinician exp, cost, equity",status:"Not Started",owner:"",target:"",p:10},
  {id:"A1",cat:"Improvement",title:"Data Quality as Parallel Track",desc:"Reframe from sequential gate to iterative improvement",why:"Sequential = nothing launches for years",how:"Quality uplift alongside deployment",status:"Not Started",owner:"",target:"",p:11},
  {id:"A2",cat:"Improvement",title:"Talent Pipeline vs Reality",desc:"500+ specialists by 2027 from ~70 with no mechanism",why:"7x scaling unspecified",how:"University partnerships, FDE programme, secondments",status:"Not Started",owner:"",target:"",p:12},
  {id:"A3",cat:"Improvement",title:"Change Management Depth",desc:"1-2% TBC utilisation = tech without adoption = zero",why:"Workflow integration needed, not just training",how:"Co-design, facility-level adoption support",status:"Not Started",owner:"",target:"",p:13},
  {id:"A4",cat:"Improvement",title:"Cross-Entity Data Sharing",desc:"15+ use cases need data across entity boundaries",why:"Framework not specified",how:"Ministerial directive + agreement templates",status:"Not Started",owner:"",target:"",p:14},
  {id:"A5",cat:"Improvement",title:"Budget Quantum & Source",desc:"Budget placeholders. No committed numbers.",why:"Without envelope, roadmap aspirational",how:"Ring-fenced multi-year with phased gates",status:"Not Started",owner:"",target:"",p:15},
  {id:"A6",cat:"Improvement",title:"Platform Hosting & Sovereignty",desc:"Sovereign hosting unresolved",why:"Blocks production deployment",how:"Resolve OCI/Mobily vs GCP vs hybrid",status:"Not Started",owner:"",target:"",p:16},
];

const C={navy:"#0c1e3a",navyL:"#132d54",teal:"#1a7a7a",tealL:"#22a2a2",red:"#dc2626",amber:"#d97706",green:"#16a34a",bg:"#080f1a",card:"#0f1b2d",border:"#1e3a5f",text:"#e2e8f0",textM:"#94a3b8",textD:"#64748b",white:"#fff",accent:"#38bdf8"};
const rc=r=>r==="GREEN"?C.green:r==="AMBER"?C.amber:C.red;
const sc=s=>({Production:C.green,Active:C.teal,"In Progress":C.amber,MVP:C.amber,POC:C.amber,"Not Started":C.textD}[s]||C.textD);
const cc=c=>c==="Threat"?C.red:c==="Priority Action"?C.teal:C.amber;
const ci=c=>c==="Threat"?"▲":c==="Priority Action"?"◆":"●";
const safePlatform=p=>{if(!p)return"";const parts=p.split("→");return parts[0].trim();};

const KEYS={uc:"moh3-uc",dom:"moh3-dom",act:"moh3-act"};
function ld(k,d){try{const r=localStorage.getItem(k);return r?JSON.parse(r):d;}catch{return d;}}
function sv(k,d){try{localStorage.setItem(k,JSON.stringify(d));}catch(e){console.error(e);}}

function RDot({v,sz=10}){return <div style={{width:sz,height:sz,borderRadius:sz,background:rc(v),boxShadow:`0 0 6px ${rc(v)}44`,flexShrink:0}}/>;}
const bst=(col,bdr)=>({background:"transparent",color:col,border:`1px solid ${bdr||col}`,borderRadius:12,padding:"2px 10px",fontSize:10,fontWeight:700,cursor:"pointer",outline:"none"});
function RSel({v,onChange}){return <select value={v} onChange={e=>onChange(e.target.value)} style={{...bst(rc(v),rc(v)),background:rc(v)+"22"}}>{["RED","AMBER","GREEN"].map(o=><option key={o}>{o}</option>)}</select>;}
function SSel({v,onChange}){return <select value={v} onChange={e=>onChange(e.target.value)} style={bst(sc(v),sc(v))}>{["Not Started","POC","MVP","In Progress","Active","Production"].map(o=><option key={o}>{o}</option>)}</select>;}
function ASel({v,onChange}){const c=v==="Complete"?C.green:v==="In Progress"?C.amber:C.textD;return <select value={v} onChange={e=>onChange(e.target.value)} style={{...bst(c,c),background:c+"22"}}>{["Not Started","In Progress","Complete"].map(o=><option key={o}>{o}</option>)}</select>;}
function EI({v,onChange,ph,sx={}}){return <input type="text" value={v||""} onChange={e=>onChange(e.target.value)} placeholder={ph||"—"} style={{background:"transparent",border:"none",borderBottom:`1px dashed ${C.border}`,color:C.text,fontSize:11,width:"100%",padding:"2px 0",outline:"none",...sx}}/>;}
function RBar({v}){const p=v/5*100;const c=v>=4?C.green:v>=2?C.amber:C.red;return <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{flex:1,height:5,background:C.navy,borderRadius:3,overflow:"hidden"}}><div style={{width:`${p}%`,height:"100%",background:c,borderRadius:3}}/></div><span style={{fontSize:10,fontWeight:700,color:c,minWidth:12}}>{v}</span></div>;}
function SC({label,value,sub,color=C.teal,onClick}){return <div onClick={onClick} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"11px 14px",flex:1,minWidth:110,cursor:onClick?"pointer":"default",transition:"all 0.15s"}} onMouseEnter={e=>{if(onClick){e.currentTarget.style.borderColor=C.teal;e.currentTarget.style.transform="translateY(-1px)";}}} onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.transform="none";}}><div style={{fontSize:9,color:C.textM,textTransform:"uppercase",letterSpacing:1,marginBottom:2}}>{label}</div><div style={{fontSize:24,fontWeight:800,color,lineHeight:1.1}}>{value}</div>{sub&&<div style={{fontSize:9,color:C.textD,marginTop:2}}>{sub}</div>}</div>;}

// ═══════════ TAB 1: LANDING ═══════════
function T1({uc,act,dom,go}){
  if(!uc||!act||!dom||uc.length===0) return <div style={{color:"#94a3b8",padding:20}}>Loading data...</div>;
  const bS=s=>uc.filter(u=>u.status===s).length;const bR=r=>uc.filter(u=>u.dataRAG===r).length;
  const avg=(uc.reduce((a,u)=>a+u.readiness,0)/uc.length).toFixed(1);
  const pending=act.filter(a=>a.status==="Not Started").length;
  return <div>
    <div style={{textAlign:"center",margin:"4px 0 16px"}}><div style={{fontSize:9,color:C.tealL,textTransform:"uppercase",letterSpacing:2}}>Strategic Mandate</div><div style={{fontSize:14,color:C.white,fontWeight:300,fontStyle:"italic",marginTop:2}}>"Predict before we react, prevent before we treat, sustain before we expand"</div></div>
    <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:14}}>
      <SC label="Use Cases" value={41} sub="4 pillars" onClick={()=>go(1)}/>
      <SC label="Active/Prod" value={bS("Production")+bS("Active")} sub={`${bS("Not Started")} not started`} color={C.green} onClick={()=>go(1)}/>
      <SC label="Readiness" value={avg} sub="of 5.0" color={parseFloat(avg)<2.5?C.red:C.amber} onClick={()=>go(1)}/>
      <SC label="Pending" value={pending} sub={`of ${act.length}`} color={pending>10?C.red:C.amber} onClick={()=>go(3)}/>
      <SC label="Domains" value={6} sub="AI Platform Factory" color={C.tealL} onClick={()=>go(2)}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:12,cursor:"pointer"}} onClick={()=>go(1)}>
        <div style={{fontSize:11,fontWeight:700,color:C.white,marginBottom:8}}>Phase Progress</div>
        <div style={{display:"flex",gap:5}}>{["Phase 1","Phase 2","Phase 3"].map((ph,i)=>{const n=uc.filter(u=>u.phase===ph).length;const a=uc.filter(u=>u.phase===ph&&u.status!=="Not Started").length;return <div key={ph} style={{flex:1,background:C.navyL,borderRadius:6,padding:8,border:`1px solid ${C.border}`}}><div style={{fontSize:9,color:C.tealL,fontWeight:600}}>{["2025","2026","2027"][i]}</div><div style={{fontSize:18,fontWeight:800,color:C.white}}>{n}</div><div style={{fontSize:9,color:a?C.green:C.textD}}>{a} active</div></div>;})}</div>
      </div>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:12,cursor:"pointer"}} onClick={()=>go(1)}>
        <div style={{fontSize:11,fontWeight:700,color:C.white,marginBottom:8}}>Data Readiness</div>
        {[["GREEN","Ready"],["AMBER","Partial"],["RED","Not Ready"]].map(([r,l])=>{const n=bR(r);return <div key={r} style={{marginBottom:5}}><div style={{display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:1}}><span style={{color:C.textM}}>{l}</span><span style={{color:rc(r),fontWeight:700}}>{n}</span></div><div style={{height:7,background:C.navy,borderRadius:3,overflow:"hidden"}}><div style={{width:`${Math.round(n/41*100)}%`,height:"100%",background:rc(r),borderRadius:3}}/></div></div>;})}
      </div>
    </div>
    <div style={{marginBottom:14}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}><div style={{fontSize:11,fontWeight:700,color:C.white}}>AI Platform Domains</div><button onClick={()=>go(2)} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:4,color:C.tealL,padding:"2px 8px",fontSize:9,cursor:"pointer"}}>View All →</button></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>{dom.map(d=>{const n=uc.filter(u=>u.domain===d.id).length;return <div key={d.id} onClick={()=>go(2)} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:10,cursor:"pointer",borderLeft:`3px solid ${rc(d.rag)}`,transition:"all 0.15s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=C.teal;e.currentTarget.style.transform="translateY(-1px)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.transform="none";}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}><span style={{fontSize:10,fontWeight:700,color:C.white}}>{d.name}</span><RDot v={d.rag} sz={7}/></div><div style={{fontSize:9,color:C.textD,marginBottom:4,lineHeight:1.3}}>{d.mandate.slice(0,65)}...</div><div style={{display:"flex",justifyContent:"space-between",fontSize:9}}><span style={{color:C.textM}}>{n} use cases</span><span style={{color:C.accent}}>{safePlatform(d.platform)}</span></div></div>;})}</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}><span style={{fontSize:11,fontWeight:700,color:C.red}}>▲ Threats</span><button onClick={()=>go(3)} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:4,color:C.tealL,padding:"2px 8px",fontSize:9,cursor:"pointer"}}>All →</button></div>
        {act.filter(a=>a.cat==="Threat").map(t=><div key={t.id} onClick={()=>go(3)} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 0",borderBottom:`1px solid ${C.border}15`,cursor:"pointer"}}><span style={{color:C.red,fontSize:8}}>▲</span><div style={{flex:1}}><div style={{fontSize:10,fontWeight:600,color:C.text}}>{t.title}</div></div><ASel v={t.status} onChange={()=>{}}/></div>)}
      </div>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}><span style={{fontSize:11,fontWeight:700,color:C.teal}}>◆ Priority Actions</span><button onClick={()=>go(3)} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:4,color:C.tealL,padding:"2px 8px",fontSize:9,cursor:"pointer"}}>All →</button></div>
        {act.filter(a=>a.cat==="Priority Action").slice(0,4).map(a=><div key={a.id} onClick={()=>go(3)} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 0",borderBottom:`1px solid ${C.border}15`,cursor:"pointer"}}><span style={{color:C.teal,fontSize:8}}>◆</span><div style={{flex:1}}><div style={{fontSize:10,fontWeight:600,color:C.text}}>{a.title}</div></div><ASel v={a.status} onChange={()=>{}}/></div>)}
      </div>
    </div>
  </div>;
}

// ═══════════ TAB 2: USE CASES ═══════════
function T2({uc,setUc}){
  const[vw,setVw]=useState("pillar");const[fl,setFl]=useState("All");
  const gk=vw==="pillar"?"pillar":vw==="entity"?"entity":"domain";
  const gr={};uc.forEach(u=>{const k=u[gk];if(!gr[k])gr[k]=[];gr[k].push(u);});
  const fo=["All",...new Set(uc.map(u=>u[gk]))];
  const up=(id,f,v)=>{const n=uc.map(u=>u.id===id?{...u,[f]:v}:u);setUc(n);sv(KEYS.uc,n);};
  const fd=fl==="All"?Object.entries(gr):Object.entries(gr).filter(([k])=>k===fl);
  return <div>
    <div style={{display:"flex",gap:5,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
      <span style={{fontSize:9,color:C.textM}}>View:</span>
      {[["pillar","Pillar"],["entity","Entity"],["domain","Domain"]].map(([v,l])=><button key={v} onClick={()=>{setVw(v);setFl("All");}} style={{background:vw===v?C.teal:"transparent",color:vw===v?C.white:C.textM,border:`1px solid ${vw===v?C.teal:C.border}`,borderRadius:6,padding:"3px 11px",fontSize:10,fontWeight:600,cursor:"pointer"}}>{l}</button>)}
      <select value={fl} onChange={e=>setFl(e.target.value)} style={{marginLeft:"auto",background:C.card,color:C.text,border:`1px solid ${C.border}`,borderRadius:6,padding:"3px 7px",fontSize:10,outline:"none"}}>{fo.map(o=><option key={o}>{o}</option>)}</select>
    </div>
    <div style={{display:"flex",gap:7,marginBottom:12}}><SC label="Total" value={uc.length}/><SC label="Active/Prod" value={uc.filter(u=>["Active","Production"].includes(u.status)).length} color={C.green}/><SC label="In Progress" value={uc.filter(u=>["POC","MVP","In Progress"].includes(u.status)).length} color={C.amber}/><SC label="Not Started" value={uc.filter(u=>u.status==="Not Started").length} color={C.red}/></div>
    {fd.map(([g,items])=><div key={g} style={{marginBottom:16}}>
      <div style={{fontSize:11,fontWeight:700,color:C.tealL,marginBottom:5,paddingBottom:3,borderBottom:`1px solid ${C.border}`}}>{g} ({items.length})</div>
      <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
        <thead><tr>{["Use Case","Status","Entity","Tier","Data","Readiness","Owner","90-Day Action"].map(h=><th key={h} style={{textAlign:"left",padding:"4px 6px",color:C.textD,borderBottom:`1px solid ${C.border}`,fontWeight:600,fontSize:9,textTransform:"uppercase",letterSpacing:.4,whiteSpace:"nowrap"}}>{h}</th>)}</tr></thead>
        <tbody>{items.map(u=><tr key={u.id} style={{borderBottom:`1px solid ${C.border}11`}}>
          <td style={{padding:"4px 6px"}}><div style={{fontWeight:600,color:C.text,fontSize:11}}>{u.name}</div><div style={{color:C.textD,fontSize:9}}>{u.desc.slice(0,50)}</div></td>
          <td style={{padding:"4px 6px"}}><SSel v={u.status} onChange={v=>up(u.id,"status",v)}/></td>
          <td style={{padding:"4px 6px",color:C.textM,fontSize:10}}>{u.entity}</td>
          <td style={{padding:"4px 6px",color:C.textD,fontSize:9}}>{u.riskTier}</td>
          <td style={{padding:"4px 6px"}}><RSel v={u.dataRAG} onChange={v=>up(u.id,"dataRAG",v)}/></td>
          <td style={{padding:"4px 6px",minWidth:75}}><RBar v={u.readiness}/><select value={u.readiness} onChange={e=>up(u.id,"readiness",parseInt(e.target.value))} style={{background:"transparent",color:C.textD,border:"none",fontSize:9,cursor:"pointer",outline:"none"}}>{[1,2,3,4,5].map(n=><option key={n} value={n}>Set: {n}</option>)}</select></td>
          <td style={{padding:"4px 6px",minWidth:85}}><EI v={u.owner} onChange={v=>up(u.id,"owner",v)} ph="Assign..."/></td>
          <td style={{padding:"4px 6px",color:C.textD,fontSize:9,maxWidth:130}}>{u.action90}</td>
        </tr>)}</tbody>
      </table></div>
    </div>)}
  </div>;
}

// ═══════════ TAB 3: DOMAINS ═══════════
function T3({dom,setDom,uc}){
  const up=(id,f,v)=>{const n=dom.map(d=>d.id===id?{...d,[f]:v}:d);setDom(n);sv(KEYS.dom,n);};
  const dn={D1:"Clinical Intelligence",D2:"Population Health",D3:"Operational Intelligence",D4:"VBC & Financial",D5:"Data Foundation",D6:"Governance & Enablement"};
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>{dom.map(d=>{const n=uc.filter(u=>u.domain===d.id).length;const ss={};uc.filter(u=>u.domain===d.id).forEach(u=>{ss[u.status]=(ss[u.status]||0)+1;});return <div key={d.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:12,borderLeft:`4px solid ${rc(d.rag)}`}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}><div><span style={{fontSize:9,color:C.tealL,fontWeight:700}}>{d.id}</span><span style={{fontSize:12,fontWeight:700,color:C.white,marginLeft:5}}>{d.name}</span></div><RSel v={d.rag} onChange={v=>up(d.id,"rag",v)}/></div>
      <div style={{fontSize:10,color:C.textM,marginBottom:7}}>{d.mandate}</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5,fontSize:9,marginBottom:6}}><div><span style={{color:C.textD}}>Platform: </span><span style={{color:C.accent}}>{d.platform}</span></div><div><span style={{color:C.textD}}>Use Cases: </span><span style={{color:C.white,fontWeight:700}}>{n}</span>{Object.entries(ss).map(([st,c])=><span key={st} style={{marginLeft:3,color:sc(st),fontSize:8}}>({c})</span>)}</div></div>
      <div style={{fontSize:9,marginBottom:3}}><span style={{color:C.textD}}>Local: </span><span style={{color:C.text}}>{d.local}</span></div>
      <div style={{fontSize:9,marginBottom:5}}><span style={{color:C.textD}}>International: </span><span style={{color:C.text}}>{d.intl}</span></div>
      <textarea value={d.tech} onChange={e=>up(d.id,"tech",e.target.value)} style={{width:"100%",background:C.navyL,color:C.text,border:`1px solid ${C.border}`,borderRadius:4,padding:5,fontSize:9,resize:"vertical",minHeight:32,outline:"none",fontFamily:"inherit"}}/>
      {d.deps.length>0&&<div style={{fontSize:8,color:C.textD,marginTop:3}}>Depends on: <span style={{color:C.amber}}>{d.deps.map(x=>dn[x]||x).join(", ")}</span></div>}
    </div>;})}</div>
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:12}}>
      <div style={{fontSize:11,fontWeight:700,color:C.white,marginBottom:8}}>Domain Dependencies</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>{[{f:"D6",t:"All domains",l:"enables all"},{f:"D5",t:"D1, D2, D3",l:"data feeds"},{f:"D4",t:"D2",l:"bidirectional"},{f:"D3",t:"D1",l:"frees capacity"},{f:"D4",t:"All domains",l:"self-financing"}].map((a,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:7,padding:"4px 7px",background:C.navyL,borderRadius:4}}><span style={{fontSize:10,fontWeight:700,color:C.tealL,minWidth:20}}>{a.f}</span><span style={{color:C.textD}}>→</span><span style={{fontSize:10,fontWeight:600,color:C.accent}}>{a.t}</span><span style={{fontSize:9,color:C.textM,marginLeft:"auto"}}>{a.l}</span></div>)}</div>
    </div>
  </div>;
}

// ═══════════ TAB 4: ACTIONS TABLE ═══════════
function T4({act,setAct}){
  const up=(id,f,v)=>{const n=act.map(a=>a.id===id?{...a,[f]:v}:a);setAct(n);sv(KEYS.act,n);};
  const secs=[{t:"Threats / Structural Issues",items:act.filter(a=>a.cat==="Threat"),c:C.red,i:"▲"},{t:"Priority Actions",items:act.filter(a=>a.cat==="Priority Action"),c:C.teal,i:"◆"},{t:"Areas for Improvement",items:act.filter(a=>a.cat==="Improvement"),c:C.amber,i:"●"}];
  return <div>
    {secs.map(sec=><div key={sec.t} style={{marginBottom:20}}>
      <div style={{fontSize:12,fontWeight:700,color:sec.c,marginBottom:6,paddingBottom:3,borderBottom:`2px solid ${sec.c}33`,display:"flex",alignItems:"center",gap:5}}><span>{sec.i}</span>{sec.t}<span style={{fontSize:10,fontWeight:400,color:C.textD}}>({sec.items.length})</span></div>
      <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
        <thead><tr>{["","Title","Description","Why","How","Status","Owner","Target"].map(h=><th key={h} style={{textAlign:"left",padding:"5px 6px",color:C.textD,borderBottom:`1px solid ${C.border}`,fontWeight:600,fontSize:8,textTransform:"uppercase",letterSpacing:.4,whiteSpace:"nowrap"}}>{h}</th>)}</tr></thead>
        <tbody>{sec.items.map(a=>{const pct=a.status==="Complete"?100:a.status==="In Progress"?50:0;return <tr key={a.id} style={{borderBottom:`1px solid ${C.border}11`}}>
          <td style={{padding:"5px 3px",width:16}}><span style={{color:sec.c,fontSize:9}}>{sec.i}</span></td>
          <td style={{padding:"5px 6px",minWidth:120}}><div style={{fontWeight:700,color:C.white,fontSize:10}}>{a.title}</div></td>
          <td style={{padding:"5px 6px",color:C.textM,maxWidth:180,fontSize:9}}>{a.desc}</td>
          <td style={{padding:"5px 6px",color:C.text,maxWidth:150,fontSize:9}}>{a.why}</td>
          <td style={{padding:"5px 6px",color:C.textM,maxWidth:160,fontSize:9}}>{a.how}</td>
          <td style={{padding:"5px 6px",minWidth:95}}><ASel v={a.status} onChange={v=>up(a.id,"status",v)}/><div style={{marginTop:3,height:4,background:C.navy,borderRadius:2,overflow:"hidden"}}><div style={{width:`${pct}%`,height:"100%",background:pct===100?C.green:pct>0?C.amber:C.border,borderRadius:2,transition:"width 0.3s"}}/></div></td>
          <td style={{padding:"5px 6px",minWidth:90}}><EI v={a.owner} onChange={v=>up(a.id,"owner",v)} ph="Assign..."/></td>
          <td style={{padding:"5px 6px"}}><input type="date" value={a.target||""} onChange={e=>up(a.id,"target",e.target.value)} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:4,color:C.text,padding:"2px 4px",fontSize:9,outline:"none"}}/></td>
        </tr>;})}</tbody>
      </table></div>
    </div>)}
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:10,display:"flex",gap:14,justifyContent:"center"}}>{[["Complete",act.filter(a=>a.status==="Complete").length,C.green],["In Progress",act.filter(a=>a.status==="In Progress").length,C.amber],["Not Started",act.filter(a=>a.status==="Not Started").length,C.red]].map(([l,n,c])=><div key={l} style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:9,height:9,borderRadius:9,background:c}}/><span style={{fontSize:10,color:C.textM}}>{l}:</span><span style={{fontSize:12,fontWeight:700,color:c}}>{n}</span></div>)}</div>
  </div>;
}

// ═══════════ MAIN ═══════════
export default function App(){
  const[tab,setTab]=useState(0);const[uc,setUc]=useState(DEFAULT_USE_CASES);const[dom,setDom]=useState(DEFAULT_DOMAINS);const[act,setAct]=useState(DEFAULT_ACTIONS);const[ok,setOk]=useState(false);
  useEffect(()=>{const u=ld(KEYS.uc,DEFAULT_USE_CASES);const d=ld(KEYS.dom,DEFAULT_DOMAINS);const a=ld(KEYS.act,DEFAULT_ACTIONS);setUc(u);setDom(d);setAct(a);setOk(true);},[]);
  const rst=()=>{if(confirm("Reset all data?")){setUc(DEFAULT_USE_CASES);setDom(DEFAULT_DOMAINS);setAct(DEFAULT_ACTIONS);sv(KEYS.uc,DEFAULT_USE_CASES);sv(KEYS.dom,DEFAULT_DOMAINS);sv(KEYS.act,DEFAULT_ACTIONS);}};
  const tabs=[{l:"Command Center",i:"◈"},{l:"Use Cases",i:"◉"},{l:"Platform Domains",i:"⬡"},{l:"Strategic Actions",i:"◆"}];
  if(!ok)return <div style={{background:C.bg,minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",color:C.tealL,fontSize:12}}>Loading...</div>;
  return <div style={{background:C.bg,minHeight:"100vh",fontFamily:"'Segoe UI',system-ui,sans-serif",color:C.text}}>
    <div style={{background:`linear-gradient(135deg,${C.navy},${C.navyL})`,borderBottom:`1px solid ${C.border}`,padding:"12px 18px",display:"flex",alignItems:"center",justifyContent:"space-between"}}><div><div style={{fontSize:8,color:C.tealL,textTransform:"uppercase",letterSpacing:2,fontWeight:600}}>MOH • DAIO</div><div style={{fontSize:16,fontWeight:800,color:C.white}}>AI Strategy Command Center</div></div><div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:8,color:C.textD}}>National AI Strategy for Health 2025–2027</span><button onClick={rst} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:4,color:C.textD,padding:"2px 7px",fontSize:9,cursor:"pointer"}}>Reset</button></div></div>
    <div style={{background:C.navy,borderBottom:`1px solid ${C.border}`,display:"flex",padding:"0 18px"}}>{tabs.map((t,i)=><button key={i} onClick={()=>setTab(i)} style={{background:"transparent",border:"none",borderBottom:tab===i?`2px solid ${C.teal}`:"2px solid transparent",color:tab===i?C.white:C.textD,padding:"8px 16px",fontSize:10,fontWeight:tab===i?700:500,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}><span style={{fontSize:12}}>{t.i}</span>{t.l}</button>)}</div>
    <div style={{padding:"16px 18px",maxWidth:1100,margin:"0 auto"}}>
      {tab===0&&<T1 uc={uc} act={act} dom={dom} go={setTab}/>}
      {tab===1&&<T2 uc={uc} setUc={setUc}/>}
      {tab===2&&<T3 dom={dom} setDom={setDom} uc={uc}/>}
      {tab===3&&<T4 act={act} setAct={setAct}/>}
    </div>
  </div>;
}
