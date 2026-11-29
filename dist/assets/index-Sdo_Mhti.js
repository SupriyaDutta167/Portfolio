(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();class Ul{masterVolume;padVolume;ctx=null;masterGain=null;padGain=null;padFilter=null;padLfo=null;padLfoGain=null;padVoices=[];muted=!0;disposed=!1;lastHoverAt=0;handleVisibilityBound=()=>this.onVisibilityChange();constructor(e={}){this.masterVolume=Math.min(1,Math.max(0,e.masterVolume??.75)),this.padVolume=Math.min(1,Math.max(0,e.padVolume??.055)),typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityBound)}isMuted(){return this.muted}toggle(){return this.setMuted(!this.muted),!this.muted}setMuted(e){if(!(this.disposed||this.muted===e))if(this.muted=e,e){if(this.ctx&&this.masterGain&&this.padGain){const t=this.ctx.currentTime;this.padGain.gain.cancelScheduledValues(t),this.padGain.gain.setTargetAtTime(1e-4,t,.14),this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.08)}}else{if(this.ensureContext(),!this.ctx||!this.masterGain||!this.padGain){this.muted=!0;return}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.masterVolume,t,.06),this.padGain.gain.cancelScheduledValues(t),this.padGain.gain.setTargetAtTime(this.padVolume,t,.45)}}playHover(){if(this.muted||this.disposed)return;const e=performance.now();if(e-this.lastHoverAt<45)return;this.lastHoverAt=e;const t=this.ensureActiveContext();if(!t||!this.masterGain)return;const n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.type="sine",i.frequency.setValueAtTime(980,n),i.frequency.exponentialRampToValueAtTime(1340,n+.032),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.028,n+.006),r.gain.exponentialRampToValueAtTime(1e-4,n+.042),i.connect(r),r.connect(this.masterGain),i.start(n),i.stop(n+.048)}playClick(){if(this.muted||this.disposed)return;const e=this.ensureActiveContext();if(!e||!this.masterGain)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(280,t),n.frequency.exponentialRampToValueAtTime(92,t+.048),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.004),i.gain.exponentialRampToValueAtTime(1e-4,t+.056),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.062);const r=e.createOscillator(),a=e.createGain();r.type="sine",r.frequency.setValueAtTime(1620,t),r.frequency.exponentialRampToValueAtTime(740,t+.018),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.032,t+.002),a.gain.exponentialRampToValueAtTime(1e-4,t+.022),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.026)}playSuccess(){if(this.muted||this.disposed)return;const e=this.ensureActiveContext();if(!e||!this.masterGain)return;const t=e.currentTime;[587.33,739.99,880,1318.51].forEach((i,r)=>{const a=t+r*.055,o=e.createOscillator(),l=e.createGain();o.type=r%2===0?"sine":"triangle",o.frequency.setValueAtTime(i,a),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(.042/(1+r*.18),a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(l),l.connect(this.masterGain),o.start(a),o.stop(a+.36)})}ensureActiveContext(){return this.ensureContext(),this.ctx?(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx):null}ensureContext(){if(this.ctx||this.disposed||typeof window>"u")return;const e=window.AudioContext??window.webkitAudioContext;if(e)try{const t=new e,n=t.currentTime,i=t.createDynamicsCompressor();i.threshold.setValueAtTime(-18,n),i.knee.setValueAtTime(12,n),i.ratio.setValueAtTime(4,n),i.attack.setValueAtTime(.005,n),i.release.setValueAtTime(.15,n),i.connect(t.destination);const r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.connect(i);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(420,n),a.Q.setValueAtTime(.85,n);const o=t.createGain();o.gain.setValueAtTime(1e-4,n),a.connect(o),o.connect(r);const l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.setValueAtTime(.11,n),c.gain.setValueAtTime(110,n),l.connect(c),c.connect(a.frequency),l.start(n);const d=[{freq:146.83,type:"sine",detune:0,level:.42},{freq:220,type:"triangle",detune:-4,level:.24},{freq:329.63,type:"sine",detune:3,level:.2},{freq:369.99,type:"sine",detune:-2,level:.14}].map(f=>{const p=t.createOscillator(),g=t.createGain();return p.type=f.type,p.frequency.setValueAtTime(f.freq,n),p.detune.setValueAtTime(f.detune,n),g.gain.setValueAtTime(f.level,n),p.connect(g),g.connect(a),p.start(n),{oscillator:p,gain:g}});this.ctx=t,this.masterGain=r,this.padGain=o,this.padFilter=a,this.padLfo=l,this.padLfoGain=c,this.padVoices=d}catch{this.ctx=null}}onVisibilityChange(){if(!this.ctx||!this.padGain||this.muted||this.disposed)return;const e=this.ctx.currentTime;document.hidden?(this.padGain.gain.cancelScheduledValues(e),this.padGain.gain.setTargetAtTime(1e-4,e,.15)):(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.padGain.gain.cancelScheduledValues(e),this.padGain.gain.setTargetAtTime(this.padVolume,e,.45))}dispose(){if(!this.disposed){this.disposed=!0,this.muted=!0,typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityBound);for(const e of this.padVoices)try{e.oscillator.stop(),e.oscillator.disconnect(),e.gain.disconnect()}catch{}this.padVoices=[];try{this.padLfo?.stop(),this.padLfo?.disconnect(),this.padLfoGain?.disconnect(),this.padFilter?.disconnect(),this.padGain?.disconnect(),this.masterGain?.disconnect()}catch{}this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.masterGain=null,this.padGain=null,this.padFilter=null,this.padLfo=null,this.padLfoGain=null}}}const mt={title:"Supriya Dutta - Software & Cloud Engineer (AWS, AI & WebGL)",shortTitle:"Supriya Dutta",subtitle:"SDE Intern @ Amazon · Cloud, Search & AI Systems",brandRole:"AWS · AI · WebGL",tagline:{en:"Engineering low-latency search infrastructure, resilient AWS serverless pipelines, and autonomous AI SRE systems.",hi:"कम-विलंबता सर्च इन्फ्रास्ट्रक्चर, लचीली AWS सर्वरलेस पाइपलाइन और स्वायत्त AI SRE सिस्टम का निर्माण।"},availabilityBadge:{en:"SDE Intern @ Amazon · Open to SWE & Cloud roles",hi:"SDE इंटर्न @ Amazon · SWE और क्लाउड भूमिकाओं के लिए उपलब्ध"},linkedinUrl:"https://www.linkedin.com/in/dsupriya167/",linkedinHandle:"linkedin.com/in/dsupriya167",githubUrl:"https://github.com/SupriyaDutta167",githubHandle:"github.com/SupriyaDutta167",location:{en:"Chandigarh, India · Remote Worldwide",hi:"चंडीगढ़, भारत · रिमोट वर्ल्डवाइड"},languageToggle:{en:{code:"en",shortLabel:"EN",label:"English",ariaLabel:"Switch language to English"},hi:{code:"hi",shortLabel:"HI",label:"हिन्दी",ariaLabel:"भाषा हिन्दी में बदलें"}},copyright:{en:"© 2026 Supriya Dutta. Built with Three.js, TypeScript & GLSL.",hi:"© 2026 सुप्रिया दत्ता। Three.js, TypeScript और GLSL के साथ निर्मित।"}},Ts=[{id:"home",href:"#home",label:{en:"Home",hi:"होम"},indexCode:"01"},{id:"about",href:"#about",label:{en:"Experience",hi:"अनुभव"},indexCode:"02"},{id:"projects",href:"#projects",label:{en:"Projects",hi:"प्रोजेक्ट्स"},indexCode:"03"},{id:"lab",href:"#lab",label:{en:"Skills & Impact",hi:"कौशल"},indexCode:"04"},{id:"contact",href:"#contact",label:{en:"Contact",hi:"संपर्क"},indexCode:"05"}],yt={eyebrow:"SDE INTERN @ AMAZON · AWS & AI SYSTEMS",headline:"Supriya Dutta",subheadline:{en:"Computer Science & Cloud Systems Engineer cutting Elasticsearch costs by ~60%, slashing query latency by 83%, hardening AWS serverless pipelines, and shipping AI-powered SRE & full-stack systems.",hi:"कंप्यूटर साइंस और क्लाउड सिस्टम्स इंजीनियर — Elasticsearch लागत में ~60% और क्वेरी विलंबता में 83% की कमी, AWS सर्वरलेस पाइपलाइनों का सुदृढ़ीकरण, और AI-आधारित SRE व फुल-स्टैक सिस्टम निर्माण।"},primaryCta:{id:"hero-explore-work",label:{en:"Explore GitHub projects",hi:"GitHub प्रोजेक्ट्स देखें"},href:"#projects"},secondaryCta:{id:"hero-get-in-touch",label:{en:"Connect & inquire",hi:"संपर्क करें"},href:"#contact"},telemetryReadout:"AWS Lambda · Elasticsearch · Python · Java · AI Agents",scrollHint:{en:"Scroll to inspect experience & systems",hi:"अनुभव और सिस्टम देखने के लिए स्क्रॉल करें"}},Fl=[{id:"aws-cloud",title:{en:"AWS & Cloud Infra",hi:"AWS और क्लाउड इन्फ्रा"},subtitle:{en:"Serverless pipelines, IaC & zero-downtime migrations",hi:"सर्वरलेस पाइपलाइन, IaC और ज़ीरो-डाउनटाइम माइग्रेशन"},iconKey:"nodejs",accentToken:"--color-accent-green",skills:[{name:"AWS Lambda",proficiency:"Production"},{name:"DynamoDB Streams",proficiency:"Production"},{name:"S3",proficiency:"Core"},{name:"CloudFormation",proficiency:"Production"},{name:"CloudWatch",proficiency:"Specialist"},{name:"io1 → gp3 Storage Tuning",proficiency:"Specialist"}]},{id:"search-observability",title:{en:"Search & Observability",hi:"सर्च और ऑब्ज़र्वेबिलिटी"},subtitle:{en:"Elasticsearch performance, load testing & SRE reliability",hi:"Elasticsearch प्रदर्शन, लोड टेस्टिंग और SRE विश्वसनीयता"},iconKey:"webgl",accentToken:"--color-accent-blue",skills:[{name:"Elasticsearch",proficiency:"Specialist"},{name:"Shard Pruning & Query Tuning",proficiency:"Specialist"},{name:"Locust Load Testing",proficiency:"Production"},{name:"180-Day Performance Dashboards",proficiency:"Production"},{name:"Ticketed CloudWatch Alarms",proficiency:"Specialist"},{name:"TLS & CI/CD Recovery",proficiency:"Production"}]},{id:"languages-ai-web",title:{en:"Languages, AI & Web",hi:"भाषाएँ, AI और वेब"},subtitle:{en:"Autonomous RCA agents, backend APIs & full-stack apps",hi:"स्वायत्त RCA एजेंट, बैकएंड API और फुल-स्टैक ऐप्स"},iconKey:"motion",accentToken:"--color-accent-cyan",skills:[{name:"Python",proficiency:"Core"},{name:"Java / Spring Boot",proficiency:"Core"},{name:"AI Agents (RCA & FinOps)",proficiency:"Specialist"},{name:"React & TypeScript",proficiency:"Core"},{name:"Flask & REST APIs",proficiency:"Production"},{name:"Three.js / WebGL",proficiency:"Production"}]}],kl=[{id:"es-cluster-cost",metric:"~60% Cost Cut",domain:"Elasticsearch",summary:{en:"Cut Elasticsearch cost ~60% by retiring a duplicate internet-facing cluster, mapping every consumer from 365 days of logs and moving all traffic to a private multi-AZ cluster with zero customer impact.",hi:"365 दिनों के लॉग से हर उपभोक्ता को मैप करके और डुप्लिकेट इंटरनेट-फेसिंग क्लस्टर को हटाकर सभी ट्रैफिक को निजी मल्टी-AZ क्लस्टर में ले जाकर Elasticsearch लागत ~60% कम की (शून्य ग्राहक प्रभाव)।"}},{id:"es-shard-pruning",metric:"480 → 83 ms",domain:"Query Pruning",summary:{en:"Reduced query latency 83% (480 ms → 83 ms) and shards searched per lookup from 368 to 4, by moving filters to the top-level query to enable shard pruning, with byte-identical results.",hi:"शार्ड प्रूनिंग सक्षम करने के लिए फ़िल्टर को टॉप-लेवल क्वेरी में ले जाकर क्वेरी विलंबता 83% (480 ms → 83 ms) और प्रति लुकअप खोजे गए शार्ड 368 से घटाकर 4 किए, बाइट-समान परिणामों के साथ।"}},{id:"es-locust-migration",metric:"1.8M / month",domain:"Locust Load Test",summary:{en:"Migrated 1.8M searches/month to the private cluster with identical output, by load testing peak traffic with Locust and comparing both clusters before each switch.",hi:"पीक ट्रैफिक पर Locust से लोड टेस्टिंग कर और हर स्विच से पहले दोनों क्लस्टर के आउटपुट की तुलना करके 1.8M सर्च/माह को समान परिणामों के साथ निजी क्लस्टर में माइग्रेट किया।"}},{id:"shared-client-redirect",metric:"11 Workers → 1 Edit",domain:"Shared Library",summary:{en:"Moved 11 test workers off direct cluster access with 1 change instead of 13, by adding a redirect in a shared client library.",hi:"शेयर्ड क्लाइंट लाइब्रेरी में रीडायरेक्ट जोड़कर 13 के बजाय केवल 1 बदलाव के साथ 11 टेस्ट वर्कर्स को डायरेक्ट क्लस्टर एक्सेस से हटाया।"}},{id:"oncall-time-bound",metric:"58% Faster · 0 Loss",domain:"Reliability",summary:{en:"Removed the top on-call ticket driver (~17/year) and made lookups 58% faster, by adding a time bound validated on 9,758 items with zero data loss.",hi:"9,758 आइटम पर मान्य टाइम बाउंड जोड़कर प्रमुख ऑन-कॉल टिकट कारण (~17/वर्ष) समाप्त किया और शून्य डेटा हानि के साथ लुकअप 58% तेज़ किए।"}},{id:"io1-gp3-migration",metric:"~89% Storage Cut",domain:"AWS FinOps",summary:{en:"Lowered storage and IOPS cost ~89% with zero downtime, by migrating 12 nodes from io1 to gp3 in place under go/no-go latency limits.",hi:"गो/नो-गो विलंबता सीमाओं के भीतर 12 नोड्स को io1 से gp3 में इन-प्लेस माइग्रेट करके ज़ीरो डाउनटाइम के साथ स्टोरेज और IOPS लागत ~89% कम की।"}},{id:"s3-dynamodb-streams",metric:"40% Fewer S3 Calls",domain:"AWS Lambda",summary:{en:"Cut S3 requests 40% and stopped 2 recurring alarms, by removing a redundant S3 call and isolating per-record failures in a DynamoDB Streams pipeline.",hi:"अनावश्यक S3 कॉल हटाकर और DynamoDB Streams पाइपलाइन में प्रति-रिकॉर्ड विफलताओं को अलग करके S3 अनुरोध 40% कम किए और 2 आवर्ती अलार्म रोके।"}},{id:"sev3-ai-rca",metric:"AI First-Pass RCA",domain:"AI Agents",summary:{en:"Reduced on-call triage effort on every Sev-3 ticket, by setting up an AI agent that posts an automatic first-pass RCA comment with likely cause and next steps.",hi:"संभावित कारण और अगले कदमों के साथ स्वचालित फ़र्स्ट-पास RCA टिप्पणी पोस्ट करने वाला AI एजेंट स्थापित करके हर Sev-3 टिकट पर ऑन-कॉल ट्रायेज प्रयास कम किया।"}},{id:"cloudwatch-observability",metric:"0 False Tickets",domain:"CloudWatch",summary:{en:"Added 10+ ticketed alarms with 0 false tickets over a 60-day replay, plus 180-day performance dashboards.",hi:"60-दिवसीय रीप्ले पर 0 गलत टिकट के साथ 10+ टिकट किए गए अलार्म और 180-दिवसीय प्रदर्शन डैशबोर्ड जोड़े।"}},{id:"sev2-tls-cicd",metric:"Sev-2 & CI/CD Fix",domain:"Production Ops",summary:{en:"Resolved a Sev-2 production TLS certificate expiry with zero downtime, and unblocked a CI/CD pipeline that had not deployed to prod in over a year.",hi:"ज़ीरो डाउनटाइम के साथ Sev-2 प्रोडक्शन TLS प्रमाणपत्र समाप्ति हल की और एक साल से अधिक समय से रुकी CI/CD पाइपलाइन को अनब्लॉक किया।"}}],sn={eyebrow:{en:"EXPERIENCE & ENGINEERING IMPACT",hi:"अनुभव और इंजीनियरिंग प्रभाव"},heading:{en:"Building high-reliability cloud systems, fast search & AI tooling.",hi:"उच्च-विश्वसनीयता क्लाउड सिस्टम, तेज़ सर्च और AI टूलिंग का निर्माण।"},bio:{en:["I am Supriya Dutta, an SDE Intern at Amazon and Computer Science student at Chandigarh University focused on distributed search, serverless AWS infrastructure, observability, and AI-assisted reliability engineering.","In production, I have driven major cost and latency wins across Elasticsearch and AWS — cutting cluster costs by ~60%, reducing query latency by 83% (480 ms to 83 ms), migrating 12 nodes from io1 to gp3 for ~89% storage savings, and cutting S3 requests by 40% in DynamoDB Streams pipelines.","Beyond production infrastructure, I build autonomous SRE/FinOps agents in Java and Python, real-time AI vision tools for embedded hardware, and full-stack web applications."],hi:["मैं सुप्रिया दत्ता हूँ — Amazon में SDE इंटर्न और चंडीगढ़ विश्वविद्यालय में कंप्यूटर साइंस की छात्रा। मेरा कार्य वितरित सर्च, सर्वरलेस AWS इन्फ्रास्ट्रक्चर, ऑब्ज़र्वेबिलिटी और AI-सहायता प्राप्त विश्वसनीयता इंजीनियरिंग पर केंद्रित है।","प्रोडक्शन में मैंने Elasticsearch और AWS पर बड़े लागत और विलंबता सुधार किए हैं — क्लस्टर लागत ~60% घटाई, क्वेरी विलंबता 83% (480 ms से 83 ms) कम की, io1 से gp3 माइग्रेशन द्वारा ~89% स्टोरेज बचत हासिल की, और DynamoDB Streams पाइपलाइन में S3 अनुरोध 40% कम किए।","प्रोडक्शन इन्फ्रास्ट्रक्चर के साथ-साथ मैं Java और Python में स्वायत्त SRE/FinOps एजेंट, एम्बेडेड हार्डवेयर के लिए रीयल-टाइम AI विज़न टूल और फुल-स्टैक वेब एप्लिकेशन भी बनाती हूँ।"]},stats:[{id:"es-cost",value:"~60%",label:{en:"Elasticsearch cost cut",hi:"Elasticsearch लागत में कमी"},detail:{en:"Retired duplicate cluster across 365 days of logs",hi:"365 दिनों के लॉग मैपिंग से डुप्लिकेट क्लस्टर हटाया"},accentToken:"--color-accent-blue"},{id:"query-latency",value:"83%",label:{en:"Query latency drop",hi:"क्वेरी विलंबता में गिरावट"},detail:{en:"480 ms → 83 ms · Shards pruned 368 → 4",hi:"480 ms → 83 ms · शार्ड 368 → 4"},accentToken:"--color-accent-cyan"},{id:"storage-savings",value:"~89%",label:{en:"Storage & IOPS savings",hi:"स्टोरेज और IOPS बचत"},detail:{en:"12 nodes migrated io1 → gp3 with zero downtime",hi:"ज़ीरो डाउनटाइम के साथ 12 नोड्स io1 → gp3"},accentToken:"--color-accent-green"},{id:"s3-requests",value:"40%",label:{en:"S3 requests reduced",hi:"S3 अनुरोधों में कमी"},detail:{en:"DynamoDB Streams isolation + 2 alarms stopped",hi:"DynamoDB Streams आइसोलेशन + 2 अलार्म बंद"},accentToken:"--color-hologram-bottom"}],experienceTitle:{en:"Production Experience & Verified Outcomes",hi:"प्रोडक्शन अनुभव और प्रमाणित परिणाम"},experienceSubtitle:{en:"SDE Intern @ Amazon · LinkedIn Production Highlights",hi:"SDE इंटर्न @ Amazon · प्रोडक्शन उपलब्धियाँ"},experiences:kl,skillGroups:Fl},Ol=[{id:"autonomous-sre-finops-agent",slug:"autonomous-sre-finops-agent",indexCode:"01",title:"Autonomous SRE & FinOps Agent",category:"Cloud & AI",year:"2026",role:{en:"Creator & Cloud AI Engineer",hi:"निर्माता एवं क्लाउड AI इंजीनियर"},summary:{en:"AI-powered autonomous SRE and FinOps agent built in Java that uses Gemini to analyze cloud telemetry, safely recommend and execute infrastructure actions, verify outcomes, and optimize cloud spend.",hi:"Java में निर्मित AI-संचालित स्वायत्त SRE और FinOps एजेंट जो क्लाउड टेलीमेट्री का विश्लेषण करने, सुरक्षित इन्फ्रास्ट्रक्चर कार्रवाइयों की सिफारिश व निष्पादन करने और क्लाउड लागत अनुकूलित करने के लिए Gemini का उपयोग करता है।"},challenge:{en:"Automate incident triage and cloud cost optimization without risking unsafe production mutations when telemetry signals spike.",hi:"टेलीमेट्री स्पाइक के दौरान असुरक्षित प्रोडक्शन बदलावों के जोखिम के बिना घटना ट्रायेज और क्लाउड लागत अनुकूलन को स्वचालित करना।"},solution:{en:"Designed a guarded action loop combining Gemini reasoning over telemetry traces, policy validation before execution, and post-action verification checks.",hi:"टेलीमेट्री ट्रेस पर Gemini तर्क, निष्पादन से पहले नीति सत्यापन और कार्रवाई के बाद परिणाम सत्यापन जांच को जोड़ने वाला सुरक्षित एक्शन लूप डिज़ाइन किया।"},metrics:[{label:{en:"Primary runtime",hi:"मुख्य रनटाइम"},value:"Java"},{label:{en:"AI reasoning",hi:"AI इंजन"},value:"Gemini"},{label:{en:"Workflow",hi:"कार्यप्रवाह"},value:"Verify Loop"}],stack:["Java","AI Agents","Gemini","FinOps","Cloud Telemetry"],accentToken:"--color-accent-orange",liveUrl:"https://github.com/SupriyaDutta167/autonomous-sre-finops-agent",repoUrl:"https://github.com/SupriyaDutta167/autonomous-sre-finops-agent",visualTheme:{imageUrl:"/images/projects/sre-finops-agent.jpg",accentName:"orange",pattern:"telemetry-nodes",primaryToken:"--color-accent-orange",secondaryToken:"--color-accent-cyan",surfaceToken:"--color-bg-hero",thumbnailAlt:{en:"Autonomous SRE and FinOps agent telemetry decision graph",hi:"स्वायत्त SRE और FinOps एजेंट टेलीमेट्री निर्णय ग्राफ़"},svgViewBox:"0 0 640 400",gallery:[{id:"sre-frame-1",title:{en:"Telemetry Analysis Graph",hi:"टेलीमेट्री विश्लेषण ग्राफ़"},caption:{en:"Ingests cloud metrics and anomalies into structured Gemini RCA context.",hi:"क्लाउड मेट्रिक्स और विसंगतियों को संरचित Gemini RCA संदर्भ में संसाधित करता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"RCA + FinOps",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-cyan"},{id:"sre-frame-2",title:{en:"Guarded Execution Pipeline",hi:"सुरक्षित निष्पादन पाइपलाइन"},caption:{en:"Validates action safety constraints before applying infrastructure changes.",hi:"इन्फ्रास्ट्रक्चर बदलाव लागू करने से पहले सुरक्षा बाधाओं की पुष्टि करता है।"},variant:"architecture",aspectRatio:"16/10",highlightMetric:"Safe Guardrails",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-green"},{id:"sre-frame-3",title:{en:"Outcome Verification Loop",hi:"परिणाम सत्यापन लूप"},caption:{en:"Confirms latency, error rates, and cost deltas after remediation.",hi:"सुधार के बाद विलंबता, त्रुटि दर और लागत में अंतर की पुष्टि करता है।"},variant:"render",aspectRatio:"4/3",highlightMetric:"Closed-Loop",primaryToken:"--color-accent-cyan",secondaryToken:"--color-text-cobalt"}]}},{id:"microplastic-detector",slug:"microplastic-detector",indexCode:"02",title:"MicroplasticDetector (AI + ESP32-CAM)",category:"Cloud & AI",year:"2026",role:{en:"Full-Stack & AI Vision Developer",hi:"फुल-स्टैक एवं AI विज़न डेवलपर"},summary:{en:"AI-powered microplastic detector supporting live video feeds (ESP32-CAM, microscopic, or phone cameras) and image uploads. Built with Flask + React to analyze water quality, log data, and alert on unsafe levels.",hi:"लाइव वीडियो फ़ीड (ESP32-CAM, माइक्रोस्कोपिक या फोन कैमरा) और इमेज अपलोड सपोर्ट वाला AI माइक्रोप्लास्टिक डिटेक्टर। Flask + React से निर्मित, जो पानी की गुणवत्ता का विश्लेषण कर अलर्ट भेजता है।"},challenge:{en:"Process heterogeneous camera streams in real time while maintaining accurate particle detection logs and instant safety threshold alerts.",hi:"सटीक कण पहचान लॉग और त्वरित सुरक्षा सीमा अलर्ट बनाए रखते हुए विभिन्न कैमरा स्ट्रीम को रीयल-टाइम में प्रोसेस करना।"},solution:{en:"Built a Flask computer-vision inference backend paired with a responsive React monitoring dashboard supporting ESP32-CAM streams, uploads, and threshold logs.",hi:"ESP32-CAM स्ट्रीम, अपलोड और थ्रेशोल्ड लॉग का समर्थन करने वाले रिस्पॉन्सिव React डैशबोर्ड के साथ Flask कंप्यूटर-विज़न बैकएंड तैयार किया।"},metrics:[{label:{en:"GitHub stars",hi:"GitHub स्टार्स"},value:"2 ★"},{label:{en:"Hardware",hi:"हार्डवेयर"},value:"ESP32-CAM"},{label:{en:"Stack",hi:"तकनीकी स्टैक"},value:"Flask + React"}],stack:["Python","Flask","React","JavaScript","ESP32-CAM"],accentToken:"--color-accent-cyan",liveUrl:"https://github.com/SupriyaDutta167/MicroplasticDetector",repoUrl:"https://github.com/SupriyaDutta167/MicroplasticDetector",visualTheme:{imageUrl:"/images/projects/microplastic-detector.jpg",accentName:"cyan",pattern:"shader-grid",primaryToken:"--color-accent-cyan",secondaryToken:"--color-accent-green",surfaceToken:"--color-bg-elevated-dark",thumbnailAlt:{en:"AI water quality and microplastic particle detection stream visualization",hi:"AI जल गुणवत्ता और माइक्रोप्लास्टिक कण पहचान विज़ुअलाइज़ेशन"},svgViewBox:"0 0 640 400",gallery:[{id:"mp-frame-1",title:{en:"Live Camera Particle Feed",hi:"लाइव कैमरा कण फ़ीड"},caption:{en:"Supports ESP32-CAM, microscopic optics, and mobile camera video streams.",hi:"ESP32-CAM, माइक्रोस्कोपिक लेंस और मोबाइल कैमरा वीडियो स्ट्रीम का समर्थन।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Live Stream",primaryToken:"--color-accent-cyan",secondaryToken:"--color-accent-blue"},{id:"mp-frame-2",title:{en:"Threshold Alert Pipeline",hi:"थ्रेशोल्ड अलर्ट पाइपलाइन"},caption:{en:"Logs water-quality readings and fires alerts when counts exceed safe limits.",hi:"जल-गुणवत्ता रीडिंग लॉग करता है और सुरक्षित सीमा पार होने पर अलर्ट भेजता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"Water Alerting",primaryToken:"--color-accent-green",secondaryToken:"--color-hologram-bottom"},{id:"mp-frame-3",title:{en:"Flask + React Architecture",hi:"Flask + React आर्किटेक्चर"},caption:{en:"Clean API boundary between Python inference endpoints and React UI.",hi:"Python इन्फरेंस एंडपॉइंट्स और React UI के बीच स्पष्ट API संरचना।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Dual Input",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-cyan"}]}},{id:"seat-booking-system",slug:"seat-booking-system",indexCode:"03",title:"Seat Booking System",category:"Full-Stack",year:"2026",role:{en:"Full-Stack Developer (Wissen Challenge)",hi:"फुल-स्टैक डेवलपर (Wissen चैलेंज)"},summary:{en:"Interactive seat reservation web application built for the Wissen AI coding challenge, deployed live on Vercel with responsive layout selection and instant booking feedback.",hi:"Wissen AI कोडिंग चैलेंज के लिए निर्मित इंटरैक्टिव सीट आरक्षण वेब एप्लिकेशन, रिस्पॉन्सिव सीट चयन और त्वरित बुकिंग प्रतिक्रिया के साथ Vercel पर लाइव।"},challenge:{en:"Deliver an intuitive multi-row seat selection experience with deterministic state transitions and zero double-booking edge cases.",hi:"बिना डबल-बुकिंग त्रुटियों के स्पष्ट मल्टी-रो सीट चयन अनुभव और त्वरित स्टेट अपडेट प्रदान करना।"},solution:{en:"Implemented clean seat state management, visual availability indicators, and fast Vercel deployment for instant interactive testing.",hi:"स्वच्छ सीट स्टेट प्रबंधन, विज़ुअल उपलब्धता संकेतक और त्वरित इंटरैक्टिव परीक्षण के लिए Vercel परिनियोजन लागू किया।"},metrics:[{label:{en:"Deployment",hi:"परिनियोजन"},value:"Vercel Live"},{label:{en:"Challenge",hi:"चैलेंज"},value:"Wissen AI"},{label:{en:"Language",hi:"भाषा"},value:"JavaScript"}],stack:["JavaScript","React","Vercel","State Management"],accentToken:"--color-accent-green",liveUrl:"https://seat-booking-system-beta.vercel.app",repoUrl:"https://github.com/SupriyaDutta167/Seat-Booking-System",visualTheme:{imageUrl:"/images/projects/seat-booking-system.jpg",accentName:"green",pattern:"kinetic-wave",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-gold",surfaceToken:"--color-bg-secondary",thumbnailAlt:{en:"Interactive seat map grid and reservation workflow preview",hi:"इंटरैक्टिव सीट मैप ग्रिड और आरक्षण कार्यप्रवाह पूर्वावलोकन"},svgViewBox:"0 0 640 400",gallery:[{id:"seat-frame-1",title:{en:"Interactive Seat Matrix",hi:"इंटरैक्टिव सीट मैट्रिक्स"},caption:{en:"Color-coded available, selected, and reserved seats with keyboard clarity.",hi:"उपलब्ध, चयनित और आरक्षित सीटों का स्पष्ट रंग-संकेतित दृश्य।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Live Demo",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-blue"},{id:"seat-frame-2",title:{en:"Reservation State Machine",hi:"आरक्षण स्टेट मशीन"},caption:{en:"Prevents conflicting bookings with atomic client-side confirmation.",hi:"स्पष्ट कन्फर्मेशन के साथ विरोधाभासी बुकिंग को रोकता है।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"Conflict-Free",primaryToken:"--color-accent-cyan",secondaryToken:"--color-text-cobalt"},{id:"seat-frame-3",title:{en:"Vercel Edge Preview",hi:"Vercel एज प्रीव्यू"},caption:{en:"Publicly hosted live demo ready for immediate evaluation.",hi:"त्वरित मूल्यांकन के लिए सार्वजनिक रूप से होस्ट किया गया लाइव डेमो।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Fast Load",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-green"}]}},{id:"globacart-ecommerce",slug:"globacart-ecommerce",indexCode:"04",title:"GlobaCart E-Commerce Platform",category:"Full-Stack",year:"2025",role:{en:"Backend & Full-Stack Engineer",hi:"बैकएंड और फुल-स्टैक इंजीनियर"},summary:{en:"Spring Boot-based e-commerce backend application managing products, users, and orders with RESTful APIs, JPA persistence, and secure authentication.",hi:"उत्पादों, उपयोगकर्ताओं और ऑर्डर के प्रबंधन के लिए RESTful API, JPA परसिस्टेंस और सुरक्षित प्रमाणीकरण के साथ Spring Boot आधारित ई-कॉमर्स बैकएंड एप्लिकेशन।"},challenge:{en:"Model relational product catalogs, user sessions, and transactional order workflows cleanly across modular REST endpoints.",hi:"मॉड्यूलर REST एंडपॉइंट्स पर रिलेशनल उत्पाद कैटलॉग, उपयोगकर्ता सत्र और ऑर्डर वर्कफ़्लो को स्वच्छता से मॉडल करना।"},solution:{en:"Built layered Spring Boot controllers, services, and JPA repositories with structured authentication and extensible order-processing APIs.",hi:"संरचित प्रमाणीकरण और विस्तार योग्य ऑर्डर-प्रोसेसिंग API के साथ लेयर्ड Spring Boot कंट्रोलर, सेवाएँ और JPA रिपॉज़िटरी बनाई।"},metrics:[{label:{en:"Framework",hi:"फ्रेमवर्क"},value:"Spring Boot"},{label:{en:"Data layer",hi:"डेटा लेयर"},value:"JPA / SQL"},{label:{en:"API style",hi:"API शैली"},value:"REST + Auth"}],stack:["Java","Spring Boot","JPA","REST API","JavaScript"],accentToken:"--color-accent-gold",liveUrl:"https://github.com/SupriyaDutta167/GlobaCart",repoUrl:"https://github.com/SupriyaDutta167/GlobaCart",visualTheme:{imageUrl:"/images/projects/globacart-platform.jpg",accentName:"gold",pattern:"hologram-mesh",primaryToken:"--color-accent-gold",secondaryToken:"--color-accent-orange",surfaceToken:"--color-bg-hero",thumbnailAlt:{en:"GlobaCart Spring Boot REST and JPA service topology diagram",hi:"GlobaCart Spring Boot REST और JPA सेवा संरचना आरेख"},svgViewBox:"0 0 640 400",gallery:[{id:"gc-frame-1",title:{en:"Spring Boot Service Layers",hi:"Spring Boot सेवा स्तर"},caption:{en:"Controller, service, and JPA persistence separation for clean maintainability.",hi:"आसान रखरखाव के लिए कंट्रोलर, सर्विस और JPA लेयर का पृथक्करण।"},variant:"architecture",aspectRatio:"16/10",highlightMetric:"RESTful",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-cyan"},{id:"gc-frame-2",title:{en:"Product & Order Entities",hi:"उत्पाद और ऑर्डर मॉडल"},caption:{en:"Relational JPA schema linking inventory, user accounts, and order records.",hi:"इन्वेंटरी, उपयोगकर्ता खातों और ऑर्डर रिकॉर्ड को जोड़ने वाला JPA स्कीमा।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"JPA Schema",primaryToken:"--color-accent-blue",secondaryToken:"--color-text-cobalt"},{id:"gc-frame-3",title:{en:"Authenticated Checkout API",hi:"प्रमाणीकृत चेकआउट API"},caption:{en:"Token-verified endpoints safeguarding user profiles and order history.",hi:"उपयोगकर्ता प्रोफ़ाइल और ऑर्डर इतिहास की सुरक्षा करने वाले सत्यापित एंडपॉइंट्स।"},variant:"telemetry",aspectRatio:"4/3",highlightMetric:"Secure Auth",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-blue"}]}},{id:"automated-job-notifier",slug:"automated-job-notifier",indexCode:"05",title:"Automated Job Notifier",category:"ML & Systems",year:"2026",role:{en:"Python Automation Developer",hi:"Python ऑटोमेशन डेवलपर"},summary:{en:"Python automation service that continuously tracks relevant engineering job openings and dispatches instant, formatted Telegram alerts.",hi:"Python ऑटोमेशन सेवा जो प्रासंगिक इंजीनियरिंग नौकरी के अवसरों को लगातार ट्रैक करती है और तुरंत स्वरूपित Telegram अलर्ट भेजती है।"},challenge:{en:"Avoid missed opportunities and noisy duplicate alerts across frequent polling runs.",hi:"बार-बार पोलिंग के दौरान छूटे हुए अवसरों और दोहराए गए शोर वाले अलर्ट से बचना।"},solution:{en:"Implemented scheduled Python scraping/fetching with deduplication state and clean Telegram Bot API notifications.",hi:"डिडुप्लिकेशन स्टेट और स्पष्ट Telegram Bot API सूचनाओं के साथ शेड्यूल्ड Python फेचिंग लागू की।"},metrics:[{label:{en:"Language",hi:"भाषा"},value:"Python"},{label:{en:"Channel",hi:"माध्यम"},value:"Telegram Bot"},{label:{en:"GitHub stars",hi:"GitHub स्टार्स"},value:"1 ★"}],stack:["Python","Telegram API","Automation","Deduplication"],accentToken:"--color-accent-coral",liveUrl:"https://github.com/SupriyaDutta167/Job-Notifier",repoUrl:"https://github.com/SupriyaDutta167/Job-Notifier",visualTheme:{imageUrl:"/images/projects/job-notifier.jpg",accentName:"coral",pattern:"audio-spectrum",primaryToken:"--color-accent-coral",secondaryToken:"--color-accent-sky",surfaceToken:"--color-bg-tertiary",thumbnailAlt:{en:"Automated Python job polling and Telegram dispatch pipeline",hi:"स्वचालित Python जॉब पोलिंग और Telegram अलर्ट पाइपलाइन"},svgViewBox:"0 0 640 400",gallery:[{id:"jn-frame-1",title:{en:"Polling & Filter Pipeline",hi:"पोलिंग और फ़िल्टर पाइपलाइन"},caption:{en:"Extracts matching listings and filters out previously seen postings.",hi:"उपयुक्त अवसरों को निकालता है और पहले देखे गए पदों को फ़िल्टर करता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"0 Duplicates",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-cyan"},{id:"jn-frame-2",title:{en:"Instant Telegram Dispatch",hi:"त्वरित Telegram संदेश"},caption:{en:"Delivers concise role links and metadata directly to Telegram.",hi:"सीधे Telegram पर संक्षिप्त भूमिका लिंक और विवरण भेजता है।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Real-Time",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-green"},{id:"jn-frame-3",title:{en:"Lightweight Worker Loop",hi:"हल्का वर्कर लूप"},caption:{en:"Minimal Python footprint designed for reliable unattended runs.",hi:"विश्वसनीय स्वचालित संचालन के लिए न्यूनतम Python संसाधन उपयोग।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Python 3",primaryToken:"--color-accent-cyan",secondaryToken:"--color-hologram-bottom"}]}},{id:"realtime-news-classification",slug:"realtime-news-classification",indexCode:"06",title:"Real-Time News Classification",category:"ML & Systems",year:"2025",role:{en:"Machine Learning Developer",hi:"मशीन लर्निंग डेवलपर"},summary:{en:"Fast article categorization pipeline using TF-IDF feature extraction, NLP preprocessing, and Logistic Regression with comprehensive model evaluation for dynamic content filtering.",hi:"गतिशील सामग्री फ़िल्टरिंग के लिए TF-IDF फ़ीचर निष्कर्षण, NLP प्रीप्रोसेसिंग और लॉजिस्टिक रिग्रेशन का उपयोग करने वाली तेज़ समाचार वर्गीकरण पाइपलाइन।"},challenge:{en:"Classify incoming news streams with low inference overhead compared to heavy transformer baselines.",hi:"भारी ट्रांसफ़ॉर्मर मॉडलों की तुलना में कम कंप्यूट लागत के साथ आने वाली समाचार स्ट्रीम को वर्गीकृत करना।"},solution:{en:"Engineered a reproducible Python + scikit-learn TF-IDF and Logistic Regression workflow achieving high accuracy and rapid inference.",hi:"उच्च सटीकता और तेज़ इन्फरेंस प्राप्त करने वाला Python + scikit-learn TF-IDF और लॉजिस्टिक रिग्रेशन वर्कफ़्लो तैयार किया।"},metrics:[{label:{en:"Vectorizer",hi:"वेक्टराइज़र"},value:"TF-IDF"},{label:{en:"Classifier",hi:"मॉडल"},value:"LogReg"},{label:{en:"Runtime",hi:"रनटाइम"},value:"Low-Latency"}],stack:["Python","TF-IDF","Logistic Regression","NLP","Jupyter"],accentToken:"--color-accent-blue",liveUrl:"https://github.com/SupriyaDutta167/Real-Time-News-Classification-Using-Logistic-Regression-and-Traditional-Machine-Learning-Techniques",repoUrl:"https://github.com/SupriyaDutta167/Real-Time-News-Classification-Using-Logistic-Regression-and-Traditional-Machine-Learning-Techniques",visualTheme:{imageUrl:"/images/projects/news-classification.jpg",accentName:"blue",pattern:"arcade-physics",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-green",surfaceToken:"--color-surface-primary",thumbnailAlt:{en:"TF-IDF feature matrix and Logistic Regression classification accuracy visual",hi:"TF-IDF फ़ीचर मैट्रिक्स और लॉजिस्टिक रिग्रेशन वर्गीकरण दृश्य"},svgViewBox:"0 0 640 400",gallery:[{id:"nc-frame-1",title:{en:"NLP Preprocessing & TF-IDF",hi:"NLP प्रीप्रोसेसिंग और TF-IDF"},caption:{en:"Tokenization, stopword cleanup, and weighted n-gram term matrices.",hi:"टोकनाइज़ेशन, स्टॉपवर्ड सफ़ाई और भारित n-gram शब्द मैट्रिक्स।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"TF-IDF",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-cyan"},{id:"nc-frame-2",title:{en:"Model Evaluation Metrics",hi:"मॉडल मूल्यांकन मेट्रिक्स"},caption:{en:"Confusion matrices, precision-recall curves, and multi-class F1 scores.",hi:"कन्फ्यूज़न मैट्रिक्स, प्रिसिज़न-रिकॉल वक्र और मल्टी-क्लास F1 स्कोर।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"Benchmarked",primaryToken:"--color-accent-green",secondaryToken:"--color-text-cobalt"},{id:"nc-frame-3",title:{en:"Fast Category Routing",hi:"तेज़ श्रेणी रूटिंग"},caption:{en:"Lightweight classifier built for real-time article tagging pipelines.",hi:"रीयल-टाइम लेख टैगिंग पाइपलाइनों के लिए निर्मित हल्का क्लासिफ़ायर।"},variant:"render",aspectRatio:"4/3",highlightMetric:"MIT License",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-blue"}]}}],jo=[{id:"linkedin",label:"LinkedIn",handle:"in/dsupriya167",href:"https://www.linkedin.com/in/dsupriya167/",ariaLabel:{en:"Connect with Supriya Dutta on LinkedIn (opens in new tab)",hi:"LinkedIn पर सुप्रिया दत्ता से जुड़ें (नए टैब में खुलता है)"},external:!0,placements:["about","contact","footer"]},{id:"github",label:"GitHub",handle:"@SupriyaDutta167",href:"https://github.com/SupriyaDutta167",ariaLabel:{en:"Visit Supriya Dutta on GitHub (opens in new tab)",hi:"GitHub पर सुप्रिया दत्ता की प्रोफ़ाइल देखें (नए टैब में खुलता है)"},external:!0,placements:["about","contact","footer"]},{id:"awwwards",label:"Seat Booking (Live)",handle:"seat-booking-system-beta",href:"https://seat-booking-system-beta.vercel.app",ariaLabel:{en:"Open Seat Booking System live demo on Vercel (opens in new tab)",hi:"Vercel पर सीट बुकिंग सिस्टम लाइव डेमो खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]},{id:"codepen",label:"FriendsGram (Live)",handle:"social-media-app",href:"https://social-media-app-two-kappa.vercel.app",ariaLabel:{en:"Open FriendsGram live web application (opens in new tab)",hi:"FriendsGram लाइव वेब एप्लिकेशन खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]},{id:"twitter",label:"To-Do App (Live)",handle:"to-do-app-gamma-ebon",href:"https://to-do-app-gamma-ebon.vercel.app",ariaLabel:{en:"Open To-Do App live web application (opens in new tab)",hi:"To-Do App लाइव वेब एप्लिकेशन खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]}],Mt={eyebrow:{en:"START A CONVERSATION",hi:"संपर्क शुरू करें"},heading:{en:"Let us engineer reliable cloud & AI systems together.",hi:"आइए साथ मिलकर विश्वसनीय क्लाउड और AI सिस्टम बनाएँ।"},description:{en:"Interested in collaborating on AWS architectures, Elasticsearch optimization, AI SRE agents, or full-stack engineering? Send a brief note or connect via LinkedIn and GitHub.",hi:"AWS आर्किटेक्चर, Elasticsearch अनुकूलन, AI SRE एजेंट या फुल-स्टैक इंजीनियरिंग पर सहयोग करना चाहते हैं? संक्षिप्त संदेश भेजें या LinkedIn व GitHub पर जुड़ें।"},fields:{nameLabel:{en:"Your name",hi:"आपका नाम"},namePlaceholder:{en:"Aarav Sharma",hi:"आरव शर्मा"},emailLabel:{en:"Email address",hi:"ईमेल पता"},emailPlaceholder:{en:"aarav@company.example",hi:"aarav@company.example"},scopeLabel:{en:"Focus area",hi:"मुख्य विषय"},scopeOptions:[{value:"cloud-sre",label:{en:"AWS Serverless & SRE Reliability",hi:"AWS सर्वरलेस और SRE विश्वसनीयता"}},{value:"search-finops",label:{en:"Elasticsearch & Cloud FinOps",hi:"Elasticsearch और क्लाउड FinOps"}},{value:"ai-agents",label:{en:"AI Agents & Automated RCA",hi:"AI एजेंट और स्वचालित RCA"}},{value:"fullstack-web",label:{en:"Full-Stack / WebGL Engineering",hi:"फुल-स्टैक / WebGL इंजीनियरिंग"}}],messageLabel:{en:"Project or role details",hi:"प्रोजेक्ट या भूमिका का विवरण"},messagePlaceholder:{en:"Share your team, technical stack, or problem statement.",hi:"अपनी टीम, तकनीकी स्टैक या समस्या का संक्षिप्त विवरण साझा करें।"}},submitLabel:{en:"Send inquiry",hi:"संदेश भेजें"},submittingLabel:{en:"Sending message…",hi:"संदेश भेजा जा रहा है…"},successMessage:{en:"Thanks for reaching out — your message has been queued and Supriya will reply shortly.",hi:"संपर्क करने के लिए धन्यवाद — आपका संदेश प्राप्त हो गया है और सुप्रिया शीघ्र उत्तर देंगी।"},validationErrors:{nameRequired:{en:"Please enter your name so I know who to reply to.",hi:"कृपया अपना नाम दर्ज करें।"},emailInvalid:{en:"Please enter a valid email address.",hi:"कृपया एक मान्य ईमेल पता दर्ज करें।"},messageTooShort:{en:"Please share at least a short sentence about your inquiry.",hi:"कृपया अपने संदेश के बारे में कम से कम एक छोटा वाक्य लिखें।"}}};function Bl(s){let e=2166136261;for(let t=0;t<s.length;t+=1)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function qn(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function pa(s="brand-mark__svg"){return`
    <svg class="${qn(s)}" viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sd-brand-grad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-accent-blue)" />
          <stop offset="55%" stop-color="var(--color-background-navy)" />
          <stop offset="100%" stop-color="var(--color-hologram-bottom)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#sd-brand-grad)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="11.25" stroke="var(--color-background-mist)" stroke-opacity="0.28" stroke-width="1.5" />
      <circle cx="24" cy="24" r="16" stroke="var(--color-accent-cyan)" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 3" />
      <text x="19" y="30" text-anchor="middle" fill="var(--color-background-mist)" font-family="var(--font-sans)" font-weight="900" font-size="18">S</text>
      <text x="31" y="30" text-anchor="middle" fill="var(--color-accent-cyan)" font-family="var(--font-sans)" font-weight="900" font-size="18">D</text>
      <circle cx="36" cy="12" r="2.2" fill="var(--color-background-mist)" />
    </svg>
  `.trim()}function zl(s="about-emblem__svg"){return`
    <svg class="${qn(s)}" viewBox="0 0 320 320" width="320" height="320" fill="none" role="img" aria-label="Holographic architectural emblem">
      <defs>
        <linearGradient id="dh-emblem-bg" x1="24" y1="16" x2="296" y2="304" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-background-navy)" />
          <stop offset="55%" stop-color="var(--color-hologram-bottom)" />
          <stop offset="100%" stop-color="var(--color-background-slate)" />
        </linearGradient>
        <radialGradient id="dh-emblem-glow" cx="50%" cy="44%" r="52%">
          <stop offset="0%" stop-color="var(--color-accent-cyan)" stop-opacity="0.45" />
          <stop offset="55%" stop-color="var(--color-accent-blue)" stop-opacity="0.16" />
          <stop offset="100%" stop-color="var(--color-background-navy)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="8" y="8" width="304" height="304" rx="12" fill="url(#dh-emblem-bg)" />
      <rect x="8.75" y="8.75" width="302.5" height="302.5" rx="11.25" stroke="var(--color-background-ice)" stroke-opacity="0.24" stroke-width="1.5" />
      <circle cx="160" cy="154" r="124" fill="url(#dh-emblem-glow)" />

      <circle cx="160" cy="154" r="108" stroke="var(--color-background-ice)" stroke-opacity="0.16" stroke-width="1" />
      <circle cx="160" cy="154" r="84" stroke="var(--color-accent-cyan)" stroke-opacity="0.45" stroke-width="1.25" stroke-dasharray="5 4" />
      <circle cx="160" cy="154" r="58" stroke="var(--color-background-mist)" stroke-opacity="0.28" stroke-width="1" />

      <ellipse cx="160" cy="154" rx="116" ry="40" transform="rotate(-24 160 154)" stroke="var(--color-accent-cyan)" stroke-opacity="0.55" stroke-width="1.4" />
      <ellipse cx="160" cy="154" rx="116" ry="40" transform="rotate(28 160 154)" stroke="var(--color-background-mist)" stroke-opacity="0.34" stroke-width="1.2" />

      <polygon points="160,72 226,110 226,186 160,224 94,186 94,110" fill="var(--color-background-navy)" fill-opacity="0.65" stroke="var(--color-background-mist)" stroke-opacity="0.7" stroke-width="1.6" />
      <polyline points="94,110 160,148 226,110" stroke="var(--color-accent-cyan)" stroke-width="1.6" />
      <line x1="160" y1="148" x2="160" y2="224" stroke="var(--color-accent-cyan)" stroke-width="1.6" />
      <polygon points="160,96 202,120 202,168 160,192 118,168 118,120" fill="var(--color-accent-blue)" fill-opacity="0.22" stroke="var(--color-accent-cyan)" stroke-opacity="0.75" stroke-width="1.2" />

      <text x="142" y="158" text-anchor="middle" fill="var(--color-background-mist)" font-family="var(--font-sans)" font-weight="900" font-size="34">S</text>
      <text x="178" y="158" text-anchor="middle" fill="var(--color-accent-cyan)" font-family="var(--font-sans)" font-weight="900" font-size="34">D</text>

      <circle cx="58" cy="196" r="5" fill="var(--color-accent-cyan)" />
      <circle cx="262" cy="112" r="5" fill="var(--color-background-mist)" />
      <circle cx="240" cy="222" r="4" fill="var(--color-accent-green)" />
      <circle cx="84" cy="96" r="3.5" fill="var(--color-accent-blue)" />

      <rect x="24" y="264" width="272" height="32" rx="12" fill="var(--color-background-navy)" fill-opacity="0.85" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      <circle cx="42" cy="280" r="4" fill="var(--color-accent-green)" />
      <text x="54" y="284" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="11" letter-spacing="0.06em">SUPRIYA // CORE v2.4</text>
      <text x="282" y="284" text-anchor="end" fill="var(--color-accent-cyan)" font-family="var(--font-mono)" font-size="11">AWS · AI</text>
    </svg>
  `.trim()}function ma(s="webgl",e="holo-badge__svg"){const t=s==="node"?"var(--color-accent-green)":s==="audio"||s==="motion"?"var(--color-accent-cyan)":s==="shader"?"var(--color-accent-blue)":"var(--color-accent-cyan)",n={webgl:`<polygon points="20,9 30,15 30,25 20,31 10,25 10,15" stroke="${t}" stroke-width="1.6" fill="var(--color-accent-blue)" fill-opacity="0.2" /><polyline points="10,15 20,21 30,15" stroke="var(--color-background-mist)" stroke-width="1.4" /><line x1="20" y1="21" x2="20" y2="31" stroke="var(--color-background-mist)" stroke-width="1.4" />`,node:`<circle cx="20" cy="12" r="2.6" fill="${t}" /><circle cx="12" cy="26" r="2.6" fill="var(--color-background-mist)" /><circle cx="28" cy="26" r="2.6" fill="var(--color-background-mist)" /><path d="M20 14.5L13.5 24M20 14.5L26.5 24M14.5 26H25.5" stroke="${t}" stroke-width="1.5" />`,audio:`<path d="M9 20h3l2.5-6 3.5 12 3.5-10 2.5 4h7" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,motion:`<path d="M9 22c3.5-7 7.5-7 11 0s7.5 7 11 0" stroke="${t}" stroke-width="1.8" stroke-linecap="round" /><circle cx="20" cy="20" r="2.4" fill="var(--color-background-mist)" />`,shader:`<circle cx="20" cy="20" r="8" stroke="${t}" stroke-width="1.6" /><ellipse cx="20" cy="20" rx="12" ry="4.5" transform="rotate(-28 20 20)" stroke="var(--color-background-mist)" stroke-width="1.3" />`};return`
    <svg class="${qn(e)}" viewBox="0 0 40 40" width="32" height="32" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="var(--color-background-navy)" stroke="${t}" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="20" cy="20" r="14.5" stroke="var(--color-background-mist)" stroke-opacity="0.2" stroke-dasharray="2 3" />
      ${n[s]}
    </svg>
  `.trim()}function ga(s,e="tech-chip__icon"){const t=s.toLowerCase();let n="";return t.includes("three")||t.includes("webgl")||t.includes("3d")?n=`
      <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
      <polyline points="4,7.5 12,12 20,7.5" stroke="currentColor" stroke-width="1.5" />
      <line x1="12" y1="12" x2="12" y2="21" stroke="currentColor" stroke-width="1.5" />
    `:t.includes("glsl")||t.includes("shader")||t.includes("fbo")||t.includes("sdf")?n=`
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.7" />
      <path d="M6.5 9.5c3.5 2.5 7.5 2.5 11 0M6.5 14.5c3.5-2.5 7.5-2.5 11 0" stroke="currentColor" stroke-width="1.4" />
    `:t.includes("node")||t.includes("cluster")||t.includes("redis")||t.includes("docker")?n=`
      <polygon points="12,3 19.5,7.3 19.5,16.7 12,21 4.5,16.7 4.5,7.3" stroke="currentColor" stroke-width="1.7" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    `:t.includes("socket")||t.includes("telemetry")||t.includes("stream")||t.includes("api")?n=`
      <circle cx="6" cy="12" r="2.2" fill="currentColor" />
      <circle cx="18" cy="7" r="2.2" fill="currentColor" />
      <circle cx="18" cy="17" r="2.2" fill="currentColor" />
      <path d="M8 11L16 7.8M8 13L16 16.2" stroke="currentColor" stroke-width="1.6" />
    `:t.includes("audio")||t.includes("hrtf")||t.includes("sound")?n=`
      <path d="M4 12h3l2-5 3 10 3-8 2 3h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
    `:t.includes("aws")||t.includes("cloud")||t.includes("s3")||t.includes("lambda")?n=`
      <path d="M6.5 17h10.2a3.8 3.8 0 00.5-7.6A5.2 5.2 0 007 8.4a4.2 4.2 0 00-.5 8.6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
    `:t.includes("ai")||t.includes("gemini")||t.includes("ml")||t.includes("elastic")?n=`
      <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
    `:t.includes("ts")||t.includes("typescript")?n=`
      <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.7" />
      <path d="M8 10h5M10.5 10v6M15.5 11.2c0-.7.7-1.2 1.6-1.2.8 0 1.4.4 1.6 1M15.2 14.8c.2.7.9 1.2 1.8 1.2 1 0 1.7-.5 1.7-1.3 0-1.6-3.3-1-3.3-2.7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
    `:n=`
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" stroke="currentColor" stroke-width="1.6" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
    `,`
    <svg class="${qn(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      ${n}
    </svg>
  `.trim()}function Jo(s){return s==="email"?"mail":s}function ot(s,e="ui-icon"){const t={"arrow-right":'<path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"arrow-up":'<path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"arrow-up-right":'<path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"sound-on":'<path d="M4 10v4h4l5 4V6l-5 4H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16.5 9.2a4.2 4.2 0 010 5.6M19 7a7.5 7.5 0 010 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',"sound-off":'<path d="M4 10v4h4l5 4V6l-5 4H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',menu:'<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />',close:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />',copy:'<rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.8" /><path d="M5 15H4.5A2.5 2.5 0 012 12.5v-8A2.5 2.5 0 014.5 2h8A2.5 2.5 0 0115 4.5V5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',check:'<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />',globe:'<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" /><ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" stroke-width="1.5" /><path d="M3.5 9h17M3.5 15h17" stroke="currentColor" stroke-width="1.5" />',play:'<polygon points="7,5 19,12 7,19" fill="currentColor" />',pause:'<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />',github:'<path d="M9 19c-4.5 1.4-4.5-2.3-6.3-2.8M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />',linkedin:'<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M7.5 10.5v6M7.5 7.5v.1M11.5 16.5v-3.5a2.5 2.5 0 015 0v3.5M11.5 10.5v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',twitter:'<path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',awwwards:'<path d="M4 17L8.5 7l3.5 7 3.5-7L20 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',codepen:'<polygon points="12,3 21,8.5 21,15.5 12,21 3,15.5 3,8.5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" /><polyline points="3,8.5 12,14 21,8.5" stroke="currentColor" stroke-width="1.5" /><polyline points="3,15.5 12,10 21,15.5" stroke="currentColor" stroke-width="1.5" />',mail:'<rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />',filter:'<path d="M4 6h16l-6 7v5l-4 2v-7L4 6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />',reset:'<path d="M4 12a8 8 0 102.3-5.6L4 8.7M4 4v4.7h4.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',"chevron-left":'<path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"chevron-right":'<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />'};return`
    <svg class="${qn(e)}" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      ${t[s]}
    </svg>
  `.trim()}function Sr(s){const{projectId:e,pattern:t,variant:n="thumb",primaryToken:i="--color-accent-blue",secondaryToken:r="--color-accent-cyan",badgeText:a,altText:o}=s,l=Bl(`${e}:${t}:${n}`),c=`dh-art-${l.toString(36)}`,h=`var(${i})`,d=`var(${r})`,f=a??(n==="render"?"PASS 01 // RENDER":n==="wireframe"?"PASS 02 // WIREFRAME":n==="telemetry"?"PASS 03 // TELEMETRY":n==="architecture"?"PASS 02 // TOPOLOGY":`${t.toUpperCase()}`),p=[];for(let m=40;m<=600;m+=40)p.push(`<line x1="${m}" y1="24" x2="${m}" y2="376" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`);for(let m=32;m<=368;m+=32)p.push(`<line x1="24" y1="${m}" x2="616" y2="${m}" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`);let g="";const v=n==="wireframe"?290:n==="telemetry"?350:320;if(t==="hologram-mesh"||t==="shader-grid"){const m=[],u=n==="wireframe"?12:n==="telemetry"?-10:0;for(let E=0;E<6;E+=1){const S=220+E*18,y=22+E%3*8+u,I=`M 64 ${S} Q 192 ${S-y} 320 ${S} T 576 ${S+(E%2===0?10:-10)}`;m.push(`<path d="${I}" stroke="${d}" stroke-opacity="${(.28+E*.11).toFixed(2)}" stroke-width="1.8" fill="none" />`)}g=`
      <circle cx="${v}" cy="172" r="102" fill="url(#${c}-glow)" />
      ${m.join("")}
      <polygon points="${v},76 ${v+84},124 ${v+84},218 ${v},266 ${v-84},218 ${v-84},124" fill="var(--color-background-navy)" fill-opacity="${n==="wireframe"?"0.25":"0.62"}" stroke="var(--color-background-mist)" stroke-opacity="0.78" stroke-width="1.8" />
      <polyline points="${v-84},124 ${v},172 ${v+84},124" stroke="${h}" stroke-width="1.8" />
      <line x1="${v}" y1="172" x2="${v}" y2="266" stroke="${h}" stroke-width="1.8" />
      <ellipse cx="${v}" cy="172" rx="134" ry="38" transform="rotate(-14 ${v} 172)" stroke="${d}" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="5 4" />
      <circle cx="${v+114}" cy="134" r="5" fill="${d}" />
      <circle cx="${v-108}" cy="206" r="4.5" fill="var(--color-accent-green)" />
    `}else if(t==="telemetry-nodes")g=`
      <path d="M140 146 C205 106 248 108 320 112" stroke="${h}" stroke-width="2.2" />
      <path d="M320 112 C392 108 438 122 500 152" stroke="${d}" stroke-width="2.2" />
      <path d="M140 146 L224 246 L422 248 L500 152" stroke="var(--color-background-mist)" stroke-opacity="0.45" stroke-width="1.8" stroke-dasharray="6 4" />
      <path d="M320 112 L224 246 M320 112 L422 248" stroke="${h}" stroke-opacity="0.72" stroke-width="1.8" />
      ${[{x:140,y:146,r:20},{x:320,y:112,r:28},{x:500,y:152,r:20},{x:224,y:246,r:19},{x:422,y:248,r:22}].map((u,E)=>`
        <circle cx="${u.x}" cy="${u.y}" r="${u.r+10}" fill="${h}" fill-opacity="0.14" />
        <circle cx="${u.x}" cy="${u.y}" r="${u.r}" fill="var(--color-background-navy)" stroke="${E===1?h:"var(--color-background-mist)"}" stroke-width="2" />
        <circle cx="${u.x}" cy="${u.y}" r="5" fill="${E%2===0?h:d}" />
      `).join("")}
      <rect x="96" y="302" width="448" height="34" rx="12" fill="var(--color-background-navy)" fill-opacity="0.78" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      ${Array.from({length:18},(u,E)=>{const S=8+(l+E*11)%16;return`<rect x="${120+E*22}" y="${328-S}" width="11" height="${S}" rx="3" fill="${E%3===0?h:d}" fill-opacity="0.88" />`}).join("")}
    `;else if(t==="arcade-physics")g=`
      <rect x="116" y="78" width="408" height="248" rx="12" fill="var(--color-background-navy)" fill-opacity="0.78" stroke="var(--color-background-mist)" stroke-opacity="0.55" stroke-width="2" />
      <rect x="134" y="96" width="372" height="212" rx="8" stroke="${d}" stroke-opacity="0.4" stroke-dasharray="4 4" />
      <polyline points="158,258 242,152 338,228 452,134 486,184" stroke="${h}" stroke-width="2.4" fill="none" />
      <circle cx="242" cy="152" r="14" fill="${d}" fill-opacity="0.3" stroke="${d}" stroke-width="2" />
      <circle cx="338" cy="228" r="18" fill="${h}" fill-opacity="0.28" stroke="var(--color-background-mist)" stroke-width="2" />
      <circle cx="452" cy="134" r="11" fill="var(--color-accent-green)" />
      <rect x="164" y="132" width="38" height="14" rx="4" fill="${h}" />
      <rect x="210" y="132" width="38" height="14" rx="4" fill="${d}" />
      <rect x="256" y="132" width="38" height="14" rx="4" fill="var(--color-background-mist)" fill-opacity="0.85" />
      <rect x="272" y="274" width="96" height="12" rx="6" fill="var(--color-background-mist)" />
    `;else if(t==="audio-spectrum"){const m=Array.from({length:24},(u,E)=>{const S=28+(l+E*17)%108,y=96+E*19,I=248-S,w=E%3===0?h:d;return`<rect x="${y}" y="${I}" width="11" height="${S}" rx="5" fill="${w}" fill-opacity="0.82" />`}).join("");g=`
      <circle cx="320" cy="188" r="118" fill="url(#${c}-glow)" />
      <circle cx="320" cy="188" r="96" stroke="${d}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 4" />
      <circle cx="320" cy="188" r="64" stroke="var(--color-background-mist)" stroke-opacity="0.32" stroke-width="1.2" />
      ${m}
      <path d="M84 208 C176 112 248 274 320 184 C392 94 464 252 556 168" stroke="var(--color-background-mist)" stroke-width="2.4" fill="none" />
      <circle cx="320" cy="184" r="8" fill="var(--color-background-mist)" stroke="${h}" stroke-width="3" />
    `}else g=`
      <circle cx="320" cy="196" r="112" fill="url(#${c}-glow)" />
      <path d="M72 222 C164 106 238 296 320 184 C402 72 476 268 568 156" stroke="var(--color-background-mist)" stroke-width="3" fill="none" />
      <path d="M72 248 C164 138 238 318 320 212 C402 106 476 286 568 184" stroke="${d}" stroke-opacity="0.75" stroke-width="2" fill="none" />
      <path d="M72 196 C164 82 238 264 320 156 C402 48 476 238 568 128" stroke="${h}" stroke-opacity="0.65" stroke-width="1.8" fill="none" />
      <rect x="136" y="102" width="128" height="36" rx="12" fill="var(--color-background-navy)" fill-opacity="0.82" stroke="var(--color-background-mist)" stroke-opacity="0.4" />
      <text x="200" y="125" text-anchor="middle" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="13">SPRING z=0.85</text>
      <circle cx="320" cy="184" r="9" fill="${h}" stroke="var(--color-background-mist)" stroke-width="3" />
      <circle cx="456" cy="196" r="6" fill="var(--color-accent-green)" />
    `;return`
    <svg class="project-art__svg" viewBox="0 0 640 400" width="640" height="400" fill="none" role="img" aria-label="${qn(o??`${e} ${t} visual preview`)}">
      <defs>
        <linearGradient id="${c}-bg" x1="0" y1="0" x2="640" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-background-navy)" />
          <stop offset="56%" stop-color="var(--color-hologram-bottom)" />
          <stop offset="100%" stop-color="var(--color-background-slate)" />
        </linearGradient>
        <radialGradient id="${c}-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${d}" stop-opacity="0.45" />
          <stop offset="100%" stop-color="var(--color-background-navy)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" rx="12" fill="url(#${c}-bg)" />
      ${p.join("")}
      <path d="M24 44V24h20M596 24h20v20M24 356v20h20M596 376h20v-20" stroke="${d}" stroke-opacity="0.6" stroke-width="1.8" />
      ${g}
      <rect x="30" y="24" width="262" height="28" rx="12" fill="var(--color-background-navy)" fill-opacity="0.82" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      <circle cx="46" cy="38" r="4" fill="var(--color-accent-green)" />
      <text x="58" y="42" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="11.5" letter-spacing="0.06em">${qn(f)}</text>
      <text x="606" y="42" text-anchor="end" fill="var(--color-background-ice)" fill-opacity="0.8" font-family="var(--font-mono)" font-size="11.5">DH // 0${l%9+1}</text>
    </svg>
  `.trim()}const Gl={webgl:"webgl",nodejs:"node",motion:"motion"};class Hl{sectionEl;eyebrowTextEl;headingEl;bioWrapEl;statsGridEl;experienceTitleEl;experienceSubEl;experienceGridEl;tabsTitleEl;tabListEl;panelsWrapEl;locale;activeGroupIndex=0;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="about",this.sectionEl.className="section about",this.sectionEl.setAttribute("aria-labelledby","about-heading");const n=document.createElement("div");n.className="container";const i=document.createElement("div");i.className="section-header";const r=document.createElement("span");r.className="eyebrow eyebrow--on-dark";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),r.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="about-heading",this.headingEl.className="section-title section-title--on-dark",i.append(r,this.headingEl);const o=document.createElement("div");o.className="about__grid";const l=document.createElement("article");l.className="about__bio-card",this.bioWrapEl=document.createElement("div"),this.bioWrapEl.className="about__bio-list";const c=document.createElement("div");c.className="about__highlights";const h=document.createElement("span");h.className="about__highlight-pill",h.dataset.role="location-pill";const d=document.createElement("span");d.className="about__highlight-pill",d.textContent="AWS · Elasticsearch · Python · Java · AI Agents",c.append(h,d),this.statsGridEl=document.createElement("div"),this.statsGridEl.className="about__stats",l.append(this.bioWrapEl,c,this.statsGridEl);const f=document.createElement("div");f.className="about__visual-col";const p=document.createElement("div");p.className="about__emblem-card",p.innerHTML=zl(),f.appendChild(p),o.append(l,f);const g=document.createElement("div");g.className="experience-panel";const v=document.createElement("div");v.className="experience-panel__header",this.experienceTitleEl=document.createElement("h3"),this.experienceTitleEl.className="experience-panel__title",this.experienceSubEl=document.createElement("p"),this.experienceSubEl.className="experience-panel__subtitle",v.append(this.experienceTitleEl,this.experienceSubEl),this.experienceGridEl=document.createElement("div"),this.experienceGridEl.className="experience-grid",g.append(v,this.experienceGridEl);const m=document.createElement("div");m.id="lab",m.className="skill-tabs";const u=document.createElement("div");u.className="skill-tabs__header",this.tabsTitleEl=document.createElement("h3"),this.tabsTitleEl.className="skill-tabs__title",this.tabListEl=document.createElement("div"),this.tabListEl.className="skill-tabs__list",this.tabListEl.setAttribute("role","tablist"),u.append(this.tabsTitleEl,this.tabListEl),this.panelsWrapEl=document.createElement("div"),m.append(u,this.panelsWrapEl),n.append(i,o,g,m),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.render()}setLocale(e){this.locale=e,this.render()}selectGroup(e,t=!1){const n=sn.skillGroups;n.length!==0&&(this.activeGroupIndex=(e%n.length+n.length)%n.length,this.options.onSelectTabSound?.(),this.renderTabs(t))}render(){this.eyebrowTextEl.textContent=sn.eyebrow[this.locale],this.headingEl.textContent=sn.heading[this.locale];const e=this.sectionEl.querySelector('[data-role="location-pill"]');e&&(e.textContent=mt.location[this.locale]),this.bioWrapEl.innerHTML="",sn.bio[this.locale].forEach((i,r)=>{const a=document.createElement("p");a.className=r===0?"about__bio-lead":"about__bio-copy",r>0&&(a.style.marginTop="var(--space-4)"),a.textContent=i,this.bioWrapEl.appendChild(a)}),this.statsGridEl.innerHTML="";const t=["orange","cyan","green","gold"];sn.stats.forEach((i,r)=>{const a=document.createElement("div");a.className="stat-card",a.dataset.accent=t[r%t.length];const o=document.createElement("span");o.className="stat-card__value",o.textContent=i.value;const l=document.createElement("span");l.className="stat-card__label",l.textContent=i.label[this.locale],a.append(o,l),this.statsGridEl.appendChild(a)}),this.experienceTitleEl.textContent=sn.experienceTitle[this.locale],this.experienceSubEl.textContent=sn.experienceSubtitle[this.locale],this.experienceGridEl.innerHTML="";const n=["orange","cyan","green","gold","coral","blue"];sn.experiences.forEach((i,r)=>{const a=document.createElement("article");a.className="experience-card",a.dataset.accent=n[r%n.length];const o=document.createElement("div");o.className="experience-card__top";const l=document.createElement("span");l.className="experience-card__metric",l.textContent=i.metric;const c=document.createElement("span");c.className="experience-card__domain",c.textContent=i.domain,o.append(l,c);const h=document.createElement("p");h.className="experience-card__summary",h.textContent=i.summary[this.locale],a.append(o,h),this.experienceGridEl.appendChild(a)}),this.tabsTitleEl.textContent=this.locale==="hi"?"तकनीकी स्टैक और क्षमताएँ":"Technical Stack & Capabilities",this.tabListEl.setAttribute("aria-label",this.locale==="hi"?"कौशल श्रेणियाँ":"Skill categories"),this.renderTabs(!1)}renderTabs(e){this.tabListEl.innerHTML="",this.panelsWrapEl.innerHTML="";const t=sn.skillGroups;t.forEach((n,i)=>{const r=i===this.activeGroupIndex,a=`skill-tab-${n.id}`,o=`skill-panel-${n.id}`,l=document.createElement("button");l.type="button",l.id=a,l.className="skill-tabs__tab",l.setAttribute("role","tab"),l.setAttribute("aria-selected",String(r)),l.setAttribute("aria-controls",o),l.tabIndex=r?0:-1;const c=ma(Gl[n.iconKey],"tech-chip__icon"),h=document.createElement("span");h.textContent=n.title[this.locale],l.innerHTML=c,l.appendChild(h),l.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),l.addEventListener("click",()=>this.selectGroup(i,!1)),l.addEventListener("keydown",f=>{f.key==="ArrowRight"?(f.preventDefault(),this.selectGroup(i+1,!0)):f.key==="ArrowLeft"?(f.preventDefault(),this.selectGroup(i-1,!0)):f.key==="Home"?(f.preventDefault(),this.selectGroup(0,!0)):f.key==="End"&&(f.preventDefault(),this.selectGroup(t.length-1,!0))}),this.tabListEl.appendChild(l),e&&r&&l.focus();const d=document.createElement("div");d.id=o,d.className="skill-tabs__panel",d.setAttribute("role","tabpanel"),d.setAttribute("aria-labelledby",a),r||(d.hidden=!0);for(const f of n.skills){const p=document.createElement("div");p.className="skill-card";const g=document.createElement("div");g.className="skill-card__top";const v=document.createElement("span");v.className="skill-card__name-wrap",v.innerHTML=ga(f.name);const m=document.createElement("span");m.className="skill-card__name",m.textContent=f.name,v.appendChild(m);const u=document.createElement("span");u.className="skill-card__level",u.textContent=f.proficiency,g.append(v,u);const E=document.createElement("p");E.className="skill-card__detail",E.textContent=n.subtitle[this.locale],p.append(g,E),d.appendChild(p)}this.panelsWrapEl.appendChild(d)})}dispose(){this.sectionEl.remove()}}const Gs={en:{directTitle:"Direct contact (LinkedIn / GitHub)",copyEmail:"Copy LinkedIn URL",copiedEmail:"Copied to clipboard",socialTitle:"Profiles & live demos",sendAnother:"Send another inquiry",errorSummary:"Please fix the highlighted fields before sending.",resetForm:"Clear form"},hi:{directTitle:"सीधा संपर्क (LinkedIn / GitHub)",copyEmail:"LinkedIn कॉपी करें",copiedEmail:"क्लिपबोर्ड पर कॉपी हो गया",socialTitle:"ऑनलाइन प्रोफ़ाइल और लाइव डेमो",sendAnother:"एक और संदेश भेजें",errorSummary:"कृपया भेजने से पहले हाइलाइट किए गए फ़ील्ड ठीक करें।",resetForm:"फ़ॉर्म साफ़ करें"}};class Vl{sectionEl;eyebrowTextEl;headingEl;leadEl;formEl;nameLabelEl;nameInputEl;nameErrorEl;emailLabelEl;emailInputEl;emailErrorEl;scopeLabelEl;scopeSelectEl;messageLabelEl;messageInputEl;messageErrorEl;submitBtnEl;resetBtnEl;statusBannerEl;directTitleEl;copyBtnEl;copyStatusEl;socialTitleEl;socialListEl;locale;status="idle";copied=!1;copyTimer=null;submitTimer=null;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="contact",this.sectionEl.className="section contact",this.sectionEl.setAttribute("aria-labelledby","contact-heading");const n=document.createElement("div");n.className="container";const i=document.createElement("div");i.className="section-header";const r=document.createElement("span");r.className="eyebrow";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),r.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="contact-heading",this.headingEl.className="section-title",this.leadEl=document.createElement("p"),this.leadEl.className="section-lead",i.append(r,this.headingEl,this.leadEl);const o=document.createElement("div");o.className="contact__grid";const l=document.createElement("div");l.className="contact__form-card",this.formEl=document.createElement("form"),this.formEl.className="contact__form",this.formEl.noValidate=!0;const c=document.createElement("div");c.className="contact__row";const h=document.createElement("div");h.className="form-field",this.nameLabelEl=document.createElement("label"),this.nameLabelEl.className="form-label",this.nameLabelEl.htmlFor="contact-name",this.nameInputEl=document.createElement("input"),this.nameInputEl.id="contact-name",this.nameInputEl.name="name",this.nameInputEl.type="text",this.nameInputEl.required=!0,this.nameInputEl.className="form-input",this.nameInputEl.setAttribute("aria-describedby","contact-name-error"),this.nameErrorEl=document.createElement("span"),this.nameErrorEl.id="contact-name-error",this.nameErrorEl.className="form-error",this.nameErrorEl.setAttribute("aria-live","polite"),h.append(this.nameLabelEl,this.nameInputEl,this.nameErrorEl);const d=document.createElement("div");d.className="form-field",this.emailLabelEl=document.createElement("label"),this.emailLabelEl.className="form-label",this.emailLabelEl.htmlFor="contact-email",this.emailInputEl=document.createElement("input"),this.emailInputEl.id="contact-email",this.emailInputEl.name="email",this.emailInputEl.type="email",this.emailInputEl.required=!0,this.emailInputEl.className="form-input",this.emailInputEl.setAttribute("aria-describedby","contact-email-error"),this.emailErrorEl=document.createElement("span"),this.emailErrorEl.id="contact-email-error",this.emailErrorEl.className="form-error",this.emailErrorEl.setAttribute("aria-live","polite"),d.append(this.emailLabelEl,this.emailInputEl,this.emailErrorEl),c.append(h,d);const f=document.createElement("div");f.className="form-field",this.scopeLabelEl=document.createElement("label"),this.scopeLabelEl.className="form-label",this.scopeLabelEl.htmlFor="contact-scope",this.scopeSelectEl=document.createElement("select"),this.scopeSelectEl.id="contact-scope",this.scopeSelectEl.name="scope",this.scopeSelectEl.className="form-input",f.append(this.scopeLabelEl,this.scopeSelectEl);const p=document.createElement("div");p.className="form-field",this.messageLabelEl=document.createElement("label"),this.messageLabelEl.className="form-label",this.messageLabelEl.htmlFor="contact-message",this.messageInputEl=document.createElement("textarea"),this.messageInputEl.id="contact-message",this.messageInputEl.name="message",this.messageInputEl.required=!0,this.messageInputEl.className="form-textarea",this.messageInputEl.setAttribute("aria-describedby","contact-message-error"),this.messageErrorEl=document.createElement("span"),this.messageErrorEl.id="contact-message-error",this.messageErrorEl.className="form-error",this.messageErrorEl.setAttribute("aria-live","polite"),p.append(this.messageLabelEl,this.messageInputEl,this.messageErrorEl);const g=document.createElement("div");g.className="form-actions",this.submitBtnEl=document.createElement("button"),this.submitBtnEl.type="submit",this.submitBtnEl.className="btn btn--primary",this.submitBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.resetBtnEl=document.createElement("button"),this.resetBtnEl.type="button",this.resetBtnEl.className="btn btn--secondary btn--sm",this.resetBtnEl.addEventListener("click",()=>{this.options.onActionSound?.(),this.resetForm()}),g.append(this.submitBtnEl,this.resetBtnEl),this.statusBannerEl=document.createElement("div"),this.statusBannerEl.className="form-status",this.statusBannerEl.setAttribute("aria-live","polite"),this.statusBannerEl.hidden=!0,this.formEl.append(c,f,p,g,this.statusBannerEl),l.appendChild(this.formEl);const v=document.createElement("aside");v.className="contact__info-card";const m=document.createElement("div");m.className="contact__direct-box",this.directTitleEl=document.createElement("h3"),this.directTitleEl.className="project-modal__block-title";const u=document.createElement("p");u.className="contact__email-display",u.textContent=mt.linkedinHandle;const E=document.createElement("div");E.className="form-actions",this.copyBtnEl=document.createElement("button"),this.copyBtnEl.type="button",this.copyBtnEl.className="btn btn--secondary btn--sm",this.copyBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.copyBtnEl.addEventListener("click",()=>void this.copyEmail()),this.copyStatusEl=document.createElement("span"),this.copyStatusEl.className="font-mono text-xs text-positive",this.copyStatusEl.setAttribute("aria-live","polite"),E.append(this.copyBtnEl,this.copyStatusEl),m.append(this.directTitleEl,u,E),this.socialTitleEl=document.createElement("h3"),this.socialTitleEl.className="project-modal__block-title",this.socialListEl=document.createElement("div"),this.socialListEl.className="contact__social-list",v.append(m,this.socialTitleEl,this.socialListEl),o.append(l,v),n.append(i,o),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.nameInputEl.addEventListener("input",()=>this.clearFieldError("name")),this.emailInputEl.addEventListener("input",()=>this.clearFieldError("email")),this.messageInputEl.addEventListener("input",()=>this.clearFieldError("message")),this.formEl.addEventListener("submit",S=>void this.handleSubmit(S)),this.renderLocale()}setLocale(e){this.locale=e,this.renderLocale()}renderLocale(){const e=Gs[this.locale];this.eyebrowTextEl.textContent=Mt.eyebrow[this.locale],this.headingEl.textContent=Mt.heading[this.locale],this.leadEl.textContent=Mt.description[this.locale],this.nameLabelEl.textContent=Mt.fields.nameLabel[this.locale],this.nameInputEl.placeholder=Mt.fields.namePlaceholder[this.locale],this.emailLabelEl.textContent=Mt.fields.emailLabel[this.locale],this.emailInputEl.placeholder=Mt.fields.emailPlaceholder[this.locale],this.scopeLabelEl.textContent=Mt.fields.scopeLabel[this.locale];const t=this.scopeSelectEl.value;this.scopeSelectEl.innerHTML="";for(const n of Mt.fields.scopeOptions){const i=document.createElement("option");i.value=n.value,i.textContent=n.label[this.locale],this.scopeSelectEl.appendChild(i)}t&&(this.scopeSelectEl.value=t),this.messageLabelEl.textContent=Mt.fields.messageLabel[this.locale],this.messageInputEl.placeholder=Mt.fields.messagePlaceholder[this.locale],this.resetBtnEl.textContent=e.resetForm,this.directTitleEl.textContent=e.directTitle,this.socialTitleEl.textContent=e.socialTitle,this.syncCopyButton(),this.syncSubmitButton(),this.renderSocialLinks(),this.status==="success"?this.renderStatusBanner("success"):this.status==="error"&&this.validateFields()}renderSocialLinks(){this.socialListEl.innerHTML="";const e=jo.filter(t=>t.placements.includes("contact"));for(const t of e){const n=document.createElement("a");n.className="contact__social-link",n.href=t.href,n.setAttribute("aria-label",t.ariaLabel[this.locale]),t.external&&(n.target="_blank",n.rel="noopener noreferrer");const i=document.createElement("span");i.className="contact__social-meta",i.innerHTML=ot(Jo(t.id));const r=document.createElement("span");r.textContent=t.label,i.appendChild(r);const a=document.createElement("span");a.className="font-mono text-xs",a.textContent=t.handle,n.append(i,a),n.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.socialListEl.appendChild(n)}}clearFieldError(e){e==="name"?(this.nameInputEl.removeAttribute("aria-invalid"),this.nameErrorEl.textContent=""):e==="email"?(this.emailInputEl.removeAttribute("aria-invalid"),this.emailErrorEl.textContent=""):(this.messageInputEl.removeAttribute("aria-invalid"),this.messageErrorEl.textContent=""),this.status==="error"&&(this.statusBannerEl.hidden=!0,this.status="idle")}validateFields(){const e=Mt.validationErrors;let t=!0;this.nameInputEl.value.trim()?(this.nameInputEl.removeAttribute("aria-invalid"),this.nameErrorEl.textContent=""):(this.nameInputEl.setAttribute("aria-invalid","true"),this.nameErrorEl.textContent=e.nameRequired[this.locale],t=!1);const i=this.emailInputEl.value.trim();return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i)?(this.emailInputEl.removeAttribute("aria-invalid"),this.emailErrorEl.textContent=""):(this.emailInputEl.setAttribute("aria-invalid","true"),this.emailErrorEl.textContent=e.emailInvalid[this.locale],t=!1),this.messageInputEl.value.trim().length<10?(this.messageInputEl.setAttribute("aria-invalid","true"),this.messageErrorEl.textContent=e.messageTooShort[this.locale],t=!1):(this.messageInputEl.removeAttribute("aria-invalid"),this.messageErrorEl.textContent=""),t}async handleSubmit(e){if(e.preventDefault(),this.status==="loading")return;if(!this.validateFields()){this.status="error",this.renderStatusBanner("error"),this.formEl.querySelector('[aria-invalid="true"]')?.focus();return}this.setLoading(!0);const t={name:this.nameInputEl.value.trim(),email:this.emailInputEl.value.trim(),scope:this.scopeSelectEl.value,message:this.messageInputEl.value.trim()};try{this.options.onSubmit?await this.options.onSubmit(t):await new Promise(n=>{this.submitTimer=window.setTimeout(n,650)}),this.setLoading(!1),this.status="success",this.options.onSuccessSound?.(),this.formEl.reset(),this.renderStatusBanner("success")}catch{this.setLoading(!1),this.status="error",this.renderStatusBanner("error")}}setLoading(e){this.status=e?"loading":"idle",this.nameInputEl.disabled=e,this.emailInputEl.disabled=e,this.scopeSelectEl.disabled=e,this.messageInputEl.disabled=e,this.submitBtnEl.disabled=e,this.resetBtnEl.disabled=e,e&&(this.statusBannerEl.hidden=!0),this.syncSubmitButton()}syncSubmitButton(){this.status==="loading"?this.submitBtnEl.innerHTML=`<span class="form-spinner" aria-hidden="true"></span><span>${Mt.submittingLabel[this.locale]}</span>`:this.submitBtnEl.innerHTML=`<span>${Mt.submitLabel[this.locale]}</span>${ot("arrow-right")}`}renderStatusBanner(e){const t=Gs[this.locale];if(this.statusBannerEl.hidden=!1,this.statusBannerEl.className=`form-status form-status--${e}`,this.statusBannerEl.innerHTML="",e==="error"){this.statusBannerEl.setAttribute("role","alert"),this.statusBannerEl.textContent=t.errorSummary;return}this.statusBannerEl.setAttribute("role","status");const n=document.createElement("p");n.textContent=Mt.successMessage[this.locale];const i=document.createElement("button");i.type="button",i.className="btn btn--secondary btn--sm",i.textContent=t.sendAnother,i.addEventListener("click",()=>{this.resetForm(),this.nameInputEl.focus()}),this.statusBannerEl.append(n,i)}resetForm(){this.formEl.reset(),this.clearFieldError("name"),this.clearFieldError("email"),this.clearFieldError("message"),this.status="idle",this.statusBannerEl.hidden=!0,this.syncSubmitButton()}async copyEmail(){this.options.onActionSound?.();try{navigator.clipboard?.writeText&&await navigator.clipboard.writeText(mt.linkedinUrl),this.copied=!0,this.syncCopyButton(),this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copied=!1,this.syncCopyButton()},2200)}catch{this.copyStatusEl.textContent=mt.linkedinUrl}}syncCopyButton(){const e=Gs[this.locale];this.copied?(this.copyBtnEl.innerHTML=`${ot("check")}<span>${e.copiedEmail}</span>`,this.copyStatusEl.textContent=e.copiedEmail):(this.copyBtnEl.innerHTML=`${ot("copy")}<span>${e.copyEmail}</span>`,this.copyStatusEl.textContent="")}dispose(){this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.submitTimer!==null&&window.clearTimeout(this.submitTimer),this.sectionEl.remove()}}class Wl{dotEl;ringEl;labelEl;enabled;rafId=null;targetX=-200;targetY=-200;currentX=-200;currentY=-200;ringX=-200;ringY=-200;visible=!1;pressed=!1;activeKind="default";activeMagneticEl=null;activeTiltEl=null;handleMoveBound=e=>this.onPointerMove(e);handleDownBound=()=>this.onPointerDown();handleUpBound=()=>this.onPointerUp();handleLeaveBound=()=>this.onPointerLeave();constructor(e,t={}){const n=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,i=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(this.enabled=!n&&!i,this.dotEl=document.createElement("div"),this.dotEl.className="cursor-dot",this.dotEl.setAttribute("aria-hidden","true"),this.ringEl=document.createElement("div"),this.ringEl.className="cursor-ring",this.ringEl.setAttribute("aria-hidden","true"),this.labelEl=document.createElement("span"),this.labelEl.className="cursor-ring__label",this.ringEl.appendChild(this.labelEl),!this.enabled){this.dotEl.hidden=!0,this.ringEl.hidden=!0;return}e.append(this.ringEl,this.dotEl),window.addEventListener("pointermove",this.handleMoveBound,{passive:!0}),window.addEventListener("pointerdown",this.handleDownBound,{passive:!0}),window.addEventListener("pointerup",this.handleUpBound,{passive:!0}),document.addEventListener("mouseleave",this.handleLeaveBound),this.tick()}onPointerMove(e){this.targetX=e.clientX,this.targetY=e.clientY,this.visible||(this.visible=!0,this.currentX=e.clientX,this.currentY=e.clientY,this.ringX=e.clientX,this.ringY=e.clientY,this.dotEl.classList.add("cursor-dot--visible"),this.ringEl.classList.add("cursor-ring--visible"));const t=Math.max(window.innerWidth,1),n=Math.max(window.innerHeight,1);document.documentElement.style.setProperty("--cursor-x",`${e.clientX/t*100}%`),document.documentElement.style.setProperty("--cursor-y",`${e.clientY/n*100}%`);const i=e.target;this.updateHoverTarget(i,e.clientX,e.clientY)}updateHoverTarget(e,t,n){if(!e){this.resetInteractiveEffects();return}const i=e.closest(".project-card, .experience-card, .stat-card, .about__emblem-card");if(this.activeTiltEl&&this.activeTiltEl!==i&&this.clearCardTilt(this.activeTiltEl),i){this.activeTiltEl=i;const c=i.getBoundingClientRect(),h=(t-c.left)/Math.max(c.width,1)-.5,d=(n-c.top)/Math.max(c.height,1)-.5,f=(h*10).toFixed(2),p=(-d*10).toFixed(2);i.style.setProperty("--card-rx",`${p}deg`),i.style.setProperty("--card-ry",`${f}deg`),i.style.setProperty("--sheen-x",`${((h+.5)*100).toFixed(1)}%`),i.style.setProperty("--sheen-y",`${((d+.5)*100).toFixed(1)}%`),i.classList.add("is-tilting")}else this.activeTiltEl=null;const r=e.closest(".btn, .filter-pill, .skill-tabs__tab");if(this.activeMagneticEl&&this.activeMagneticEl!==r&&(this.activeMagneticEl.style.removeProperty("--mag-x"),this.activeMagneticEl.style.removeProperty("--mag-y")),r&&!r.hasAttribute("disabled")){this.activeMagneticEl=r;const c=r.getBoundingClientRect(),h=(t-(c.left+c.width/2))*.18,d=(n-(c.top+c.height/2))*.22;r.style.setProperty("--mag-x",`${h.toFixed(1)}px`),r.style.setProperty("--mag-y",`${d.toFixed(1)}px`)}else this.activeMagneticEl=null;const a=e.closest(".project-card__trigger"),o=e.closest(".hero__canvas-layer, .hero"),l=e.closest("a, button, input, select, textarea");a?this.setCursorKind("card","OPEN"):l?this.setCursorKind("link",""):o?this.setCursorKind("canvas","3D"):this.setCursorKind("default","")}setCursorKind(e,t){this.activeKind===e&&this.labelEl.textContent===t||(this.activeKind=e,this.ringEl.dataset.kind=e,this.dotEl.dataset.kind=e,this.labelEl.textContent=t)}clearCardTilt(e){e.classList.remove("is-tilting"),e.style.removeProperty("--card-rx"),e.style.removeProperty("--card-ry"),e.style.removeProperty("--sheen-x"),e.style.removeProperty("--sheen-y")}resetInteractiveEffects(){this.activeTiltEl&&(this.clearCardTilt(this.activeTiltEl),this.activeTiltEl=null),this.activeMagneticEl&&(this.activeMagneticEl.style.removeProperty("--mag-x"),this.activeMagneticEl.style.removeProperty("--mag-y"),this.activeMagneticEl=null)}onPointerDown(){this.pressed=!0,this.ringEl.classList.add("cursor-ring--pressed"),this.dotEl.classList.add("cursor-dot--pressed")}onPointerUp(){this.pressed=!1,this.ringEl.classList.remove("cursor-ring--pressed"),this.dotEl.classList.remove("cursor-dot--pressed")}onPointerLeave(){this.visible=!1,this.dotEl.classList.remove("cursor-dot--visible"),this.ringEl.classList.remove("cursor-ring--visible"),this.resetInteractiveEffects()}tick=()=>{this.enabled&&(this.currentX+=(this.targetX-this.currentX)*.45,this.currentY+=(this.targetY-this.currentY)*.45,this.ringX+=(this.targetX-this.ringX)*.16,this.ringY+=(this.targetY-this.ringY)*.16,this.dotEl.style.transform=`translate3d(${this.currentX}px, ${this.currentY}px, 0) translate(-50%, -50%) scale(${this.pressed?.75:1})`,this.ringEl.style.transform=`translate3d(${this.ringX}px, ${this.ringY}px, 0) translate(-50%, -50%) scale(${this.pressed?.88:1})`,this.rafId=requestAnimationFrame(this.tick))};dispose(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("pointermove",this.handleMoveBound),window.removeEventListener("pointerdown",this.handleDownBound),window.removeEventListener("pointerup",this.handleUpBound),document.removeEventListener("mouseleave",this.handleLeaveBound),this.resetInteractiveEffects(),this.dotEl.remove(),this.ringEl.remove()}}const ka={en:{navHeading:"Navigation",connectHeading:"Connect",controlsHeading:"Scene controls",pauseWebgl:"Pause WebGL scene",resumeWebgl:"Resume WebGL scene",backToTop:"Back to top"},hi:{navHeading:"नेविगेशन",connectHeading:"जुड़ें",controlsHeading:"दृश्य नियंत्रण",pauseWebgl:"WebGL दृश्य रोकें",resumeWebgl:"WebGL दृश्य शुरू करें",backToTop:"ऊपर जाएँ"}};class Xl{footerEl;taglineEl;navHeadingEl;navListEl;connectHeadingEl;socialListEl;controlsHeadingEl;webglToggleBtn;backToTopBtn;copyrightEl;locationEl;locale;webglPaused;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.webglPaused=t.webglPaused??!1,this.footerEl=document.createElement("footer"),this.footerEl.className="site-footer";const n=document.createElement("div");n.className="container";const i=document.createElement("div");i.className="footer__grid";const r=document.createElement("div");r.className="footer__brand";const a=document.createElement("div");a.className="footer__brand-row",a.innerHTML=pa();const o=document.createElement("span");o.className="footer__brand-title",o.textContent=mt.shortTitle,a.appendChild(o),this.taglineEl=document.createElement("p"),this.taglineEl.className="footer__tagline",r.append(a,this.taglineEl);const l=document.createElement("div");this.navHeadingEl=document.createElement("h2"),this.navHeadingEl.className="footer__col-title",this.navListEl=document.createElement("ul"),this.navListEl.className="footer__links",l.append(this.navHeadingEl,this.navListEl);const c=document.createElement("div");c.className="footer__controls",this.connectHeadingEl=document.createElement("h2"),this.connectHeadingEl.className="footer__col-title",this.socialListEl=document.createElement("ul"),this.socialListEl.className="footer__links",this.controlsHeadingEl=document.createElement("h2"),this.controlsHeadingEl.className="footer__col-title",this.controlsHeadingEl.style.marginTop="var(--space-4)",this.webglToggleBtn=document.createElement("button"),this.webglToggleBtn.type="button",this.webglToggleBtn.className="btn btn--ghost-dark btn--sm",this.webglToggleBtn.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.webglToggleBtn.addEventListener("click",()=>{this.options.onActionSound?.();const d=this.options.onToggleWebGL?.(),f=typeof d=="boolean"?d:!this.webglPaused;this.setWebGLPaused(f)}),this.backToTopBtn=document.createElement("button"),this.backToTopBtn.type="button",this.backToTopBtn.className="btn btn--ghost-dark btn--sm",this.backToTopBtn.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.backToTopBtn.addEventListener("click",()=>{if(this.options.onActionSound?.(),this.options.onBackToTop)this.options.onBackToTop();else{const d=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:0,behavior:d?"auto":"smooth"})}}),c.append(this.connectHeadingEl,this.socialListEl,this.controlsHeadingEl,this.webglToggleBtn,this.backToTopBtn),i.append(r,l,c);const h=document.createElement("div");h.className="footer__bottom",this.copyrightEl=document.createElement("span"),this.locationEl=document.createElement("span"),h.append(this.copyrightEl,this.locationEl),n.append(i,h),this.footerEl.appendChild(n),e.appendChild(this.footerEl),this.render()}setLocale(e){this.locale=e,this.render()}setWebGLPaused(e){this.webglPaused=e,this.syncWebGLButton()}render(){const e=ka[this.locale];this.taglineEl.textContent=mt.tagline[this.locale],this.navHeadingEl.textContent=e.navHeading,this.connectHeadingEl.textContent=e.connectHeading,this.controlsHeadingEl.textContent=e.controlsHeading,this.copyrightEl.textContent=mt.copyright[this.locale],this.locationEl.textContent=mt.location[this.locale],this.navListEl.innerHTML="";for(const n of Ts){const i=document.createElement("li"),r=document.createElement("a");r.className="footer__link",r.href=n.href,r.textContent=n.label[this.locale],r.addEventListener("click",a=>{this.options.onNavigate&&(a.preventDefault(),this.options.onNavigate(n.id,n.href))}),i.appendChild(r),this.navListEl.appendChild(i)}this.socialListEl.innerHTML="";const t=jo.filter(n=>n.placements.includes("footer"));for(const n of t){const i=document.createElement("li"),r=document.createElement("a");r.className="footer__link",r.href=n.href,r.setAttribute("aria-label",n.ariaLabel[this.locale]),n.external&&(r.target="_blank",r.rel="noopener noreferrer"),r.innerHTML=`${ot(Jo(n.id))}<span>${n.label}</span>`,i.appendChild(r),this.socialListEl.appendChild(i)}this.backToTopBtn.innerHTML=`${ot("arrow-up")}<span>${e.backToTop}</span>`,this.syncWebGLButton()}syncWebGLButton(){const e=ka[this.locale];this.webglToggleBtn.setAttribute("aria-pressed",String(this.webglPaused)),this.webglToggleBtn.innerHTML=this.webglPaused?`${ot("play")}<span>${e.resumeWebgl}</span>`:`${ot("pause")}<span>${e.pauseWebgl}</span>`}dispose(){this.footerEl.remove()}}const ql={en:{on:"Sound on",off:"Sound off",ariaOn:"Mute ambient audio and UI sound effects",ariaOff:"Enable ambient audio and UI sound effects"},hi:{on:"ध्वनि चालू",off:"ध्वनि बंद",ariaOn:"एम्बिएंट ऑडियो और ध्वनि प्रभाव म्यूट करें",ariaOff:"एम्बिएंट ऑडियो और ध्वनि प्रभाव चालू करें"}};class $l{headerEl;drawerEl;drawerPanelEl;navLinkEls=new Map;mobileLinkEls=new Map;langBtns=new Map;soundBtns=[];mobileToggleBtn;drawerCloseBtn;brandRoleEl;locale;soundEnabled;activeSection;drawerOpen=!1;previousFocused=null;options;handleScrollBound=()=>this.onScroll();handleKeyDownBound=e=>this.onKeyDown(e);constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.soundEnabled=t.soundEnabled??!1,this.activeSection=t.activeSection??"home",this.headerEl=document.createElement("header"),this.headerEl.className="site-header";const n=document.createElement("div");n.className="container site-header__inner";const i=document.createElement("a");i.className="brand-link",i.href="#home",i.setAttribute("aria-label",`${mt.shortTitle} — ${mt.subtitle}`),i.innerHTML=pa();const r=document.createElement("span");r.className="brand-link__text";const a=document.createElement("span");a.className="brand-link__name",a.textContent=mt.shortTitle,this.brandRoleEl=document.createElement("span"),this.brandRoleEl.className="brand-link__role",this.brandRoleEl.textContent=mt.brandRole,r.append(a,this.brandRoleEl),i.appendChild(r),i.addEventListener("click",u=>{this.handleNavClick(u,"home","#home")});const o=document.createElement("nav");o.className="header-nav",o.setAttribute("aria-label","Primary navigation");const l=document.createElement("ul");l.className="header-nav__list";for(const u of Ts){const E=document.createElement("li"),S=document.createElement("a");S.className="header-nav__link",S.href=u.href,S.dataset.section=u.id,S.textContent=u.label[this.locale],S.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),S.addEventListener("click",y=>this.handleNavClick(y,u.id,u.href)),this.navLinkEls.set(u.id,S),E.appendChild(S),l.appendChild(E)}o.appendChild(l);const c=document.createElement("div");c.className="header-controls";const h=this.createLangSwitcher(),d=this.createSoundButton();this.mobileToggleBtn=document.createElement("button"),this.mobileToggleBtn.type="button",this.mobileToggleBtn.className="icon-btn mobile-menu-btn",this.mobileToggleBtn.setAttribute("aria-expanded","false"),this.mobileToggleBtn.setAttribute("aria-controls","mobile-nav-drawer"),this.mobileToggleBtn.setAttribute("aria-label","Open navigation menu"),this.mobileToggleBtn.innerHTML=ot("menu"),this.mobileToggleBtn.addEventListener("click",()=>this.openDrawer()),c.append(h,d,this.mobileToggleBtn),n.append(i,o,c),this.headerEl.appendChild(n),this.drawerEl=document.createElement("div"),this.drawerEl.id="mobile-nav-drawer",this.drawerEl.className="mobile-drawer",this.drawerEl.setAttribute("role","dialog"),this.drawerEl.setAttribute("aria-modal","true"),this.drawerEl.setAttribute("aria-label","Mobile navigation"),this.drawerEl.setAttribute("aria-hidden","true"),this.drawerEl.addEventListener("click",u=>{u.target===this.drawerEl&&this.closeDrawer()}),this.drawerPanelEl=document.createElement("div"),this.drawerPanelEl.className="mobile-drawer__panel";const f=document.createElement("div");f.className="mobile-drawer__top";const p=document.createElement("span");p.className="brand-link__name",p.textContent=mt.shortTitle,this.drawerCloseBtn=document.createElement("button"),this.drawerCloseBtn.type="button",this.drawerCloseBtn.className="icon-btn",this.drawerCloseBtn.setAttribute("aria-label","Close navigation menu"),this.drawerCloseBtn.innerHTML=ot("close"),this.drawerCloseBtn.addEventListener("click",()=>this.closeDrawer()),f.append(p,this.drawerCloseBtn);const g=document.createElement("nav");g.className="mobile-drawer__nav",g.setAttribute("aria-label","Mobile sections");for(const u of Ts){const E=document.createElement("a");E.className="mobile-drawer__link",E.href=u.href,E.innerHTML=`<span>${u.label[this.locale]}</span><span class="font-mono text-xs text-muted">${u.indexCode}</span>`,E.addEventListener("click",S=>{this.closeDrawer(),this.handleNavClick(S,u.id,u.href)}),this.mobileLinkEls.set(u.id,E),g.appendChild(E)}const v=document.createElement("div");v.className="mobile-drawer__footer";const m=this.createSoundButton();v.append(m),this.drawerPanelEl.append(f,g,v),this.drawerEl.appendChild(this.drawerPanelEl),e.append(this.headerEl,this.drawerEl),this.syncActiveNav(),this.syncSoundButtons(),this.syncLanguageButtons(),window.addEventListener("scroll",this.handleScrollBound,{passive:!0}),document.addEventListener("keydown",this.handleKeyDownBound),this.onScroll()}createLangSwitcher(){const e=document.createElement("div");return e.className="lang-switch",e.setAttribute("role","group"),e.setAttribute("aria-label","Language switcher"),["en","hi"].forEach(t=>{const n=mt.languageToggle[t],i=document.createElement("button");i.type="button",i.className="lang-switch__btn",i.textContent=n.shortLabel,i.setAttribute("aria-label",n.ariaLabel),i.setAttribute("aria-pressed",String(this.locale===t)),i.addEventListener("click",()=>{this.locale!==t&&(this.setLocale(t),this.options.onLocaleChange?.(t))}),this.langBtns.set(t,i),e.appendChild(i)}),e}createSoundButton(){const e=document.createElement("button");return e.type="button",e.className="icon-btn sound-toggle",e.addEventListener("click",()=>{const t=this.options.onToggleSound?.(),n=typeof t=="boolean"?t:!this.soundEnabled;this.setSoundEnabled(n)}),this.soundBtns.push(e),e}handleNavClick(e,t,n){this.setActiveSection(t),this.options.onNavigate&&(e.preventDefault(),this.options.onNavigate(t,n))}setLocale(e){this.locale=e;for(const t of Ts){const n=this.navLinkEls.get(t.id);n&&(n.textContent=t.label[e]);const i=this.mobileLinkEls.get(t.id);i&&(i.innerHTML=`<span>${t.label[e]}</span><span class="font-mono text-xs text-muted">${t.indexCode}</span>`)}this.syncLanguageButtons(),this.syncSoundButtons()}setSoundEnabled(e){this.soundEnabled=e,this.syncSoundButtons()}setActiveSection(e){this.activeSection=e,this.syncActiveNav()}syncActiveNav(){this.navLinkEls.forEach((e,t)=>{const n=t===this.activeSection;e.classList.toggle("header-nav__link--active",n),n?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")})}syncLanguageButtons(){this.langBtns.forEach((e,t)=>{e.setAttribute("aria-pressed",String(this.locale===t))})}syncSoundButtons(){const e=ql[this.locale],t=ot(this.soundEnabled?"sound-on":"sound-off"),n=this.soundEnabled?e.on:e.off,i=this.soundEnabled?e.ariaOn:e.ariaOff;for(const r of this.soundBtns)r.setAttribute("aria-pressed",String(this.soundEnabled)),r.setAttribute("aria-label",i),r.innerHTML=`${t}<span class="sound-toggle__label">${n}</span>`}openDrawer(){this.drawerOpen||(this.drawerOpen=!0,this.previousFocused=document.activeElement,this.drawerEl.classList.add("mobile-drawer--open"),this.drawerEl.setAttribute("aria-hidden","false"),this.mobileToggleBtn.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden",this.drawerCloseBtn.focus())}closeDrawer(){this.drawerOpen&&(this.drawerOpen=!1,this.drawerEl.classList.remove("mobile-drawer--open"),this.drawerEl.setAttribute("aria-hidden","true"),this.mobileToggleBtn.setAttribute("aria-expanded","false"),document.body.style.overflow="",this.previousFocused?.focus(),this.previousFocused=null)}onKeyDown(e){if(this.drawerOpen){if(e.key==="Escape"){e.preventDefault(),this.closeDrawer();return}if(e.key==="Tab"){const t=Array.from(this.drawerPanelEl.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(t.length===0)return;const n=t[0],i=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),i.focus()):!e.shiftKey&&document.activeElement===i&&(e.preventDefault(),n.focus())}}}onScroll(){const e=window.scrollY>16;this.headerEl.classList.toggle("site-header--scrolled",e)}dispose(){window.removeEventListener("scroll",this.handleScrollBound),document.removeEventListener("keydown",this.handleKeyDownBound),this.drawerOpen&&(document.body.style.overflow=""),this.headerEl.remove(),this.drawerEl.remove()}}class Yl{sectionEl;canvasLayerEl;subheadlineEl;primaryBtnEl;secondaryBtnEl;telemetryReadoutEl;scrollLabelEl;availabilityEl;locale;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="home",this.sectionEl.className="hero",this.sectionEl.setAttribute("aria-labelledby","hero-heading"),this.canvasLayerEl=document.createElement("div"),this.canvasLayerEl.className="hero__canvas-layer",this.canvasLayerEl.setAttribute("aria-hidden","true");const n=document.createElement("div");n.className="container hero__container";const i=document.createElement("div");i.className="hero__content";const r=document.createElement("span");r.className="eyebrow",r.innerHTML=`<span class="eyebrow__dot eyebrow__dot--live" aria-hidden="true"></span><span>${yt.eyebrow}</span>`;const a=document.createElement("h1");a.id="hero-heading",a.className="hero__heading",a.innerHTML=`${yt.headline}<span class="hero__heading-accent">.</span>`,this.subheadlineEl=document.createElement("p"),this.subheadlineEl.className="hero__lead",this.subheadlineEl.textContent=yt.subheadline[this.locale];const o=document.createElement("div");o.className="hero__actions",this.primaryBtnEl=document.createElement("a"),this.primaryBtnEl.id=yt.primaryCta.id,this.primaryBtnEl.className="btn btn--primary",this.primaryBtnEl.href=yt.primaryCta.href,this.primaryBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.primaryBtnEl.addEventListener("click",m=>{this.options.onActionSound?.(),this.options.onNavigate&&(m.preventDefault(),this.options.onNavigate(yt.primaryCta.href))}),this.secondaryBtnEl=document.createElement("a"),this.secondaryBtnEl.id=yt.secondaryCta.id,this.secondaryBtnEl.className="btn btn--secondary",this.secondaryBtnEl.href=yt.secondaryCta.href,this.secondaryBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.secondaryBtnEl.addEventListener("click",m=>{this.options.onActionSound?.(),this.options.onNavigate&&(m.preventDefault(),this.options.onNavigate(yt.secondaryCta.href))}),o.append(this.primaryBtnEl,this.secondaryBtnEl);const l=document.createElement("div");l.className="hero__scroll-wrap";const c=document.createElement("a");c.className="scroll-indicator",c.href="#about",c.addEventListener("click",m=>{this.options.onActionSound?.(),this.options.onNavigate&&(m.preventDefault(),this.options.onNavigate("#about"))});const h=document.createElement("span");h.className="scroll-indicator__mouse",h.setAttribute("aria-hidden","true");const d=document.createElement("span");d.className="scroll-indicator__dot",h.appendChild(d),this.scrollLabelEl=document.createElement("span"),this.scrollLabelEl.className="scroll-indicator__text",this.scrollLabelEl.textContent=yt.scrollHint[this.locale],c.append(h,this.scrollLabelEl),l.appendChild(c),i.append(r,a,this.subheadlineEl,o,l);const f=document.createElement("div");f.className="hero__aside";const p=document.createElement("div");p.className="hero__telemetry";const g=document.createElement("span");g.className="hero__telemetry-badge",g.innerHTML=ma("shader","holo-badge__svg");const v=document.createElement("div");v.className="hero__telemetry-meta",this.availabilityEl=document.createElement("span"),this.availabilityEl.className="hero__telemetry-title",this.availabilityEl.textContent=mt.availabilityBadge[this.locale],this.telemetryReadoutEl=document.createElement("span"),this.telemetryReadoutEl.className="hero__telemetry-readout",this.telemetryReadoutEl.textContent=yt.telemetryReadout,v.append(this.availabilityEl,this.telemetryReadoutEl),p.append(g,v),f.appendChild(p),n.append(i,f),this.sectionEl.append(this.canvasLayerEl,n),e.appendChild(this.sectionEl),this.renderLocaleStrings()}getCanvasHost(){return this.canvasLayerEl}setTelemetry(e){this.telemetryReadoutEl.textContent=e}setLocale(e){this.locale=e,this.renderLocaleStrings()}renderLocaleStrings(){this.subheadlineEl.textContent=yt.subheadline[this.locale],this.primaryBtnEl.innerHTML=`<span>${yt.primaryCta.label[this.locale]}</span>${ot("arrow-right")}`,this.secondaryBtnEl.innerHTML=`<span>${yt.secondaryCta.label[this.locale]}</span>${ot("mail")}`,this.scrollLabelEl.textContent=yt.scrollHint[this.locale],this.availabilityEl.textContent=mt.availabilityBadge[this.locale]}dispose(){this.sectionEl.remove()}}const Oa={en:["Initializing WebGL context…","Compiling GLSL hologram shaders…","Ready for interaction"],hi:["WebGL संदर्भ प्रारंभ हो रहा है…","GLSL होलोग्राम शेडर संकलित हो रहे हैं…","इंटरैक्शन के लिए तैयार"]};class jl{root;fillEl;percentEl;statusEl;trackEl;subtitleEl;locale;progress=0;completed=!1;disposed=!1;rafId=null;hideTimer=null;onComplete;constructor(e,t={}){this.locale=t.locale??"en",this.onComplete=t.onComplete,this.root=document.createElement("div"),this.root.className="preloader",this.root.setAttribute("role","status"),this.root.setAttribute("aria-live","polite");const n=document.createElement("div");n.className="preloader__panel";const i=document.createElement("div");i.className="preloader__brand",i.innerHTML=pa("brand-mark__svg");const r=document.createElement("div"),a=document.createElement("p");a.className="preloader__title",a.textContent=mt.shortTitle,this.subtitleEl=document.createElement("p"),this.subtitleEl.className="preloader__subtitle",this.subtitleEl.textContent="HOLOGRAM // BOOT",r.append(a,this.subtitleEl);const o=document.createElement("span");o.innerHTML=ma("webgl","holo-badge__svg"),i.append(r,o);const l=document.createElement("div");l.className="preloader__progress-wrap",this.trackEl=document.createElement("div"),this.trackEl.className="preloader__track",this.trackEl.setAttribute("role","progressbar"),this.trackEl.setAttribute("aria-valuemin","0"),this.trackEl.setAttribute("aria-valuemax","100"),this.trackEl.setAttribute("aria-valuenow","0"),this.fillEl=document.createElement("div"),this.fillEl.className="preloader__fill",this.trackEl.appendChild(this.fillEl);const c=document.createElement("div");c.className="preloader__meta",this.statusEl=document.createElement("span"),this.statusEl.textContent=Oa[this.locale][0],this.percentEl=document.createElement("span"),this.percentEl.className="preloader__percent",this.percentEl.textContent="0%",c.append(this.statusEl,this.percentEl),l.append(this.trackEl,c),n.append(i,l),this.root.appendChild(n),e.appendChild(this.root)}setLocale(e){this.locale=e,this.updateStatusForProgress(this.progress)}setProgress(e,t){if(this.disposed)return;const n=Math.max(0,Math.min(100,Math.round(e)));this.progress=n,this.fillEl.style.width=`${n}%`,this.percentEl.textContent=`${n}%`,this.trackEl.setAttribute("aria-valuenow",String(n)),t?this.statusEl.textContent=t:this.updateStatusForProgress(n)}updateStatusForProgress(e){const t=Oa[this.locale];e>=98?this.statusEl.textContent=t[2]:e>=42?this.statusEl.textContent=t[1]:this.statusEl.textContent=t[0]}runAutoSequence(e=750){return this.disposed||this.completed?Promise.resolve():typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||e<=0?(this.setProgress(100),this.complete()):new Promise(n=>{const i=performance.now(),r=a=>{if(this.disposed||this.completed){n();return}const o=Math.min(1,(a-i)/e),l=1-Math.pow(1-o,3);this.setProgress(l*100),o<1?this.rafId=requestAnimationFrame(r):(this.rafId=null,this.complete().then(n))};this.rafId=requestAnimationFrame(r)})}complete(){return this.disposed||this.completed?Promise.resolve():(this.completed=!0,this.setProgress(100),new Promise(e=>{this.root.classList.add("preloader--hidden"),this.root.setAttribute("aria-hidden","true"),this.hideTimer=window.setTimeout(()=>{this.disposed||(this.root.style.display="none",this.onComplete?.()),e()},520)}))}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.hideTimer!==null&&(window.clearTimeout(this.hideTimer),this.hideTimer=null),this.root.remove()}}const Jl={en:{closeAria:"Close case study dialog",prevFrameAria:"Previous visual frame",nextFrameAria:"Next visual frame",challengeTitle:"Engineering challenge",solutionTitle:"Architecture & solution",liveCta:"Open live demo",repoCta:"View source",closeBtn:"Close"},hi:{closeAria:"केस स्टडी संवाद बंद करें",prevFrameAria:"पिछला दृश्य",nextFrameAria:"अगला दृश्य",challengeTitle:"इंजीनियरिंग चुनौती",solutionTitle:"आर्किटेक्चर और समाधान",liveCta:"लाइव डेमो खोलें",repoCta:"सोर्स कोड देखें",closeBtn:"बंद करें"}};class Kl{backdropEl;dialogEl;locale;currentProject=null;activeFrameIndex=0;triggerElement=null;options;handleKeyDownBound=e=>this.onKeyDown(e);constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.backdropEl=document.createElement("div"),this.backdropEl.className="modal-backdrop",this.backdropEl.setAttribute("aria-hidden","true"),this.backdropEl.addEventListener("click",n=>{n.target===this.backdropEl&&this.close()}),this.dialogEl=document.createElement("div"),this.dialogEl.className="project-modal",this.dialogEl.setAttribute("role","dialog"),this.dialogEl.setAttribute("aria-modal","true"),this.dialogEl.setAttribute("aria-labelledby","project-modal-title"),this.dialogEl.setAttribute("aria-describedby","project-modal-summary"),this.backdropEl.appendChild(this.dialogEl),e.appendChild(this.backdropEl),document.addEventListener("keydown",this.handleKeyDownBound)}isOpen(){return this.currentProject!==null}setLocale(e){this.locale=e,this.currentProject&&this.render()}open(e,t){this.triggerElement=t??document.activeElement,this.currentProject=e,this.activeFrameIndex=0,this.render(),this.backdropEl.classList.add("modal-backdrop--open"),this.backdropEl.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",this.dialogEl.querySelector('[data-role="modal-close"]')?.focus()}close(){this.currentProject&&(this.options.onActionSound?.(),this.currentProject=null,this.backdropEl.classList.remove("modal-backdrop--open"),this.backdropEl.setAttribute("aria-hidden","true"),document.body.style.overflow="",this.triggerElement?.focus(),this.triggerElement=null,this.options.onClose?.())}setFrame(e){if(!this.currentProject)return;const t=this.currentProject.visualTheme.gallery;t.length!==0&&(this.activeFrameIndex=(e%t.length+t.length)%t.length,this.options.onActionSound?.(),this.render())}render(){const e=this.currentProject;if(!e)return;const t=Jl[this.locale],n=e.visualTheme.gallery,i=n[this.activeFrameIndex]??n[0];this.dialogEl.innerHTML="";const r=document.createElement("div");r.className="project-modal__header";const a=document.createElement("div");a.className="project-modal__title-wrap";const o=document.createElement("span");o.className="eyebrow",o.textContent=`${e.indexCode} · ${e.category} · ${e.year} · ${e.role[this.locale]}`;const l=document.createElement("h2");l.id="project-modal-title",l.className="project-modal__title",l.textContent=e.title;const c=document.createElement("p");c.id="project-modal-summary",c.className="section-lead",c.textContent=e.summary[this.locale],a.append(o,l,c);const h=document.createElement("button");h.type="button",h.className="icon-btn",h.dataset.role="modal-close",h.setAttribute("aria-label",t.closeAria),h.innerHTML=ot("close"),h.addEventListener("click",()=>this.close()),r.append(a,h);const d=document.createElement("div");d.className="project-modal__gallery";const f=document.createElement("div");if(f.className="project-modal__stage",this.activeFrameIndex===0){const O=document.createElement("img");O.className="project-modal__img",O.src=e.visualTheme.imageUrl,O.alt=e.visualTheme.thumbnailAlt[this.locale],f.appendChild(O)}else i&&(f.innerHTML=Sr({projectId:`${e.id}-${i.id}`,pattern:e.visualTheme.pattern,variant:i.variant,primaryToken:i.primaryToken,secondaryToken:i.secondaryToken,badgeText:`${i.title[this.locale].toUpperCase()} · ${i.highlightMetric}`,altText:`${i.title[this.locale]}: ${i.caption[this.locale]}`}));if(n.length>1){const O=document.createElement("div");O.className="project-modal__stage-nav";const G=document.createElement("button");G.type="button",G.className="icon-btn project-modal__nav-btn",G.setAttribute("aria-label",t.prevFrameAria),G.innerHTML=ot("chevron-left"),G.addEventListener("click",()=>this.setFrame(this.activeFrameIndex-1));const W=document.createElement("button");W.type="button",W.className="icon-btn project-modal__nav-btn",W.setAttribute("aria-label",t.nextFrameAria),W.innerHTML=ot("chevron-right"),W.addEventListener("click",()=>this.setFrame(this.activeFrameIndex+1)),O.append(G,W),f.appendChild(O)}const p=document.createElement("p");p.className="project-modal__block-copy",i&&(p.textContent=`${i.title[this.locale]} — ${i.caption[this.locale]}`);const g=document.createElement("div");g.className="project-modal__thumbs",n.forEach((O,G)=>{const W=document.createElement("button");W.type="button",W.className="project-modal__thumb-btn",W.setAttribute("aria-pressed",String(G===this.activeFrameIndex));const q=document.createElement("div");if(G===0){const H=document.createElement("img");H.className="project-modal__thumb-img",H.src=e.visualTheme.imageUrl,H.alt=O.title[this.locale],q.appendChild(H)}else q.innerHTML=Sr({projectId:`${e.id}-${O.id}`,pattern:e.visualTheme.pattern,variant:O.variant,primaryToken:O.primaryToken,secondaryToken:O.secondaryToken,badgeText:O.highlightMetric});const K=document.createElement("span");K.className="project-modal__thumb-caption",K.textContent=O.title[this.locale],W.append(q,K),W.addEventListener("click",()=>this.setFrame(G)),g.appendChild(W)}),d.append(f,p,g);const v=document.createElement("div");v.className="project-modal__metrics";for(const O of e.metrics){const G=document.createElement("div");G.className="modal-metric";const W=document.createElement("span");W.className="modal-metric__value",W.textContent=O.value;const q=document.createElement("span");q.className="modal-metric__label",q.textContent=O.label[this.locale],G.append(W,q),v.appendChild(G)}const m=document.createElement("div");m.className="project-modal__details";const u=document.createElement("div");u.className="project-modal__block";const E=document.createElement("h3");E.className="project-modal__block-title",E.textContent=t.challengeTitle;const S=document.createElement("p");S.className="project-modal__block-copy",S.textContent=e.challenge[this.locale],u.append(E,S);const y=document.createElement("div");y.className="project-modal__block";const I=document.createElement("h3");I.className="project-modal__block-title",I.textContent=t.solutionTitle;const w=document.createElement("p");w.className="project-modal__block-copy",w.textContent=e.solution[this.locale],y.append(I,w),m.append(u,y);const A=document.createElement("div");A.className="project-card__stack",A.style.paddingInline="0";for(const O of e.stack){const G=document.createElement("span");G.className="stack-chip",G.innerHTML=ga(O);const W=document.createElement("span");W.textContent=O,G.appendChild(W),A.appendChild(G)}const C=document.createElement("div");C.className="project-modal__footer";const M=document.createElement("div");M.className="project-modal__links";const _=document.createElement("a");_.className="btn btn--primary btn--sm",_.href=e.liveUrl,_.target="_blank",_.rel="noopener noreferrer",_.innerHTML=`<span>${t.liveCta}</span>${ot("arrow-up-right")}`;const R=document.createElement("a");R.className="btn btn--secondary btn--sm",R.href=e.repoUrl,R.target="_blank",R.rel="noopener noreferrer",R.innerHTML=`${ot("github")}<span>${t.repoCta}</span>`,M.append(_,R);const B=document.createElement("button");B.type="button",B.className="btn btn--secondary btn--sm",B.textContent=t.closeBtn,B.addEventListener("click",()=>this.close()),C.append(M,B),this.dialogEl.append(r,d,v,m,A,C)}onKeyDown(e){if(this.currentProject){if(e.key==="Escape"){e.preventDefault(),this.close();return}if(e.key==="Tab"){const t=Array.from(this.dialogEl.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(t.length===0)return;const n=t[0],i=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),i.focus()):!e.shiftKey&&document.activeElement===i&&(e.preventDefault(),n.focus())}}}dispose(){document.removeEventListener("keydown",this.handleKeyDownBound),this.currentProject&&(document.body.style.overflow=""),this.backdropEl.remove()}}const Zl=["All","Cloud & AI","Full-Stack","ML & Systems"],Zi={en:{eyebrow:"GITHUB PROJECTS",heading:"Selected engineering & AI projects.",lead:"Production-inspired autonomous SRE agents, IoT computer vision, Spring Boot backends, and full-stack apps from github.com/SupriyaDutta167.",allLabel:"All",inspectBtn:"Inspect case study",liveLabel:"Live",repoLabel:"Code",showing:(s,e)=>`Showing ${s} of ${e} projects`,emptyTitle:"No projects match this filter",emptyBody:"Reset the category filter to view all Cloud & AI, Full-Stack, and ML & Systems projects.",resetFilter:"Reset filters"},hi:{eyebrow:"GITHUB प्रोजेक्ट्स",heading:"चयनित इंजीनियरिंग और AI प्रोजेक्ट्स।",lead:"github.com/SupriyaDutta167 से स्वायत्त SRE एजेंट, IoT कंप्यूटर विज़न, Spring Boot बैकएंड और फुल-स्टैक एप्लिकेशन।",allLabel:"सभी",inspectBtn:"केस स्टडी देखें",liveLabel:"लाइव",repoLabel:"कोड",showing:(s,e)=>`${e} में से ${s} प्रोजेक्ट्स दिखाए जा रहे हैं`,emptyTitle:"इस फ़िल्टर से कोई प्रोजेक्ट मेल नहीं खाता",emptyBody:"सभी Cloud & AI, Full-Stack और ML & Systems प्रोजेक्ट्स देखने के लिए फ़िल्टर रीसेट करें।",resetFilter:"फ़िल्टर रीसेट करें"}};class Ql{sectionEl;eyebrowTextEl;headingEl;leadEl;filtersWrapEl;statusEl;gridEl;locale;activeFilter;items;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.items=t.projects??Ol,this.activeFilter=t.initialCategory??"All",this.sectionEl=document.createElement("section"),this.sectionEl.id="projects",this.sectionEl.className="section projects",this.sectionEl.setAttribute("aria-labelledby","projects-heading");const n=document.createElement("div");n.className="container";const i=document.createElement("div");i.className="section-header";const r=document.createElement("span");r.className="eyebrow";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),r.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="projects-heading",this.headingEl.className="section-title",this.leadEl=document.createElement("p"),this.leadEl.className="section-lead",i.append(r,this.headingEl,this.leadEl);const o=document.createElement("div");o.className="projects__toolbar",this.filtersWrapEl=document.createElement("div"),this.filtersWrapEl.className="projects__filters",this.filtersWrapEl.setAttribute("role","group"),this.statusEl=document.createElement("span"),this.statusEl.className="projects__count-status",this.statusEl.setAttribute("aria-live","polite"),o.append(this.filtersWrapEl,this.statusEl),this.gridEl=document.createElement("div"),this.gridEl.className="projects__grid",n.append(i,o,this.gridEl),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.render()}setLocale(e){this.locale=e,this.render()}setFilter(e){this.activeFilter=e,this.renderFilters(),this.renderGrid()}render(){const e=Zi[this.locale];this.eyebrowTextEl.textContent=e.eyebrow,this.headingEl.textContent=e.heading,this.leadEl.textContent=e.lead,this.filtersWrapEl.setAttribute("aria-label",this.locale==="hi"?"श्रेणी के अनुसार प्रोजेक्ट फ़िल्टर करें":"Filter projects by category"),this.renderFilters(),this.renderGrid()}renderFilters(){const e=Zi[this.locale];this.filtersWrapEl.innerHTML="";for(const t of Zl){const n=t==="All"?this.items.length:this.items.filter(a=>a.category===t).length,i=document.createElement("button");i.type="button",i.className="filter-pill",i.setAttribute("aria-pressed",String(this.activeFilter===t));const r=t==="All"?e.allLabel:t;i.innerHTML=`<span>${r}</span><span class="filter-pill__count">${n}</span>`,i.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),i.addEventListener("click",()=>{this.options.onActionSound?.(),this.setFilter(t)}),this.filtersWrapEl.appendChild(i)}}renderGrid(){const e=Zi[this.locale],t=this.activeFilter==="All"?this.items:this.items.filter(n=>n.category===this.activeFilter);if(this.statusEl.textContent=e.showing(t.length,this.items.length),this.gridEl.innerHTML="",t.length===0){const n=document.createElement("div");n.className="projects__empty";const i=document.createElement("h3");i.className="projects__empty-title",i.textContent=e.emptyTitle;const r=document.createElement("p");r.className="projects__empty-copy",r.textContent=e.emptyBody;const a=document.createElement("button");a.type="button",a.className="btn btn--primary btn--sm",a.innerHTML=`${ot("reset")}<span>${e.resetFilter}</span>`,a.addEventListener("click",()=>{this.options.onActionSound?.(),this.setFilter("All")}),n.append(i,r,a),this.gridEl.appendChild(n);return}for(const n of t)this.gridEl.appendChild(this.createProjectCard(n))}createProjectCard(e){const t=Zi[this.locale],n=document.createElement("article");n.className="project-card",n.dataset.accent=e.visualTheme.accentName;const i=document.createElement("button");i.type="button",i.className="project-card__trigger",i.setAttribute("aria-label",`${e.title} — ${t.inspectBtn}`);const r=document.createElement("div");r.className="project-card__media";const a=document.createElement("img");a.className="project-card__img",a.src=e.visualTheme.imageUrl,a.alt=e.visualTheme.thumbnailAlt[this.locale],a.loading="lazy",a.decoding="async",a.addEventListener("error",()=>{a.remove();const I=document.createElement("div");I.className="project-card__svg-fallback",I.innerHTML=Sr({projectId:e.id,pattern:e.visualTheme.pattern,variant:"thumb",primaryToken:e.visualTheme.primaryToken,secondaryToken:e.visualTheme.secondaryToken,badgeText:`${e.indexCode} // ${e.category.toUpperCase()}`,altText:e.visualTheme.thumbnailAlt[this.locale]}),r.prepend(I)});const o=document.createElement("span");o.className="project-card__index-badge",o.textContent=`${e.indexCode} // ${e.category}`,r.append(a,o);const l=e.metrics[0];if(l){const I=document.createElement("span");I.className="project-card__metric",I.textContent=`${l.value} · ${l.label[this.locale]}`,r.appendChild(I)}const c=document.createElement("div");c.className="project-card__body";const h=document.createElement("div");h.className="project-card__meta-row";const d=document.createElement("span");d.className="project-card__category",d.textContent=e.category;const f=document.createElement("span");f.className="project-card__year",f.textContent=e.year,h.append(d,f);const p=document.createElement("h3");p.className="project-card__title",p.textContent=e.title;const g=document.createElement("p");g.className="project-card__summary",g.textContent=e.summary[this.locale],c.append(h,p,g),i.append(r,c),i.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),i.addEventListener("click",()=>{this.options.onActionSound?.(),this.options.onSelectProject?.(e,i)});const v=document.createElement("div");v.className="project-card__stack";for(const I of e.stack.slice(0,4)){const w=document.createElement("span");w.className="stack-chip",w.innerHTML=ga(I);const A=document.createElement("span");A.textContent=I,w.appendChild(A),v.appendChild(w)}const m=document.createElement("div");m.className="project-card__footer";const u=document.createElement("button");u.type="button",u.className="btn btn--secondary btn--sm",u.innerHTML=`<span>${t.inspectBtn}</span>${ot("arrow-right")}`,u.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),u.addEventListener("click",()=>{this.options.onActionSound?.(),this.options.onSelectProject?.(e,u)});const E=document.createElement("div");E.className="project-card__links";const S=document.createElement("a");S.className="project-card__ext-link",S.href=e.liveUrl,S.target="_blank",S.rel="noopener noreferrer",S.setAttribute("aria-label",`${e.title} ${t.liveLabel}`),S.innerHTML=`<span>${t.liveLabel}</span>${ot("arrow-up-right")}`;const y=document.createElement("a");return y.className="project-card__ext-link",y.href=e.repoUrl,y.target="_blank",y.rel="noopener noreferrer",y.setAttribute("aria-label",`${e.title} ${t.repoLabel}`),y.innerHTML=`${ot("github")}<span>${t.repoLabel}</span>`,E.append(S,y),m.append(u,E),n.append(i,v,m),n}dispose(){this.sectionEl.remove()}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const va="170",ec=0,Ba=1,tc=2,Ko=1,nc=2,hn=3,In=0,Dt=1,Zt=2,Pn=0,Xn=1,br=2,za=3,Ga=4,ic=5,Gn=100,sc=101,rc=102,ac=103,oc=104,lc=200,cc=201,hc=202,dc=203,Tr=204,wr=205,uc=206,fc=207,pc=208,mc=209,gc=210,vc=211,_c=212,xc=213,yc=214,Ar=0,Cr=1,Rr=2,gi=3,Pr=4,Lr=5,Ir=6,Dr=7,Zo=0,Ec=1,Mc=2,Ln=0,Sc=1,bc=2,Tc=3,Qo=4,wc=5,Ac=6,Cc=7,el=300,vi=301,_i=302,Nr=303,Ur=304,Fs=306,Fr=1e3,Vn=1001,kr=1002,$t=1003,Rc=1004,Qi=1005,Qt=1006,Hs=1007,Wn=1008,mn=1009,tl=1010,nl=1011,Vi=1012,_a=1013,$n=1014,un=1015,Wi=1016,xa=1017,ya=1018,xi=1020,il=35902,sl=1021,rl=1022,qt=1023,al=1024,ol=1025,pi=1026,yi=1027,ll=1028,Ea=1029,cl=1030,Ma=1031,Sa=1033,ws=33776,As=33777,Cs=33778,Rs=33779,Or=35840,Br=35841,zr=35842,Gr=35843,Hr=36196,Vr=37492,Wr=37496,Xr=37808,qr=37809,$r=37810,Yr=37811,jr=37812,Jr=37813,Kr=37814,Zr=37815,Qr=37816,ea=37817,ta=37818,na=37819,ia=37820,sa=37821,Ps=36492,ra=36494,aa=36495,hl=36283,oa=36284,la=36285,ca=36286,Pc=3200,Lc=3201,dl=0,Ic=1,Cn="",It="srgb",Mi="srgb-linear",ks="linear",Ke="srgb",Qn=7680,Ha=519,Dc=512,Nc=513,Uc=514,ul=515,Fc=516,kc=517,Oc=518,Bc=519,Va=35044,Wa="300 es",fn=2e3,Is=2001;class Si{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const _t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vs=Math.PI/180,ha=180/Math.PI;function Xi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[s&255]+_t[s>>8&255]+_t[s>>16&255]+_t[s>>24&255]+"-"+_t[e&255]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[t&63|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function vt(s,e,t){return Math.max(e,Math.min(t,s))}function zc(s,e){return(s%e+e)%e}function Ws(s,e,t){return(1-t)*s+t*e}function Di(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,n,i,r,a,o,l,c){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=i[0],m=i[3],u=i[6],E=i[1],S=i[4],y=i[7],I=i[2],w=i[5],A=i[8];return r[0]=a*v+o*E+l*I,r[3]=a*m+o*S+l*w,r[6]=a*u+o*y+l*A,r[1]=c*v+h*E+d*I,r[4]=c*m+h*S+d*w,r[7]=c*u+h*y+d*A,r[2]=f*v+p*E+g*I,r[5]=f*m+p*S+g*w,r[8]=f*u+p*y+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*d+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xs.makeScale(e,t)),this}rotate(e){return this.premultiply(Xs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xs=new Ue;function fl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ds(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gc(){const s=Ds("canvas");return s.style.display="block",s}const Xa={};function Bi(s){s in Xa||(Xa[s]=!0,console.warn(s))}function Hc(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Vc(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wc(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ve={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ke&&(s.r=pn(s.r),s.g=pn(s.g),s.b=pn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ke&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?ks:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const qa=[.64,.33,.3,.6,.15,.06],$a=[.2126,.7152,.0722],Ya=[.3127,.329],ja=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ja=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve.define({[Mi]:{primaries:qa,whitePoint:Ya,transfer:ks,toXYZ:ja,fromXYZ:Ja,luminanceCoefficients:$a,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:qa,whitePoint:Ya,transfer:Ke,toXYZ:ja,fromXYZ:Ja,luminanceCoefficients:$a,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});let ei;class Xc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ei===void 0&&(ei=Ds("canvas")),ei.width=e.width,ei.height=e.height;const n=ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ds("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=pn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pn(t[n]/255)*255):t[n]=pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qc=0;class pl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(qs(i[a].image)):r.push(qs(i[a]))}else r=qs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function qs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $c=0;class At extends Si{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,n=Vn,i=Vn,r=Qt,a=Wn,o=qt,l=mn,c=At.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Xi(),this.name="",this.source=new pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==el)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fr:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fr:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=el;At.DEFAULT_ANISOTROPY=1;class Ze{constructor(e=0,t=0,n=0,i=1){Ze.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,y=(p+1)/2,I=(u+1)/2,w=(h+f)/4,A=(d+v)/4,C=(g+m)/4;return S>y&&S>I?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=A/n):y>I?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=C/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=A/r,i=C/r),this.set(n,i,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-v)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yc extends Si{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new At(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new pl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends Yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ml extends At{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jc extends At{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==p||h!==g){let m=1-o;const u=l*f+c*p+h*g+d*v,E=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){const I=Math.sqrt(S),w=Math.atan2(I,u*E);m=Math.sin(m*w)/I,o=Math.sin(o*w)/I}const y=o*E;if(l=l*m+f*y,c=c*m+p*y,h=h*m+g*y,d=d*m+v*y,m===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-o*p,e[t+2]=c*g+h*p+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ka.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ka.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $s.copy(this).projectOnVector(e),this.sub($s)}reflect(e){return this.sub($s.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $s=new P,Ka=new qi;class $i{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ht.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ht.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ht.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ht):Ht.fromBufferAttribute(r,a),Ht.applyMatrix4(e.matrixWorld),this.expandByPoint(Ht);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),es.copy(n.boundingBox)),es.applyMatrix4(e.matrixWorld),this.union(es)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ht),Ht.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ni),ts.subVectors(this.max,Ni),ti.subVectors(e.a,Ni),ni.subVectors(e.b,Ni),ii.subVectors(e.c,Ni),xn.subVectors(ni,ti),yn.subVectors(ii,ni),Dn.subVectors(ti,ii);let t=[0,-xn.z,xn.y,0,-yn.z,yn.y,0,-Dn.z,Dn.y,xn.z,0,-xn.x,yn.z,0,-yn.x,Dn.z,0,-Dn.x,-xn.y,xn.x,0,-yn.y,yn.x,0,-Dn.y,Dn.x,0];return!Ys(t,ti,ni,ii,ts)||(t=[1,0,0,0,1,0,0,0,1],!Ys(t,ti,ni,ii,ts))?!1:(ns.crossVectors(xn,yn),t=[ns.x,ns.y,ns.z],Ys(t,ti,ni,ii,ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ht).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ht).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const rn=[new P,new P,new P,new P,new P,new P,new P,new P],Ht=new P,es=new $i,ti=new P,ni=new P,ii=new P,xn=new P,yn=new P,Dn=new P,Ni=new P,ts=new P,ns=new P,Nn=new P;function Ys(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Nn.fromArray(s,r);const o=i.x*Math.abs(Nn.x)+i.y*Math.abs(Nn.y)+i.z*Math.abs(Nn.z),l=e.dot(Nn),c=t.dot(Nn),h=n.dot(Nn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Jc=new $i,Ui=new P,js=new P;class Os{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jc.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ui.subVectors(e,this.center);const t=Ui.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ui,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(js.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ui.copy(e.center).add(js)),this.expandByPoint(Ui.copy(e.center).sub(js))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const an=new P,Js=new P,is=new P,En=new P,Ks=new P,ss=new P,Zs=new P;class ba{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,an)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=an.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(an.copy(this.origin).addScaledVector(this.direction,t),an.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Js.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),En.copy(this.origin).sub(Js);const r=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=En.dot(this.direction),l=-En.dot(is),c=En.lengthSq(),h=Math.abs(1-a*a);let d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){const v=1/h;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Js).addScaledVector(is,f),p}intersectSphere(e,t){an.subVectors(e.center,this.origin);const n=an.dot(this.direction),i=an.dot(an)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,an)!==null}intersectTriangle(e,t,n,i,r){Ks.subVectors(t,e),ss.subVectors(n,e),Zs.crossVectors(Ks,ss);let a=this.direction.dot(Zs),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;En.subVectors(this.origin,e);const l=o*this.direction.dot(ss.crossVectors(En,ss));if(l<0)return null;const c=o*this.direction.dot(Ks.cross(En));if(c<0||l+c>a)return null;const h=-o*En.dot(Zs);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class et{constructor(e,t,n,i,r,a,o,l,c,h,d,f,p,g,v,m){et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,f,p,g,v,m)}set(e,t,n,i,r,a,o,l,c,h,d,f,p,g,v,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new et().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/si.setFromMatrixColumn(e,0).length(),r=1/si.setFromMatrixColumn(e,1).length(),a=1/si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kc,e,Zc)}lookAt(e,t,n){const i=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Mn.crossVectors(n,Ft),Mn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Mn.crossVectors(n,Ft)),Mn.normalize(),rs.crossVectors(Ft,Mn),i[0]=Mn.x,i[4]=rs.x,i[8]=Ft.x,i[1]=Mn.y,i[5]=rs.y,i[9]=Ft.y,i[2]=Mn.z,i[6]=rs.z,i[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],E=n[3],S=n[7],y=n[11],I=n[15],w=i[0],A=i[4],C=i[8],M=i[12],_=i[1],R=i[5],B=i[9],O=i[13],G=i[2],W=i[6],q=i[10],K=i[14],H=i[3],V=i[7],Q=i[11],se=i[15];return r[0]=a*w+o*_+l*G+c*H,r[4]=a*A+o*R+l*W+c*V,r[8]=a*C+o*B+l*q+c*Q,r[12]=a*M+o*O+l*K+c*se,r[1]=h*w+d*_+f*G+p*H,r[5]=h*A+d*R+f*W+p*V,r[9]=h*C+d*B+f*q+p*Q,r[13]=h*M+d*O+f*K+p*se,r[2]=g*w+v*_+m*G+u*H,r[6]=g*A+v*R+m*W+u*V,r[10]=g*C+v*B+m*q+u*Q,r[14]=g*M+v*O+m*K+u*se,r[3]=E*w+S*_+y*G+I*H,r[7]=E*A+S*R+y*W+I*V,r[11]=E*C+S*B+y*q+I*Q,r[15]=E*M+S*O+y*K+I*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],u=e[15];return g*(+r*l*d-i*c*d-r*o*f+n*c*f+i*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-i*a*p+i*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-i*o*h-t*l*d+t*o*f+i*a*d-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],u=e[15],E=d*m*c-v*f*c+v*l*p-o*m*p-d*l*u+o*f*u,S=g*f*c-h*m*c-g*l*p+a*m*p+h*l*u-a*f*u,y=h*v*c-g*d*c+g*o*p-a*v*p-h*o*u+a*d*u,I=g*d*l-h*v*l-g*o*f+a*v*f+h*o*m-a*d*m,w=t*E+n*S+i*y+r*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=E*A,e[1]=(v*f*r-d*m*r-v*i*p+n*m*p+d*i*u-n*f*u)*A,e[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*u+n*l*u)*A,e[3]=(d*l*r-o*f*r-d*i*c+n*f*c+o*i*p-n*l*p)*A,e[4]=S*A,e[5]=(h*m*r-g*f*r+g*i*p-t*m*p-h*i*u+t*f*u)*A,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*u-t*l*u)*A,e[7]=(a*f*r-h*l*r+h*i*c-t*f*c-a*i*p+t*l*p)*A,e[8]=y*A,e[9]=(g*d*r-h*v*r-g*n*p+t*v*p+h*n*u-t*d*u)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*u+t*o*u)*A,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*A,e[12]=I*A,e[13]=(h*v*i-g*d*i+g*n*f-t*v*f-h*n*m+t*d*m)*A,e[14]=(g*o*i-a*v*i-g*n*l+t*v*l+a*n*m-t*o*m)*A,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*f+t*o*f)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,v=a*h,m=a*d,u=o*d,E=l*c,S=l*h,y=l*d,I=n.x,w=n.y,A=n.z;return i[0]=(1-(v+u))*I,i[1]=(p+y)*I,i[2]=(g-S)*I,i[3]=0,i[4]=(p-y)*w,i[5]=(1-(f+u))*w,i[6]=(m+E)*w,i[7]=0,i[8]=(g+S)*A,i[9]=(m-E)*A,i[10]=(1-(f+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=si.set(i[0],i[1],i[2]).length();const a=si.set(i[4],i[5],i[6]).length(),o=si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Vt.copy(this);const c=1/r,h=1/a,d=1/o;return Vt.elements[0]*=c,Vt.elements[1]*=c,Vt.elements[2]*=c,Vt.elements[4]*=h,Vt.elements[5]*=h,Vt.elements[6]*=h,Vt.elements[8]*=d,Vt.elements[9]*=d,Vt.elements[10]*=d,t.setFromRotationMatrix(Vt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=fn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let p,g;if(o===fn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Is)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=fn){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-r),f=(t+e)*c,p=(n+i)*h;let g,v;if(o===fn)g=(a+r)*d,v=-2*d;else if(o===Is)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const si=new P,Vt=new et,Kc=new P(0,0,0),Zc=new P(1,1,1),Mn=new P,rs=new P,Ft=new P,Za=new et,Qa=new qi;class wt{constructor(e=0,t=0,n=0,i=wt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Za.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Za,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qa.setFromEuler(this),this.setFromQuaternion(Qa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wt.DEFAULT_ORDER="XYZ";class Ta{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qc=0;const eo=new P,ri=new qi,on=new et,as=new P,Fi=new P,eh=new P,th=new qi,to=new P(1,0,0),no=new P(0,1,0),io=new P(0,0,1),so={type:"added"},nh={type:"removed"},ai={type:"childadded",child:null},Qs={type:"childremoved",child:null};class gt extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new P,t=new wt,n=new qi,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new Ue}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(to,e)}rotateY(e){return this.rotateOnAxis(no,e)}rotateZ(e){return this.rotateOnAxis(io,e)}translateOnAxis(e,t){return eo.copy(e).applyQuaternion(this.quaternion),this.position.add(eo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(to,e)}translateY(e){return this.translateOnAxis(no,e)}translateZ(e){return this.translateOnAxis(io,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?as.copy(e):as.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Fi,as,this.up):on.lookAt(as,Fi,this.up),this.quaternion.setFromRotationMatrix(on),i&&(on.extractRotation(i.matrixWorld),ri.setFromRotationMatrix(on),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(so),ai.child=e,this.dispatchEvent(ai),ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nh),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(so),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,e,eh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}gt.DEFAULT_UP=new P(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wt=new P,ln=new P,er=new P,cn=new P,oi=new P,li=new P,ro=new P,tr=new P,nr=new P,ir=new P,sr=new Ze,rr=new Ze,ar=new Ze;class Xt{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Wt.subVectors(e,t),i.cross(Wt);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Wt.subVectors(i,t),ln.subVectors(n,t),er.subVectors(e,t);const a=Wt.dot(Wt),o=Wt.dot(ln),l=Wt.dot(er),c=ln.dot(ln),h=ln.dot(er),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cn.x),l.addScaledVector(a,cn.y),l.addScaledVector(o,cn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return sr.setScalar(0),rr.setScalar(0),ar.setScalar(0),sr.fromBufferAttribute(e,t),rr.fromBufferAttribute(e,n),ar.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(sr,r.x),a.addScaledVector(rr,r.y),a.addScaledVector(ar,r.z),a}static isFrontFacing(e,t,n,i){return Wt.subVectors(n,t),ln.subVectors(e,t),Wt.cross(ln).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wt.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Wt.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Xt.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Xt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;oi.subVectors(i,n),li.subVectors(r,n),tr.subVectors(e,n);const l=oi.dot(tr),c=li.dot(tr);if(l<=0&&c<=0)return t.copy(n);nr.subVectors(e,i);const h=oi.dot(nr),d=li.dot(nr);if(h>=0&&d<=h)return t.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(oi,a);ir.subVectors(e,r);const p=oi.dot(ir),g=li.dot(ir);if(g>=0&&p<=g)return t.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(li,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return ro.subVectors(r,i),o=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(ro,o);const u=1/(m+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(oi,a).addScaledVector(li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},os={h:0,s:0,l:0};function or(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=zc(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=or(a,r,e+1/3),this.g=or(a,r,e),this.b=or(a,r,e-1/3)}return Ve.toWorkingColorSpace(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=gl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Ve.fromWorkingColorSpace(xt.copy(this),e),Math.round(vt(xt.r*255,0,255))*65536+Math.round(vt(xt.g*255,0,255))*256+Math.round(vt(xt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(xt.copy(this),t);const n=xt.r,i=xt.g,r=xt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=It){Ve.fromWorkingColorSpace(xt.copy(this),e);const t=xt.r,n=xt.g,i=xt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(os);const n=Ws(Sn.h,os.h,t),i=Ws(Sn.s,os.s,t),r=Ws(Sn.l,os.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xt=new Fe;Fe.NAMES=gl;let ih=0;class bi extends Si{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Xi(),this.name="",this.blending=Xn,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=wr,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xn&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tr&&(n.blendSrc=this.blendSrc),this.blendDst!==wr&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ha&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dn extends bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ct=new P,ls=new de;class Tt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXY(t,ls.x,ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Va&&(e.usage=this.usage),e}}class vl extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class _l extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sh=0;const zt=new et,lr=new gt,ci=new P,kt=new $i,ki=new $i,pt=new P;class Ct extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fl(e)?_l:vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,n){return zt.makeTranslation(e,t,n),this.applyMatrix4(zt),this}scale(e,t,n){return zt.makeScale(e,t,n),this.applyMatrix4(zt),this}lookAt(e){return lr.lookAt(e),lr.updateMatrix(),this.applyMatrix4(lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];kt.setFromBufferAttribute(r),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ki.setFromBufferAttribute(o),this.morphTargetsRelative?(pt.addVectors(kt.min,ki.min),kt.expandByPoint(pt),pt.addVectors(kt.max,ki.max),kt.expandByPoint(pt)):(kt.expandByPoint(ki.min),kt.expandByPoint(ki.max))}kt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)pt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(pt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pt.fromBufferAttribute(o,c),l&&(ci.fromBufferAttribute(e,c),pt.add(ci)),i=Math.max(i,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;const c=new P,h=new P,d=new P,f=new de,p=new de,g=new de,v=new P,m=new P;function u(C,M,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),d.sub(c),p.sub(f),g.sub(f);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(v),o[M].add(v),o[_].add(v),l[C].add(m),l[M].add(m),l[_].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,M=E.length;C<M;++C){const _=E[C],R=_.start,B=_.count;for(let O=R,G=R+B;O<G;O+=3)u(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new P,y=new P,I=new P,w=new P;function A(C){I.fromBufferAttribute(i,C),w.copy(I);const M=o[C];S.copy(M),S.sub(I.multiplyScalar(I.dot(M))).normalize(),y.crossVectors(w,M);const R=y.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,R)}for(let C=0,M=E.length;C<M;++C){const _=E[C],R=_.start,B=_.count;for(let O=R,G=R+B;O<G;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new Tt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ao=new et,Un=new ba,cs=new Os,oo=new P,hs=new P,ds=new P,us=new P,cr=new P,fs=new P,lo=new P,ps=new P;class Ae extends gt{constructor(e=new Ct,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){fs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(cr.fromBufferAttribute(d,e),a?fs.addScaledVector(cr,h):fs.addScaledVector(cr.sub(t),h))}t.add(fs)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(r),Un.copy(e.ray).recast(e.near),!(cs.containsPoint(Un.origin)===!1&&(Un.intersectSphere(cs,oo)===null||Un.origin.distanceToSquared(oo)>(e.far-e.near)**2))&&(ao.copy(r).invert(),Un.copy(e.ray).applyMatrix4(ao),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Un)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],u=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,I=S;y<I;y+=3){const w=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);i=ms(this,u,e,n,c,h,d,w,A,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){const E=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);i=ms(this,a,e,n,c,h,d,E,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],u=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,I=S;y<I;y+=3){const w=y,A=y+1,C=y+2;i=ms(this,u,e,n,c,h,d,w,A,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){const E=m,S=m+1,y=m+2;i=ms(this,a,e,n,c,h,d,E,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function rh(s,e,t,n,i,r,a,o){let l;if(e.side===Dt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===In,o),l===null)return null;ps.copy(o),ps.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ps);return c<t.near||c>t.far?null:{distance:c,point:ps.clone(),object:s}}function ms(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,hs),s.getVertexPosition(l,ds),s.getVertexPosition(c,us);const h=rh(s,e,t,n,hs,ds,us,lo);if(h){const d=new P;Xt.getBarycoord(lo,hs,ds,us,d),i&&(h.uv=Xt.getInterpolatedAttribute(i,o,l,c,d,new de)),r&&(h.uv1=Xt.getInterpolatedAttribute(r,o,l,c,d,new de)),a&&(h.normal=Xt.getInterpolatedAttribute(a,o,l,c,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};Xt.getNormal(hs,ds,us,f.normal),h.face=f,h.barycoord=d}return h}class bt extends Ct{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function g(v,m,u,E,S,y,I,w,A,C,M){const _=y/A,R=I/C,B=y/2,O=I/2,G=w/2,W=A+1,q=C+1;let K=0,H=0;const V=new P;for(let Q=0;Q<q;Q++){const se=Q*R-O;for(let Te=0;Te<W;Te++){const Re=Te*_-B;V[v]=Re*E,V[m]=se*S,V[u]=G,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[u]=w>0?1:-1,h.push(V.x,V.y,V.z),d.push(Te/A),d.push(1-Q/C),K+=1}}for(let Q=0;Q<C;Q++)for(let se=0;se<A;se++){const Te=f+se+W*Q,Re=f+se+W*(Q+1),$=f+(se+1)+W*(Q+1),ne=f+(se+1)+W*Q;l.push(Te,Re,ne),l.push(Re,$,ne),H+=6}o.addGroup(p,H,M),p+=H,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ei(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function St(s){const e={};for(let t=0;t<s.length;t++){const n=Ei(s[t]);for(const i in n)e[i]=n[i]}return e}function ah(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}const oh={clone:Ei,merge:St};var lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ch=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lh,this.fragmentShader=ch,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=ah(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yl extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bn=new P,co=new de,ho=new de;class Ot extends yl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bn.x,bn.y).multiplyScalar(-e/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bn.x,bn.y).multiplyScalar(-e/bn.z)}getViewSize(e,t){return this.getViewBounds(e,co,ho),t.subVectors(ho,co)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hi=-90,di=1;class hh extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ot(hi,di,e,t);i.layers=this.layers,this.add(i);const r=new Ot(hi,di,e,t);r.layers=this.layers,this.add(r);const a=new Ot(hi,di,e,t);a.layers=this.layers,this.add(a);const o=new Ot(hi,di,e,t);o.layers=this.layers,this.add(o);const l=new Ot(hi,di,e,t);l.layers=this.layers,this.add(l);const c=new Ot(hi,di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class El extends At{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:vi,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dh extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new El(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new bt(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Pn});r.uniforms.tEquirect.value=t;const a=new Ae(i,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Qt),new hh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const hr=new P,uh=new P,fh=new Ue;class Bn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=hr.subVectors(n,t).cross(uh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(hr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fh.getNormalMatrix(e),i=this.coplanarPoint(hr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fn=new Os,gs=new P;class wa{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],f=i[7],p=i[8],g=i[9],v=i[10],m=i[11],u=i[12],E=i[13],S=i[14],y=i[15];if(n[0].setComponents(l-r,f-c,m-p,y-u).normalize(),n[1].setComponents(l+r,f+c,m+p,y+u).normalize(),n[2].setComponents(l+a,f+h,m+g,y+E).normalize(),n[3].setComponents(l-a,f-h,m-g,y-E).normalize(),n[4].setComponents(l-o,f-d,m-v,y-S).normalize(),t===fn)n[5].setComponents(l+o,f+d,m+v,y+S).normalize();else if(t===Is)n[5].setComponents(o,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(e){return Fn.center.set(0,0,0),Fn.radius=.7071067811865476,Fn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(gs.x=i.normal.x>0?e.max.x:e.min.x,gs.y=i.normal.y>0?e.max.y:e.min.y,gs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ml(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ph(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class Yi extends Ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){const E=u*f-a;for(let S=0;S<c;S++){const y=S*d-r;g.push(y,-E,0),v.push(0,0,1),m.push(S/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<o;E++){const S=E+c*u,y=E+c*(u+1),I=E+1+c*(u+1),w=E+1+c*u;p.push(S,y,w),p.push(y,I,w)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.widthSegments,e.heightSegments)}}var mh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_h=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Th=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ah=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ch=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Oh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xh="gl_FragColor = linearToOutputTexel( gl_FragColor );",qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$h=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ad=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,od=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ud=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,md=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_d=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,eu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,su=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ru=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,au=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ou=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lu=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,du=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Eu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Su=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wu=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Au=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ru=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pu=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lu=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Du=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Uu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fu=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ku=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ou=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zu=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gu=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hu=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wu=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qu=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$u=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:mh,alphahash_pars_fragment:gh,alphamap_fragment:vh,alphamap_pars_fragment:_h,alphatest_fragment:xh,alphatest_pars_fragment:yh,aomap_fragment:Eh,aomap_pars_fragment:Mh,batching_pars_vertex:Sh,batching_vertex:bh,begin_vertex:Th,beginnormal_vertex:wh,bsdfs:Ah,iridescence_fragment:Ch,bumpmap_pars_fragment:Rh,clipping_planes_fragment:Ph,clipping_planes_pars_fragment:Lh,clipping_planes_pars_vertex:Ih,clipping_planes_vertex:Dh,color_fragment:Nh,color_pars_fragment:Uh,color_pars_vertex:Fh,color_vertex:kh,common:Oh,cube_uv_reflection_fragment:Bh,defaultnormal_vertex:zh,displacementmap_pars_vertex:Gh,displacementmap_vertex:Hh,emissivemap_fragment:Vh,emissivemap_pars_fragment:Wh,colorspace_fragment:Xh,colorspace_pars_fragment:qh,envmap_fragment:$h,envmap_common_pars_fragment:Yh,envmap_pars_fragment:jh,envmap_pars_vertex:Jh,envmap_physical_pars_fragment:od,envmap_vertex:Kh,fog_vertex:Zh,fog_pars_vertex:Qh,fog_fragment:ed,fog_pars_fragment:td,gradientmap_pars_fragment:nd,lightmap_pars_fragment:id,lights_lambert_fragment:sd,lights_lambert_pars_fragment:rd,lights_pars_begin:ad,lights_toon_fragment:ld,lights_toon_pars_fragment:cd,lights_phong_fragment:hd,lights_phong_pars_fragment:dd,lights_physical_fragment:ud,lights_physical_pars_fragment:fd,lights_fragment_begin:pd,lights_fragment_maps:md,lights_fragment_end:gd,logdepthbuf_fragment:vd,logdepthbuf_pars_fragment:_d,logdepthbuf_pars_vertex:xd,logdepthbuf_vertex:yd,map_fragment:Ed,map_pars_fragment:Md,map_particle_fragment:Sd,map_particle_pars_fragment:bd,metalnessmap_fragment:Td,metalnessmap_pars_fragment:wd,morphinstance_vertex:Ad,morphcolor_vertex:Cd,morphnormal_vertex:Rd,morphtarget_pars_vertex:Pd,morphtarget_vertex:Ld,normal_fragment_begin:Id,normal_fragment_maps:Dd,normal_pars_fragment:Nd,normal_pars_vertex:Ud,normal_vertex:Fd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Gd,opaque_fragment:Hd,packing:Vd,premultiplied_alpha_fragment:Wd,project_vertex:Xd,dithering_fragment:qd,dithering_pars_fragment:$d,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:jd,shadowmap_pars_fragment:Jd,shadowmap_pars_vertex:Kd,shadowmap_vertex:Zd,shadowmask_pars_fragment:Qd,skinbase_vertex:eu,skinning_pars_vertex:tu,skinning_vertex:nu,skinnormal_vertex:iu,specularmap_fragment:su,specularmap_pars_fragment:ru,tonemapping_fragment:au,tonemapping_pars_fragment:ou,transmission_fragment:lu,transmission_pars_fragment:cu,uv_pars_fragment:hu,uv_pars_vertex:du,uv_vertex:uu,worldpos_vertex:fu,background_vert:pu,background_frag:mu,backgroundCube_vert:gu,backgroundCube_frag:vu,cube_vert:_u,cube_frag:xu,depth_vert:yu,depth_frag:Eu,distanceRGBA_vert:Mu,distanceRGBA_frag:Su,equirect_vert:bu,equirect_frag:Tu,linedashed_vert:wu,linedashed_frag:Au,meshbasic_vert:Cu,meshbasic_frag:Ru,meshlambert_vert:Pu,meshlambert_frag:Lu,meshmatcap_vert:Iu,meshmatcap_frag:Du,meshnormal_vert:Nu,meshnormal_frag:Uu,meshphong_vert:Fu,meshphong_frag:ku,meshphysical_vert:Ou,meshphysical_frag:Bu,meshtoon_vert:zu,meshtoon_frag:Gu,points_vert:Hu,points_frag:Vu,shadow_vert:Wu,shadow_frag:Xu,sprite_vert:qu,sprite_frag:$u},oe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Kt={basic:{uniforms:St([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:St([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:St([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:St([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:St([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:St([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:St([oe.points,oe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:St([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:St([oe.common,oe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:St([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:St([oe.sprite,oe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:St([oe.common,oe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:St([oe.lights,oe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Kt.physical={uniforms:St([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const vs={r:0,b:0,g:0},kn=new wt,Yu=new et;function ju(s,e,t,n,i,r,a){const o=new Fe(0);let l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function v(E){let S=!1;const y=g(E);y===null?u(o,l):y&&y.isColor&&(u(y,1),S=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,S){const y=g(S);y&&(y.isCubeTexture||y.mapping===Fs)?(h===void 0&&(h=new Ae(new bt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Ei(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),kn.copy(S.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yu.makeRotationFromEuler(kn)),h.material.toneMapped=Ve.getTransfer(y.colorSpace)!==Ke,(d!==y||f!==y.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,p=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ae(new Yi(2,2),new en({name:"BackgroundMaterial",uniforms:Ei(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(y.colorSpace)!==Ke,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,p=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,S){E.getRGB(vs,xl(s)),n.buffers.color.setClear(vs.r,vs.g,vs.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(o,l)},render:v,addToRenderList:m}}function Ju(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(_,R,B,O,G){let W=!1;const q=d(O,B,R);r!==q&&(r=q,c(r.object)),W=p(_,O,B,G),W&&g(_,O,B,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(_,R,B,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function d(_,R,B){const O=B.wireframe===!0;let G=n[_.id];G===void 0&&(G={},n[_.id]=G);let W=G[R.id];W===void 0&&(W={},G[R.id]=W);let q=W[O];return q===void 0&&(q=f(l()),W[O]=q),q}function f(_){const R=[],B=[],O=[];for(let G=0;G<t;G++)R[G]=0,B[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:O,object:_,attributes:{},index:null}}function p(_,R,B,O){const G=r.attributes,W=R.attributes;let q=0;const K=B.getAttributes();for(const H in K)if(K[H].location>=0){const Q=G[H];let se=W[H];if(se===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),Q===void 0||Q.attribute!==se||se&&Q.data!==se.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(_,R,B,O){const G={},W=R.attributes;let q=0;const K=B.getAttributes();for(const H in K)if(K[H].location>=0){let Q=W[H];Q===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));const se={};se.attribute=Q,Q&&Q.data&&(se.data=Q.data),G[H]=se,q++}r.attributes=G,r.attributesNum=q,r.index=O}function v(){const _=r.newAttributes;for(let R=0,B=_.length;R<B;R++)_[R]=0}function m(_){u(_,0)}function u(_,R){const B=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;B[_]=1,O[_]===0&&(s.enableVertexAttribArray(_),O[_]=1),G[_]!==R&&(s.vertexAttribDivisor(_,R),G[_]=R)}function E(){const _=r.newAttributes,R=r.enabledAttributes;for(let B=0,O=R.length;B<O;B++)R[B]!==_[B]&&(s.disableVertexAttribArray(B),R[B]=0)}function S(_,R,B,O,G,W,q){q===!0?s.vertexAttribIPointer(_,R,B,G,W):s.vertexAttribPointer(_,R,B,O,G,W)}function y(_,R,B,O){v();const G=O.attributes,W=B.getAttributes(),q=R.defaultAttributeValues;for(const K in W){const H=W[K];if(H.location>=0){let V=G[K];if(V===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),V!==void 0){const Q=V.normalized,se=V.itemSize,Te=e.get(V);if(Te===void 0)continue;const Re=Te.buffer,$=Te.type,ne=Te.bytesPerElement,me=$===s.INT||$===s.UNSIGNED_INT||V.gpuType===_a;if(V.isInterleavedBufferAttribute){const le=V.data,be=le.stride,Pe=V.offset;if(le.isInstancedInterleavedBuffer){for(let De=0;De<H.locationSize;De++)u(H.location+De,le.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let De=0;De<H.locationSize;De++)m(H.location+De);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let De=0;De<H.locationSize;De++)S(H.location+De,se/H.locationSize,$,Q,be*ne,(Pe+se/H.locationSize*De)*ne,me)}else{if(V.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)u(H.location+le,V.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let le=0;le<H.locationSize;le++)S(H.location+le,se/H.locationSize,$,Q,se*ne,se/H.locationSize*le*ne,me)}}else if(q!==void 0){const Q=q[K];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(H.location,Q);break;case 3:s.vertexAttrib3fv(H.location,Q);break;case 4:s.vertexAttrib4fv(H.location,Q);break;default:s.vertexAttrib1fv(H.location,Q)}}}}E()}function I(){C();for(const _ in n){const R=n[_];for(const B in R){const O=R[B];for(const G in O)h(O[G].object),delete O[G];delete R[B]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const B in R){const O=R[B];for(const G in O)h(O[G].object),delete O[G];delete R[B]}delete n[_.id]}function A(_){for(const R in n){const B=n[R];if(B[_.id]===void 0)continue;const O=B[_.id];for(const G in O)h(O[G].object),delete O[G];delete B[_.id]}}function C(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function Ku(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zu(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==qt&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==mn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==un&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:I,maxSamples:w}}function Qu(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Bn,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||i;return i=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,u=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const E=r?0:n,S=E*4;let y=u.clippingState||null;l.value=y,y=h(g,f,S,p);for(let I=0;I!==S;++I)y[I]=t[I];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const u=p+v*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,y=p;S!==v;++S,y+=4)a.copy(d[S]).applyMatrix4(E,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ef(s){let e=new WeakMap;function t(a,o){return o===Nr?a.mapping=vi:o===Ur&&(a.mapping=_i),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Nr||o===Ur)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new dh(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Sl extends yl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const fi=4,uo=[.125,.215,.35,.446,.526,.582],Hn=20,dr=new Sl,fo=new Fe;let ur=null,fr=0,pr=0,mr=!1;const zn=(1+Math.sqrt(5))/2,ui=1/zn,po=[new P(-zn,ui,0),new P(zn,ui,0),new P(-ui,0,zn),new P(ui,0,zn),new P(0,zn,-ui),new P(0,zn,ui),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class mo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ur=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),pr=this._renderer.getActiveMipmapLevel(),mr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_o(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ur,fr,pr),this._renderer.xr.enabled=mr,e.scissorTest=!1,_s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vi||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ur=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),pr=this._renderer.getActiveMipmapLevel(),mr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Wi,format:qt,colorSpace:Mi,depthBuffer:!1},i=go(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=go(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tf(r)),this._blurMaterial=nf(r,e,t)}return i}_compileMaterial(e){const t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,dr)}_sceneToCubeUV(e,t,n,i){const o=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(fo),h.toneMapping=Ln,h.autoClear=!1;const p=new dn({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new Ae(new bt,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(fo),v=!0);for(let u=0;u<6;u++){const E=u%3;E===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):E===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const S=this._cubeSize;_s(i,E*S,u>2?S:0,S,S),h.setRenderTarget(i),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===vi||e.mapping===_i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_o()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vo());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;_s(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,dr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=po[(i-r-1)%po.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ae(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hn-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Hn;m>Hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hn}`);const u=[];let E=0;for(let A=0;A<Hn;++A){const C=A/v,M=Math.exp(-C*C/2);u.push(M),A===0?E+=M:A<m&&(E+=2*M)}for(let A=0;A<u.length;A++)u[A]=u[A]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const y=this._sizeLods[i],I=3*y*(i>S-fi?i-S+fi:0),w=4*(this._cubeSize-y);_s(t,I,w,3*y,2*y),l.setRenderTarget(t),l.render(d,dr)}}function tf(s){const e=[],t=[],n=[];let i=s;const r=s-fi+1+uo.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-fi?l=uo[a-s+fi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,u=1,E=new Float32Array(v*g*p),S=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,C=w>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];E.set(M,v*g*w),S.set(f,m*g*w);const _=[w,w,w,w,w,w];y.set(_,u*g*w)}const I=new Ct;I.setAttribute("position",new Tt(E,v)),I.setAttribute("uv",new Tt(S,m)),I.setAttribute("faceIndex",new Tt(y,u)),e.push(I),i>fi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function go(s,e,t){const n=new Yn(s,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _s(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function nf(s,e,t){const n=new Float32Array(Hn),i=new P(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function vo(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function _o(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Aa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sf(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Nr||l===Ur,h=l===vi||l===_i;if(c||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new mo(s)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new mo(s)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Bi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function af(s,e,t,n){const i={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,u=v.length;m<u;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete i[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],s.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const v=p[g];for(let m=0,u=v.length;m<u;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const E=p.array;v=p.version;for(let S=0,y=E.length;S<y;S+=3){const I=E[S+0],w=E[S+1],A=E[S+2];f.push(I,w,w,A,A,I)}}else if(g!==void 0){const E=g.array;v=g.version;for(let S=0,y=E.length/3-1;S<y;S+=3){const I=S+0,w=S+1,A=S+2;f.push(I,w,w,A,A,I)}}else return;const m=new(fl(f)?_l:vl)(f,1);m.version=v;const u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function of(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let E=0;E<g;E++)u+=p[E]*v[E];t.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function lf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function cf(s,e,t){const n=new WeakMap,i=new Ze;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let _=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var p=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let I=o.attributes.position.count*y,w=1;I>e.maxTextureSize&&(w=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const A=new Float32Array(I*w*4*d),C=new ml(A,I,w,d);C.type=un,C.needsUpdate=!0;const M=y*4;for(let R=0;R<d;R++){const B=u[R],O=E[R],G=S[R],W=I*w*4*R;for(let q=0;q<B.count;q++){const K=q*M;g===!0&&(i.fromBufferAttribute(B,q),A[W+K+0]=i.x,A[W+K+1]=i.y,A[W+K+2]=i.z,A[W+K+3]=0),v===!0&&(i.fromBufferAttribute(O,q),A[W+K+4]=i.x,A[W+K+5]=i.y,A[W+K+6]=i.z,A[W+K+7]=0),m===!0&&(i.fromBufferAttribute(G,q),A[W+K+8]=i.x,A[W+K+9]=i.y,A[W+K+10]=i.z,A[W+K+11]=G.itemSize===4?i.w:1)}}f={count:d,texture:C,size:new de(I,w)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function hf(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class bl extends At{constructor(e,t,n,i,r,a,o,l,c,h=pi){if(h!==pi&&h!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===pi&&(n=$n),n===void 0&&h===yi&&(n=xi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$t,this.minFilter=l!==void 0?l:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Tl=new At,xo=new bl(1,1),wl=new ml,Al=new jc,Cl=new El,yo=[],Eo=[],Mo=new Float32Array(16),So=new Float32Array(9),bo=new Float32Array(4);function Ti(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=yo[i];if(r===void 0&&(r=new Float32Array(i),yo[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function ut(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ft(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Bs(s,e){let t=Eo[e];t===void 0&&(t=new Int32Array(e),Eo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function df(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function uf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2fv(this.addr,e),ft(t,e)}}function ff(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;s.uniform3fv(this.addr,e),ft(t,e)}}function pf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4fv(this.addr,e),ft(t,e)}}function mf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;bo.set(n),s.uniformMatrix2fv(this.addr,!1,bo),ft(t,n)}}function gf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;So.set(n),s.uniformMatrix3fv(this.addr,!1,So),ft(t,n)}}function vf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;Mo.set(n),s.uniformMatrix4fv(this.addr,!1,Mo),ft(t,n)}}function _f(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function xf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2iv(this.addr,e),ft(t,e)}}function yf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3iv(this.addr,e),ft(t,e)}}function Ef(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4iv(this.addr,e),ft(t,e)}}function Mf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Sf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2uiv(this.addr,e),ft(t,e)}}function bf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3uiv(this.addr,e),ft(t,e)}}function Tf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4uiv(this.addr,e),ft(t,e)}}function wf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(xo.compareFunction=ul,r=xo):r=Tl,t.setTexture2D(e||r,i)}function Af(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Al,i)}function Cf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Cl,i)}function Rf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wl,i)}function Pf(s){switch(s){case 5126:return df;case 35664:return uf;case 35665:return ff;case 35666:return pf;case 35674:return mf;case 35675:return gf;case 35676:return vf;case 5124:case 35670:return _f;case 35667:case 35671:return xf;case 35668:case 35672:return yf;case 35669:case 35673:return Ef;case 5125:return Mf;case 36294:return Sf;case 36295:return bf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return wf;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return Rf}}function Lf(s,e){s.uniform1fv(this.addr,e)}function If(s,e){const t=Ti(e,this.size,2);s.uniform2fv(this.addr,t)}function Df(s,e){const t=Ti(e,this.size,3);s.uniform3fv(this.addr,t)}function Nf(s,e){const t=Ti(e,this.size,4);s.uniform4fv(this.addr,t)}function Uf(s,e){const t=Ti(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ff(s,e){const t=Ti(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function kf(s,e){const t=Ti(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Of(s,e){s.uniform1iv(this.addr,e)}function Bf(s,e){s.uniform2iv(this.addr,e)}function zf(s,e){s.uniform3iv(this.addr,e)}function Gf(s,e){s.uniform4iv(this.addr,e)}function Hf(s,e){s.uniform1uiv(this.addr,e)}function Vf(s,e){s.uniform2uiv(this.addr,e)}function Wf(s,e){s.uniform3uiv(this.addr,e)}function Xf(s,e){s.uniform4uiv(this.addr,e)}function qf(s,e,t){const n=this.cache,i=e.length,r=Bs(t,i);ut(n,r)||(s.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Tl,r[a])}function $f(s,e,t){const n=this.cache,i=e.length,r=Bs(t,i);ut(n,r)||(s.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Al,r[a])}function Yf(s,e,t){const n=this.cache,i=e.length,r=Bs(t,i);ut(n,r)||(s.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Cl,r[a])}function jf(s,e,t){const n=this.cache,i=e.length,r=Bs(t,i);ut(n,r)||(s.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||wl,r[a])}function Jf(s){switch(s){case 5126:return Lf;case 35664:return If;case 35665:return Df;case 35666:return Nf;case 35674:return Uf;case 35675:return Ff;case 35676:return kf;case 5124:case 35670:return Of;case 35667:case 35671:return Bf;case 35668:case 35672:return zf;case 35669:case 35673:return Gf;case 5125:return Hf;case 36294:return Vf;case 36295:return Wf;case 36296:return Xf;case 35678:case 36198:case 36298:case 36306:case 35682:return qf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return jf}}class Kf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pf(t.type)}}class Zf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jf(t.type)}}class Qf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const gr=/(\w+)(\])?(\[|\.)?/g;function To(s,e){s.seq.push(e),s.map[e.id]=e}function ep(s,e,t){const n=s.name,i=n.length;for(gr.lastIndex=0;;){const r=gr.exec(n),a=gr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){To(t,c===void 0?new Kf(o,s,e):new Zf(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Qf(o),To(t,d)),t=d}}}class Ls{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);ep(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function wo(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const tp=37297;let np=0;function ip(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ao=new Ue;function sp(s){Ve._getMatrix(Ao,Ve.workingColorSpace,s);const e=`mat3( ${Ao.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(s)){case ks:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Co(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ip(s.getShaderSource(e),a)}else return i}function rp(s,e){const t=sp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ap(s,e){let t;switch(e){case Sc:t="Linear";break;case bc:t="Reinhard";break;case Tc:t="Cineon";break;case Qo:t="ACESFilmic";break;case Ac:t="AgX";break;case Cc:t="Neutral";break;case wc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xs=new P;function op(){Ve.getLuminanceCoefficients(xs);const s=xs.x.toFixed(4),e=xs.y.toFixed(4),t=xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zi).join(`
`)}function cp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hp(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function zi(s){return s!==""}function Ro(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Po(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function da(s){return s.replace(dp,fp)}const up=new Map;function fp(s,e){let t=ke[e];if(t===void 0){const n=up.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return da(t)}const pp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lo(s){return s.replace(pp,mp)}function mp(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Io(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ko?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function vp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case vi:case _i:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _p(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _i:e="ENVMAP_MODE_REFRACTION";break}return e}function xp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Zo:e="ENVMAP_BLENDING_MULTIPLY";break;case Ec:e="ENVMAP_BLENDING_MIX";break;case Mc:e="ENVMAP_BLENDING_ADD";break}return e}function yp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ep(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=gp(t),c=vp(t),h=_p(t),d=xp(t),f=yp(t),p=lp(t),g=cp(r),v=i.createProgram();let m,u,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zi).join(`
`),u.length>0&&(u+=`
`)):(m=[Io(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),u=[Io(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?ke.tonemapping_pars_fragment:"",t.toneMapping!==Ln?ap("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,rp("linearToOutputTexel",t.outputColorSpace),op(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zi).join(`
`)),a=da(a),a=Ro(a,t),a=Po(a,t),o=da(o),o=Ro(o,t),o=Po(o,t),a=Lo(a),o=Lo(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const S=E+m+a,y=E+u+o,I=wo(i,i.VERTEX_SHADER,S),w=wo(i,i.FRAGMENT_SHADER,y);i.attachShader(v,I),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(R){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(I).trim(),G=i.getShaderInfoLog(w).trim();let W=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,I,w);else{const K=Co(i,I,"vertex"),H=Co(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+K+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||G==="")&&(q=!1);q&&(R.diagnostics={runnable:W,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:u}})}i.deleteShader(I),i.deleteShader(w),C=new Ls(i,v),M=hp(i,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,tp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=np++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=w,this}let Mp=0;class Sp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bp(e),t.set(e,n)),n}}class bp{constructor(e){this.id=Mp++,this.code=e,this.usedTimes=0}}function Tp(s,e,t,n,i,r,a){const o=new Ta,l=new Sp,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,R,B,O){const G=B.fog,W=O.geometry,q=M.isMeshStandardMaterial?B.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),H=K&&K.mapping===Fs?K.image.height:null,V=g[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const Q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=Q!==void 0?Q.length:0;let Te=0;W.morphAttributes.position!==void 0&&(Te=1),W.morphAttributes.normal!==void 0&&(Te=2),W.morphAttributes.color!==void 0&&(Te=3);let Re,$,ne,me;if(V){const We=Kt[V];Re=We.vertexShader,$=We.fragmentShader}else Re=M.vertexShader,$=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),me=l.getFragmentShaderID(M);const le=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),Pe=O.isInstancedMesh===!0,De=O.isBatchedMesh===!0,je=!!M.map,Ge=!!M.matcap,rt=!!K,F=!!M.aoMap,lt=!!M.lightMap,ze=!!M.bumpMap,Oe=!!M.normalMap,Me=!!M.displacementMap,Je=!!M.emissiveMap,Ee=!!M.metalnessMap,T=!!M.roughnessMap,x=M.anisotropy>0,z=M.clearcoat>0,j=M.dispersion>0,Z=M.iridescence>0,Y=M.sheen>0,_e=M.transmission>0,ie=x&&!!M.anisotropyMap,ue=z&&!!M.clearcoatMap,He=z&&!!M.clearcoatNormalMap,te=z&&!!M.clearcoatRoughnessMap,fe=Z&&!!M.iridescenceMap,Se=Z&&!!M.iridescenceThicknessMap,we=Y&&!!M.sheenColorMap,pe=Y&&!!M.sheenRoughnessMap,Be=!!M.specularMap,Ie=!!M.specularColorMap,qe=!!M.specularIntensityMap,N=_e&&!!M.transmissionMap,re=_e&&!!M.thicknessMap,X=!!M.gradientMap,J=!!M.alphaMap,he=M.alphaTest>0,ce=!!M.alphaHash,Le=!!M.extensions;let tt=Ln;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(tt=s.toneMapping);const ht={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Re,fragmentShader:$,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:De,batchingColor:De&&O._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&O.instanceColor!==null,instancingMorph:Pe&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Mi,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:Ge,envMap:rt,envMapMode:rt&&K.mapping,envMapCubeUVHeight:H,aoMap:F,lightMap:lt,bumpMap:ze,normalMap:Oe,displacementMap:f&&Me,emissiveMap:Je,normalMapObjectSpace:Oe&&M.normalMapType===Ic,normalMapTangentSpace:Oe&&M.normalMapType===dl,metalnessMap:Ee,roughnessMap:T,anisotropy:x,anisotropyMap:ie,clearcoat:z,clearcoatMap:ue,clearcoatNormalMap:He,clearcoatRoughnessMap:te,dispersion:j,iridescence:Z,iridescenceMap:fe,iridescenceThicknessMap:Se,sheen:Y,sheenColorMap:we,sheenRoughnessMap:pe,specularMap:Be,specularColorMap:Ie,specularIntensityMap:qe,transmission:_e,transmissionMap:N,thicknessMap:re,gradientMap:X,opaque:M.transparent===!1&&M.blending===Xn&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:he,alphaHash:ce,combine:M.combine,mapUv:je&&v(M.map.channel),aoMapUv:F&&v(M.aoMap.channel),lightMapUv:lt&&v(M.lightMap.channel),bumpMapUv:ze&&v(M.bumpMap.channel),normalMapUv:Oe&&v(M.normalMap.channel),displacementMapUv:Me&&v(M.displacementMap.channel),emissiveMapUv:Je&&v(M.emissiveMap.channel),metalnessMapUv:Ee&&v(M.metalnessMap.channel),roughnessMapUv:T&&v(M.roughnessMap.channel),anisotropyMapUv:ie&&v(M.anisotropyMap.channel),clearcoatMapUv:ue&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:He&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:pe&&v(M.sheenRoughnessMap.channel),specularMapUv:Be&&v(M.specularMap.channel),specularColorMapUv:Ie&&v(M.specularColorMap.channel),specularIntensityMapUv:qe&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:re&&v(M.thicknessMap.channel),alphaMapUv:J&&v(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Oe||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(je||J),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:be,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Te,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:tt,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&Ve.getTransfer(M.map.colorSpace)===Ke,decodeVideoTextureEmissive:Je&&M.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(M.emissiveMap.colorSpace)===Ke,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zt,flipSided:M.side===Dt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function u(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)_.push(R),_.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(E(_,M),S(_,M),_.push(s.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function E(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const _=g[M.type];let R;if(_){const B=Kt[_];R=oh.clone(B.uniforms)}else R=M.uniforms;return R}function I(M,_){let R;for(let B=0,O=h.length;B<O;B++){const G=h[B];if(G.cacheKey===_){R=G,++R.usedTimes;break}}return R===void 0&&(R=new Ep(s,_,M,r),h.push(R)),R}function w(M){if(--M.usedTimes===0){const _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:I,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:C}}function wp(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ap(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Do(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function No(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d,f,p,g,v,m){let u=s[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=m),e++,u}function o(d,f,p,g,v,m){const u=a(d,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?i.push(u):t.push(u)}function l(d,f,p,g,v,m){const u=a(d,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?i.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||Ap),n.length>1&&n.sort(f||Do),i.length>1&&i.sort(f||Do)}function h(){for(let d=e,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Cp(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new No,s.set(n,[a])):i>=r.length?(a=new No,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Rp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Fe};break;case"SpotLight":t={position:new P,direction:new P,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function Pp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Lp=0;function Ip(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Dp(s){const e=new Rp,t=Pp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new et,a=new et;function o(c){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,E=0,S=0,y=0,I=0,w=0,A=0;c.sort(Ip);for(let M=0,_=c.length;M<_;M++){const R=c[M],B=R.color,O=R.intensity,G=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*O,d+=B.g*O,f+=B.b*O;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],O);A++}else if(R.isDirectionalLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=q,p++}else if(R.isSpotLight){const q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(B).multiplyScalar(O),q.distance=G,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[v]=q;const K=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,K.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=K.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=W,y++}v++}else if(R.isRectAreaLight){const q=e.get(R);q.color.copy(B).multiplyScalar(O),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const K=R.shadow,H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=q,g++}else if(R.isHemisphereLight){const q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(O),q.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[u]=q,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==y||C.numSpotMaps!==I||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+I-w,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=y,C.numSpotMaps=I,C.numLightProbes=A,n.version=Lp++)}function l(c,h){let d=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let u=0,E=c.length;u<E;u++){const S=c[u];if(S.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(S.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Uo(s){const e=new Dp(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Np(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Uo(s),e.set(i,[o])):r>=a.length?(o=new Uo(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Up extends bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fp extends bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Op=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bp(s,e,t){let n=new wa;const i=new de,r=new de,a=new Ze,o=new Up({depthPacking:Lc}),l=new Fp,c={},h=t.maxTextureSize,d={[In]:Dt,[Dt]:In,[Zt]:Zt},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:kp,fragmentShader:Op}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ae(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let u=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=s.getRenderTarget(),_=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Pn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=u!==hn&&this.type===hn,G=u===hn&&this.type!==hn;for(let W=0,q=w.length;W<q;W++){const K=w[W],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const V=H.getFrameExtents();if(i.multiply(V),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/V.x),i.x=r.x*V.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/V.y),i.y=r.y*V.y,H.mapSize.y=r.y)),H.map===null||O===!0||G===!0){const se=this.type!==hn?{minFilter:$t,magFilter:$t}:{};H.map!==null&&H.map.dispose(),H.map=new Yn(i.x,i.y,se),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const Q=H.getViewportCount();for(let se=0;se<Q;se++){const Te=H.getViewport(se);a.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),B.viewport(a),H.updateMatrices(K,se),n=H.getFrustum(),y(A,C,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===hn&&E(H,C),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(M,_,R)};function E(w,A){const C=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,C,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,C,p,v,null)}function S(w,A,C,M){let _=null;const R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)_=R;else if(_=C.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=_.uuid,O=A.uuid;let G=c[B];G===void 0&&(G={},c[B]=G);let W=G[O];W===void 0&&(W=_.clone(),G[O]=W,A.addEventListener("dispose",I)),_=W}if(_.visible=A.visible,_.wireframe=A.wireframe,M===hn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:d[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const B=s.properties.get(_);B.light=C}return _}function y(w,A,C,M,_){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===hn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const O=e.update(w),G=w.material;if(Array.isArray(G)){const W=O.groups;for(let q=0,K=W.length;q<K;q++){const H=W[q],V=G[H.materialIndex];if(V&&V.visible){const Q=S(w,V,M,_);w.onBeforeShadow(s,w,A,C,O,Q,H),s.renderBufferDirect(C,null,O,Q,w,H),w.onAfterShadow(s,w,A,C,O,Q,H)}}}else if(G.visible){const W=S(w,G,M,_);w.onBeforeShadow(s,w,A,C,O,W,null),s.renderBufferDirect(C,null,O,W,w,null),w.onAfterShadow(s,w,A,C,O,W,null)}}const B=w.children;for(let O=0,G=B.length;O<G;O++)y(B[O],A,C,M,_)}function I(w){w.target.removeEventListener("dispose",I);for(const C in c){const M=c[C],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const zp={[Ar]:Cr,[Rr]:Ir,[Pr]:Dr,[gi]:Lr,[Cr]:Ar,[Ir]:Rr,[Dr]:Pr,[Lr]:gi};function Gp(s,e){function t(){let N=!1;const re=new Ze;let X=null;const J=new Ze(0,0,0,0);return{setMask:function(he){X!==he&&!N&&(s.colorMask(he,he,he,he),X=he)},setLocked:function(he){N=he},setClear:function(he,ce,Le,tt,ht){ht===!0&&(he*=tt,ce*=tt,Le*=tt),re.set(he,ce,Le,tt),J.equals(re)===!1&&(s.clearColor(he,ce,Le,tt),J.copy(re))},reset:function(){N=!1,X=null,J.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,X=null,J=null,he=null;return{setReversed:function(ce){if(re!==ce){const Le=e.get("EXT_clip_control");re?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const tt=he;he=null,this.setClear(tt)}re=ce},getReversed:function(){return re},setTest:function(ce){ce?le(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(ce){X!==ce&&!N&&(s.depthMask(ce),X=ce)},setFunc:function(ce){if(re&&(ce=zp[ce]),J!==ce){switch(ce){case Ar:s.depthFunc(s.NEVER);break;case Cr:s.depthFunc(s.ALWAYS);break;case Rr:s.depthFunc(s.LESS);break;case gi:s.depthFunc(s.LEQUAL);break;case Pr:s.depthFunc(s.EQUAL);break;case Lr:s.depthFunc(s.GEQUAL);break;case Ir:s.depthFunc(s.GREATER);break;case Dr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ce}},setLocked:function(ce){N=ce},setClear:function(ce){he!==ce&&(re&&(ce=1-ce),s.clearDepth(ce),he=ce)},reset:function(){N=!1,X=null,J=null,he=null,re=!1}}}function i(){let N=!1,re=null,X=null,J=null,he=null,ce=null,Le=null,tt=null,ht=null;return{setTest:function(We){N||(We?le(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(We){re!==We&&!N&&(s.stencilMask(We),re=We)},setFunc:function(We,Et,Nt){(X!==We||J!==Et||he!==Nt)&&(s.stencilFunc(We,Et,Nt),X=We,J=Et,he=Nt)},setOp:function(We,Et,Nt){(ce!==We||Le!==Et||tt!==Nt)&&(s.stencilOp(We,Et,Nt),ce=We,Le=Et,tt=Nt)},setLocked:function(We){N=We},setClear:function(We){ht!==We&&(s.clearStencil(We),ht=We)},reset:function(){N=!1,re=null,X=null,J=null,he=null,ce=null,Le=null,tt=null,ht=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,E=null,S=null,y=null,I=null,w=null,A=new Fe(0,0,0),C=0,M=!1,_=null,R=null,B=null,O=null,G=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,K=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=K>=2);let V=null,Q={};const se=s.getParameter(s.SCISSOR_BOX),Te=s.getParameter(s.VIEWPORT),Re=new Ze().fromArray(se),$=new Ze().fromArray(Te);function ne(N,re,X,J){const he=new Uint8Array(4),ce=s.createTexture();s.bindTexture(N,ce),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<X;Le++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(re+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return ce}const me={};me[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),me[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),me[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(s.DEPTH_TEST),a.setFunc(gi),ze(!1),Oe(Ba),le(s.CULL_FACE),F(Pn);function le(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function be(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Pe(N,re){return d[N]!==re?(s.bindFramebuffer(N,re),d[N]=re,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=re),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=re),!0):!1}function De(N,re){let X=p,J=!1;if(N){X=f.get(re),X===void 0&&(X=[],f.set(re,X));const he=N.textures;if(X.length!==he.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,Le=he.length;ce<Le;ce++)X[ce]=s.COLOR_ATTACHMENT0+ce;X.length=he.length,J=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,J=!0);J&&s.drawBuffers(X)}function je(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const Ge={[Gn]:s.FUNC_ADD,[sc]:s.FUNC_SUBTRACT,[rc]:s.FUNC_REVERSE_SUBTRACT};Ge[ac]=s.MIN,Ge[oc]=s.MAX;const rt={[lc]:s.ZERO,[cc]:s.ONE,[hc]:s.SRC_COLOR,[Tr]:s.SRC_ALPHA,[gc]:s.SRC_ALPHA_SATURATE,[pc]:s.DST_COLOR,[uc]:s.DST_ALPHA,[dc]:s.ONE_MINUS_SRC_COLOR,[wr]:s.ONE_MINUS_SRC_ALPHA,[mc]:s.ONE_MINUS_DST_COLOR,[fc]:s.ONE_MINUS_DST_ALPHA,[vc]:s.CONSTANT_COLOR,[_c]:s.ONE_MINUS_CONSTANT_COLOR,[xc]:s.CONSTANT_ALPHA,[yc]:s.ONE_MINUS_CONSTANT_ALPHA};function F(N,re,X,J,he,ce,Le,tt,ht,We){if(N===Pn){v===!0&&(be(s.BLEND),v=!1);return}if(v===!1&&(le(s.BLEND),v=!0),N!==ic){if(N!==m||We!==M){if((u!==Gn||y!==Gn)&&(s.blendEquation(s.FUNC_ADD),u=Gn,y=Gn),We)switch(N){case Xn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case br:s.blendFunc(s.ONE,s.ONE);break;case za:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ga:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Xn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case br:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case za:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ga:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,S=null,I=null,w=null,A.set(0,0,0),C=0,m=N,M=We}return}he=he||re,ce=ce||X,Le=Le||J,(re!==u||he!==y)&&(s.blendEquationSeparate(Ge[re],Ge[he]),u=re,y=he),(X!==E||J!==S||ce!==I||Le!==w)&&(s.blendFuncSeparate(rt[X],rt[J],rt[ce],rt[Le]),E=X,S=J,I=ce,w=Le),(tt.equals(A)===!1||ht!==C)&&(s.blendColor(tt.r,tt.g,tt.b,ht),A.copy(tt),C=ht),m=N,M=!1}function lt(N,re){N.side===Zt?be(s.CULL_FACE):le(s.CULL_FACE);let X=N.side===Dt;re&&(X=!X),ze(X),N.blending===Xn&&N.transparent===!1?F(Pn):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const J=N.stencilWrite;o.setTest(J),J&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Je(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function ze(N){_!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),_=N)}function Oe(N){N!==ec?(le(s.CULL_FACE),N!==R&&(N===Ba?s.cullFace(s.BACK):N===tc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),R=N}function Me(N){N!==B&&(q&&s.lineWidth(N),B=N)}function Je(N,re,X){N?(le(s.POLYGON_OFFSET_FILL),(O!==re||G!==X)&&(s.polygonOffset(re,X),O=re,G=X)):be(s.POLYGON_OFFSET_FILL)}function Ee(N){N?le(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function T(N){N===void 0&&(N=s.TEXTURE0+W-1),V!==N&&(s.activeTexture(N),V=N)}function x(N,re,X){X===void 0&&(V===null?X=s.TEXTURE0+W-1:X=V);let J=Q[X];J===void 0&&(J={type:void 0,texture:void 0},Q[X]=J),(J.type!==N||J.texture!==re)&&(V!==X&&(s.activeTexture(X),V=X),s.bindTexture(N,re||me[N]),J.type=N,J.texture=re)}function z(){const N=Q[V];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(N){Re.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Re.copy(N))}function pe(N){$.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function Be(N,re){let X=c.get(re);X===void 0&&(X=new WeakMap,c.set(re,X));let J=X.get(N);J===void 0&&(J=s.getUniformBlockIndex(re,N.name),X.set(N,J))}function Ie(N,re){const J=c.get(re).get(N);l.get(re)!==J&&(s.uniformBlockBinding(re,J,N.__bindingPointIndex),l.set(re,J))}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},V=null,Q={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,E=null,S=null,y=null,I=null,w=null,A=new Fe(0,0,0),C=0,M=!1,_=null,R=null,B=null,O=null,G=null,Re.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:be,bindFramebuffer:Pe,drawBuffers:De,useProgram:je,setBlending:F,setMaterial:lt,setFlipSided:ze,setCullFace:Oe,setLineWidth:Me,setPolygonOffset:Je,setScissorTest:Ee,activeTexture:T,bindTexture:x,unbindTexture:z,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:fe,texImage3D:Se,updateUBOMapping:Be,uniformBlockBinding:Ie,texStorage2D:He,texStorage3D:te,texSubImage2D:Y,texSubImage3D:_e,compressedTexSubImage2D:ie,compressedTexSubImage3D:ue,scissor:we,viewport:pe,reset:qe}}function Fo(s,e,t,n){const i=Hp(n);switch(t){case sl:return s*e;case al:return s*e;case ol:return s*e*2;case ll:return s*e/i.components*i.byteLength;case Ea:return s*e/i.components*i.byteLength;case cl:return s*e*2/i.components*i.byteLength;case Ma:return s*e*2/i.components*i.byteLength;case rl:return s*e*3/i.components*i.byteLength;case qt:return s*e*4/i.components*i.byteLength;case Sa:return s*e*4/i.components*i.byteLength;case ws:case As:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cs:case Rs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Br:case Gr:return Math.max(s,16)*Math.max(e,8)/4;case Or:case zr:return Math.max(s,8)*Math.max(e,8)/2;case Hr:case Vr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qr:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case $r:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Yr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jr:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Jr:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qr:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ea:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ta:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case na:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ia:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ps:case ra:case aa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hl:case oa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case la:case ca:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hp(s){switch(s){case mn:case tl:return{byteLength:1,components:1};case Vi:case nl:case Wi:return{byteLength:2,components:1};case xa:case ya:return{byteLength:2,components:4};case $n:case _a:case un:return{byteLength:4,components:1};case il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Vp(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Ds("canvas")}function v(T,x,z){let j=1;const Z=Ee(T);if((Z.width>z||Z.height>z)&&(j=z/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(j*Z.width),_e=Math.floor(j*Z.height);d===void 0&&(d=g(Y,_e));const ie=x?g(Y,_e):d;return ie.width=Y,ie.height=_e,ie.getContext("2d").drawImage(T,0,0,Y,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+_e+")."),ie}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){s.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,x,z,j,Z=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=x;if(x===s.RED&&(z===s.FLOAT&&(Y=s.R32F),z===s.HALF_FLOAT&&(Y=s.R16F),z===s.UNSIGNED_BYTE&&(Y=s.R8)),x===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.R8UI),z===s.UNSIGNED_SHORT&&(Y=s.R16UI),z===s.UNSIGNED_INT&&(Y=s.R32UI),z===s.BYTE&&(Y=s.R8I),z===s.SHORT&&(Y=s.R16I),z===s.INT&&(Y=s.R32I)),x===s.RG&&(z===s.FLOAT&&(Y=s.RG32F),z===s.HALF_FLOAT&&(Y=s.RG16F),z===s.UNSIGNED_BYTE&&(Y=s.RG8)),x===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RG8UI),z===s.UNSIGNED_SHORT&&(Y=s.RG16UI),z===s.UNSIGNED_INT&&(Y=s.RG32UI),z===s.BYTE&&(Y=s.RG8I),z===s.SHORT&&(Y=s.RG16I),z===s.INT&&(Y=s.RG32I)),x===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),z===s.UNSIGNED_INT&&(Y=s.RGB32UI),z===s.BYTE&&(Y=s.RGB8I),z===s.SHORT&&(Y=s.RGB16I),z===s.INT&&(Y=s.RGB32I)),x===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),z===s.UNSIGNED_INT&&(Y=s.RGBA32UI),z===s.BYTE&&(Y=s.RGBA8I),z===s.SHORT&&(Y=s.RGBA16I),z===s.INT&&(Y=s.RGBA32I)),x===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),x===s.RGBA){const _e=Z?ks:Ve.getTransfer(j);z===s.FLOAT&&(Y=s.RGBA32F),z===s.HALF_FLOAT&&(Y=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Y=_e===Ke?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(T,x){let z;return T?x===null||x===$n||x===xi?z=s.DEPTH24_STENCIL8:x===un?z=s.DEPTH32F_STENCIL8:x===Vi&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===$n||x===xi?z=s.DEPTH_COMPONENT24:x===un?z=s.DEPTH_COMPONENT32F:x===Vi&&(z=s.DEPTH_COMPONENT16),z}function I(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==$t&&T.minFilter!==Qt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){const x=T.target;x.removeEventListener("dispose",w),C(x),x.isVideoTexture&&h.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),_(x)}function C(T){const x=n.get(T);if(x.__webglInit===void 0)return;const z=T.source,j=f.get(z);if(j){const Z=j[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(T),Object.keys(j).length===0&&f.delete(z)}n.remove(T)}function M(T){const x=n.get(T);s.deleteTexture(x.__webglTexture);const z=T.source,j=f.get(z);delete j[x.__cacheKey],a.memory.textures--}function _(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let Z=0;Z<x.__webglFramebuffer[j].length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[j][Z]);else s.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)s.deleteFramebuffer(x.__webglFramebuffer[j]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=T.textures;for(let j=0,Z=z.length;j<Z;j++){const Y=n.get(z[j]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(z[j])}n.remove(T)}let R=0;function B(){R=0}function O(){const T=R;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),R+=1,T}function G(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function W(T,x){const z=n.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,T,x);return}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+x)}function q(T,x){const z=n.get(T);if(T.version>0&&z.__version!==T.version){$(z,T,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+x)}function K(T,x){const z=n.get(T);if(T.version>0&&z.__version!==T.version){$(z,T,x);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+x)}function H(T,x){const z=n.get(T);if(T.version>0&&z.__version!==T.version){ne(z,T,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+x)}const V={[Fr]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[kr]:s.MIRRORED_REPEAT},Q={[$t]:s.NEAREST,[Rc]:s.NEAREST_MIPMAP_NEAREST,[Qi]:s.NEAREST_MIPMAP_LINEAR,[Qt]:s.LINEAR,[Hs]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},se={[Dc]:s.NEVER,[Bc]:s.ALWAYS,[Nc]:s.LESS,[ul]:s.LEQUAL,[Uc]:s.EQUAL,[Oc]:s.GEQUAL,[Fc]:s.GREATER,[kc]:s.NOTEQUAL};function Te(T,x){if(x.type===un&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Qt||x.magFilter===Hs||x.magFilter===Qi||x.magFilter===Wn||x.minFilter===Qt||x.minFilter===Hs||x.minFilter===Qi||x.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,V[x.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,V[x.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,V[x.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,Q[x.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,Q[x.minFilter]),x.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$t||x.minFilter!==Qi&&x.minFilter!==Wn||x.type===un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Re(T,x){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));const j=x.source;let Z=f.get(j);Z===void 0&&(Z={},f.set(j,Z));const Y=G(x);if(Y!==T.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[Y].usedTimes++;const _e=Z[T.__cacheKey];_e!==void 0&&(Z[T.__cacheKey].usedTimes--,_e.usedTimes===0&&M(x)),T.__cacheKey=Y,T.__webglTexture=Z[Y].texture}return z}function $(T,x,z){let j=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=s.TEXTURE_3D);const Z=Re(T,x),Y=x.source;t.bindTexture(j,T.__webglTexture,s.TEXTURE0+z);const _e=n.get(Y);if(Y.version!==_e.__version||Z===!0){t.activeTexture(s.TEXTURE0+z);const ie=Ve.getPrimaries(Ve.workingColorSpace),ue=x.colorSpace===Cn?null:Ve.getPrimaries(x.colorSpace),He=x.colorSpace===Cn||ie===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let te=v(x.image,!1,i.maxTextureSize);te=Je(x,te);const fe=r.convert(x.format,x.colorSpace),Se=r.convert(x.type);let we=S(x.internalFormat,fe,Se,x.colorSpace,x.isVideoTexture);Te(j,x);let pe;const Be=x.mipmaps,Ie=x.isVideoTexture!==!0,qe=_e.__version===void 0||Z===!0,N=Y.dataReady,re=I(x,te);if(x.isDepthTexture)we=y(x.format===yi,x.type),qe&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,we,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,we,te.width,te.height,0,fe,Se,null));else if(x.isDataTexture)if(Be.length>0){Ie&&qe&&t.texStorage2D(s.TEXTURE_2D,re,we,Be[0].width,Be[0].height);for(let X=0,J=Be.length;X<J;X++)pe=Be[X],Ie?N&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,pe.width,pe.height,fe,Se,pe.data):t.texImage2D(s.TEXTURE_2D,X,we,pe.width,pe.height,0,fe,Se,pe.data);x.generateMipmaps=!1}else Ie?(qe&&t.texStorage2D(s.TEXTURE_2D,re,we,te.width,te.height),N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,te.width,te.height,fe,Se,te.data)):t.texImage2D(s.TEXTURE_2D,0,we,te.width,te.height,0,fe,Se,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ie&&qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,we,Be[0].width,Be[0].height,te.depth);for(let X=0,J=Be.length;X<J;X++)if(pe=Be[X],x.format!==qt)if(fe!==null)if(Ie){if(N)if(x.layerUpdates.size>0){const he=Fo(pe.width,pe.height,x.format,x.type);for(const ce of x.layerUpdates){const Le=pe.data.subarray(ce*he/pe.data.BYTES_PER_ELEMENT,(ce+1)*he/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ce,pe.width,pe.height,1,fe,Le)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,pe.width,pe.height,te.depth,fe,pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,we,pe.width,pe.height,te.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,pe.width,pe.height,te.depth,fe,Se,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,we,pe.width,pe.height,te.depth,0,fe,Se,pe.data)}else{Ie&&qe&&t.texStorage2D(s.TEXTURE_2D,re,we,Be[0].width,Be[0].height);for(let X=0,J=Be.length;X<J;X++)pe=Be[X],x.format!==qt?fe!==null?Ie?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,X,we,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?N&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,pe.width,pe.height,fe,Se,pe.data):t.texImage2D(s.TEXTURE_2D,X,we,pe.width,pe.height,0,fe,Se,pe.data)}else if(x.isDataArrayTexture)if(Ie){if(qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,we,te.width,te.height,te.depth),N)if(x.layerUpdates.size>0){const X=Fo(te.width,te.height,x.format,x.type);for(const J of x.layerUpdates){const he=te.data.subarray(J*X/te.data.BYTES_PER_ELEMENT,(J+1)*X/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,fe,Se,he)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Se,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,te.width,te.height,te.depth,0,fe,Se,te.data);else if(x.isData3DTexture)Ie?(qe&&t.texStorage3D(s.TEXTURE_3D,re,we,te.width,te.height,te.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Se,te.data)):t.texImage3D(s.TEXTURE_3D,0,we,te.width,te.height,te.depth,0,fe,Se,te.data);else if(x.isFramebufferTexture){if(qe)if(Ie)t.texStorage2D(s.TEXTURE_2D,re,we,te.width,te.height);else{let X=te.width,J=te.height;for(let he=0;he<re;he++)t.texImage2D(s.TEXTURE_2D,he,we,X,J,0,fe,Se,null),X>>=1,J>>=1}}else if(Be.length>0){if(Ie&&qe){const X=Ee(Be[0]);t.texStorage2D(s.TEXTURE_2D,re,we,X.width,X.height)}for(let X=0,J=Be.length;X<J;X++)pe=Be[X],Ie?N&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,fe,Se,pe):t.texImage2D(s.TEXTURE_2D,X,we,fe,Se,pe);x.generateMipmaps=!1}else if(Ie){if(qe){const X=Ee(te);t.texStorage2D(s.TEXTURE_2D,re,we,X.width,X.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Se,te)}else t.texImage2D(s.TEXTURE_2D,0,we,fe,Se,te);m(x)&&u(j),_e.__version=Y.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ne(T,x,z){if(x.image.length!==6)return;const j=Re(T,x),Z=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+z);const Y=n.get(Z);if(Z.version!==Y.__version||j===!0){t.activeTexture(s.TEXTURE0+z);const _e=Ve.getPrimaries(Ve.workingColorSpace),ie=x.colorSpace===Cn?null:Ve.getPrimaries(x.colorSpace),ue=x.colorSpace===Cn||_e===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const He=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let J=0;J<6;J++)!He&&!te?fe[J]=v(x.image[J],!0,i.maxCubemapSize):fe[J]=te?x.image[J].image:x.image[J],fe[J]=Je(x,fe[J]);const Se=fe[0],we=r.convert(x.format,x.colorSpace),pe=r.convert(x.type),Be=S(x.internalFormat,we,pe,x.colorSpace),Ie=x.isVideoTexture!==!0,qe=Y.__version===void 0||j===!0,N=Z.dataReady;let re=I(x,Se);Te(s.TEXTURE_CUBE_MAP,x);let X;if(He){Ie&&qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Be,Se.width,Se.height);for(let J=0;J<6;J++){X=fe[J].mipmaps;for(let he=0;he<X.length;he++){const ce=X[he];x.format!==qt?we!==null?Ie?N&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,ce.width,ce.height,we,ce.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,Be,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,ce.width,ce.height,we,pe,ce.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,Be,ce.width,ce.height,0,we,pe,ce.data)}}}else{if(X=x.mipmaps,Ie&&qe){X.length>0&&re++;const J=Ee(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Be,J.width,J.height)}for(let J=0;J<6;J++)if(te){Ie?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,fe[J].width,fe[J].height,we,pe,fe[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Be,fe[J].width,fe[J].height,0,we,pe,fe[J].data);for(let he=0;he<X.length;he++){const Le=X[he].image[J].image;Ie?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Le.width,Le.height,we,pe,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,Be,Le.width,Le.height,0,we,pe,Le.data)}}else{Ie?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,we,pe,fe[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Be,we,pe,fe[J]);for(let he=0;he<X.length;he++){const ce=X[he];Ie?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,we,pe,ce.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,Be,we,pe,ce.image[J])}}}m(x)&&u(s.TEXTURE_CUBE_MAP),Y.__version=Z.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function me(T,x,z,j,Z,Y){const _e=r.convert(z.format,z.colorSpace),ie=r.convert(z.type),ue=S(z.internalFormat,_e,ie,z.colorSpace),He=n.get(x),te=n.get(z);if(te.__renderTarget=x,!He.__hasExternalTextures){const fe=Math.max(1,x.width>>Y),Se=Math.max(1,x.height>>Y);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,Y,ue,fe,Se,x.depth,0,_e,ie,null):t.texImage2D(Z,Y,ue,fe,Se,0,_e,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),Oe(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,te.__webglTexture,0,ze(x)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,te.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(T,x,z){if(s.bindRenderbuffer(s.RENDERBUFFER,T),x.depthBuffer){const j=x.depthTexture,Z=j&&j.isDepthTexture?j.type:null,Y=y(x.stencilBuffer,Z),_e=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=ze(x);Oe(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,Y,x.width,x.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Y,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Y,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,T)}else{const j=x.textures;for(let Z=0;Z<j.length;Z++){const Y=j[Z],_e=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),ue=S(Y.internalFormat,_e,ie,Y.colorSpace),He=ze(x);z&&Oe(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,He,ue,x.width,x.height):Oe(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He,ue,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ue,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);const Z=j.__webglTexture,Y=ze(x);if(x.depthTexture.format===pi)Oe(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(x.depthTexture.format===yi)Oe(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Pe(T){const x=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=j}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");be(x.__webglFramebuffer,T)}else if(z){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=s.createRenderbuffer(),le(x.__webglDepthbuffer[j],T,!1);else{const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),le(x.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Z)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(T,x,z){const j=n.get(T);x!==void 0&&me(j.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Pe(T)}function je(T){const x=T.texture,z=n.get(T),j=n.get(x);T.addEventListener("dispose",A);const Z=T.textures,Y=T.isWebGLCubeRenderTarget===!0,_e=Z.length>1;if(_e||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=x.version,a.memory.textures++),Y){z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ie]=[];for(let ue=0;ue<x.mipmaps.length;ue++)z.__webglFramebuffer[ie][ue]=s.createFramebuffer()}else z.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)z.__webglFramebuffer[ie]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(_e)for(let ie=0,ue=Z.length;ie<ue;ie++){const He=n.get(Z[ie]);He.__webglTexture===void 0&&(He.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Oe(T)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ie=0;ie<Z.length;ie++){const ue=Z[ie];z.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);const He=r.convert(ue.format,ue.colorSpace),te=r.convert(ue.type),fe=S(ue.internalFormat,He,te,ue.colorSpace,T.isXRRenderTarget===!0),Se=ze(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,fe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,z.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),le(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Te(s.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)me(z.__webglFramebuffer[ie][ue],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ue);else me(z.__webglFramebuffer[ie],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(x)&&u(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ie=0,ue=Z.length;ie<ue;ie++){const He=Z[ie],te=n.get(He);t.bindTexture(s.TEXTURE_2D,te.__webglTexture),Te(s.TEXTURE_2D,He),me(z.__webglFramebuffer,T,He,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,0),m(He)&&u(s.TEXTURE_2D)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ie=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,j.__webglTexture),Te(ie,x),x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)me(z.__webglFramebuffer[ue],T,x,s.COLOR_ATTACHMENT0,ie,ue);else me(z.__webglFramebuffer,T,x,s.COLOR_ATTACHMENT0,ie,0);m(x)&&u(ie),t.unbindTexture()}T.depthBuffer&&Pe(T)}function Ge(T){const x=T.textures;for(let z=0,j=x.length;z<j;z++){const Z=x[z];if(m(Z)){const Y=E(T),_e=n.get(Z).__webglTexture;t.bindTexture(Y,_e),u(Y),t.unbindTexture()}}}const rt=[],F=[];function lt(T){if(T.samples>0){if(Oe(T)===!1){const x=T.textures,z=T.width,j=T.height;let Z=s.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=n.get(T),ie=x.length>1;if(ie)for(let ue=0;ue<x.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ue=0;ue<x.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_e.__webglColorRenderbuffer[ue]);const He=n.get(x[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,He,0)}s.blitFramebuffer(0,0,z,j,0,0,z,j,Z,s.NEAREST),l===!0&&(rt.length=0,F.length=0,rt.push(s.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.resolveDepthBuffer===!1&&(rt.push(Y),F.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let ue=0;ue<x.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,_e.__webglColorRenderbuffer[ue]);const He=n.get(x[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,He,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ze(T){return Math.min(i.maxSamples,T.samples)}function Oe(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Me(T){const x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Je(T,x){const z=T.colorSpace,j=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Mi&&z!==Cn&&(Ve.getTransfer(z)===Ke?(j!==qt||Z!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=De,this.setupRenderTarget=je,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Oe}function Wp(s,e){function t(n,i=Cn){let r;const a=Ve.getTransfer(i);if(n===mn)return s.UNSIGNED_BYTE;if(n===xa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return s.UNSIGNED_SHORT_5_5_5_1;if(n===il)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return s.BYTE;if(n===nl)return s.SHORT;if(n===Vi)return s.UNSIGNED_SHORT;if(n===_a)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===un)return s.FLOAT;if(n===Wi)return s.HALF_FLOAT;if(n===sl)return s.ALPHA;if(n===rl)return s.RGB;if(n===qt)return s.RGBA;if(n===al)return s.LUMINANCE;if(n===ol)return s.LUMINANCE_ALPHA;if(n===pi)return s.DEPTH_COMPONENT;if(n===yi)return s.DEPTH_STENCIL;if(n===ll)return s.RED;if(n===Ea)return s.RED_INTEGER;if(n===cl)return s.RG;if(n===Ma)return s.RG_INTEGER;if(n===Sa)return s.RGBA_INTEGER;if(n===ws||n===As||n===Cs||n===Rs)if(a===Ke)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Or||n===Br||n===zr||n===Gr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Br)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hr||n===Vr||n===Wr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hr||n===Vr)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xr||n===qr||n===$r||n===Yr||n===jr||n===Jr||n===Kr||n===Zr||n===Qr||n===ea||n===ta||n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$r)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ta)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===na)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ia)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sa)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ps||n===ra||n===aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ps)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===oa||n===la||n===ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ps)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Xp extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Lt extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qp={type:"move"};class vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const $p=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class jp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new At,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new en({vertexShader:$p,fragmentShader:Yp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jp extends Si{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null;const v=new jp,m=t.getContextAttributes();let u=null,E=null;const S=[],y=[],I=new de;let w=null;const A=new Ot;A.viewport=new Ze;const C=new Ot;C.viewport=new Ze;const M=[A,C],_=new Xp;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=S[$];return ne===void 0&&(ne=new vr,S[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=S[$];return ne===void 0&&(ne=new vr,S[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=S[$];return ne===void 0&&(ne=new vr,S[$]=ne),ne.getHandSpace()};function O($){const ne=y.indexOf($.inputSource);if(ne===-1)return;const me=S[ne];me!==void 0&&(me.update($.inputSource,$.frame,c||a),me.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",W);for(let $=0;$<S.length;$++){const ne=y[$];ne!==null&&(y[$]=null,S[$].disconnect(ne))}R=null,B=null,v.reset(),e.setRenderTarget(u),p=null,f=null,d=null,i=null,E=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",G),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Yn(p.framebufferWidth,p.framebufferHeight,{format:qt,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,me=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?yi:pi,me=m.stencil?xi:$n);const be={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=new XRWebGLBinding(i,t),f=d.createProjectionLayer(be),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Yn(f.textureWidth,f.textureHeight,{format:qt,type:mn,depthTexture:new bl(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Re.setContext(i),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W($){for(let ne=0;ne<$.removed.length;ne++){const me=$.removed[ne],le=y.indexOf(me);le>=0&&(y[le]=null,S[le].disconnect(me))}for(let ne=0;ne<$.added.length;ne++){const me=$.added[ne];let le=y.indexOf(me);if(le===-1){for(let Pe=0;Pe<S.length;Pe++)if(Pe>=y.length){y.push(me),le=Pe;break}else if(y[Pe]===null){y[Pe]=me,le=Pe;break}if(le===-1)break}const be=S[le];be&&be.connect(me)}}const q=new P,K=new P;function H($,ne,me){q.setFromMatrixPosition(ne.matrixWorld),K.setFromMatrixPosition(me.matrixWorld);const le=q.distanceTo(K),be=ne.projectionMatrix.elements,Pe=me.projectionMatrix.elements,De=be[14]/(be[10]-1),je=be[14]/(be[10]+1),Ge=(be[9]+1)/be[5],rt=(be[9]-1)/be[5],F=(be[8]-1)/be[0],lt=(Pe[8]+1)/Pe[0],ze=De*F,Oe=De*lt,Me=le/(-F+lt),Je=Me*-F;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Je),$.translateZ(Me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ee=De+Me,T=je+Me,x=ze-Je,z=Oe+(le-Je),j=Ge*je/T*Ee,Z=rt*je/T*Ee;$.projectionMatrix.makePerspective(x,z,j,Z,Ee,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function V($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ne=$.near,me=$.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(me=v.depthFar)),_.near=C.near=A.near=ne,_.far=C.far=A.far=me,(R!==_.near||B!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,B=_.far),A.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,_.layers.mask=A.layers.mask|C.layers.mask;const le=$.parent,be=_.cameras;V(_,le);for(let Pe=0;Pe<be.length;Pe++)V(be[Pe],le);be.length===2?H(_,A,C):_.projectionMatrix.copy(A.projectionMatrix),Q($,_,le)};function Q($,ne,me){me===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(me.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ha*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let se=null;function Te($,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){const me=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let le=!1;me.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let Pe=0;Pe<me.length;Pe++){const De=me[Pe];let je=null;if(p!==null)je=p.getViewport(De);else{const rt=d.getViewSubImage(f,De);je=rt.viewport,Pe===0&&(e.setRenderTargetTextures(E,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),e.setRenderTarget(E))}let Ge=M[Pe];Ge===void 0&&(Ge=new Ot,Ge.layers.enable(Pe),Ge.viewport=new Ze,M[Pe]=Ge),Ge.matrix.fromArray(De.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(De.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(je.x,je.y,je.width,je.height),Pe===0&&(_.matrix.copy(Ge.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(Ge)}const be=i.enabledFeatures;if(be&&be.includes("depth-sensing")){const Pe=d.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,i.renderState)}}for(let me=0;me<S.length;me++){const le=y[me],be=S[me];le!==null&&be!==void 0&&be.update(le,ne,c||a)}se&&se($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Re=new Ml;Re.setAnimationLoop(Te),this.setAnimationLoop=function($){se=$},this.dispose=function(){}}}const On=new wt,Kp=new et;function Zp(s,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,xl(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,E,S,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,E,S):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Dt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Dt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const E=e.get(u),S=E.envMap,y=E.envMapRotation;S&&(m.envMap.value=S,On.copy(y),On.x*=-1,On.y*=-1,On.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),m.envMapRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(On)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,E,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=S*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){const E=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qp(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){const y=S.program;n.uniformBlockBinding(E,y)}function c(E,S){let y=i[E.id];y===void 0&&(g(E),y=h(E),i[E.id]=y,E.addEventListener("dispose",m));const I=S.program;n.updateUBOMapping(E,I);const w=e.render.frame;r[E.id]!==w&&(f(E),r[E.id]=w)}function h(E){const S=d();E.__bindingPointIndex=S;const y=s.createBuffer(),I=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,I,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const S=i[E.id],y=E.uniforms,I=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,A=y.length;w<A;w++){const C=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,_=C.length;M<_;M++){const R=C[M];if(p(R,w,M,I)===!0){const B=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let W=0;W<O.length;W++){const q=O[W],K=v(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,B+G,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(E,S,y,I){const w=E.value,A=S+"_"+y;if(I[A]===void 0)return typeof w=="number"||typeof w=="boolean"?I[A]=w:I[A]=w.clone(),!0;{const C=I[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return I[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(E){const S=E.uniforms;let y=0;const I=16;for(let A=0,C=S.length;A<C;A++){const M=Array.isArray(S[A])?S[A]:[S[A]];for(let _=0,R=M.length;_<R;_++){const B=M[_],O=Array.isArray(B.value)?B.value:[B.value];for(let G=0,W=O.length;G<W;G++){const q=O[G],K=v(q),H=y%I,V=H%K.boundary,Q=H+V;y+=V,Q!==0&&I-Q<K.storage&&(y+=I-Q),B.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=K.storage}}}const w=y%I;return w>0&&(y+=I-w),E.__size=y,E.__cache={},this}function v(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){const S=E.target;S.removeEventListener("dispose",m);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function u(){for(const E in i)s.deleteBuffer(i[E]);a=[],i={},r={}}return{bind:l,update:c,dispose:u}}class em{constructor(e={}){const{canvas:t=Gc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,u=null;const E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=Ln,this.toneMappingExposure=1;const y=this;let I=!1,w=0,A=0,C=null,M=-1,_=null;const R=new Ze,B=new Ze;let O=null;const G=new Fe(0);let W=0,q=t.width,K=t.height,H=1,V=null,Q=null;const se=new Ze(0,0,q,K),Te=new Ze(0,0,q,K);let Re=!1;const $=new wa;let ne=!1,me=!1;const le=new et,be=new et,Pe=new P,De=new Ze,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function rt(){return C===null?H:1}let F=n;function lt(b,U){return t.getContext(b,U)}try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${va}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ce,!1),F===null){const U="webgl2";if(F=lt(U,b),F===null)throw lt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ze,Oe,Me,Je,Ee,T,x,z,j,Z,Y,_e,ie,ue,He,te,fe,Se,we,pe,Be,Ie,qe,N;function re(){ze=new rf(F),ze.init(),Ie=new Wp(F,ze),Oe=new Zu(F,ze,e,Ie),Me=new Gp(F,ze),Oe.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Je=new lf(F),Ee=new wp,T=new Vp(F,ze,Me,Ee,Oe,Ie,Je),x=new ef(y),z=new sf(y),j=new ph(F),qe=new Ju(F,j),Z=new af(F,j,Je,qe),Y=new hf(F,Z,j,Je),we=new cf(F,Oe,T),te=new Qu(Ee),_e=new Tp(y,x,z,ze,Oe,qe,te),ie=new Zp(y,Ee),ue=new Cp,He=new Np(ze),Se=new ju(y,x,z,Me,Y,p,l),fe=new Bp(y,Y,Oe),N=new Qp(F,Je,Oe,Me),pe=new Ku(F,ze,Je),Be=new of(F,ze,Je),Je.programs=_e.programs,y.capabilities=Oe,y.extensions=ze,y.properties=Ee,y.renderLists=ue,y.shadowMap=fe,y.state=Me,y.info=Je}re();const X=new Jp(y,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=ze.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ze.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(q,K,!1))},this.getSize=function(b){return b.set(q,K)},this.setSize=function(b,U,D=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,K=U,t.width=Math.floor(b*H),t.height=Math.floor(U*H),D===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(q*H,K*H).floor()},this.setDrawingBufferSize=function(b,U,D){q=b,K=U,H=D,t.width=Math.floor(b*D),t.height=Math.floor(U*D),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(se)},this.setViewport=function(b,U,D,k){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,U,D,k),Me.viewport(R.copy(se).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Te)},this.setScissor=function(b,U,D,k){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,U,D,k),Me.scissor(B.copy(Te).multiplyScalar(H).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(b){Me.setScissorTest(Re=b)},this.setOpaqueSort=function(b){V=b},this.setTransparentSort=function(b){Q=b},this.getClearColor=function(b){return b.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(b=!0,U=!0,D=!0){let k=0;if(b){let L=!1;if(C!==null){const ee=C.texture.format;L=ee===Sa||ee===Ma||ee===Ea}if(L){const ee=C.texture.type,ae=ee===mn||ee===$n||ee===Vi||ee===xi||ee===xa||ee===ya,ge=Se.getClearColor(),ve=Se.getClearAlpha(),Ce=ge.r,Ne=ge.g,xe=ge.b;ae?(g[0]=Ce,g[1]=Ne,g[2]=xe,g[3]=ve,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Ce,v[1]=Ne,v[2]=xe,v[3]=ve,F.clearBufferiv(F.COLOR,0,v))}else k|=F.COLOR_BUFFER_BIT}U&&(k|=F.DEPTH_BUFFER_BIT),D&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),ue.dispose(),He.dispose(),Ee.dispose(),x.dispose(),z.dispose(),Y.dispose(),qe.dispose(),N.dispose(),_e.dispose(),X.dispose(),X.removeEventListener("sessionstart",wi),X.removeEventListener("sessionend",Ai),Yt.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const b=Je.autoReset,U=fe.enabled,D=fe.autoUpdate,k=fe.needsUpdate,L=fe.type;re(),Je.autoReset=b,fe.enabled=U,fe.autoUpdate=D,fe.needsUpdate=k,fe.type=L}function ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Le(b){const U=b.target;U.removeEventListener("dispose",Le),tt(U)}function tt(b){ht(b),Ee.remove(b)}function ht(b){const U=Ee.get(b).programs;U!==void 0&&(U.forEach(function(D){_e.releaseProgram(D)}),b.isShaderMaterial&&_e.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,D,k,L,ee){U===null&&(U=je);const ae=L.isMesh&&L.matrixWorld.determinant()<0,ge=Ua(b,U,D,k,L);Me.setMaterial(k,ae);let ve=D.index,Ce=1;if(k.wireframe===!0){if(ve=Z.getWireframeAttribute(D),ve===void 0)return;Ce=2}const Ne=D.drawRange,xe=D.attributes.position;let Xe=Ne.start*Ce,Qe=(Ne.start+Ne.count)*Ce;ee!==null&&(Xe=Math.max(Xe,ee.start*Ce),Qe=Math.min(Qe,(ee.start+ee.count)*Ce)),ve!==null?(Xe=Math.max(Xe,0),Qe=Math.min(Qe,ve.count)):xe!=null&&(Xe=Math.max(Xe,0),Qe=Math.min(Qe,xe.count));const nt=Qe-Xe;if(nt<0||nt===1/0)return;qe.setup(L,k,ge,D,ve);let Rt,$e=pe;if(ve!==null&&(Rt=j.get(ve),$e=Be,$e.setIndex(Rt)),L.isMesh)k.wireframe===!0?(Me.setLineWidth(k.wireframeLinewidth*rt()),$e.setMode(F.LINES)):$e.setMode(F.TRIANGLES);else if(L.isLine){let ye=k.linewidth;ye===void 0&&(ye=1),Me.setLineWidth(ye*rt()),L.isLineSegments?$e.setMode(F.LINES):L.isLineLoop?$e.setMode(F.LINE_LOOP):$e.setMode(F.LINE_STRIP)}else L.isPoints?$e.setMode(F.POINTS):L.isSprite&&$e.setMode(F.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)$e.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))$e.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const ye=L._multiDrawStarts,nn=L._multiDrawCounts,Ye=L._multiDrawCount,Gt=ve?j.get(ve).bytesPerElement:1,Zn=Ee.get(k).currentProgram.getUniforms();for(let Ut=0;Ut<Ye;Ut++)Zn.setValue(F,"_gl_DrawID",Ut),$e.render(ye[Ut]/Gt,nn[Ut])}else if(L.isInstancedMesh)$e.renderInstances(Xe,nt,L.count);else if(D.isInstancedBufferGeometry){const ye=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,nn=Math.min(D.instanceCount,ye);$e.renderInstances(Xe,nt,nn)}else $e.render(Xe,nt)};function We(b,U,D){b.transparent===!0&&b.side===Zt&&b.forceSinglePass===!1?(b.side=Dt,b.needsUpdate=!0,gn(b,U,D),b.side=In,b.needsUpdate=!0,gn(b,U,D),b.side=Zt):gn(b,U,D)}this.compile=function(b,U,D=null){D===null&&(D=b),u=He.get(D),u.init(U),S.push(u),D.traverseVisible(function(L){L.isLight&&L.layers.test(U.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),b!==D&&b.traverseVisible(function(L){L.isLight&&L.layers.test(U.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();const k=new Set;return b.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const ee=L.material;if(ee)if(Array.isArray(ee))for(let ae=0;ae<ee.length;ae++){const ge=ee[ae];We(ge,D,L),k.add(ge)}else We(ee,D,L),k.add(ee)}),S.pop(),u=null,k},this.compileAsync=function(b,U,D=null){const k=this.compile(b,U,D);return new Promise(L=>{function ee(){if(k.forEach(function(ae){Ee.get(ae).currentProgram.isReady()&&k.delete(ae)}),k.size===0){L(b);return}setTimeout(ee,10)}ze.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Et=null;function Nt(b){Et&&Et(b)}function wi(){Yt.stop()}function Ai(){Yt.start()}const Yt=new Ml;Yt.setAnimationLoop(Nt),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(b){Et=b,X.setAnimationLoop(b),b===null?Yt.stop():Yt.start()},X.addEventListener("sessionstart",wi),X.addEventListener("sessionend",Ai),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,U,C),u=He.get(b,S.length),u.init(U),S.push(u),be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(be),me=this.localClippingEnabled,ne=te.init(this.clippingPlanes,me),m=ue.get(b,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){const ee=y.xr.getDepthSensingMesh();ee!==null&&jn(ee,U,-1/0,y.sortObjects)}jn(b,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(V,Q),Ge=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ge&&Se.addToRenderList(m,b),this.info.render.frame++,ne===!0&&te.beginShadows();const D=u.state.shadowsArray;fe.render(D,b,U),ne===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,L=m.transmissive;if(u.setupLights(),U.isArrayCamera){const ee=U.cameras;if(L.length>0)for(let ae=0,ge=ee.length;ae<ge;ae++){const ve=ee[ae];ji(k,L,b,ve)}Ge&&Se.render(b);for(let ae=0,ge=ee.length;ae<ge;ae++){const ve=ee[ae];Ci(m,b,ve,ve.viewport)}}else L.length>0&&ji(k,L,b,U),Ge&&Se.render(b),Ci(m,b,U);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(y,b,U),qe.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(u=S[S.length-1],ne===!0&&te.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function jn(b,U,D,k){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)D=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){k&&De.setFromMatrixPosition(b.matrixWorld).applyMatrix4(be);const ae=Y.update(b),ge=b.material;ge.visible&&m.push(b,ae,ge,D,De.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){const ae=Y.update(b),ge=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),De.copy(b.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),De.copy(ae.boundingSphere.center)),De.applyMatrix4(b.matrixWorld).applyMatrix4(be)),Array.isArray(ge)){const ve=ae.groups;for(let Ce=0,Ne=ve.length;Ce<Ne;Ce++){const xe=ve[Ce],Xe=ge[xe.materialIndex];Xe&&Xe.visible&&m.push(b,ae,Xe,D,De.z,xe)}}else ge.visible&&m.push(b,ae,ge,D,De.z,null)}}const ee=b.children;for(let ae=0,ge=ee.length;ae<ge;ae++)jn(ee[ae],U,D,k)}function Ci(b,U,D,k){const L=b.opaque,ee=b.transmissive,ae=b.transparent;u.setupLightsView(D),ne===!0&&te.setGlobalState(y.clippingPlanes,D),k&&Me.viewport(R.copy(k)),L.length>0&&Jn(L,U,D),ee.length>0&&Jn(ee,U,D),ae.length>0&&Jn(ae,U,D),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ji(b,U,D,k){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[k.id]===void 0&&(u.state.transmissionRenderTarget[k.id]=new Yn(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?Wi:mn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));const ee=u.state.transmissionRenderTarget[k.id],ae=k.viewport||R;ee.setSize(ae.z,ae.w);const ge=y.getRenderTarget();y.setRenderTarget(ee),y.getClearColor(G),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Ge&&Se.render(D);const ve=y.toneMapping;y.toneMapping=Ln;const Ce=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),u.setupLightsView(k),ne===!0&&te.setGlobalState(y.clippingPlanes,k),Jn(b,D,k),T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let xe=0,Xe=U.length;xe<Xe;xe++){const Qe=U[xe],nt=Qe.object,Rt=Qe.geometry,$e=Qe.material,ye=Qe.group;if($e.side===Zt&&nt.layers.test(k.layers)){const nn=$e.side;$e.side=Dt,$e.needsUpdate=!0,Ri(nt,D,k,Rt,$e,ye),$e.side=nn,$e.needsUpdate=!0,Ne=!0}}Ne===!0&&(T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee))}y.setRenderTarget(ge),y.setClearColor(G,W),Ce!==void 0&&(k.viewport=Ce),y.toneMapping=ve}function Jn(b,U,D){const k=U.isScene===!0?U.overrideMaterial:null;for(let L=0,ee=b.length;L<ee;L++){const ae=b[L],ge=ae.object,ve=ae.geometry,Ce=k===null?ae.material:k,Ne=ae.group;ge.layers.test(D.layers)&&Ri(ge,U,D,ve,Ce,Ne)}}function Ri(b,U,D,k,L,ee){b.onBeforeRender(y,U,D,k,L,ee),b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),L.onBeforeRender(y,U,D,k,b,ee),L.transparent===!0&&L.side===Zt&&L.forceSinglePass===!1?(L.side=Dt,L.needsUpdate=!0,y.renderBufferDirect(D,U,k,L,b,ee),L.side=In,L.needsUpdate=!0,y.renderBufferDirect(D,U,k,L,b,ee),L.side=Zt):y.renderBufferDirect(D,U,k,L,b,ee),b.onAfterRender(y,U,D,k,L,ee)}function gn(b,U,D){U.isScene!==!0&&(U=je);const k=Ee.get(b),L=u.state.lights,ee=u.state.shadowsArray,ae=L.state.version,ge=_e.getParameters(b,L.state,ee,U,D),ve=_e.getProgramCacheKey(ge);let Ce=k.programs;k.environment=b.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(b.isMeshStandardMaterial?z:x).get(b.envMap||k.environment),k.envMapRotation=k.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ce===void 0&&(b.addEventListener("dispose",Le),Ce=new Map,k.programs=Ce);let Ne=Ce.get(ve);if(Ne!==void 0){if(k.currentProgram===Ne&&k.lightsStateVersion===ae)return Kn(b,ge),Ne}else ge.uniforms=_e.getUniforms(b),b.onBeforeCompile(ge,y),Ne=_e.acquireProgram(ge,ve),Ce.set(ve,Ne),k.uniforms=ge.uniforms;const xe=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(xe.clippingPlanes=te.uniform),Kn(b,ge),k.needsLights=Ki(b),k.lightsStateVersion=ae,k.needsLights&&(xe.ambientLightColor.value=L.state.ambient,xe.lightProbe.value=L.state.probe,xe.directionalLights.value=L.state.directional,xe.directionalLightShadows.value=L.state.directionalShadow,xe.spotLights.value=L.state.spot,xe.spotLightShadows.value=L.state.spotShadow,xe.rectAreaLights.value=L.state.rectArea,xe.ltc_1.value=L.state.rectAreaLTC1,xe.ltc_2.value=L.state.rectAreaLTC2,xe.pointLights.value=L.state.point,xe.pointLightShadows.value=L.state.pointShadow,xe.hemisphereLights.value=L.state.hemi,xe.directionalShadowMap.value=L.state.directionalShadowMap,xe.directionalShadowMatrix.value=L.state.directionalShadowMatrix,xe.spotShadowMap.value=L.state.spotShadowMap,xe.spotLightMatrix.value=L.state.spotLightMatrix,xe.spotLightMap.value=L.state.spotLightMap,xe.pointShadowMap.value=L.state.pointShadowMap,xe.pointShadowMatrix.value=L.state.pointShadowMatrix),k.currentProgram=Ne,k.uniformsList=null,Ne}function Ji(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=Ls.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Kn(b,U){const D=Ee.get(b);D.outputColorSpace=U.outputColorSpace,D.batching=U.batching,D.batchingColor=U.batchingColor,D.instancing=U.instancing,D.instancingColor=U.instancingColor,D.instancingMorph=U.instancingMorph,D.skinning=U.skinning,D.morphTargets=U.morphTargets,D.morphNormals=U.morphNormals,D.morphColors=U.morphColors,D.morphTargetsCount=U.morphTargetsCount,D.numClippingPlanes=U.numClippingPlanes,D.numIntersection=U.numClipIntersection,D.vertexAlphas=U.vertexAlphas,D.vertexTangents=U.vertexTangents,D.toneMapping=U.toneMapping}function Ua(b,U,D,k,L){U.isScene!==!0&&(U=je),T.resetTextureUnits();const ee=U.fog,ae=k.isMeshStandardMaterial?U.environment:null,ge=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Mi,ve=(k.isMeshStandardMaterial?z:x).get(k.envMap||ae),Ce=k.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,Ne=!!D.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),xe=!!D.morphAttributes.position,Xe=!!D.morphAttributes.normal,Qe=!!D.morphAttributes.color;let nt=Ln;k.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(nt=y.toneMapping);const Rt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$e=Rt!==void 0?Rt.length:0,ye=Ee.get(k),nn=u.state.lights;if(ne===!0&&(me===!0||b!==_)){const Bt=b===_&&k.id===M;te.setState(k,b,Bt)}let Ye=!1;k.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==nn.state.version||ye.outputColorSpace!==ge||L.isBatchedMesh&&ye.batching===!1||!L.isBatchedMesh&&ye.batching===!0||L.isBatchedMesh&&ye.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&ye.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&ye.instancing===!1||!L.isInstancedMesh&&ye.instancing===!0||L.isSkinnedMesh&&ye.skinning===!1||!L.isSkinnedMesh&&ye.skinning===!0||L.isInstancedMesh&&ye.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&ye.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&ye.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&ye.instancingMorph===!1&&L.morphTexture!==null||ye.envMap!==ve||k.fog===!0&&ye.fog!==ee||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==te.numPlanes||ye.numIntersection!==te.numIntersection)||ye.vertexAlphas!==Ce||ye.vertexTangents!==Ne||ye.morphTargets!==xe||ye.morphNormals!==Xe||ye.morphColors!==Qe||ye.toneMapping!==nt||ye.morphTargetsCount!==$e)&&(Ye=!0):(Ye=!0,ye.__version=k.version);let Gt=ye.currentProgram;Ye===!0&&(Gt=gn(k,U,L));let Zn=!1,Ut=!1,Li=!1;const it=Gt.getUniforms(),jt=ye.uniforms;if(Me.useProgram(Gt.program)&&(Zn=!0,Ut=!0,Li=!0),k.id!==M&&(M=k.id,Ut=!0),Zn||_!==b){Me.buffers.depth.getReversed()?(le.copy(b.projectionMatrix),Vc(le),Wc(le),it.setValue(F,"projectionMatrix",le)):it.setValue(F,"projectionMatrix",b.projectionMatrix),it.setValue(F,"viewMatrix",b.matrixWorldInverse);const vn=it.map.cameraPosition;vn!==void 0&&vn.setValue(F,Pe.setFromMatrixPosition(b.matrixWorld)),Oe.logarithmicDepthBuffer&&it.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&it.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,Ut=!0,Li=!0)}if(L.isSkinnedMesh){it.setOptional(F,L,"bindMatrix"),it.setOptional(F,L,"bindMatrixInverse");const Bt=L.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),it.setValue(F,"boneTexture",Bt.boneTexture,T))}L.isBatchedMesh&&(it.setOptional(F,L,"batchingTexture"),it.setValue(F,"batchingTexture",L._matricesTexture,T),it.setOptional(F,L,"batchingIdTexture"),it.setValue(F,"batchingIdTexture",L._indirectTexture,T),it.setOptional(F,L,"batchingColorTexture"),L._colorsTexture!==null&&it.setValue(F,"batchingColorTexture",L._colorsTexture,T));const Ii=D.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&we.update(L,D,Gt),(Ut||ye.receiveShadow!==L.receiveShadow)&&(ye.receiveShadow=L.receiveShadow,it.setValue(F,"receiveShadow",L.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(jt.envMap.value=ve,jt.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),Ut&&(it.setValue(F,"toneMappingExposure",y.toneMappingExposure),ye.needsLights&&Pi(jt,Li),ee&&k.fog===!0&&ie.refreshFogUniforms(jt,ee),ie.refreshMaterialUniforms(jt,k,H,K,u.state.transmissionRenderTarget[b.id]),Ls.upload(F,Ji(ye),jt,T)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ls.upload(F,Ji(ye),jt,T),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&it.setValue(F,"center",L.center),it.setValue(F,"modelViewMatrix",L.modelViewMatrix),it.setValue(F,"normalMatrix",L.normalMatrix),it.setValue(F,"modelMatrix",L.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Bt=k.uniformsGroups;for(let vn=0,_n=Bt.length;vn<_n;vn++){const Fa=Bt[vn];N.update(Fa,Gt),N.bind(Fa,Gt)}}return Gt}function Pi(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Ki(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,U,D){Ee.get(b.texture).__webglTexture=U,Ee.get(b.depthTexture).__webglTexture=D;const k=Ee.get(b);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=D===void 0,k.__autoAllocateDepthBuffer||ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const D=Ee.get(b);D.__webglFramebuffer=U,D.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,D=0){C=b,w=U,A=D;let k=!0,L=null,ee=!1,ae=!1;if(b){const ve=Ee.get(b);if(ve.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(F.FRAMEBUFFER,null),k=!1;else if(ve.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(ve.__hasExternalTextures)T.rebindTextures(b,Ee.get(b.texture).__webglTexture,Ee.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const xe=b.depthTexture;if(ve.__boundDepthTexture!==xe){if(xe!==null&&Ee.has(xe)&&(b.width!==xe.image.width||b.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Ce=b.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ae=!0);const Ne=Ee.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?L=Ne[U][D]:L=Ne[U],ee=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?L=Ee.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?L=Ne[D]:L=Ne,R.copy(b.viewport),B.copy(b.scissor),O=b.scissorTest}else R.copy(se).multiplyScalar(H).floor(),B.copy(Te).multiplyScalar(H).floor(),O=Re;if(Me.bindFramebuffer(F.FRAMEBUFFER,L)&&k&&Me.drawBuffers(b,L),Me.viewport(R),Me.scissor(B),Me.setScissorTest(O),ee){const ve=Ee.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,D)}else if(ae){const ve=Ee.get(b.texture),Ce=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.__webglTexture,D||0,Ce)}M=-1},this.readRenderTargetPixels=function(b,U,D,k,L,ee,ae){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ae!==void 0&&(ge=ge[ae]),ge){Me.bindFramebuffer(F.FRAMEBUFFER,ge);try{const ve=b.texture,Ce=ve.format,Ne=ve.type;if(!Oe.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-k&&D>=0&&D<=b.height-L&&F.readPixels(U,D,k,L,Ie.convert(Ce),Ie.convert(Ne),ee)}finally{const ve=C!==null?Ee.get(C).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(b,U,D,k,L,ee,ae){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ae!==void 0&&(ge=ge[ae]),ge){const ve=b.texture,Ce=ve.format,Ne=ve.type;if(!Oe.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-k&&D>=0&&D<=b.height-L){Me.bindFramebuffer(F.FRAMEBUFFER,ge);const xe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,xe),F.bufferData(F.PIXEL_PACK_BUFFER,ee.byteLength,F.STREAM_READ),F.readPixels(U,D,k,L,Ie.convert(Ce),Ie.convert(Ne),0);const Xe=C!==null?Ee.get(C).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Xe);const Qe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Hc(F,Qe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,xe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ee),F.deleteBuffer(xe),F.deleteSync(Qe),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,D=0){b.isTexture!==!0&&(Bi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const k=Math.pow(2,-D),L=Math.floor(b.image.width*k),ee=Math.floor(b.image.height*k),ae=U!==null?U.x:0,ge=U!==null?U.y:0;T.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,D,0,0,ae,ge,L,ee),Me.unbindTexture()},this.copyTextureToTexture=function(b,U,D=null,k=null,L=0){b.isTexture!==!0&&(Bi("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1],U=arguments[2],L=arguments[3]||0,D=null);let ee,ae,ge,ve,Ce,Ne,xe,Xe,Qe;const nt=b.isCompressedTexture?b.mipmaps[L]:b.image;D!==null?(ee=D.max.x-D.min.x,ae=D.max.y-D.min.y,ge=D.isBox3?D.max.z-D.min.z:1,ve=D.min.x,Ce=D.min.y,Ne=D.isBox3?D.min.z:0):(ee=nt.width,ae=nt.height,ge=nt.depth||1,ve=0,Ce=0,Ne=0),k!==null?(xe=k.x,Xe=k.y,Qe=k.z):(xe=0,Xe=0,Qe=0);const Rt=Ie.convert(U.format),$e=Ie.convert(U.type);let ye;U.isData3DTexture?(T.setTexture3D(U,0),ye=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),ye=F.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),ye=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const nn=F.getParameter(F.UNPACK_ROW_LENGTH),Ye=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Gt=F.getParameter(F.UNPACK_SKIP_PIXELS),Zn=F.getParameter(F.UNPACK_SKIP_ROWS),Ut=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,nt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ce),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ne);const Li=b.isDataArrayTexture||b.isData3DTexture,it=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const jt=Ee.get(b),Ii=Ee.get(U),Bt=Ee.get(jt.__renderTarget),vn=Ee.get(Ii.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let _n=0;_n<ge;_n++)Li&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(b).__webglTexture,L,Ne+_n),b.isDepthTexture?(it&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,L,Qe+_n),F.blitFramebuffer(ve,Ce,ee,ae,xe,Xe,ee,ae,F.DEPTH_BUFFER_BIT,F.NEAREST)):it?F.copyTexSubImage3D(ye,L,xe,Xe,Qe+_n,ve,Ce,ee,ae):F.copyTexSubImage2D(ye,L,xe,Xe,Qe+_n,ve,Ce,ee,ae);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else it?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(ye,L,xe,Xe,Qe,ee,ae,ge,Rt,$e,nt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(ye,L,xe,Xe,Qe,ee,ae,ge,Rt,nt.data):F.texSubImage3D(ye,L,xe,Xe,Qe,ee,ae,ge,Rt,$e,nt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,L,xe,Xe,ee,ae,Rt,$e,nt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,L,xe,Xe,nt.width,nt.height,Rt,nt.data):F.texSubImage2D(F.TEXTURE_2D,L,xe,Xe,ee,ae,Rt,$e,nt);F.pixelStorei(F.UNPACK_ROW_LENGTH,nn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ye),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Gt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ut),L===0&&U.generateMipmaps&&F.generateMipmap(ye),Me.unbindTexture()},this.copyTextureToTexture3D=function(b,U,D=null,k=null,L=0){return b.isTexture!==!0&&(Bi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),D=arguments[0]||null,k=arguments[1]||null,b=arguments[2],U=arguments[3],L=arguments[4]||0),Bi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,D,k,L)},this.initRenderTarget=function(b){Ee.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,Me.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}}class tm extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class nm extends bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ko=new et,ua=new ba,ys=new Os,Es=new P;class im extends gt{constructor(e=new Ct,t=new nm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(i),ys.radius+=r,e.ray.intersectsSphere(ys)===!1)return;ko.copy(i).invert(),ua.copy(e.ray).applyMatrix4(ko);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,v=p;g<v;g++){const m=c.getX(g);Es.fromBufferAttribute(d,m),Oo(Es,m,l,i,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,v=p;g<v;g++)Es.fromBufferAttribute(d,g),Oo(Es,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Oo(s,e,t,n,i,r,a){const o=ua.distanceSqToPoint(s);if(o<t){const l=new P;ua.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class sm extends At{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,p=(a-h)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new de:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new P,i=[],r=[],a=[],o=new P,l=new et;for(let p=0;p<=e;p++){const g=p/e;i[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(vt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(vt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ca extends tn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rm extends Ca{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ra(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,i(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Ms=new P,_r=new Ra,xr=new Ra,yr=new Ra;class am extends tn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ms.subVectors(i[0],i[1]).add(i[0]),c=Ms);const d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ms.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ms),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),_r.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,m),xr.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,m),yr.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(_r.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),xr.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),yr.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(_r.calc(l),xr.calc(l),yr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bo(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function om(s,e){const t=1-s;return t*t*e}function lm(s,e){return 2*(1-s)*s*e}function cm(s,e){return s*s*e}function Gi(s,e,t,n){return om(s,e)+lm(s,t)+cm(s,n)}function hm(s,e){const t=1-s;return t*t*t*e}function dm(s,e){const t=1-s;return 3*t*t*s*e}function um(s,e){return 3*(1-s)*s*s*e}function fm(s,e){return s*s*s*e}function Hi(s,e,t,n,i){return hm(s,e)+dm(s,t)+um(s,n)+fm(s,i)}class Rl extends tn{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hi(e,i.x,r.x,a.x,o.x),Hi(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pm extends tn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hi(e,i.x,r.x,a.x,o.x),Hi(e,i.y,r.y,a.y,o.y),Hi(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pl extends tn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mm extends tn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ll extends tn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Gi(e,i.x,r.x,a.x),Gi(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gm extends tn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Gi(e,i.x,r.x,a.x),Gi(e,i.y,r.y,a.y),Gi(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Il extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Bo(o,l.x,c.x,h.x,d.x),Bo(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new de().fromArray(i))}return this}}var zo=Object.freeze({__proto__:null,ArcCurve:rm,CatmullRomCurve3:am,CubicBezierCurve:Rl,CubicBezierCurve3:pm,EllipseCurve:Ca,LineCurve:Pl,LineCurve3:mm,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:gm,SplineCurve:Il});class vm extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new zo[i.type]().fromJSON(i))}return this}}class _m extends vm{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Pl(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Ll(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new Rl(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Il(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new Ca(e,t,n,i,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Pa extends Ct{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=vt(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,d=new P,f=new de,p=new P,g=new P,v=new P;let m=0,u=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,u=e[E+1].y-e[E].y,p.x=u*1,p.y=-m,p.z=u*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[E+1].x-e[E].x,u=e[E+1].y-e[E].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let E=0;E<=t;E++){const S=n+E*h*i,y=Math.sin(S),I=Math.cos(S);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*y,d.y=e[w].y,d.z=e[w].x*I,a.push(d.x,d.y,d.z),f.x=E/t,f.y=w/(e.length-1),o.push(f.x,f.y);const A=l[3*w+0]*y,C=l[3*w+1],M=l[3*w+0]*I;c.push(A,C,M)}}for(let E=0;E<t;E++)for(let S=0;S<e.length-1;S++){const y=S+E*e.length,I=y,w=y+e.length,A=y+e.length+1,C=y+1;r.push(I,w,C),r.push(A,C,w)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.points,e.segments,e.phiStart,e.phiLength)}}class Ns extends Pa{constructor(e=1,t=1,n=4,i=8){const r=new _m;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Ns(e.radius,e.length,e.capSegments,e.radialSegments)}}class Us extends Ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new P,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Rn extends Ct{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],p=[];let g=0;const v=[],m=n/2;let u=0;E(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function E(){const y=new P,I=new P;let w=0;const A=(t-e)/n;for(let C=0;C<=r;C++){const M=[],_=C/r,R=_*(t-e)+e;for(let B=0;B<=i;B++){const O=B/i,G=O*l+o,W=Math.sin(G),q=Math.cos(G);I.x=R*W,I.y=-_*n+m,I.z=R*q,d.push(I.x,I.y,I.z),y.set(W,A,q).normalize(),f.push(y.x,y.y,y.z),p.push(O,1-_),M.push(g++)}v.push(M)}for(let C=0;C<i;C++)for(let M=0;M<r;M++){const _=v[M][C],R=v[M+1][C],B=v[M+1][C+1],O=v[M][C+1];(e>0||M!==0)&&(h.push(_,R,O),w+=3),(t>0||M!==r-1)&&(h.push(R,B,O),w+=3)}c.addGroup(u,w,0),u+=w}function S(y){const I=g,w=new de,A=new P;let C=0;const M=y===!0?e:t,_=y===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,m*_,0),f.push(0,_,0),p.push(.5,.5),g++;const R=g;for(let B=0;B<=i;B++){const G=B/i*l+o,W=Math.cos(G),q=Math.sin(G);A.x=M*q,A.y=m*_,A.z=M*W,d.push(A.x,A.y,A.z),f.push(0,_,0),w.x=W*.5+.5,w.y=q*.5*_+.5,p.push(w.x,w.y),g++}for(let B=0;B<i;B++){const O=I+B,G=R+B;y===!0?h.push(G,G+1,O):h.push(G+1,G,O),C+=3}c.addGroup(u,C,y===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class La extends Rn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new La(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zs extends Ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const S=new P,y=new P,I=new P;for(let w=0;w<t.length;w+=3)p(t[w+0],S),p(t[w+1],y),p(t[w+2],I),l(S,y,I,E)}function l(E,S,y,I){const w=I+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const M=E.clone().lerp(y,C/w),_=S.clone().lerp(y,C/w),R=w-C;for(let B=0;B<=R;B++)B===0&&C===w?A[C][B]=M:A[C][B]=M.clone().lerp(_,B/R)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){const _=Math.floor(M/2);M%2===0?(f(A[C][_+1]),f(A[C+1][_]),f(A[C][_])):(f(A[C][_+1]),f(A[C+1][_+1]),f(A[C+1][_]))}}function c(E){const S=new P;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(E),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){const E=new P;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];const y=m(E)/2/Math.PI+.5,I=u(E)/Math.PI+.5;a.push(y,1-I)}g(),d()}function d(){for(let E=0;E<a.length;E+=6){const S=a[E+0],y=a[E+2],I=a[E+4],w=Math.max(S,y,I),A=Math.min(S,y,I);w>.9&&A<.1&&(S<.2&&(a[E+0]+=1),y<.2&&(a[E+2]+=1),I<.2&&(a[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function p(E,S){const y=E*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){const E=new P,S=new P,y=new P,I=new P,w=new de,A=new de,C=new de;for(let M=0,_=0;M<r.length;M+=9,_+=6){E.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),w.set(a[_+0],a[_+1]),A.set(a[_+2],a[_+3]),C.set(a[_+4],a[_+5]),I.copy(E).add(S).add(y).divideScalar(3);const R=m(I);v(w,_+0,E,R),v(A,_+2,S,R),v(C,_+4,y,R)}}function v(E,S,y,I){I<0&&E.x===1&&(a[S]=E.x-1),y.x===0&&y.z===0&&(a[S]=I/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function u(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.vertices,e.indices,e.radius,e.details)}}class Ia extends zs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ia(e.radius,e.detail)}}class Da extends zs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Da(e.radius,e.detail)}}class Jt extends Ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new P,f=new P,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){const E=[],S=u/n;let y=0;u===0&&a===0?y=.5/t:u===n&&l===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){const w=I/t;d.x=-e*Math.cos(i+w*r)*Math.sin(a+S*o),d.y=e*Math.cos(a+S*o),d.z=e*Math.sin(i+w*r)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(w+y,1-S),E.push(c++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<t;E++){const S=h[u][E+1],y=h[u][E],I=h[u+1][E],w=h[u+1][E+1];(u!==0||a>0)&&p.push(S,y,w),(u!==n-1||l<Math.PI)&&p.push(y,I,w)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class An extends Ct{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new P,d=new P,f=new P;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,u=(i+1)*(p-1)+g,E=(i+1)*p+g;a.push(v,m,E),a.push(m,u,E)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class at extends bi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Na extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class xm extends Na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Er=new et,Go=new P,Ho=new P;class Dl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Go.setFromMatrixPosition(e.matrixWorld),t.position.copy(Go),Ho.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ho),t.updateMatrixWorld(),Er.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Er),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Er)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Vo=new et,Oi=new P,Mr=new P;class ym extends Dl{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Oi),Mr.copy(n.position),Mr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Mr),n.updateMatrixWorld(),i.makeTranslation(-Oi.x,-Oi.y,-Oi.z),Vo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo)}}class Ss extends Na{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Em extends Dl{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mm extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Em}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Wo=new et;class Sm{constructor(e,t,n=0,i=1/0){this.ray=new ba(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wo),this}intersectObject(e,t=!0,n=[]){return fa(e,this,n,t),n.sort(Xo),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)fa(e[i],this,n,t);return n.sort(Xo),n}}function Xo(s,e){return s.distance-e.distance}function fa(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)fa(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=va);const Tn={accentCyan:"#0086BB",accentSky:"#34BFFF",accentBlue:"#176CFE",accentGreen:"#22904B",accentOrange:"#FF8400",accentGold:"#FEC600",accentCoral:"#FF5350"},bm=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPulse;
  uniform float uReducedMotion;
  uniform vec2 uPointer;

  attribute float aScale;
  attribute float aSeed;
  attribute float aShape;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSeed;
  varying float vShape;
  varying float vRotation;

  void main() {
    float motionScale = mix(1.0, 0.12, uReducedMotion);
    float t = uTime * motionScale;

    vec3 pos = position;

    // Gentle orbital and vertical harmonic drift
    float speed = 0.28 + fract(aSeed * 7.13) * 0.42;
    pos.x += sin(t * speed + aSeed * 6.2831) * 0.35;
    pos.y += cos(t * speed * 0.85 + aSeed * 11.41) * 0.42;
    pos.z += sin(t * speed * 0.65 + aSeed * 4.73) * 0.30;

    // Subtle pointer parallax repulsion/attraction
    vec2 pointerDelta = pos.xy - uPointer * 3.5;
    float pointerDist = length(pointerDelta) + 0.001;
    float pointerInfluence = exp(-pointerDist * 0.45) * 0.22 * (1.0 - uReducedMotion);
    pos.xy += (pointerDelta / pointerDist) * pointerInfluence;

    // Radial pulse expansion when hologram surges
    vec3 radialDir = normalize(pos + vec3(0.0001));
    pos += radialDir * (uPulse * 0.35 * (0.4 + fract(aSeed * 3.7)));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depth = max(-mvPosition.z, 0.8);

    // Twinkle and depth fade
    float twinkle = 0.62 + 0.38 * sin(t * (1.1 + aSeed * 1.4) + aSeed * 18.0);
    float depthFade = smoothstep(26.0, 4.5, depth);

    vColor = aColor;
    vSeed = aSeed;
    vShape = aShape;
    vRotation = t * (0.4 + fract(aSeed * 5.3) * 0.8) + aSeed * 6.2831;
    vAlpha = twinkle * depthFade * (0.72 + uPulse * 0.28);

    float pulseScale = 1.0 + uPulse * 0.32;
    gl_PointSize = clamp(aScale * pulseScale * uPixelRatio * (54.0 / depth), 2.0, 42.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Tm=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSeed;
  varying float vShape;
  varying float vRotation;

  float sdDiamond(vec2 p, float r) {
    vec2 q = abs(p);
    return (q.x + q.y) - r;
  }

  float sdHexagon(vec2 p, float r) {
    const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
    vec2 q = abs(p);
    q -= 2.0 * min(dot(k.xy, q), 0.0) * k.xy;
    q -= vec2(clamp(q.x, -k.z * r, k.z * r), r);
    return length(q) * sign(q.y);
  }

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float c = cos(vRotation);
    float s = sin(vRotation);
    vec2 rotated = mat2(c, -s, s, c) * uv;

    // Choose between soft circle (0), diamond (1), and hexagon (2)
    float dCircle = length(uv) - 0.28;
    float dDiamond = sdDiamond(rotated, 0.31);
    float dHex = sdHexagon(rotated, 0.26);

    float d = mix(dCircle, dDiamond, step(0.33, vShape));
    d = mix(d, dHex, step(0.67, vShape));

    float crispCore = 1.0 - smoothstep(-0.04, 0.06, d);
    float softGlow = exp(-length(uv) * 5.2) * 0.65;
    float alpha = clamp((crispCore * 0.85 + softGlow) * vAlpha, 0.0, 1.0);

    if (alpha < 0.01) {
      discard;
    }

    vec3 finalColor = mix(vColor, vec3(0.91, 0.93, 0.96), crispCore * 0.38);
    gl_FragColor = vec4(finalColor, alpha);
  }
`,wm=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Am=`
  uniform float uTime;
  uniform float uPulse;
  uniform float uReducedMotion;
  uniform vec3 uColorInner;
  uniform vec3 uColorOuter;

  varying vec2 vUv;

  void main() {
    float motionScale = mix(1.0, 0.15, uReducedMotion);
    float t = uTime * motionScale;

    vec2 centered = (vUv - 0.5) * 2.0;
    float r = length(centered);
    if (r > 1.0) {
      discard;
    }

    float angle = atan(centered.y, centered.x);

    // Concentric emitter rings
    float rings = smoothstep(0.75, 0.98, sin(r * 26.0 - t * 2.4) * 0.5 + 0.5);
    float outerRim = smoothstep(0.84, 0.93, r) * (1.0 - smoothstep(0.95, 1.0, r));
    float innerHub = exp(-r * 5.0);

    // Rotating radar sweep
    float sweepAngle = mod(angle - t * 1.4, 6.2831853);
    float sweep = exp(-sweepAngle * 2.4) * 0.45 * (1.0 - r);

    vec3 color = mix(uColorInner, uColorOuter, r);
    color += vec3(0.45, 0.85, 1.0) * (outerRim * 0.6 + innerHub * 0.5 + sweep);

    float radialMask = 1.0 - smoothstep(0.88, 1.0, r);
    float alpha = (rings * 0.28 + outerRim * 0.72 + innerHub * 0.65 + sweep) * radialMask * (0.65 + uPulse * 0.45);

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.9));
  }
`,qo={vertexShader:bm,fragmentShader:Tm},$o={vertexShader:wm,fragmentShader:Am},Yo={hero:{rigOffset:new P(1.15,-.32,0),rigRotation:new wt(.08,-.34,0),rigScale:1,cameraOffset:new P(0,.85,6.25),lookAtOffset:new P(.45,.12,0),ringSpread:1,accentBias:0},about:{rigOffset:new P(-1.05,-.15,.15),rigRotation:new wt(.12,.42,-.02),rigScale:1.04,cameraOffset:new P(-.3,.95,5.95),lookAtOffset:new P(-.35,.18,0),ringSpread:1.12,accentBias:.35},projects:{rigOffset:new P(.9,-.05,-.15),rigRotation:new wt(.04,-.52,.02),rigScale:.95,cameraOffset:new P(.35,1.05,6.4),lookAtOffset:new P(.25,.15,0),ringSpread:1.2,accentBias:.65},contact:{rigOffset:new P(0,-.2,.15),rigRotation:new wt(.08,.14,0),rigScale:1.02,cameraOffset:new P(0,.88,6),lookAtOffset:new P(0,.18,0),ringSpread:.96,accentBias:.9}};function wn(s,e,t){return Math.min(t,Math.max(e,s))}function dt(s,e,t){return s+(e-s)*t}class Cm{hostElement;canvas;ownsCanvas;options;renderer=null;scene=null;camera=null;rigGroup=null;torsoGroup=null;headGroup=null;leftPupil=null;rightPupil=null;leftArmGroup=null;rightArmGroup=null;steamPuffs=[];orbitalRings=[];satellites=[];hitProxy=null;pointerLight=null;leftScreenCtx=null;leftScreenTex=null;rightScreenCtx=null;rightScreenTex=null;lastScreenDraw=0;discMaterial=null;particleMaterial=null;disposables=[];webglSupported=!1;disposed=!1;paused=!1;reducedMotion=!1;activeSection;scrollProgress=0;smoothedScroll=0;targetPointer=new de(0,0);currentPointer=new de(0,0);raycaster=new Sm;pointerNdc=new de(99,99);hovered=!1;hoverBlend=0;pulseIntensity=0;sectionAccentBlend=0;currentRigPos=new P;currentRigRot=new wt;currentRigScale=1;currentCamPos=new P(0,.85,6.25);currentLookAt=new P(.45,.12,0);rafId=null;lastFrameTime=0;elapsedTime=0;fpsFrames=0;fpsLastSample=0;currentFps=0;resizeObserver=null;motionMediaQuery=null;handleResizeBound=()=>this.resize();handlePointerMoveBound=e=>this.onPointerMove(e);handlePointerLeaveBound=()=>this.onPointerLeave();handleClickBound=e=>this.onCanvasClick(e);handleMotionChangeBound=e=>{this.reducedMotion=e.matches};handleContextLostBound=e=>{e.preventDefault(),this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)};handleContextRestoredBound=()=>{!this.paused&&!this.disposed&&this.webglSupported&&(this.lastFrameTime=performance.now(),this.startLoop())};constructor(e,t={}){this.options={maxPixelRatio:Math.min(t.maxPixelRatio??2,2),particleCount:t.particleCount??680,initialSection:t.initialSection??"hero",interactiveClick:t.interactiveClick??!0,onFallback:t.onFallback,onInteract:t.onInteract},this.activeSection=this.options.initialSection,e instanceof HTMLCanvasElement?(this.canvas=e,this.hostElement=e.parentElement??e,this.ownsCanvas=!1):(this.hostElement=e,this.canvas=document.createElement("canvas"),this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.setAttribute("aria-hidden","true"),this.hostElement.appendChild(this.canvas),this.ownsCanvas=!0),this.detectReducedMotion(),this.initRendererAndScene()}detectReducedMotion(){if(typeof window>"u"||typeof window.matchMedia!="function"){this.reducedMotion=!1;return}this.motionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)"),this.reducedMotion=this.motionMediaQuery.matches,typeof this.motionMediaQuery.addEventListener=="function"&&this.motionMediaQuery.addEventListener("change",this.handleMotionChangeBound)}initRendererAndScene(){try{const i=new em({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!i.getContext()){i.dispose(),this.activateFallback("WebGL context returned null.");return}const a=Math.min(window.devicePixelRatio||1,this.options.maxPixelRatio);i.setPixelRatio(a),i.setClearColor(0,0),i.outputColorSpace=It,i.toneMapping=Qo,i.toneMappingExposure=1.15,this.renderer=i,this.webglSupported=!0}catch(i){const r=i instanceof Error?i.message:"WebGL initialization failed.";this.activateFallback(r);return}this.scene=new tm;const{width:e,height:t}=this.measureHost();this.camera=new Ot(40,e/Math.max(t,1),.1,100);const n=Yo[this.activeSection];this.currentRigPos.copy(n.rigOffset),this.currentRigRot.copy(n.rigRotation),this.currentRigScale=n.rigScale,this.currentCamPos.copy(n.cameraOffset),this.currentLookAt.copy(n.lookAtOffset),this.sectionAccentBlend=n.accentBias,this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt),this.setupLighting(),this.buildStudioAndPersonRig(),this.buildAmbientParticles(),this.resize(e,t),this.bindEvents(),this.lastFrameTime=performance.now(),this.fpsLastSample=this.lastFrameTime,this.startLoop()}activateFallback(e){this.webglSupported=!1,this.hostElement.setAttribute("data-webgl-fallback","true"),this.ownsCanvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas),this.options.onFallback?.(e)}measureHost(){const e=this.ownsCanvas?this.hostElement:this.canvas,t=e.getBoundingClientRect(),n=this.hostElement.getBoundingClientRect(),i=Math.max(1,Math.round(t.width||n.width||e.clientWidth||window.innerWidth)),r=Math.max(1,Math.round(t.height||n.height||e.clientHeight||window.innerHeight));return{width:i,height:r}}setupLighting(){if(!this.scene)return;const e=new xm(16117734,2506370,1.35);this.scene.add(e);const t=new Mm(16773596,2.1);t.position.set(4,6,5),this.scene.add(t);const n=new Ss(16745472,3.2,14,1.6);n.position.set(-3.2,2,3.2),this.scene.add(n);const i=new Ss(3457023,3.4,14,1.6);i.position.set(3.4,1.2,-2.5),this.scene.add(i);const r=new Ss(2265163,1.6,10,1.8);r.position.set(-1.5,-1.5,2),this.scene.add(r);const a=new Ss(16696832,2.2,8.5,1.7);a.position.set(.8,1.6,3),this.pointerLight=a,this.scene.add(a)}createMonitorTexture(e){const t=document.createElement("canvas");t.width=512,t.height=320;const n=t.getContext("2d"),i=new sm(t);return i.colorSpace=It,this.disposables.push(i),this.drawMonitorScreen(n,i,e,0),{ctx:n,texture:i}}drawMonitorScreen(e,t,n,i){if(e.fillStyle="#16295e",e.fillRect(0,0,512,320),["#ff5350","#fec600","#22904b"].forEach((l,c)=>{e.fillStyle=l,e.beginPath(),e.arc(28+c*22,26,7,0,Math.PI*2),e.fill()}),n==="metrics"){e.fillStyle="#e9edf6",e.font="bold 20px monospace",e.fillText("ELASTICSEARCH // SHARD PRUNING",28,66),e.fillStyle="#22904b",e.font="bold 34px sans-serif",e.fillText("-60% COST   83 ms",28,112);const l=["#34bfff","#176cfe","#22904b","#fec600","#ff8400","#ff5350"];for(let c=0;c<12;c++){const d=26+(Math.sin(i*2.2+c*.65)*.28+.65)*95;e.fillStyle=l[c%l.length],e.fillRect(32+c*38,275-d,24,d)}}else e.fillStyle="#34bfff",e.font="bold 20px monospace",e.fillText("AI-SRE // AUTO-RCA AGENT",28,66),[{color:"#fec600",text:"> Sev-3 RCA: shard pruning 368 -> 4"},{color:"#22904b",text:"> DynamoDB Stream: -40% S3 requests"},{color:"#ff8400",text:"> gp3 migration: 12 nodes · -89% cost"},{color:"#34bfff",text:"> Locust: 1.8M req/mo · 0 diff"},{color:"#ff5350",text:"> TLS + CI/CD: 0 downtime deploy"}].forEach((c,h)=>{const d=114+h*38;e.fillStyle=c.color,e.font="18px monospace",e.fillText(c.text,28,d)}),Math.floor(i*2)%2===0&&(e.fillStyle="#fec600",e.fillRect(28,286,16,10));t.needsUpdate=!0}buildStudioAndPersonRig(){if(!this.scene)return;const e=new Lt;e.position.copy(this.currentRigPos),e.rotation.copy(this.currentRigRot),e.scale.setScalar(this.currentRigScale),this.rigGroup=e,this.scene.add(e);const t=new Lt;e.add(t);const n=new bt(3.2,.14,1.85),i=new at({color:15853013,roughness:.48,metalness:.08}),r=new bt(3,.16,1.65),a=new at({color:2506370,roughness:.52,metalness:.18});this.disposables.push(n,i,r,a);const o=new Ae(n,i);o.position.set(0,-.35,.1),t.add(o);const l=new Ae(r,a);l.position.set(0,-.49,.1),t.add(l);const c=new bt(1.55,.02,.72),h=new at({color:3559036,roughness:.75});this.disposables.push(c,h);const d=new Ae(c,h);d.position.set(0,-.27,.34),t.add(d);const f=new bt(.84,.04,.3),p=new at({color:2959908,roughness:.4});this.disposables.push(f,p);const g=new Ae(f,p);g.position.set(0,-.24,.36),t.add(g);const v=[16745472,16696832,3457023,2265163,16733008],m=new bt(.11,.025,.09);this.disposables.push(m);for(let D=0;D<5;D++){const k=new at({color:v[D],emissive:v[D],emissiveIntensity:.35});this.disposables.push(k);const L=new Ae(m,k);L.position.set(-.28+D*.14,-.21,.36),t.add(L)}const u=new bt(1.22,.78,.06),E=new at({color:2959908,roughness:.35,metalness:.3}),S=new Rn(.05,.07,.34,16),y=new at({color:14668479,roughness:.4,metalness:.25}),I=new Yi(1.12,.68);this.disposables.push(u,E,S,y,I);const w=this.createMonitorTexture("metrics");this.leftScreenCtx=w.ctx,this.leftScreenTex=w.texture;const A=new dn({map:w.texture}),C=this.createMonitorTexture("terminal");this.rightScreenCtx=C.ctx,this.rightScreenTex=C.texture;const M=new dn({map:C.texture});this.disposables.push(A,M);const _=new Lt;_.position.set(-.68,.26,-.34),_.rotation.y=.32;const R=new Ae(u,E),B=new Ae(I,A);B.position.z=.032;const O=new Ae(S,y);O.position.set(0,-.46,-.02),_.add(R,B,O),t.add(_);const G=new Lt;G.position.set(.68,.26,-.34),G.rotation.y=-.32;const W=new Ae(u,E),q=new Ae(I,M);q.position.z=.032;const K=new Ae(S,y);K.position.set(0,-.46,-.02),G.add(W,q,K),t.add(G);const H=new Rn(.095,.085,.17,20),V=new at({color:16745472,roughness:.3}),Q=new Us(.082,16),se=new at({color:2959908,roughness:.2});this.disposables.push(H,V,Q,se);const Te=new Ae(H,V);Te.position.set(1.12,-.19,.45);const Re=new Ae(Q,se);Re.rotation.x=-Math.PI/2,Re.position.set(1.12,-.102,.45),t.add(Te,Re);const $=new Jt(.032,10,10),ne=new dn({color:16117734,transparent:!0,opacity:.65});this.disposables.push($,ne);for(let D=0;D<3;D++){const k=new Ae($,ne);k.position.set(1.12,-.02+D*.08,.45),t.add(k),this.steamPuffs.push(k)}const me=new Rn(.13,.095,.18,18),le=new at({color:16733008,roughness:.45}),be=new La(.065,.22,8),Pe=new at({color:2265163,roughness:.4});this.disposables.push(me,le,be,Pe);const De=new Lt;De.position.set(-1.18,-.19,.42),De.add(new Ae(me,le));for(let D=0;D<6;D++){const k=new Ae(be,Pe),L=D/6*Math.PI*2;k.position.set(Math.cos(L)*.055,.14,Math.sin(L)*.055),k.rotation.z=-Math.cos(L)*.45,k.rotation.x=Math.sin(L)*.45,De.add(k)}t.add(De);const je=new Lt;je.position.set(0,-.02,.88),t.add(je);const Ge=new bt(.76,.92,.1),rt=new at({color:2834793,roughness:.55});this.disposables.push(Ge,rt);const F=new Ae(Ge,rt);F.position.set(0,.22,.34),F.rotation.x=-.1,je.add(F);const lt=new Lt;this.torsoGroup=lt,je.add(lt);const ze=new Ns(.32,.36,12,24),Oe=new at({color:1535230,roughness:.55}),Me=new An(.23,.065,12,24),Je=new at({color:16745472,roughness:.45}),Ee=new bt(.42,.16,.38),T=new at({color:16696832,roughness:.45});this.disposables.push(ze,Oe,Me,Je,Ee,T);const x=new Ae(ze,Oe);x.position.set(0,.14,0),x.scale.set(1.12,1,.78),lt.add(x);const z=new Ae(Ee,T);z.position.set(0,.06,-.04),lt.add(z);const j=new Ae(Me,Je);j.rotation.x=Math.PI/2-.15,j.position.set(0,.42,.02),lt.add(j);const Z=new Rn(.11,.12,.16,16),Y=new at({color:15976106,roughness:.48});this.disposables.push(Z,Y);const _e=new Ae(Z,Y);_e.position.set(0,.5,0),lt.add(_e);const ie=new Lt;ie.position.set(0,.76,0),this.headGroup=ie,lt.add(ie);const ue=new Jt(.3,28,24);this.disposables.push(ue);const He=new Ae(ue,Y);He.scale.set(.96,1.04,.96),ie.add(He);const te=new at({color:2959908,roughness:.6}),fe=new Jt(.315,24,18,0,Math.PI*2,0,Math.PI*.56),Se=new Jt(.135,18,16),we=new An(.11,.024,10,20),pe=new at({color:16733008,emissive:16733008,emissiveIntensity:.25});this.disposables.push(te,fe,Se,we,pe);const Be=new Ae(fe,te);Be.rotation.x=.22,Be.position.set(0,.03,.02),ie.add(Be);const Ie=new Ae(Se,te);Ie.position.set(0,.34,.14),ie.add(Ie);const qe=new Ae(we,pe);qe.position.set(0,.28,.11),qe.rotation.x=Math.PI/2-.35,ie.add(qe);const N=new Jt(.056,16,14),re=new dn({color:16777215}),X=new Jt(.03,14,12),J=new dn({color:1316372}),he=new An(.072,.011,10,24),ce=new at({color:16696832,metalness:.45,roughness:.25});this.disposables.push(N,re,X,J,he,ce);const Le=D=>{const k=new Lt;k.position.set(D,.02,-.265);const L=new Ae(N,re);L.scale.set(1,1.05,.65);const ee=new Ae(X,J);ee.position.set(0,0,-.026);const ae=new Ae(he,ce);return ae.position.set(0,0,-.035),k.add(L,ee,ae),ie.add(k),ee};this.leftPupil=Le(-.105),this.rightPupil=Le(.105);const tt=new bt(.08,.014,.014);this.disposables.push(tt);const ht=new Ae(tt,ce);ht.position.set(0,.025,-.3),ie.add(ht);const We=new An(.325,.028,12,32,Math.PI),Et=new at({color:2959908,roughness:.35,metalness:.3}),Nt=new Rn(.095,.095,.06,20),wi=new at({color:3457023,emissive:3457023,emissiveIntensity:.6,roughness:.25});this.disposables.push(We,Et,Nt,wi);const Ai=new Ae(We,Et);Ai.position.set(0,.04,0),ie.add(Ai),[-1,1].forEach(D=>{const k=new Ae(Nt,Et);k.rotation.z=Math.PI/2,k.position.set(D*.315,.02,0);const L=new Ae(Nt,wi);L.rotation.z=Math.PI/2,L.scale.set(.75,1.15,.75),L.position.set(D*.32,.02,0),ie.add(k,L)});const Yt=new Ns(.085,.3,8,16),jn=new Jt(.075,14,12);this.disposables.push(Yt,jn);const Ci=D=>{const k=new Lt;k.position.set(D*.35,.24,-.05);const L=new Ae(Yt,Oe);L.rotation.x=Math.PI/2-.35,L.rotation.z=D*.22,L.position.set(-D*.06,-.08,-.18);const ee=new Ae(jn,Y);return ee.position.set(-D*.12,-.17,-.38),k.add(L,ee),lt.add(k),k};this.leftArmGroup=Ci(-1),this.rightArmGroup=Ci(1);const ji=new Fe(Tn.accentBlue),Jn=new Fe(Tn.accentCyan),Ri=new Us(2.05,64);this.disposables.push(Ri),this.discMaterial=new en({vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader,uniforms:{uTime:{value:0},uPulse:{value:0},uReducedMotion:{value:this.reducedMotion?1:0},uColorInner:{value:ji},uColorOuter:{value:Jn}},transparent:!0,depthWrite:!1,blending:br,side:Zt}),this.disposables.push(this.discMaterial);const gn=new Ae(Ri,this.discMaterial);gn.rotation.x=-Math.PI/2,gn.position.y=-.62,e.add(gn);const Ji=[{radius:2.18,tube:.018,color:16745472,opacity:.68,tiltX:1.48,tiltY:.12,tiltZ:.08},{radius:2.42,tube:.014,color:3457023,opacity:.56,tiltX:-1.42,tiltY:-.18,tiltZ:.16},{radius:2.66,tube:.012,color:2265163,opacity:.44,tiltX:1.54,tiltY:.24,tiltZ:-.1}];for(const D of Ji){const k=new An(D.radius,D.tube,12,96),L=new dn({color:D.color,transparent:!0,opacity:D.opacity,depthWrite:!1});this.disposables.push(k,L);const ee=new Ae(k,L);ee.position.y=-.56,ee.rotation.set(D.tiltX,D.tiltY,D.tiltZ),this.orbitalRings.push(ee),e.add(ee)}const Kn=[new Da(.11,0),new bt(.14,.14,.14),new Ia(.1,0),new An(.09,.032,10,20)],Pi=[16745472,16696832,16733008,2265163,3457023,1535230].map(D=>new at({color:D,emissive:D,emissiveIntensity:.35,metalness:.25,roughness:.28}));this.disposables.push(...Kn,...Pi);const Ki=12;for(let D=0;D<Ki;D++){const k=new Ae(Kn[D%Kn.length],Pi[D%Pi.length]),L=2+D%4*.28,ee=(D%2===0?1:-1)*(.24+D%4*.07),ae=D/Ki*Math.PI*2,ge=(D%3-1)*.32,ve=D*.55,Ce=.22+D%3*.12;e.add(k),this.satellites.push({mesh:k,radius:L,speed:ee,phase:ae,inclination:ge,azimuthOffset:ve,verticalAmp:Ce,spinSpeed:new P(.7+D%3*.3,1+D%2*.4,.5)})}const b=new Jt(2.15,16,12),U=new dn({visible:!1});this.disposables.push(b,U),this.hitProxy=new Ae(b,U),this.hitProxy.position.set(0,.15,.2),e.add(this.hitProxy)}buildAmbientParticles(){if(!this.scene)return;const e=this.reducedMotion?Math.min(this.options.particleCount,280):this.options.particleCount,t=new Float32Array(e*3),n=new Float32Array(e),i=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e*3),o=[new Fe(Tn.accentOrange),new Fe(Tn.accentGold),new Fe(Tn.accentCoral),new Fe(Tn.accentGreen),new Fe(Tn.accentSky),new Fe(Tn.accentBlue)];for(let d=0;d<e;d++){const f=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1),g=3.6+Math.random()*11;t[d*3]=g*Math.sin(p)*Math.cos(f)*1.35,t[d*3+1]=(Math.random()-.45)*10,t[d*3+2]=g*Math.cos(p)-2.6,n[d]=.75+Math.random()*1.9,i[d]=Math.random(),r[d]=Math.random();const v=o[d%o.length];a[d*3]=v.r,a[d*3+1]=v.g,a[d*3+2]=v.b}const l=new Ct;l.setAttribute("position",new Tt(t,3)),l.setAttribute("aScale",new Tt(n,1)),l.setAttribute("aSeed",new Tt(i,1)),l.setAttribute("aShape",new Tt(r,1)),l.setAttribute("aColor",new Tt(a,3)),this.disposables.push(l);const c=this.renderer?.getPixelRatio()??1;this.particleMaterial=new en({vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,uniforms:{uTime:{value:0},uPixelRatio:{value:c},uPulse:{value:0},uReducedMotion:{value:this.reducedMotion?1:0},uPointer:{value:new de(0,0)}},transparent:!0,depthWrite:!1,blending:Xn}),this.disposables.push(this.particleMaterial);const h=new im(l,this.particleMaterial);h.frustumCulled=!1,this.scene.add(h)}bindEvents(){window.addEventListener("resize",this.handleResizeBound,{passive:!0}),window.addEventListener("pointermove",this.handlePointerMoveBound,{passive:!0}),window.addEventListener("pointerleave",this.handlePointerLeaveBound,{passive:!0}),this.canvas.addEventListener("webglcontextlost",this.handleContextLostBound),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestoredBound),this.options.interactiveClick&&this.canvas.addEventListener("click",this.handleClickBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.hostElement))}onPointerMove(e){const t=Math.max(window.innerWidth,1),n=Math.max(window.innerHeight,1),i=e.clientX/t*2-1,r=-(e.clientY/n)*2+1;this.targetPointer.set(wn(i,-1,1),wn(r,-1,1));const a=this.canvas.getBoundingClientRect();if(a.width>0&&a.height>0){const o=(e.clientX-a.left)/a.width*2-1,l=-((e.clientY-a.top)/a.height)*2+1;this.pointerNdc.set(o,l),this.updateHoverRaycast()}}onPointerLeave(){this.targetPointer.set(0,0),this.pointerNdc.set(99,99),this.setHovered(!1)}onCanvasClick(e){if(!this.webglSupported||this.disposed)return;const t=this.canvas.getBoundingClientRect();t.width>0&&t.height>0&&(this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.updateHoverRaycast()),this.triggerPulse(this.hovered?1.35:.95),this.options.onInteract?.("click")}updateHoverRaycast(){if(!this.camera||!this.hitProxy)return;if(Math.abs(this.pointerNdc.x)>1||Math.abs(this.pointerNdc.y)>1){this.setHovered(!1);return}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObject(this.hitProxy,!1).length>0;t&&!this.hovered&&this.options.onInteract?.("hover"),this.setHovered(t)}setPointer(e,t){this.targetPointer.set(wn(e,-1,1),wn(t,-1,1))}setScrollProgress(e){this.scrollProgress=wn(e,0,1)}setActiveSection(e){this.activeSection=e}setHovered(e){this.hovered=e,this.canvas.style.cursor=e?"pointer":""}triggerPulse(e=1){if(!this.webglSupported||this.disposed)return;const t=this.reducedMotion?.35:1;this.pulseIntensity=wn(Math.max(this.pulseIntensity,e*t),0,2)}setPaused(e){this.paused!==e&&(this.paused=e,e?this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null):this.webglSupported&&!this.disposed&&(this.lastFrameTime=performance.now(),this.fpsLastSample=this.lastFrameTime,this.fpsFrames=0,this.startLoop()))}resize(e,t){if(!this.renderer||!this.camera||this.disposed)return;const n=this.measureHost(),i=Math.max(1,e??n.width),r=Math.max(1,t??n.height),a=Math.min(window.devicePixelRatio||1,this.options.maxPixelRatio);this.renderer.setPixelRatio(a),this.renderer.setSize(i,r,!1),this.camera.aspect=i/r,this.camera.updateProjectionMatrix(),this.particleMaterial&&(this.particleMaterial.uniforms.uPixelRatio.value=a)}isWebGLAvailable(){return this.webglSupported}getStats(){const e=this.renderer?.info.render,t=this.renderer?.info.memory;return{fps:this.paused?0:this.currentFps,drawCalls:e?.calls??0,triangles:e?.triangles??0,geometries:t?.geometries??0,textures:t?.textures??0,webglAvailable:this.webglSupported,paused:this.paused,activeSection:this.activeSection}}startLoop(){if(this.rafId!==null||this.paused||this.disposed)return;const e=t=>{if(this.paused||this.disposed){this.rafId=null;return}this.update(t),this.render(),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}update(e){const t=(e-this.lastFrameTime)/1e3,n=wn(t,1e-4,.1);this.lastFrameTime=e,this.fpsFrames++;const i=e-this.fpsLastSample;i>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/i),this.fpsFrames=0,this.fpsLastSample=e);const r=this.reducedMotion?.16:1;this.elapsedTime+=n*r;const a=1-Math.exp(-n*8);this.currentPointer.lerp(this.targetPointer,a),this.smoothedScroll=dt(this.smoothedScroll,this.scrollProgress,a),this.hoverBlend=dt(this.hoverBlend,this.hovered?1:0,a),this.pulseIntensity=Math.max(0,this.pulseIntensity-n*1.45);const o=Yo[this.activeSection];this.sectionAccentBlend=dt(this.sectionAccentBlend,o.accentBias,1-Math.exp(-n*3.5)),!this.reducedMotion&&e-this.lastScreenDraw>160&&(this.lastScreenDraw=e,this.leftScreenCtx&&this.leftScreenTex&&this.drawMonitorScreen(this.leftScreenCtx,this.leftScreenTex,"metrics",this.elapsedTime),this.rightScreenCtx&&this.rightScreenTex&&this.drawMonitorScreen(this.rightScreenCtx,this.rightScreenTex,"terminal",this.elapsedTime));const l=this.smoothedScroll*Math.PI*.85,c=Math.sin(this.smoothedScroll*Math.PI)*.22,h=this.reducedMotion?.08:.42,d=o.rigOffset.x+this.currentPointer.x*h*.55,f=o.rigOffset.y+c+this.currentPointer.y*h*.32+Math.sin(this.elapsedTime*1.4)*(this.reducedMotion?.01:.045),p=o.rigOffset.z,g=1-Math.exp(-n*5);this.currentRigPos.x=dt(this.currentRigPos.x,d,g),this.currentRigPos.y=dt(this.currentRigPos.y,f,g),this.currentRigPos.z=dt(this.currentRigPos.z,p,g);const v=o.rigRotation.x-this.currentPointer.y*h*.28,m=o.rigRotation.y+l*.35+this.currentPointer.x*h*.55,u=o.rigRotation.z-this.currentPointer.x*h*.08;this.currentRigRot.x=dt(this.currentRigRot.x,v,g),this.currentRigRot.y=dt(this.currentRigRot.y,m,g),this.currentRigRot.z=dt(this.currentRigRot.z,u,g);const E=o.rigScale*(1+this.hoverBlend*.03+this.pulseIntensity*.04);if(this.currentRigScale=dt(this.currentRigScale,E,g),this.rigGroup&&(this.rigGroup.position.copy(this.currentRigPos),this.rigGroup.rotation.copy(this.currentRigRot),this.rigGroup.scale.setScalar(this.currentRigScale)),this.headGroup){const C=Math.PI+this.currentPointer.x*(this.reducedMotion?.12:.55),M=-this.currentPointer.y*(this.reducedMotion?.08:.32),_=-this.currentPointer.x*.1;this.headGroup.rotation.y=dt(this.headGroup.rotation.y,C,a),this.headGroup.rotation.x=dt(this.headGroup.rotation.x,M,a),this.headGroup.rotation.z=dt(this.headGroup.rotation.z,_,a)}if(this.leftPupil&&this.rightPupil){const C=-this.currentPointer.x*.014,M=this.currentPointer.y*.012;this.leftPupil.position.x=C,this.leftPupil.position.y=M,this.rightPupil.position.x=C,this.rightPupil.position.y=M}if(this.torsoGroup){const C=Math.sin(this.elapsedTime*2.1)*(this.reducedMotion?.005:.02);this.torsoGroup.position.y=C,this.torsoGroup.rotation.y=dt(this.torsoGroup.rotation.y,this.currentPointer.x*.14,a)}const S=6.5+this.hoverBlend*3+this.pulseIntensity*5;if(this.leftArmGroup&&this.rightArmGroup){const C=Math.sin(this.elapsedTime*S)*(this.reducedMotion?.01:.045),M=Math.cos(this.elapsedTime*S+1.1)*(this.reducedMotion?.01:.045);this.leftArmGroup.rotation.x=C,this.rightArmGroup.rotation.x=M}for(let C=0;C<this.steamPuffs.length;C++){const M=this.steamPuffs[C],_=(this.elapsedTime*.55+C*.33)%1;M.position.y=-.05+_*.28,M.position.x=1.12+Math.sin(_*Math.PI*2+C)*.02,M.scale.setScalar(.6+Math.sin(_*Math.PI)*.6)}this.pointerLight&&(this.pointerLight.position.x=dt(this.pointerLight.position.x,this.currentPointer.x*3.2,a),this.pointerLight.position.y=dt(this.pointerLight.position.y,1.4+this.currentPointer.y*1.8,a));const y=1+this.hoverBlend*.6+this.pulseIntensity*1.6;for(let C=0;C<this.orbitalRings.length;C++){const M=this.orbitalRings[C],_=C%2===0?1:-1,R=.2+C*.08;M.rotation.z+=n*R*_*y*r;const B=o.ringSpread+this.pulseIntensity*.05*(C+1)*.35;M.scale.setScalar(B)}const I=1+this.hoverBlend*.08+this.pulseIntensity*.22;for(let C=0;C<this.satellites.length;C++){const M=this.satellites[C],_=this.elapsedTime*M.speed+M.phase+this.smoothedScroll*1.1,R=M.radius*I,B=Math.cos(_)*R,O=Math.sin(_)*R,G=.25+Math.sin(_*1.5+M.azimuthOffset)*M.verticalAmp+Math.sin(_)*M.inclination;M.mesh.position.set(B,G,O),M.mesh.rotation.x+=n*M.spinSpeed.x*r,M.mesh.rotation.y+=n*M.spinSpeed.y*r,M.mesh.rotation.z+=n*M.spinSpeed.z*r}if(this.camera){const C=o.cameraOffset.x-this.currentPointer.x*(this.reducedMotion?.08:.45),M=o.cameraOffset.y-this.currentPointer.y*(this.reducedMotion?.06:.26)+this.smoothedScroll*.18,_=o.cameraOffset.z;this.currentCamPos.x=dt(this.currentCamPos.x,C,g),this.currentCamPos.y=dt(this.currentCamPos.y,M,g),this.currentCamPos.z=dt(this.currentCamPos.z,_,g),this.currentLookAt.lerp(o.lookAtOffset,g),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt)}const w=wn(this.pulseIntensity+this.hoverBlend*.28,0,2),A=this.reducedMotion?1:0;this.discMaterial&&(this.discMaterial.uniforms.uTime.value=this.elapsedTime,this.discMaterial.uniforms.uPulse.value=w,this.discMaterial.uniforms.uReducedMotion.value=A),this.particleMaterial&&(this.particleMaterial.uniforms.uTime.value=this.elapsedTime,this.particleMaterial.uniforms.uPulse.value=w,this.particleMaterial.uniforms.uReducedMotion.value=A,this.particleMaterial.uniforms.uPointer.value.copy(this.currentPointer))}render(){!this.renderer||!this.scene||!this.camera||this.renderer.render(this.scene,this.camera)}dispose(){if(!this.disposed){this.disposed=!0,this.paused=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResizeBound),window.removeEventListener("pointermove",this.handlePointerMoveBound),window.removeEventListener("pointerleave",this.handlePointerLeaveBound),this.canvas.removeEventListener("webglcontextlost",this.handleContextLostBound),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestoredBound),this.options.interactiveClick&&this.canvas.removeEventListener("click",this.handleClickBound),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.motionMediaQuery&&typeof this.motionMediaQuery.removeEventListener=="function"&&this.motionMediaQuery.removeEventListener("change",this.handleMotionChangeBound);for(const e of this.disposables)e.dispose();this.disposables.length=0,this.scene?.clear(),this.renderer&&(this.renderer.dispose(),this.renderer=null),this.ownsCanvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas),this.scene=null,this.camera=null,this.rigGroup=null,this.torsoGroup=null,this.headGroup=null,this.leftPupil=null,this.rightPupil=null,this.leftArmGroup=null,this.rightArmGroup=null,this.steamPuffs.length=0,this.orbitalRings.length=0,this.satellites.length=0,this.hitProxy=null,this.pointerLight=null}}}const Nl="dh-portfolio-locale",Rm={home:"hero",about:"about",projects:"projects",contact:"contact"},Pm={home:"home",about:"about",projects:"projects",contact:"contact"},Lm=[".hero__content",".hero__aside",".section-header",".about__bio-card",".about__emblem-card",".experience-panel",".skill-tabs",".projects__toolbar",".project-card",".contact__form-card",".contact__info-card"].join(", ");function Im(){try{const s=window.localStorage.getItem(Nl);if(s==="en"||s==="hi")return s}catch{}return"en"}function Dm(s){try{window.localStorage.setItem(Nl,s)}catch{}}function bs(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Nm(){const s=document.getElementById("app");if(!s)throw new Error('Portfolio mount element "#app" was not found.');let e=Im(),t=!1,n=!0;document.documentElement.lang=e,document.title=mt.title;const i=new Ul,r=document.createElement("div");r.className="app-shell",new Wl(r);const a=document.createElement("a");a.className="skip-link",a.href="#main-content";const o=V=>{a.textContent=V==="hi"?"मुख्य सामग्री पर जाएँ":"Skip to main content"};o(e),r.appendChild(a);const l=V=>{const Q=V.startsWith("#")?V.slice(1):V,se=document.getElementById(Q)??(Q==="lab"?document.getElementById("projects"):null);se&&(se.scrollIntoView({behavior:bs()?"auto":"smooth",block:"start"}),Q==="lab"&&S.triggerPulse(1.1),window.location.hash!==`#${Q}`&&window.history.replaceState(null,"",`#${Q}`))};let c=()=>{};const h=new $l(r,{locale:e,soundEnabled:!i.isMuted(),activeSection:"home",onLocaleChange:V=>c(V),onToggleSound:()=>{const V=i.toggle();return V&&i.playClick(),V},onHoverSound:()=>i.playHover(),onNavigate:(V,Q)=>{i.playClick(),l(Q)}}),d=document.createElement("main");d.id="main-content",d.className="app-main",d.tabIndex=-1,r.appendChild(d);const f=new Yl(d,{locale:e,onNavigate:V=>l(V),onHoverSound:()=>i.playHover(),onActionSound:()=>i.playClick()}),p=new Hl(d,{locale:e,onHoverSound:()=>i.playHover(),onSelectTabSound:()=>i.playClick()}),g=new Kl(r,{locale:e,onActionSound:()=>i.playClick()}),v=new Ql(d,{locale:e,onSelectProject:(V,Q)=>g.open(V,Q),onHoverSound:()=>i.playHover(),onActionSound:()=>i.playClick()}),m=new Vl(d,{locale:e,onHoverSound:()=>i.playHover(),onActionSound:()=>i.playClick(),onSuccessSound:()=>i.playSuccess()}),u=()=>{if(!n){f.setTelemetry(e==="hi"?"WebGL-फ़ॉलबैक · 2D मोड":"WebGL fallback · 2D mode");return}if(t){f.setTelemetry(e==="hi"?"WebGL रुका हुआ · Three.js · GLSL":"WebGL paused · Three.js · GLSL");return}f.setTelemetry(yt.telemetryReadout)},E=new Xl(r,{locale:e,webglPaused:t,onToggleWebGL:()=>n?(t=!t,S.setPaused(t),u(),t):!0,onNavigate:(V,Q)=>{i.playClick(),l(Q)},onBackToTop:()=>{window.scrollTo({top:0,behavior:bs()?"auto":"smooth"}),h.setActiveSection("home"),S.setActiveSection("hero")},onHoverSound:()=>i.playHover(),onActionSound:()=>i.playClick()}),S=new Cm(f.getCanvasHost(),{initialSection:"hero",maxPixelRatio:2,onInteract:V=>{V==="hover"&&i.playHover(),V==="click"&&i.playClick()},onFallback:()=>{n=!1,t=!0,E.setWebGLPaused(!0),u()}}),y=V=>{const Q=Math.max(window.innerWidth,1),se=Math.max(window.innerHeight,1),Te=V.clientX/Q*2-1,Re=-(V.clientY/se)*2+1;S.setPointer(Te,Re)},I=()=>{S.setPointer(0,0)};window.addEventListener("pointermove",y,{passive:!0}),window.addEventListener("pointerleave",I,{passive:!0});let w=!1;const A=()=>{w=!1;const V=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),Q=Math.min(1,Math.max(0,window.scrollY/V));S.setScrollProgress(Q)},C=()=>{w||(w=!0,requestAnimationFrame(A))};window.addEventListener("scroll",C,{passive:!0}),A();const M=()=>{!n||t||S.setPaused(document.hidden)};document.addEventListener("visibilitychange",M);const _=["home","about","projects","contact"].map(V=>document.getElementById(V)).filter(V=>V!==null);let R=null;if(typeof IntersectionObserver<"u"&&_.length>0){const V=new Map;R=new IntersectionObserver(Q=>{for(const Re of Q)V.set(Re.target.id,Re.isIntersecting?Re.intersectionRect.height:0);let se=null,Te=0;if(V.forEach((Re,$)=>{Re>Te&&(Te=Re,se=$)}),se){const Re=Rm[se],$=Pm[se];Re&&S.setActiveSection(Re),$&&h.setActiveSection($)}},{threshold:[.05,.2,.4,.65]});for(const Q of _)R.observe(Q)}let B=null;const O=V=>{V.setAttribute("data-reveal","visible"),B?.unobserve(V)},G=()=>{const V=d.querySelectorAll(Lm),Q=bs();V.forEach(se=>{if(se.hasAttribute("data-reveal"))return;if(se.classList.contains("project-card")){const Re=Array.from(se.parentElement?.children??[]).indexOf(se);se.style.setProperty("--reveal-delay",`${Math.max(0,Re)*55}ms`)}if(Q||!B){se.setAttribute("data-reveal","visible");return}se.setAttribute("data-reveal","");const Te=se.getBoundingClientRect();Te.top<window.innerHeight*.92&&Te.bottom>0?O(se):B.observe(se)})};typeof IntersectionObserver<"u"&&!bs()&&(B=new IntersectionObserver(V=>{for(const Q of V)(Q.isIntersecting||Q.boundingClientRect.top<window.innerHeight)&&O(Q.target)},{threshold:.08,rootMargin:"0px 0px -40px 0px"}));const W=new MutationObserver(()=>{G()});W.observe(d,{childList:!0,subtree:!0});let q=0;const K=()=>{const V=performance.now();V-q<40||(q=V,i.playClick())};r.addEventListener("mouseover",V=>{const Q=V.target;if(!(Q instanceof Element))return;const se=Q.closest("button, .btn, .icon-btn, .filter-pill, .lang-switch__btn, .skill-tabs__tab, .project-modal__thumb-btn");se&&(V.relatedTarget instanceof Node&&se.contains(V.relatedTarget)||i.playHover())}),r.addEventListener("click",V=>{const Q=V.target;if(!(Q instanceof Element))return;Q.closest(".lang-switch__btn, .mobile-menu-btn, .mobile-drawer__top .icon-btn, .mobile-drawer__link, .brand-link, .footer__link, .project-card__ext-link, .contact__social-link, .form-status .btn")&&K()});const H=new jl(r,{locale:e,onComplete:()=>{G(),S.triggerPulse(.9)}});c=V=>{e=V,Dm(V),document.documentElement.lang=V,o(V),H.setLocale(V),h.setLocale(V),f.setLocale(V),p.setLocale(V),v.setLocale(V),g.setLocale(V),m.setLocale(V),E.setLocale(V),u(),G()},s.replaceChildren(r),G(),H.runAutoSequence(750),window.addEventListener("pagehide",()=>{window.removeEventListener("pointermove",y),window.removeEventListener("pointerleave",I),window.removeEventListener("scroll",C),document.removeEventListener("visibilitychange",M),R?.disconnect(),B?.disconnect(),W.disconnect(),H.dispose(),h.dispose(),f.dispose(),p.dispose(),v.dispose(),g.dispose(),m.dispose(),E.dispose(),S.dispose(),i.dispose()})}Nm();
