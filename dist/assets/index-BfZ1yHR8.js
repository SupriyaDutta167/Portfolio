(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();class Fl{masterVolume;padVolume;ctx=null;masterGain=null;padGain=null;padFilter=null;padLfo=null;padLfoGain=null;padVoices=[];muted=!0;disposed=!1;lastHoverAt=0;handleVisibilityBound=()=>this.onVisibilityChange();constructor(e={}){this.masterVolume=Math.min(1,Math.max(0,e.masterVolume??.75)),this.padVolume=Math.min(1,Math.max(0,e.padVolume??.055)),typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityBound)}isMuted(){return this.muted}toggle(){return this.setMuted(!this.muted),!this.muted}setMuted(e){if(!(this.disposed||this.muted===e))if(this.muted=e,e){if(this.ctx&&this.masterGain&&this.padGain){const t=this.ctx.currentTime;this.padGain.gain.cancelScheduledValues(t),this.padGain.gain.setTargetAtTime(1e-4,t,.14),this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.08)}}else{if(this.ensureContext(),!this.ctx||!this.masterGain||!this.padGain){this.muted=!0;return}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.masterVolume,t,.06),this.padGain.gain.cancelScheduledValues(t),this.padGain.gain.setTargetAtTime(this.padVolume,t,.45)}}playHover(){if(this.muted||this.disposed)return;const e=performance.now();if(e-this.lastHoverAt<45)return;this.lastHoverAt=e;const t=this.ensureActiveContext();if(!t||!this.masterGain)return;const n=t.currentTime,r=t.createOscillator(),s=t.createGain();r.type="sine",r.frequency.setValueAtTime(980,n),r.frequency.exponentialRampToValueAtTime(1340,n+.032),s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(.028,n+.006),s.gain.exponentialRampToValueAtTime(1e-4,n+.042),r.connect(s),s.connect(this.masterGain),r.start(n),r.stop(n+.048)}playClick(){if(this.muted||this.disposed)return;const e=this.ensureActiveContext();if(!e||!this.masterGain)return;const t=e.currentTime,n=e.createOscillator(),r=e.createGain();n.type="triangle",n.frequency.setValueAtTime(280,t),n.frequency.exponentialRampToValueAtTime(92,t+.048),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.065,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.056),n.connect(r),r.connect(this.masterGain),n.start(t),n.stop(t+.062);const s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(1620,t),s.frequency.exponentialRampToValueAtTime(740,t+.018),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.032,t+.002),a.gain.exponentialRampToValueAtTime(1e-4,t+.022),s.connect(a),a.connect(this.masterGain),s.start(t),s.stop(t+.026)}playSuccess(){if(this.muted||this.disposed)return;const e=this.ensureActiveContext();if(!e||!this.masterGain)return;const t=e.currentTime;[587.33,739.99,880,1318.51].forEach((r,s)=>{const a=t+s*.055,o=e.createOscillator(),l=e.createGain();o.type=s%2===0?"sine":"triangle",o.frequency.setValueAtTime(r,a),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(.042/(1+s*.18),a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(l),l.connect(this.masterGain),o.start(a),o.stop(a+.36)})}ensureActiveContext(){return this.ensureContext(),this.ctx?(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx):null}ensureContext(){if(this.ctx||this.disposed||typeof window>"u")return;const e=window.AudioContext??window.webkitAudioContext;if(e)try{const t=new e,n=t.currentTime,r=t.createDynamicsCompressor();r.threshold.setValueAtTime(-18,n),r.knee.setValueAtTime(12,n),r.ratio.setValueAtTime(4,n),r.attack.setValueAtTime(.005,n),r.release.setValueAtTime(.15,n),r.connect(t.destination);const s=t.createGain();s.gain.setValueAtTime(1e-4,n),s.connect(r);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(420,n),a.Q.setValueAtTime(.85,n);const o=t.createGain();o.gain.setValueAtTime(1e-4,n),a.connect(o),o.connect(s);const l=t.createOscillator(),h=t.createGain();l.type="sine",l.frequency.setValueAtTime(.11,n),h.gain.setValueAtTime(110,n),l.connect(h),h.connect(a.frequency),l.start(n);const d=[{freq:146.83,type:"sine",detune:0,level:.42},{freq:220,type:"triangle",detune:-4,level:.24},{freq:329.63,type:"sine",detune:3,level:.2},{freq:369.99,type:"sine",detune:-2,level:.14}].map(f=>{const m=t.createOscillator(),g=t.createGain();return m.type=f.type,m.frequency.setValueAtTime(f.freq,n),m.detune.setValueAtTime(f.detune,n),g.gain.setValueAtTime(f.level,n),m.connect(g),g.connect(a),m.start(n),{oscillator:m,gain:g}});this.ctx=t,this.masterGain=s,this.padGain=o,this.padFilter=a,this.padLfo=l,this.padLfoGain=h,this.padVoices=d}catch{this.ctx=null}}onVisibilityChange(){if(!this.ctx||!this.padGain||this.muted||this.disposed)return;const e=this.ctx.currentTime;document.hidden?(this.padGain.gain.cancelScheduledValues(e),this.padGain.gain.setTargetAtTime(1e-4,e,.15)):(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.padGain.gain.cancelScheduledValues(e),this.padGain.gain.setTargetAtTime(this.padVolume,e,.45))}dispose(){if(!this.disposed){this.disposed=!0,this.muted=!0,typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityBound);for(const e of this.padVoices)try{e.oscillator.stop(),e.oscillator.disconnect(),e.gain.disconnect()}catch{}this.padVoices=[];try{this.padLfo?.stop(),this.padLfo?.disconnect(),this.padLfoGain?.disconnect(),this.padFilter?.disconnect(),this.padGain?.disconnect(),this.masterGain?.disconnect()}catch{}this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.masterGain=null,this.padGain=null,this.padFilter=null,this.padLfo=null,this.padLfoGain=null}}}const ht={title:"Supriya Dutta - Software & Cloud Engineer (AWS, AI & WebGL)",shortTitle:"Supriya Dutta",subtitle:"SDE Intern @ Amazon · Cloud, Search & AI Systems",brandRole:"AWS · AI · WebGL",tagline:{en:"Engineering low-latency search infrastructure, resilient AWS serverless pipelines, and autonomous AI SRE systems.",hi:"कम-विलंबता सर्च इन्फ्रास्ट्रक्चर, लचीली AWS सर्वरलेस पाइपलाइन और स्वायत्त AI SRE सिस्टम का निर्माण।"},availabilityBadge:{en:"SDE Intern @ Amazon · Open to SWE & Cloud roles",hi:"SDE इंटर्न @ Amazon · SWE और क्लाउड भूमिकाओं के लिए उपलब्ध"},linkedinUrl:"https://www.linkedin.com/in/dsupriya167/",linkedinHandle:"linkedin.com/in/dsupriya167",githubUrl:"https://github.com/SupriyaDutta167",githubHandle:"github.com/SupriyaDutta167",location:{en:"Chandigarh, India · Remote Worldwide",hi:"चंडीगढ़, भारत · रिमोट वर्ल्डवाइड"},languageToggle:{en:{code:"en",shortLabel:"EN",label:"English",ariaLabel:"Switch language to English"},hi:{code:"hi",shortLabel:"HI",label:"हिन्दी",ariaLabel:"भाषा हिन्दी में बदलें"}},copyright:{en:"© 2026 Supriya Dutta. Built with Three.js, TypeScript & GLSL.",hi:"© 2026 सुप्रिया दत्ता। Three.js, TypeScript और GLSL के साथ निर्मित।"}},mr=[{id:"home",href:"#home",label:{en:"Home",hi:"होम"},indexCode:"01"},{id:"about",href:"#about",label:{en:"Experience",hi:"अनुभव"},indexCode:"02"},{id:"projects",href:"#projects",label:{en:"Projects",hi:"प्रोजेक्ट्स"},indexCode:"03"},{id:"lab",href:"#lab",label:{en:"Skills & Impact",hi:"कौशल"},indexCode:"04"},{id:"contact",href:"#contact",label:{en:"Contact",hi:"संपर्क"},indexCode:"05"}],_t={eyebrow:"SDE INTERN @ AMAZON · AWS & AI SYSTEMS",headline:"Supriya Dutta",subheadline:{en:"Computer Science & Cloud Systems Engineer cutting Elasticsearch costs by ~60%, slashing query latency by 83%, hardening AWS serverless pipelines, and shipping AI-powered SRE & full-stack systems.",hi:"कंप्यूटर साइंस और क्लाउड सिस्टम्स इंजीनियर — Elasticsearch लागत में ~60% और क्वेरी विलंबता में 83% की कमी, AWS सर्वरलेस पाइपलाइनों का सुदृढ़ीकरण, और AI-आधारित SRE व फुल-स्टैक सिस्टम निर्माण।"},primaryCta:{id:"hero-explore-work",label:{en:"Explore GitHub projects",hi:"GitHub प्रोजेक्ट्स देखें"},href:"#projects"},secondaryCta:{id:"hero-get-in-touch",label:{en:"Connect & inquire",hi:"संपर्क करें"},href:"#contact"},telemetryReadout:"AWS Lambda · Elasticsearch · Python · Java · AI Agents",scrollHint:{en:"Scroll to inspect experience & systems",hi:"अनुभव और सिस्टम देखने के लिए स्क्रॉल करें"}},kl=[{id:"aws-cloud",title:{en:"AWS & Cloud Infra",hi:"AWS और क्लाउड इन्फ्रा"},subtitle:{en:"Serverless pipelines, IaC & zero-downtime migrations",hi:"सर्वरलेस पाइपलाइन, IaC और ज़ीरो-डाउनटाइम माइग्रेशन"},iconKey:"nodejs",accentToken:"--color-accent-green",skills:[{name:"AWS Lambda",proficiency:"Production"},{name:"DynamoDB Streams",proficiency:"Production"},{name:"S3",proficiency:"Core"},{name:"CloudFormation",proficiency:"Production"},{name:"CloudWatch",proficiency:"Specialist"},{name:"io1 → gp3 Storage Tuning",proficiency:"Specialist"}]},{id:"search-observability",title:{en:"Search & Observability",hi:"सर्च और ऑब्ज़र्वेबिलिटी"},subtitle:{en:"Elasticsearch performance, load testing & SRE reliability",hi:"Elasticsearch प्रदर्शन, लोड टेस्टिंग और SRE विश्वसनीयता"},iconKey:"webgl",accentToken:"--color-accent-blue",skills:[{name:"Elasticsearch",proficiency:"Specialist"},{name:"Shard Pruning & Query Tuning",proficiency:"Specialist"},{name:"Locust Load Testing",proficiency:"Production"},{name:"180-Day Performance Dashboards",proficiency:"Production"},{name:"Ticketed CloudWatch Alarms",proficiency:"Specialist"},{name:"TLS & CI/CD Recovery",proficiency:"Production"}]},{id:"languages-ai-web",title:{en:"Languages, AI & Web",hi:"भाषाएँ, AI और वेब"},subtitle:{en:"Autonomous RCA agents, backend APIs & full-stack apps",hi:"स्वायत्त RCA एजेंट, बैकएंड API और फुल-स्टैक ऐप्स"},iconKey:"motion",accentToken:"--color-accent-cyan",skills:[{name:"Python",proficiency:"Core"},{name:"Java / Spring Boot",proficiency:"Core"},{name:"AI Agents (RCA & FinOps)",proficiency:"Specialist"},{name:"React & TypeScript",proficiency:"Core"},{name:"Flask & REST APIs",proficiency:"Production"},{name:"Three.js / WebGL",proficiency:"Production"}]}],Bl=[{id:"es-cluster-cost",metric:"~60% Cost Cut",domain:"Elasticsearch",summary:{en:"Cut Elasticsearch cost ~60% by retiring a duplicate internet-facing cluster, mapping every consumer from 365 days of logs and moving all traffic to a private multi-AZ cluster with zero customer impact.",hi:"365 दिनों के लॉग से हर उपभोक्ता को मैप करके और डुप्लिकेट इंटरनेट-फेसिंग क्लस्टर को हटाकर सभी ट्रैफिक को निजी मल्टी-AZ क्लस्टर में ले जाकर Elasticsearch लागत ~60% कम की (शून्य ग्राहक प्रभाव)।"}},{id:"es-shard-pruning",metric:"480 → 83 ms",domain:"Query Pruning",summary:{en:"Reduced query latency 83% (480 ms → 83 ms) and shards searched per lookup from 368 to 4, by moving filters to the top-level query to enable shard pruning, with byte-identical results.",hi:"शार्ड प्रूनिंग सक्षम करने के लिए फ़िल्टर को टॉप-लेवल क्वेरी में ले जाकर क्वेरी विलंबता 83% (480 ms → 83 ms) और प्रति लुकअप खोजे गए शार्ड 368 से घटाकर 4 किए, बाइट-समान परिणामों के साथ।"}},{id:"es-locust-migration",metric:"1.8M / month",domain:"Locust Load Test",summary:{en:"Migrated 1.8M searches/month to the private cluster with identical output, by load testing peak traffic with Locust and comparing both clusters before each switch.",hi:"पीक ट्रैफिक पर Locust से लोड टेस्टिंग कर और हर स्विच से पहले दोनों क्लस्टर के आउटपुट की तुलना करके 1.8M सर्च/माह को समान परिणामों के साथ निजी क्लस्टर में माइग्रेट किया।"}},{id:"shared-client-redirect",metric:"11 Workers → 1 Edit",domain:"Shared Library",summary:{en:"Moved 11 test workers off direct cluster access with 1 change instead of 13, by adding a redirect in a shared client library.",hi:"शेयर्ड क्लाइंट लाइब्रेरी में रीडायरेक्ट जोड़कर 13 के बजाय केवल 1 बदलाव के साथ 11 टेस्ट वर्कर्स को डायरेक्ट क्लस्टर एक्सेस से हटाया।"}},{id:"oncall-time-bound",metric:"58% Faster · 0 Loss",domain:"Reliability",summary:{en:"Removed the top on-call ticket driver (~17/year) and made lookups 58% faster, by adding a time bound validated on 9,758 items with zero data loss.",hi:"9,758 आइटम पर मान्य टाइम बाउंड जोड़कर प्रमुख ऑन-कॉल टिकट कारण (~17/वर्ष) समाप्त किया और शून्य डेटा हानि के साथ लुकअप 58% तेज़ किए।"}},{id:"io1-gp3-migration",metric:"~89% Storage Cut",domain:"AWS FinOps",summary:{en:"Lowered storage and IOPS cost ~89% with zero downtime, by migrating 12 nodes from io1 to gp3 in place under go/no-go latency limits.",hi:"गो/नो-गो विलंबता सीमाओं के भीतर 12 नोड्स को io1 से gp3 में इन-प्लेस माइग्रेट करके ज़ीरो डाउनटाइम के साथ स्टोरेज और IOPS लागत ~89% कम की।"}},{id:"s3-dynamodb-streams",metric:"40% Fewer S3 Calls",domain:"AWS Lambda",summary:{en:"Cut S3 requests 40% and stopped 2 recurring alarms, by removing a redundant S3 call and isolating per-record failures in a DynamoDB Streams pipeline.",hi:"अनावश्यक S3 कॉल हटाकर और DynamoDB Streams पाइपलाइन में प्रति-रिकॉर्ड विफलताओं को अलग करके S3 अनुरोध 40% कम किए और 2 आवर्ती अलार्म रोके।"}},{id:"sev3-ai-rca",metric:"AI First-Pass RCA",domain:"AI Agents",summary:{en:"Reduced on-call triage effort on every Sev-3 ticket, by setting up an AI agent that posts an automatic first-pass RCA comment with likely cause and next steps.",hi:"संभावित कारण और अगले कदमों के साथ स्वचालित फ़र्स्ट-पास RCA टिप्पणी पोस्ट करने वाला AI एजेंट स्थापित करके हर Sev-3 टिकट पर ऑन-कॉल ट्रायेज प्रयास कम किया।"}},{id:"cloudwatch-observability",metric:"0 False Tickets",domain:"CloudWatch",summary:{en:"Added 10+ ticketed alarms with 0 false tickets over a 60-day replay, plus 180-day performance dashboards.",hi:"60-दिवसीय रीप्ले पर 0 गलत टिकट के साथ 10+ टिकट किए गए अलार्म और 180-दिवसीय प्रदर्शन डैशबोर्ड जोड़े।"}},{id:"sev2-tls-cicd",metric:"Sev-2 & CI/CD Fix",domain:"Production Ops",summary:{en:"Resolved a Sev-2 production TLS certificate expiry with zero downtime, and unblocked a CI/CD pipeline that had not deployed to prod in over a year.",hi:"ज़ीरो डाउनटाइम के साथ Sev-2 प्रोडक्शन TLS प्रमाणपत्र समाप्ति हल की और एक साल से अधिक समय से रुकी CI/CD पाइपलाइन को अनब्लॉक किया।"}}],Jt={eyebrow:{en:"EXPERIENCE & ENGINEERING IMPACT",hi:"अनुभव और इंजीनियरिंग प्रभाव"},heading:{en:"Building high-reliability cloud systems, fast search & AI tooling.",hi:"उच्च-विश्वसनीयता क्लाउड सिस्टम, तेज़ सर्च और AI टूलिंग का निर्माण।"},bio:{en:["I am Supriya Dutta, an SDE Intern at Amazon and Computer Science student at Chandigarh University focused on distributed search, serverless AWS infrastructure, observability, and AI-assisted reliability engineering.","In production, I have driven major cost and latency wins across Elasticsearch and AWS — cutting cluster costs by ~60%, reducing query latency by 83% (480 ms to 83 ms), migrating 12 nodes from io1 to gp3 for ~89% storage savings, and cutting S3 requests by 40% in DynamoDB Streams pipelines.","Beyond production infrastructure, I build autonomous SRE/FinOps agents in Java and Python, real-time AI vision tools for embedded hardware, and full-stack web applications."],hi:["मैं सुप्रिया दत्ता हूँ — Amazon में SDE इंटर्न और चंडीगढ़ विश्वविद्यालय में कंप्यूटर साइंस की छात्रा। मेरा कार्य वितरित सर्च, सर्वरलेस AWS इन्फ्रास्ट्रक्चर, ऑब्ज़र्वेबिलिटी और AI-सहायता प्राप्त विश्वसनीयता इंजीनियरिंग पर केंद्रित है।","प्रोडक्शन में मैंने Elasticsearch और AWS पर बड़े लागत और विलंबता सुधार किए हैं — क्लस्टर लागत ~60% घटाई, क्वेरी विलंबता 83% (480 ms से 83 ms) कम की, io1 से gp3 माइग्रेशन द्वारा ~89% स्टोरेज बचत हासिल की, और DynamoDB Streams पाइपलाइन में S3 अनुरोध 40% कम किए।","प्रोडक्शन इन्फ्रास्ट्रक्चर के साथ-साथ मैं Java और Python में स्वायत्त SRE/FinOps एजेंट, एम्बेडेड हार्डवेयर के लिए रीयल-टाइम AI विज़न टूल और फुल-स्टैक वेब एप्लिकेशन भी बनाती हूँ।"]},stats:[{id:"es-cost",value:"~60%",label:{en:"Elasticsearch cost cut",hi:"Elasticsearch लागत में कमी"},detail:{en:"Retired duplicate cluster across 365 days of logs",hi:"365 दिनों के लॉग मैपिंग से डुप्लिकेट क्लस्टर हटाया"},accentToken:"--color-accent-blue"},{id:"query-latency",value:"83%",label:{en:"Query latency drop",hi:"क्वेरी विलंबता में गिरावट"},detail:{en:"480 ms → 83 ms · Shards pruned 368 → 4",hi:"480 ms → 83 ms · शार्ड 368 → 4"},accentToken:"--color-accent-cyan"},{id:"storage-savings",value:"~89%",label:{en:"Storage & IOPS savings",hi:"स्टोरेज और IOPS बचत"},detail:{en:"12 nodes migrated io1 → gp3 with zero downtime",hi:"ज़ीरो डाउनटाइम के साथ 12 नोड्स io1 → gp3"},accentToken:"--color-accent-green"},{id:"s3-requests",value:"40%",label:{en:"S3 requests reduced",hi:"S3 अनुरोधों में कमी"},detail:{en:"DynamoDB Streams isolation + 2 alarms stopped",hi:"DynamoDB Streams आइसोलेशन + 2 अलार्म बंद"},accentToken:"--color-hologram-bottom"}],experienceTitle:{en:"Production Experience & Verified Outcomes",hi:"प्रोडक्शन अनुभव और प्रमाणित परिणाम"},experienceSubtitle:{en:"SDE Intern @ Amazon · LinkedIn Production Highlights",hi:"SDE इंटर्न @ Amazon · प्रोडक्शन उपलब्धियाँ"},experiences:Bl,skillGroups:kl},Ol=[{id:"autonomous-sre-finops-agent",slug:"autonomous-sre-finops-agent",indexCode:"01",title:"Autonomous SRE & FinOps Agent",category:"Cloud & AI",year:"2026",role:{en:"Creator & Cloud AI Engineer",hi:"निर्माता एवं क्लाउड AI इंजीनियर"},summary:{en:"AI-powered autonomous SRE and FinOps agent built in Java that uses Gemini to analyze cloud telemetry, safely recommend and execute infrastructure actions, verify outcomes, and optimize cloud spend.",hi:"Java में निर्मित AI-संचालित स्वायत्त SRE और FinOps एजेंट जो क्लाउड टेलीमेट्री का विश्लेषण करने, सुरक्षित इन्फ्रास्ट्रक्चर कार्रवाइयों की सिफारिश व निष्पादन करने और क्लाउड लागत अनुकूलित करने के लिए Gemini का उपयोग करता है।"},challenge:{en:"Automate incident triage and cloud cost optimization without risking unsafe production mutations when telemetry signals spike.",hi:"टेलीमेट्री स्पाइक के दौरान असुरक्षित प्रोडक्शन बदलावों के जोखिम के बिना घटना ट्रायेज और क्लाउड लागत अनुकूलन को स्वचालित करना।"},solution:{en:"Designed a guarded action loop combining Gemini reasoning over telemetry traces, policy validation before execution, and post-action verification checks.",hi:"टेलीमेट्री ट्रेस पर Gemini तर्क, निष्पादन से पहले नीति सत्यापन और कार्रवाई के बाद परिणाम सत्यापन जांच को जोड़ने वाला सुरक्षित एक्शन लूप डिज़ाइन किया।"},metrics:[{label:{en:"Primary runtime",hi:"मुख्य रनटाइम"},value:"Java"},{label:{en:"AI reasoning",hi:"AI इंजन"},value:"Gemini"},{label:{en:"Workflow",hi:"कार्यप्रवाह"},value:"Verify Loop"}],stack:["Java","AI Agents","Gemini","FinOps","Cloud Telemetry"],accentToken:"--color-accent-blue",liveUrl:"https://github.com/SupriyaDutta167/autonomous-sre-finops-agent",repoUrl:"https://github.com/SupriyaDutta167/autonomous-sre-finops-agent",visualTheme:{pattern:"telemetry-nodes",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-cyan",surfaceToken:"--color-bg-hero",thumbnailAlt:{en:"Autonomous SRE and FinOps agent telemetry decision graph",hi:"स्वायत्त SRE और FinOps एजेंट टेलीमेट्री निर्णय ग्राफ़"},svgViewBox:"0 0 640 400",gallery:[{id:"sre-frame-1",title:{en:"Telemetry Analysis Graph",hi:"टेलीमेट्री विश्लेषण ग्राफ़"},caption:{en:"Ingests cloud metrics and anomalies into structured Gemini RCA context.",hi:"क्लाउड मेट्रिक्स और विसंगतियों को संरचित Gemini RCA संदर्भ में संसाधित करता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"RCA + FinOps",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-cyan"},{id:"sre-frame-2",title:{en:"Guarded Execution Pipeline",hi:"सुरक्षित निष्पादन पाइपलाइन"},caption:{en:"Validates action safety constraints before applying infrastructure changes.",hi:"इन्फ्रास्ट्रक्चर बदलाव लागू करने से पहले सुरक्षा बाधाओं की पुष्टि करता है।"},variant:"architecture",aspectRatio:"16/10",highlightMetric:"Safe Guardrails",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-green"},{id:"sre-frame-3",title:{en:"Outcome Verification Loop",hi:"परिणाम सत्यापन लूप"},caption:{en:"Confirms latency, error rates, and cost deltas after remediation.",hi:"सुधार के बाद विलंबता, त्रुटि दर और लागत में अंतर की पुष्टि करता है।"},variant:"render",aspectRatio:"4/3",highlightMetric:"Closed-Loop",primaryToken:"--color-accent-cyan",secondaryToken:"--color-text-cobalt"}]}},{id:"microplastic-detector",slug:"microplastic-detector",indexCode:"02",title:"MicroplasticDetector (AI + ESP32-CAM)",category:"Cloud & AI",year:"2026",role:{en:"Full-Stack & AI Vision Developer",hi:"फुल-स्टैक एवं AI विज़न डेवलपर"},summary:{en:"AI-powered microplastic detector supporting live video feeds (ESP32-CAM, microscopic, or phone cameras) and image uploads. Built with Flask + React to analyze water quality, log data, and alert on unsafe levels.",hi:"लाइव वीडियो फ़ीड (ESP32-CAM, माइक्रोस्कोपिक या फोन कैमरा) और इमेज अपलोड सपोर्ट वाला AI माइक्रोप्लास्टिक डिटेक्टर। Flask + React से निर्मित, जो पानी की गुणवत्ता का विश्लेषण कर अलर्ट भेजता है।"},challenge:{en:"Process heterogeneous camera streams in real time while maintaining accurate particle detection logs and instant safety threshold alerts.",hi:"सटीक कण पहचान लॉग और त्वरित सुरक्षा सीमा अलर्ट बनाए रखते हुए विभिन्न कैमरा स्ट्रीम को रीयल-टाइम में प्रोसेस करना।"},solution:{en:"Built a Flask computer-vision inference backend paired with a responsive React monitoring dashboard supporting ESP32-CAM streams, uploads, and threshold logs.",hi:"ESP32-CAM स्ट्रीम, अपलोड और थ्रेशोल्ड लॉग का समर्थन करने वाले रिस्पॉन्सिव React डैशबोर्ड के साथ Flask कंप्यूटर-विज़न बैकएंड तैयार किया।"},metrics:[{label:{en:"GitHub stars",hi:"GitHub स्टार्स"},value:"2 ★"},{label:{en:"Hardware",hi:"हार्डवेयर"},value:"ESP32-CAM"},{label:{en:"Stack",hi:"तकनीकी स्टैक"},value:"Flask + React"}],stack:["Python","Flask","React","JavaScript","ESP32-CAM"],accentToken:"--color-accent-cyan",liveUrl:"https://github.com/SupriyaDutta167/MicroplasticDetector",repoUrl:"https://github.com/SupriyaDutta167/MicroplasticDetector",visualTheme:{pattern:"shader-grid",primaryToken:"--color-accent-cyan",secondaryToken:"--color-accent-green",surfaceToken:"--color-bg-elevated-dark",thumbnailAlt:{en:"AI water quality and microplastic particle detection stream visualization",hi:"AI जल गुणवत्ता और माइक्रोप्लास्टिक कण पहचान विज़ुअलाइज़ेशन"},svgViewBox:"0 0 640 400",gallery:[{id:"mp-frame-1",title:{en:"Live Camera Particle Feed",hi:"लाइव कैमरा कण फ़ीड"},caption:{en:"Supports ESP32-CAM, microscopic optics, and mobile camera video streams.",hi:"ESP32-CAM, माइक्रोस्कोपिक लेंस और मोबाइल कैमरा वीडियो स्ट्रीम का समर्थन।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Live Stream",primaryToken:"--color-accent-cyan",secondaryToken:"--color-accent-blue"},{id:"mp-frame-2",title:{en:"Threshold Alert Pipeline",hi:"थ्रेशोल्ड अलर्ट पाइपलाइन"},caption:{en:"Logs water-quality readings and fires alerts when counts exceed safe limits.",hi:"जल-गुणवत्ता रीडिंग लॉग करता है और सुरक्षित सीमा पार होने पर अलर्ट भेजता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"Water Alerting",primaryToken:"--color-accent-green",secondaryToken:"--color-hologram-bottom"},{id:"mp-frame-3",title:{en:"Flask + React Architecture",hi:"Flask + React आर्किटेक्चर"},caption:{en:"Clean API boundary between Python inference endpoints and React UI.",hi:"Python इन्फरेंस एंडपॉइंट्स और React UI के बीच स्पष्ट API संरचना।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Dual Input",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-cyan"}]}},{id:"seat-booking-system",slug:"seat-booking-system",indexCode:"03",title:"Seat Booking System",category:"Full-Stack",year:"2026",role:{en:"Full-Stack Developer (Wissen Challenge)",hi:"फुल-स्टैक डेवलपर (Wissen चैलेंज)"},summary:{en:"Interactive seat reservation web application built for the Wissen AI coding challenge, deployed live on Vercel with responsive layout selection and instant booking feedback.",hi:"Wissen AI कोडिंग चैलेंज के लिए निर्मित इंटरैक्टिव सीट आरक्षण वेब एप्लिकेशन, रिस्पॉन्सिव सीट चयन और त्वरित बुकिंग प्रतिक्रिया के साथ Vercel पर लाइव।"},challenge:{en:"Deliver an intuitive multi-row seat selection experience with deterministic state transitions and zero double-booking edge cases.",hi:"बिना डबल-बुकिंग त्रुटियों के स्पष्ट मल्टी-रो सीट चयन अनुभव और त्वरित स्टेट अपडेट प्रदान करना।"},solution:{en:"Implemented clean seat state management, visual availability indicators, and fast Vercel deployment for instant interactive testing.",hi:"स्वच्छ सीट स्टेट प्रबंधन, विज़ुअल उपलब्धता संकेतक और त्वरित इंटरैक्टिव परीक्षण के लिए Vercel परिनियोजन लागू किया।"},metrics:[{label:{en:"Deployment",hi:"परिनियोजन"},value:"Vercel Live"},{label:{en:"Challenge",hi:"चैलेंज"},value:"Wissen AI"},{label:{en:"Language",hi:"भाषा"},value:"JavaScript"}],stack:["JavaScript","React","Vercel","State Management"],accentToken:"--color-accent-green",liveUrl:"https://seat-booking-system-beta.vercel.app",repoUrl:"https://github.com/SupriyaDutta167/Seat-Booking-System",visualTheme:{pattern:"kinetic-wave",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-blue",surfaceToken:"--color-bg-secondary",thumbnailAlt:{en:"Interactive seat map grid and reservation workflow preview",hi:"इंटरैक्टिव सीट मैप ग्रिड और आरक्षण कार्यप्रवाह पूर्वावलोकन"},svgViewBox:"0 0 640 400",gallery:[{id:"seat-frame-1",title:{en:"Interactive Seat Matrix",hi:"इंटरैक्टिव सीट मैट्रिक्स"},caption:{en:"Color-coded available, selected, and reserved seats with keyboard clarity.",hi:"उपलब्ध, चयनित और आरक्षित सीटों का स्पष्ट रंग-संकेतित दृश्य।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Live Demo",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-blue"},{id:"seat-frame-2",title:{en:"Reservation State Machine",hi:"आरक्षण स्टेट मशीन"},caption:{en:"Prevents conflicting bookings with atomic client-side confirmation.",hi:"स्पष्ट कन्फर्मेशन के साथ विरोधाभासी बुकिंग को रोकता है।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"Conflict-Free",primaryToken:"--color-accent-cyan",secondaryToken:"--color-text-cobalt"},{id:"seat-frame-3",title:{en:"Vercel Edge Preview",hi:"Vercel एज प्रीव्यू"},caption:{en:"Publicly hosted live demo ready for immediate evaluation.",hi:"त्वरित मूल्यांकन के लिए सार्वजनिक रूप से होस्ट किया गया लाइव डेमो।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Fast Load",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-green"}]}},{id:"globacart-ecommerce",slug:"globacart-ecommerce",indexCode:"04",title:"GlobaCart E-Commerce Platform",category:"Full-Stack",year:"2025",role:{en:"Backend & Full-Stack Engineer",hi:"बैकएंड और फुल-स्टैक इंजीनियर"},summary:{en:"Spring Boot-based e-commerce backend application managing products, users, and orders with RESTful APIs, JPA persistence, and secure authentication.",hi:"उत्पादों, उपयोगकर्ताओं और ऑर्डर के प्रबंधन के लिए RESTful API, JPA परसिस्टेंस और सुरक्षित प्रमाणीकरण के साथ Spring Boot आधारित ई-कॉमर्स बैकएंड एप्लिकेशन।"},challenge:{en:"Model relational product catalogs, user sessions, and transactional order workflows cleanly across modular REST endpoints.",hi:"मॉड्यूलर REST एंडपॉइंट्स पर रिलेशनल उत्पाद कैटलॉग, उपयोगकर्ता सत्र और ऑर्डर वर्कफ़्लो को स्वच्छता से मॉडल करना।"},solution:{en:"Built layered Spring Boot controllers, services, and JPA repositories with structured authentication and extensible order-processing APIs.",hi:"संरचित प्रमाणीकरण और विस्तार योग्य ऑर्डर-प्रोसेसिंग API के साथ लेयर्ड Spring Boot कंट्रोलर, सेवाएँ और JPA रिपॉज़िटरी बनाई।"},metrics:[{label:{en:"Framework",hi:"फ्रेमवर्क"},value:"Spring Boot"},{label:{en:"Data layer",hi:"डेटा लेयर"},value:"JPA / SQL"},{label:{en:"API style",hi:"API शैली"},value:"REST + Auth"}],stack:["Java","Spring Boot","JPA","REST API","JavaScript"],accentToken:"--color-hologram-bottom",liveUrl:"https://github.com/SupriyaDutta167/GlobaCart",repoUrl:"https://github.com/SupriyaDutta167/GlobaCart",visualTheme:{pattern:"hologram-mesh",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-blue",surfaceToken:"--color-bg-hero",thumbnailAlt:{en:"GlobaCart Spring Boot REST and JPA service topology diagram",hi:"GlobaCart Spring Boot REST और JPA सेवा संरचना आरेख"},svgViewBox:"0 0 640 400",gallery:[{id:"gc-frame-1",title:{en:"Spring Boot Service Layers",hi:"Spring Boot सेवा स्तर"},caption:{en:"Controller, service, and JPA persistence separation for clean maintainability.",hi:"आसान रखरखाव के लिए कंट्रोलर, सर्विस और JPA लेयर का पृथक्करण।"},variant:"architecture",aspectRatio:"16/10",highlightMetric:"RESTful",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-cyan"},{id:"gc-frame-2",title:{en:"Product & Order Entities",hi:"उत्पाद और ऑर्डर मॉडल"},caption:{en:"Relational JPA schema linking inventory, user accounts, and order records.",hi:"इन्वेंटरी, उपयोगकर्ता खातों और ऑर्डर रिकॉर्ड को जोड़ने वाला JPA स्कीमा।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"JPA Schema",primaryToken:"--color-accent-blue",secondaryToken:"--color-text-cobalt"},{id:"gc-frame-3",title:{en:"Authenticated Checkout API",hi:"प्रमाणीकृत चेकआउट API"},caption:{en:"Token-verified endpoints safeguarding user profiles and order history.",hi:"उपयोगकर्ता प्रोफ़ाइल और ऑर्डर इतिहास की सुरक्षा करने वाले सत्यापित एंडपॉइंट्स।"},variant:"telemetry",aspectRatio:"4/3",highlightMetric:"Secure Auth",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-blue"}]}},{id:"automated-job-notifier",slug:"automated-job-notifier",indexCode:"05",title:"Automated Job Notifier",category:"ML & Systems",year:"2026",role:{en:"Python Automation Developer",hi:"Python ऑटोमेशन डेवलपर"},summary:{en:"Python automation service that continuously tracks relevant engineering job openings and dispatches instant, formatted Telegram alerts.",hi:"Python ऑटोमेशन सेवा जो प्रासंगिक इंजीनियरिंग नौकरी के अवसरों को लगातार ट्रैक करती है और तुरंत स्वरूपित Telegram अलर्ट भेजती है।"},challenge:{en:"Avoid missed opportunities and noisy duplicate alerts across frequent polling runs.",hi:"बार-बार पोलिंग के दौरान छूटे हुए अवसरों और दोहराए गए शोर वाले अलर्ट से बचना।"},solution:{en:"Implemented scheduled Python scraping/fetching with deduplication state and clean Telegram Bot API notifications.",hi:"डिडुप्लिकेशन स्टेट और स्पष्ट Telegram Bot API सूचनाओं के साथ शेड्यूल्ड Python फेचिंग लागू की।"},metrics:[{label:{en:"Language",hi:"भाषा"},value:"Python"},{label:{en:"Channel",hi:"माध्यम"},value:"Telegram Bot"},{label:{en:"GitHub stars",hi:"GitHub स्टार्स"},value:"1 ★"}],stack:["Python","Telegram API","Automation","Deduplication"],accentToken:"--color-text-cobalt",liveUrl:"https://github.com/SupriyaDutta167/Job-Notifier",repoUrl:"https://github.com/SupriyaDutta167/Job-Notifier",visualTheme:{pattern:"audio-spectrum",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-cyan",surfaceToken:"--color-bg-tertiary",thumbnailAlt:{en:"Automated Python job polling and Telegram dispatch pipeline",hi:"स्वचालित Python जॉब पोलिंग और Telegram अलर्ट पाइपलाइन"},svgViewBox:"0 0 640 400",gallery:[{id:"jn-frame-1",title:{en:"Polling & Filter Pipeline",hi:"पोलिंग और फ़िल्टर पाइपलाइन"},caption:{en:"Extracts matching listings and filters out previously seen postings.",hi:"उपयुक्त अवसरों को निकालता है और पहले देखे गए पदों को फ़िल्टर करता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"0 Duplicates",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-cyan"},{id:"jn-frame-2",title:{en:"Instant Telegram Dispatch",hi:"त्वरित Telegram संदेश"},caption:{en:"Delivers concise role links and metadata directly to Telegram.",hi:"सीधे Telegram पर संक्षिप्त भूमिका लिंक और विवरण भेजता है।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Real-Time",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-green"},{id:"jn-frame-3",title:{en:"Lightweight Worker Loop",hi:"हल्का वर्कर लूप"},caption:{en:"Minimal Python footprint designed for reliable unattended runs.",hi:"विश्वसनीय स्वचालित संचालन के लिए न्यूनतम Python संसाधन उपयोग।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Python 3",primaryToken:"--color-accent-cyan",secondaryToken:"--color-hologram-bottom"}]}},{id:"realtime-news-classification",slug:"realtime-news-classification",indexCode:"06",title:"Real-Time News Classification",category:"ML & Systems",year:"2025",role:{en:"Machine Learning Developer",hi:"मशीन लर्निंग डेवलपर"},summary:{en:"Fast article categorization pipeline using TF-IDF feature extraction, NLP preprocessing, and Logistic Regression with comprehensive model evaluation for dynamic content filtering.",hi:"गतिशील सामग्री फ़िल्टरिंग के लिए TF-IDF फ़ीचर निष्कर्षण, NLP प्रीप्रोसेसिंग और लॉजिस्टिक रिग्रेशन का उपयोग करने वाली तेज़ समाचार वर्गीकरण पाइपलाइन।"},challenge:{en:"Classify incoming news streams with low inference overhead compared to heavy transformer baselines.",hi:"भारी ट्रांसफ़ॉर्मर मॉडलों की तुलना में कम कंप्यूट लागत के साथ आने वाली समाचार स्ट्रीम को वर्गीकृत करना।"},solution:{en:"Engineered a reproducible Python + scikit-learn TF-IDF and Logistic Regression workflow achieving high accuracy and rapid inference.",hi:"उच्च सटीकता और तेज़ इन्फरेंस प्राप्त करने वाला Python + scikit-learn TF-IDF और लॉजिस्टिक रिग्रेशन वर्कफ़्लो तैयार किया।"},metrics:[{label:{en:"Vectorizer",hi:"वेक्टराइज़र"},value:"TF-IDF"},{label:{en:"Classifier",hi:"मॉडल"},value:"LogReg"},{label:{en:"Runtime",hi:"रनटाइम"},value:"Low-Latency"}],stack:["Python","TF-IDF","Logistic Regression","NLP","Jupyter"],accentToken:"--color-accent-blue",liveUrl:"https://github.com/SupriyaDutta167/Real-Time-News-Classification-Using-Logistic-Regression-and-Traditional-Machine-Learning-Techniques",repoUrl:"https://github.com/SupriyaDutta167/Real-Time-News-Classification-Using-Logistic-Regression-and-Traditional-Machine-Learning-Techniques",visualTheme:{pattern:"arcade-physics",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-green",surfaceToken:"--color-surface-primary",thumbnailAlt:{en:"TF-IDF feature matrix and Logistic Regression classification accuracy visual",hi:"TF-IDF फ़ीचर मैट्रिक्स और लॉजिस्टिक रिग्रेशन वर्गीकरण दृश्य"},svgViewBox:"0 0 640 400",gallery:[{id:"nc-frame-1",title:{en:"NLP Preprocessing & TF-IDF",hi:"NLP प्रीप्रोसेसिंग और TF-IDF"},caption:{en:"Tokenization, stopword cleanup, and weighted n-gram term matrices.",hi:"टोकनाइज़ेशन, स्टॉपवर्ड सफ़ाई और भारित n-gram शब्द मैट्रिक्स।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"TF-IDF",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-cyan"},{id:"nc-frame-2",title:{en:"Model Evaluation Metrics",hi:"मॉडल मूल्यांकन मेट्रिक्स"},caption:{en:"Confusion matrices, precision-recall curves, and multi-class F1 scores.",hi:"कन्फ्यूज़न मैट्रिक्स, प्रिसिज़न-रिकॉल वक्र और मल्टी-क्लास F1 स्कोर।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"Benchmarked",primaryToken:"--color-accent-green",secondaryToken:"--color-text-cobalt"},{id:"nc-frame-3",title:{en:"Fast Category Routing",hi:"तेज़ श्रेणी रूटिंग"},caption:{en:"Lightweight classifier built for real-time article tagging pipelines.",hi:"रीयल-टाइम लेख टैगिंग पाइपलाइनों के लिए निर्मित हल्का क्लासिफ़ायर।"},variant:"render",aspectRatio:"4/3",highlightMetric:"MIT License",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-blue"}]}}],Ko=[{id:"linkedin",label:"LinkedIn",handle:"in/dsupriya167",href:"https://www.linkedin.com/in/dsupriya167/",ariaLabel:{en:"Connect with Supriya Dutta on LinkedIn (opens in new tab)",hi:"LinkedIn पर सुप्रिया दत्ता से जुड़ें (नए टैब में खुलता है)"},external:!0,placements:["about","contact","footer"]},{id:"github",label:"GitHub",handle:"@SupriyaDutta167",href:"https://github.com/SupriyaDutta167",ariaLabel:{en:"Visit Supriya Dutta on GitHub (opens in new tab)",hi:"GitHub पर सुप्रिया दत्ता की प्रोफ़ाइल देखें (नए टैब में खुलता है)"},external:!0,placements:["about","contact","footer"]},{id:"awwwards",label:"Seat Booking (Live)",handle:"seat-booking-system-beta",href:"https://seat-booking-system-beta.vercel.app",ariaLabel:{en:"Open Seat Booking System live demo on Vercel (opens in new tab)",hi:"Vercel पर सीट बुकिंग सिस्टम लाइव डेमो खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]},{id:"codepen",label:"FriendsGram (Live)",handle:"social-media-app",href:"https://social-media-app-two-kappa.vercel.app",ariaLabel:{en:"Open FriendsGram live web application (opens in new tab)",hi:"FriendsGram लाइव वेब एप्लिकेशन खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]},{id:"twitter",label:"To-Do App (Live)",handle:"to-do-app-gamma-ebon",href:"https://to-do-app-gamma-ebon.vercel.app",ariaLabel:{en:"Open To-Do App live web application (opens in new tab)",hi:"To-Do App लाइव वेब एप्लिकेशन खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]}],vt={eyebrow:{en:"START A CONVERSATION",hi:"संपर्क शुरू करें"},heading:{en:"Let us engineer reliable cloud & AI systems together.",hi:"आइए साथ मिलकर विश्वसनीय क्लाउड और AI सिस्टम बनाएँ।"},description:{en:"Interested in collaborating on AWS architectures, Elasticsearch optimization, AI SRE agents, or full-stack engineering? Send a brief note or connect via LinkedIn and GitHub.",hi:"AWS आर्किटेक्चर, Elasticsearch अनुकूलन, AI SRE एजेंट या फुल-स्टैक इंजीनियरिंग पर सहयोग करना चाहते हैं? संक्षिप्त संदेश भेजें या LinkedIn व GitHub पर जुड़ें।"},fields:{nameLabel:{en:"Your name",hi:"आपका नाम"},namePlaceholder:{en:"Aarav Sharma",hi:"आरव शर्मा"},emailLabel:{en:"Email address",hi:"ईमेल पता"},emailPlaceholder:{en:"aarav@company.example",hi:"aarav@company.example"},scopeLabel:{en:"Focus area",hi:"मुख्य विषय"},scopeOptions:[{value:"cloud-sre",label:{en:"AWS Serverless & SRE Reliability",hi:"AWS सर्वरलेस और SRE विश्वसनीयता"}},{value:"search-finops",label:{en:"Elasticsearch & Cloud FinOps",hi:"Elasticsearch और क्लाउड FinOps"}},{value:"ai-agents",label:{en:"AI Agents & Automated RCA",hi:"AI एजेंट और स्वचालित RCA"}},{value:"fullstack-web",label:{en:"Full-Stack / WebGL Engineering",hi:"फुल-स्टैक / WebGL इंजीनियरिंग"}}],messageLabel:{en:"Project or role details",hi:"प्रोजेक्ट या भूमिका का विवरण"},messagePlaceholder:{en:"Share your team, technical stack, or problem statement.",hi:"अपनी टीम, तकनीकी स्टैक या समस्या का संक्षिप्त विवरण साझा करें।"}},submitLabel:{en:"Send inquiry",hi:"संदेश भेजें"},submittingLabel:{en:"Sending message…",hi:"संदेश भेजा जा रहा है…"},successMessage:{en:"Thanks for reaching out — your message has been queued and Supriya will reply shortly.",hi:"संपर्क करने के लिए धन्यवाद — आपका संदेश प्राप्त हो गया है और सुप्रिया शीघ्र उत्तर देंगी।"},validationErrors:{nameRequired:{en:"Please enter your name so I know who to reply to.",hi:"कृपया अपना नाम दर्ज करें।"},emailInvalid:{en:"Please enter a valid email address.",hi:"कृपया एक मान्य ईमेल पता दर्ज करें।"},messageTooShort:{en:"Please share at least a short sentence about your inquiry.",hi:"कृपया अपने संदेश के बारे में कम से कम एक छोटा वाक्य लिखें।"}}};function zl(i){let e=2166136261;for(let t=0;t<i.length;t+=1)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function kn(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ra(i="brand-mark__svg"){return`
    <svg class="${kn(i)}" viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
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
  `.trim()}function Gl(i="about-emblem__svg"){return`
    <svg class="${kn(i)}" viewBox="0 0 320 320" width="320" height="320" fill="none" role="img" aria-label="Holographic architectural emblem">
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
  `.trim()}function sa(i="webgl",e="holo-badge__svg"){const t=i==="node"?"var(--color-accent-green)":i==="audio"||i==="motion"?"var(--color-accent-cyan)":i==="shader"?"var(--color-accent-blue)":"var(--color-accent-cyan)",n={webgl:`<polygon points="20,9 30,15 30,25 20,31 10,25 10,15" stroke="${t}" stroke-width="1.6" fill="var(--color-accent-blue)" fill-opacity="0.2" /><polyline points="10,15 20,21 30,15" stroke="var(--color-background-mist)" stroke-width="1.4" /><line x1="20" y1="21" x2="20" y2="31" stroke="var(--color-background-mist)" stroke-width="1.4" />`,node:`<circle cx="20" cy="12" r="2.6" fill="${t}" /><circle cx="12" cy="26" r="2.6" fill="var(--color-background-mist)" /><circle cx="28" cy="26" r="2.6" fill="var(--color-background-mist)" /><path d="M20 14.5L13.5 24M20 14.5L26.5 24M14.5 26H25.5" stroke="${t}" stroke-width="1.5" />`,audio:`<path d="M9 20h3l2.5-6 3.5 12 3.5-10 2.5 4h7" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,motion:`<path d="M9 22c3.5-7 7.5-7 11 0s7.5 7 11 0" stroke="${t}" stroke-width="1.8" stroke-linecap="round" /><circle cx="20" cy="20" r="2.4" fill="var(--color-background-mist)" />`,shader:`<circle cx="20" cy="20" r="8" stroke="${t}" stroke-width="1.6" /><ellipse cx="20" cy="20" rx="12" ry="4.5" transform="rotate(-28 20 20)" stroke="var(--color-background-mist)" stroke-width="1.3" />`};return`
    <svg class="${kn(e)}" viewBox="0 0 40 40" width="32" height="32" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="var(--color-background-navy)" stroke="${t}" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="20" cy="20" r="14.5" stroke="var(--color-background-mist)" stroke-opacity="0.2" stroke-dasharray="2 3" />
      ${n[i]}
    </svg>
  `.trim()}function aa(i,e="tech-chip__icon"){const t=i.toLowerCase();let n="";return t.includes("three")||t.includes("webgl")||t.includes("3d")?n=`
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
    <svg class="${kn(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      ${n}
    </svg>
  `.trim()}function Zo(i){return i==="email"?"mail":i}function rt(i,e="ui-icon"){const t={"arrow-right":'<path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"arrow-up":'<path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"arrow-up-right":'<path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"sound-on":'<path d="M4 10v4h4l5 4V6l-5 4H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16.5 9.2a4.2 4.2 0 010 5.6M19 7a7.5 7.5 0 010 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',"sound-off":'<path d="M4 10v4h4l5 4V6l-5 4H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',menu:'<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />',close:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />',copy:'<rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.8" /><path d="M5 15H4.5A2.5 2.5 0 012 12.5v-8A2.5 2.5 0 014.5 2h8A2.5 2.5 0 0115 4.5V5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',check:'<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />',globe:'<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" /><ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" stroke-width="1.5" /><path d="M3.5 9h17M3.5 15h17" stroke="currentColor" stroke-width="1.5" />',play:'<polygon points="7,5 19,12 7,19" fill="currentColor" />',pause:'<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />',github:'<path d="M9 19c-4.5 1.4-4.5-2.3-6.3-2.8M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />',linkedin:'<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M7.5 10.5v6M7.5 7.5v.1M11.5 16.5v-3.5a2.5 2.5 0 015 0v3.5M11.5 10.5v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',twitter:'<path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',awwwards:'<path d="M4 17L8.5 7l3.5 7 3.5-7L20 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',codepen:'<polygon points="12,3 21,8.5 21,15.5 12,21 3,15.5 3,8.5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" /><polyline points="3,8.5 12,14 21,8.5" stroke="currentColor" stroke-width="1.5" /><polyline points="3,15.5 12,10 21,15.5" stroke="currentColor" stroke-width="1.5" />',mail:'<rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />',filter:'<path d="M4 6h16l-6 7v5l-4 2v-7L4 6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />',reset:'<path d="M4 12a8 8 0 102.3-5.6L4 8.7M4 4v4.7h4.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',"chevron-left":'<path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"chevron-right":'<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />'};return`
    <svg class="${kn(e)}" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      ${t[i]}
    </svg>
  `.trim()}function ps(i){const{projectId:e,pattern:t,variant:n="thumb",primaryToken:r="--color-accent-blue",secondaryToken:s="--color-accent-cyan",badgeText:a,altText:o}=i,l=zl(`${e}:${t}:${n}`),h=`dh-art-${l.toString(36)}`,u=`var(${r})`,d=`var(${s})`,f=a??(n==="render"?"PASS 01 // RENDER":n==="wireframe"?"PASS 02 // WIREFRAME":n==="telemetry"?"PASS 03 // TELEMETRY":n==="architecture"?"PASS 02 // TOPOLOGY":`${t.toUpperCase()}`),m=[];for(let p=40;p<=600;p+=40)m.push(`<line x1="${p}" y1="24" x2="${p}" y2="376" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`);for(let p=32;p<=368;p+=32)m.push(`<line x1="24" y1="${p}" x2="616" y2="${p}" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`);let g="";const _=n==="wireframe"?290:n==="telemetry"?350:320;if(t==="hologram-mesh"||t==="shader-grid"){const p=[],c=n==="wireframe"?12:n==="telemetry"?-10:0;for(let v=0;v<6;v+=1){const S=220+v*18,E=22+v%3*8+c,P=`M 64 ${S} Q 192 ${S-E} 320 ${S} T 576 ${S+(v%2===0?10:-10)}`;p.push(`<path d="${P}" stroke="${d}" stroke-opacity="${(.28+v*.11).toFixed(2)}" stroke-width="1.8" fill="none" />`)}g=`
      <circle cx="${_}" cy="172" r="102" fill="url(#${h}-glow)" />
      ${p.join("")}
      <polygon points="${_},76 ${_+84},124 ${_+84},218 ${_},266 ${_-84},218 ${_-84},124" fill="var(--color-background-navy)" fill-opacity="${n==="wireframe"?"0.25":"0.62"}" stroke="var(--color-background-mist)" stroke-opacity="0.78" stroke-width="1.8" />
      <polyline points="${_-84},124 ${_},172 ${_+84},124" stroke="${u}" stroke-width="1.8" />
      <line x1="${_}" y1="172" x2="${_}" y2="266" stroke="${u}" stroke-width="1.8" />
      <ellipse cx="${_}" cy="172" rx="134" ry="38" transform="rotate(-14 ${_} 172)" stroke="${d}" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="5 4" />
      <circle cx="${_+114}" cy="134" r="5" fill="${d}" />
      <circle cx="${_-108}" cy="206" r="4.5" fill="var(--color-accent-green)" />
    `}else if(t==="telemetry-nodes")g=`
      <path d="M140 146 C205 106 248 108 320 112" stroke="${u}" stroke-width="2.2" />
      <path d="M320 112 C392 108 438 122 500 152" stroke="${d}" stroke-width="2.2" />
      <path d="M140 146 L224 246 L422 248 L500 152" stroke="var(--color-background-mist)" stroke-opacity="0.45" stroke-width="1.8" stroke-dasharray="6 4" />
      <path d="M320 112 L224 246 M320 112 L422 248" stroke="${u}" stroke-opacity="0.72" stroke-width="1.8" />
      ${[{x:140,y:146,r:20},{x:320,y:112,r:28},{x:500,y:152,r:20},{x:224,y:246,r:19},{x:422,y:248,r:22}].map((c,v)=>`
        <circle cx="${c.x}" cy="${c.y}" r="${c.r+10}" fill="${u}" fill-opacity="0.14" />
        <circle cx="${c.x}" cy="${c.y}" r="${c.r}" fill="var(--color-background-navy)" stroke="${v===1?u:"var(--color-background-mist)"}" stroke-width="2" />
        <circle cx="${c.x}" cy="${c.y}" r="5" fill="${v%2===0?u:d}" />
      `).join("")}
      <rect x="96" y="302" width="448" height="34" rx="12" fill="var(--color-background-navy)" fill-opacity="0.78" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      ${Array.from({length:18},(c,v)=>{const S=8+(l+v*11)%16;return`<rect x="${120+v*22}" y="${328-S}" width="11" height="${S}" rx="3" fill="${v%3===0?u:d}" fill-opacity="0.88" />`}).join("")}
    `;else if(t==="arcade-physics")g=`
      <rect x="116" y="78" width="408" height="248" rx="12" fill="var(--color-background-navy)" fill-opacity="0.78" stroke="var(--color-background-mist)" stroke-opacity="0.55" stroke-width="2" />
      <rect x="134" y="96" width="372" height="212" rx="8" stroke="${d}" stroke-opacity="0.4" stroke-dasharray="4 4" />
      <polyline points="158,258 242,152 338,228 452,134 486,184" stroke="${u}" stroke-width="2.4" fill="none" />
      <circle cx="242" cy="152" r="14" fill="${d}" fill-opacity="0.3" stroke="${d}" stroke-width="2" />
      <circle cx="338" cy="228" r="18" fill="${u}" fill-opacity="0.28" stroke="var(--color-background-mist)" stroke-width="2" />
      <circle cx="452" cy="134" r="11" fill="var(--color-accent-green)" />
      <rect x="164" y="132" width="38" height="14" rx="4" fill="${u}" />
      <rect x="210" y="132" width="38" height="14" rx="4" fill="${d}" />
      <rect x="256" y="132" width="38" height="14" rx="4" fill="var(--color-background-mist)" fill-opacity="0.85" />
      <rect x="272" y="274" width="96" height="12" rx="6" fill="var(--color-background-mist)" />
    `;else if(t==="audio-spectrum"){const p=Array.from({length:24},(c,v)=>{const S=28+(l+v*17)%108,E=96+v*19,P=248-S,w=v%3===0?u:d;return`<rect x="${E}" y="${P}" width="11" height="${S}" rx="5" fill="${w}" fill-opacity="0.82" />`}).join("");g=`
      <circle cx="320" cy="188" r="118" fill="url(#${h}-glow)" />
      <circle cx="320" cy="188" r="96" stroke="${d}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 4" />
      <circle cx="320" cy="188" r="64" stroke="var(--color-background-mist)" stroke-opacity="0.32" stroke-width="1.2" />
      ${p}
      <path d="M84 208 C176 112 248 274 320 184 C392 94 464 252 556 168" stroke="var(--color-background-mist)" stroke-width="2.4" fill="none" />
      <circle cx="320" cy="184" r="8" fill="var(--color-background-mist)" stroke="${u}" stroke-width="3" />
    `}else g=`
      <circle cx="320" cy="196" r="112" fill="url(#${h}-glow)" />
      <path d="M72 222 C164 106 238 296 320 184 C402 72 476 268 568 156" stroke="var(--color-background-mist)" stroke-width="3" fill="none" />
      <path d="M72 248 C164 138 238 318 320 212 C402 106 476 286 568 184" stroke="${d}" stroke-opacity="0.75" stroke-width="2" fill="none" />
      <path d="M72 196 C164 82 238 264 320 156 C402 48 476 238 568 128" stroke="${u}" stroke-opacity="0.65" stroke-width="1.8" fill="none" />
      <rect x="136" y="102" width="128" height="36" rx="12" fill="var(--color-background-navy)" fill-opacity="0.82" stroke="var(--color-background-mist)" stroke-opacity="0.4" />
      <text x="200" y="125" text-anchor="middle" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="13">SPRING z=0.85</text>
      <circle cx="320" cy="184" r="9" fill="${u}" stroke="var(--color-background-mist)" stroke-width="3" />
      <circle cx="456" cy="196" r="6" fill="var(--color-accent-green)" />
    `;return`
    <svg class="project-art__svg" viewBox="0 0 640 400" width="640" height="400" fill="none" role="img" aria-label="${kn(o??`${e} ${t} visual preview`)}">
      <defs>
        <linearGradient id="${h}-bg" x1="0" y1="0" x2="640" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-background-navy)" />
          <stop offset="56%" stop-color="var(--color-hologram-bottom)" />
          <stop offset="100%" stop-color="var(--color-background-slate)" />
        </linearGradient>
        <radialGradient id="${h}-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${d}" stop-opacity="0.45" />
          <stop offset="100%" stop-color="var(--color-background-navy)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" rx="12" fill="url(#${h}-bg)" />
      ${m.join("")}
      <path d="M24 44V24h20M596 24h20v20M24 356v20h20M596 376h20v-20" stroke="${d}" stroke-opacity="0.6" stroke-width="1.8" />
      ${g}
      <rect x="30" y="24" width="262" height="28" rx="12" fill="var(--color-background-navy)" fill-opacity="0.82" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      <circle cx="46" cy="38" r="4" fill="var(--color-accent-green)" />
      <text x="58" y="42" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="11.5" letter-spacing="0.06em">${kn(f)}</text>
      <text x="606" y="42" text-anchor="end" fill="var(--color-background-ice)" fill-opacity="0.8" font-family="var(--font-mono)" font-size="11.5">DH // 0${l%9+1}</text>
    </svg>
  `.trim()}const Hl={webgl:"webgl",nodejs:"node",motion:"motion"};class Vl{sectionEl;eyebrowTextEl;headingEl;bioWrapEl;statsGridEl;experienceTitleEl;experienceSubEl;experienceGridEl;tabsTitleEl;tabListEl;panelsWrapEl;locale;activeGroupIndex=0;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="about",this.sectionEl.className="section about",this.sectionEl.setAttribute("aria-labelledby","about-heading");const n=document.createElement("div");n.className="container";const r=document.createElement("div");r.className="section-header";const s=document.createElement("span");s.className="eyebrow eyebrow--on-dark";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),s.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="about-heading",this.headingEl.className="section-title section-title--on-dark",r.append(s,this.headingEl);const o=document.createElement("div");o.className="about__grid";const l=document.createElement("article");l.className="about__bio-card",this.bioWrapEl=document.createElement("div"),this.bioWrapEl.className="about__bio-list";const h=document.createElement("div");h.className="about__highlights";const u=document.createElement("span");u.className="about__highlight-pill",u.dataset.role="location-pill";const d=document.createElement("span");d.className="about__highlight-pill",d.textContent="AWS · Elasticsearch · Python · Java · AI Agents",h.append(u,d),this.statsGridEl=document.createElement("div"),this.statsGridEl.className="about__stats",l.append(this.bioWrapEl,h,this.statsGridEl);const f=document.createElement("div");f.className="about__visual-col";const m=document.createElement("div");m.className="about__emblem-card",m.innerHTML=Gl(),f.appendChild(m),o.append(l,f);const g=document.createElement("div");g.className="experience-panel";const _=document.createElement("div");_.className="experience-panel__header",this.experienceTitleEl=document.createElement("h3"),this.experienceTitleEl.className="experience-panel__title",this.experienceSubEl=document.createElement("p"),this.experienceSubEl.className="experience-panel__subtitle",_.append(this.experienceTitleEl,this.experienceSubEl),this.experienceGridEl=document.createElement("div"),this.experienceGridEl.className="experience-grid",g.append(_,this.experienceGridEl);const p=document.createElement("div");p.id="lab",p.className="skill-tabs";const c=document.createElement("div");c.className="skill-tabs__header",this.tabsTitleEl=document.createElement("h3"),this.tabsTitleEl.className="skill-tabs__title",this.tabListEl=document.createElement("div"),this.tabListEl.className="skill-tabs__list",this.tabListEl.setAttribute("role","tablist"),c.append(this.tabsTitleEl,this.tabListEl),this.panelsWrapEl=document.createElement("div"),p.append(c,this.panelsWrapEl),n.append(r,o,g,p),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.render()}setLocale(e){this.locale=e,this.render()}selectGroup(e,t=!1){const n=Jt.skillGroups;n.length!==0&&(this.activeGroupIndex=(e%n.length+n.length)%n.length,this.options.onSelectTabSound?.(),this.renderTabs(t))}render(){this.eyebrowTextEl.textContent=Jt.eyebrow[this.locale],this.headingEl.textContent=Jt.heading[this.locale];const e=this.sectionEl.querySelector('[data-role="location-pill"]');e&&(e.textContent=ht.location[this.locale]),this.bioWrapEl.innerHTML="",Jt.bio[this.locale].forEach((t,n)=>{const r=document.createElement("p");r.className=n===0?"about__bio-lead":"about__bio-copy",n>0&&(r.style.marginTop="var(--space-4)"),r.textContent=t,this.bioWrapEl.appendChild(r)}),this.statsGridEl.innerHTML="";for(const t of Jt.stats){const n=document.createElement("div");n.className="stat-card";const r=document.createElement("span");r.className="stat-card__value",r.textContent=t.value;const s=document.createElement("span");s.className="stat-card__label",s.textContent=t.label[this.locale],n.append(r,s),this.statsGridEl.appendChild(n)}this.experienceTitleEl.textContent=Jt.experienceTitle[this.locale],this.experienceSubEl.textContent=Jt.experienceSubtitle[this.locale],this.experienceGridEl.innerHTML="";for(const t of Jt.experiences){const n=document.createElement("article");n.className="experience-card";const r=document.createElement("div");r.className="experience-card__top";const s=document.createElement("span");s.className="experience-card__metric",s.textContent=t.metric;const a=document.createElement("span");a.className="experience-card__domain",a.textContent=t.domain,r.append(s,a);const o=document.createElement("p");o.className="experience-card__summary",o.textContent=t.summary[this.locale],n.append(r,o),this.experienceGridEl.appendChild(n)}this.tabsTitleEl.textContent=this.locale==="hi"?"तकनीकी स्टैक और क्षमताएँ":"Technical Stack & Capabilities",this.tabListEl.setAttribute("aria-label",this.locale==="hi"?"कौशल श्रेणियाँ":"Skill categories"),this.renderTabs(!1)}renderTabs(e){this.tabListEl.innerHTML="",this.panelsWrapEl.innerHTML="";const t=Jt.skillGroups;t.forEach((n,r)=>{const s=r===this.activeGroupIndex,a=`skill-tab-${n.id}`,o=`skill-panel-${n.id}`,l=document.createElement("button");l.type="button",l.id=a,l.className="skill-tabs__tab",l.setAttribute("role","tab"),l.setAttribute("aria-selected",String(s)),l.setAttribute("aria-controls",o),l.tabIndex=s?0:-1;const h=sa(Hl[n.iconKey],"tech-chip__icon"),u=document.createElement("span");u.textContent=n.title[this.locale],l.innerHTML=h,l.appendChild(u),l.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),l.addEventListener("click",()=>this.selectGroup(r,!1)),l.addEventListener("keydown",f=>{f.key==="ArrowRight"?(f.preventDefault(),this.selectGroup(r+1,!0)):f.key==="ArrowLeft"?(f.preventDefault(),this.selectGroup(r-1,!0)):f.key==="Home"?(f.preventDefault(),this.selectGroup(0,!0)):f.key==="End"&&(f.preventDefault(),this.selectGroup(t.length-1,!0))}),this.tabListEl.appendChild(l),e&&s&&l.focus();const d=document.createElement("div");d.id=o,d.className="skill-tabs__panel",d.setAttribute("role","tabpanel"),d.setAttribute("aria-labelledby",a),s||(d.hidden=!0);for(const f of n.skills){const m=document.createElement("div");m.className="skill-card";const g=document.createElement("div");g.className="skill-card__top";const _=document.createElement("span");_.className="skill-card__name-wrap",_.innerHTML=aa(f.name);const p=document.createElement("span");p.className="skill-card__name",p.textContent=f.name,_.appendChild(p);const c=document.createElement("span");c.className="skill-card__level",c.textContent=f.proficiency,g.append(_,c);const v=document.createElement("p");v.className="skill-card__detail",v.textContent=n.subtitle[this.locale],m.append(g,v),d.appendChild(m)}this.panelsWrapEl.appendChild(d)})}dispose(){this.sectionEl.remove()}}const Nr={en:{directTitle:"Direct contact (LinkedIn / GitHub)",copyEmail:"Copy LinkedIn URL",copiedEmail:"Copied to clipboard",socialTitle:"Profiles & live demos",sendAnother:"Send another inquiry",errorSummary:"Please fix the highlighted fields before sending.",resetForm:"Clear form"},hi:{directTitle:"सीधा संपर्क (LinkedIn / GitHub)",copyEmail:"LinkedIn कॉपी करें",copiedEmail:"क्लिपबोर्ड पर कॉपी हो गया",socialTitle:"ऑनलाइन प्रोफ़ाइल और लाइव डेमो",sendAnother:"एक और संदेश भेजें",errorSummary:"कृपया भेजने से पहले हाइलाइट किए गए फ़ील्ड ठीक करें।",resetForm:"फ़ॉर्म साफ़ करें"}};class Wl{sectionEl;eyebrowTextEl;headingEl;leadEl;formEl;nameLabelEl;nameInputEl;nameErrorEl;emailLabelEl;emailInputEl;emailErrorEl;scopeLabelEl;scopeSelectEl;messageLabelEl;messageInputEl;messageErrorEl;submitBtnEl;resetBtnEl;statusBannerEl;directTitleEl;copyBtnEl;copyStatusEl;socialTitleEl;socialListEl;locale;status="idle";copied=!1;copyTimer=null;submitTimer=null;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="contact",this.sectionEl.className="section contact",this.sectionEl.setAttribute("aria-labelledby","contact-heading");const n=document.createElement("div");n.className="container";const r=document.createElement("div");r.className="section-header";const s=document.createElement("span");s.className="eyebrow";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),s.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="contact-heading",this.headingEl.className="section-title",this.leadEl=document.createElement("p"),this.leadEl.className="section-lead",r.append(s,this.headingEl,this.leadEl);const o=document.createElement("div");o.className="contact__grid";const l=document.createElement("div");l.className="contact__form-card",this.formEl=document.createElement("form"),this.formEl.className="contact__form",this.formEl.noValidate=!0;const h=document.createElement("div");h.className="contact__row";const u=document.createElement("div");u.className="form-field",this.nameLabelEl=document.createElement("label"),this.nameLabelEl.className="form-label",this.nameLabelEl.htmlFor="contact-name",this.nameInputEl=document.createElement("input"),this.nameInputEl.id="contact-name",this.nameInputEl.name="name",this.nameInputEl.type="text",this.nameInputEl.required=!0,this.nameInputEl.className="form-input",this.nameInputEl.setAttribute("aria-describedby","contact-name-error"),this.nameErrorEl=document.createElement("span"),this.nameErrorEl.id="contact-name-error",this.nameErrorEl.className="form-error",this.nameErrorEl.setAttribute("aria-live","polite"),u.append(this.nameLabelEl,this.nameInputEl,this.nameErrorEl);const d=document.createElement("div");d.className="form-field",this.emailLabelEl=document.createElement("label"),this.emailLabelEl.className="form-label",this.emailLabelEl.htmlFor="contact-email",this.emailInputEl=document.createElement("input"),this.emailInputEl.id="contact-email",this.emailInputEl.name="email",this.emailInputEl.type="email",this.emailInputEl.required=!0,this.emailInputEl.className="form-input",this.emailInputEl.setAttribute("aria-describedby","contact-email-error"),this.emailErrorEl=document.createElement("span"),this.emailErrorEl.id="contact-email-error",this.emailErrorEl.className="form-error",this.emailErrorEl.setAttribute("aria-live","polite"),d.append(this.emailLabelEl,this.emailInputEl,this.emailErrorEl),h.append(u,d);const f=document.createElement("div");f.className="form-field",this.scopeLabelEl=document.createElement("label"),this.scopeLabelEl.className="form-label",this.scopeLabelEl.htmlFor="contact-scope",this.scopeSelectEl=document.createElement("select"),this.scopeSelectEl.id="contact-scope",this.scopeSelectEl.name="scope",this.scopeSelectEl.className="form-input",f.append(this.scopeLabelEl,this.scopeSelectEl);const m=document.createElement("div");m.className="form-field",this.messageLabelEl=document.createElement("label"),this.messageLabelEl.className="form-label",this.messageLabelEl.htmlFor="contact-message",this.messageInputEl=document.createElement("textarea"),this.messageInputEl.id="contact-message",this.messageInputEl.name="message",this.messageInputEl.required=!0,this.messageInputEl.className="form-textarea",this.messageInputEl.setAttribute("aria-describedby","contact-message-error"),this.messageErrorEl=document.createElement("span"),this.messageErrorEl.id="contact-message-error",this.messageErrorEl.className="form-error",this.messageErrorEl.setAttribute("aria-live","polite"),m.append(this.messageLabelEl,this.messageInputEl,this.messageErrorEl);const g=document.createElement("div");g.className="form-actions",this.submitBtnEl=document.createElement("button"),this.submitBtnEl.type="submit",this.submitBtnEl.className="btn btn--primary",this.submitBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.resetBtnEl=document.createElement("button"),this.resetBtnEl.type="button",this.resetBtnEl.className="btn btn--secondary btn--sm",this.resetBtnEl.addEventListener("click",()=>{this.options.onActionSound?.(),this.resetForm()}),g.append(this.submitBtnEl,this.resetBtnEl),this.statusBannerEl=document.createElement("div"),this.statusBannerEl.className="form-status",this.statusBannerEl.setAttribute("aria-live","polite"),this.statusBannerEl.hidden=!0,this.formEl.append(h,f,m,g,this.statusBannerEl),l.appendChild(this.formEl);const _=document.createElement("aside");_.className="contact__info-card";const p=document.createElement("div");p.className="contact__direct-box",this.directTitleEl=document.createElement("h3"),this.directTitleEl.className="project-modal__block-title";const c=document.createElement("p");c.className="contact__email-display",c.textContent=ht.linkedinHandle;const v=document.createElement("div");v.className="form-actions",this.copyBtnEl=document.createElement("button"),this.copyBtnEl.type="button",this.copyBtnEl.className="btn btn--secondary btn--sm",this.copyBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.copyBtnEl.addEventListener("click",()=>void this.copyEmail()),this.copyStatusEl=document.createElement("span"),this.copyStatusEl.className="font-mono text-xs text-positive",this.copyStatusEl.setAttribute("aria-live","polite"),v.append(this.copyBtnEl,this.copyStatusEl),p.append(this.directTitleEl,c,v),this.socialTitleEl=document.createElement("h3"),this.socialTitleEl.className="project-modal__block-title",this.socialListEl=document.createElement("div"),this.socialListEl.className="contact__social-list",_.append(p,this.socialTitleEl,this.socialListEl),o.append(l,_),n.append(r,o),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.nameInputEl.addEventListener("input",()=>this.clearFieldError("name")),this.emailInputEl.addEventListener("input",()=>this.clearFieldError("email")),this.messageInputEl.addEventListener("input",()=>this.clearFieldError("message")),this.formEl.addEventListener("submit",S=>void this.handleSubmit(S)),this.renderLocale()}setLocale(e){this.locale=e,this.renderLocale()}renderLocale(){const e=Nr[this.locale];this.eyebrowTextEl.textContent=vt.eyebrow[this.locale],this.headingEl.textContent=vt.heading[this.locale],this.leadEl.textContent=vt.description[this.locale],this.nameLabelEl.textContent=vt.fields.nameLabel[this.locale],this.nameInputEl.placeholder=vt.fields.namePlaceholder[this.locale],this.emailLabelEl.textContent=vt.fields.emailLabel[this.locale],this.emailInputEl.placeholder=vt.fields.emailPlaceholder[this.locale],this.scopeLabelEl.textContent=vt.fields.scopeLabel[this.locale];const t=this.scopeSelectEl.value;this.scopeSelectEl.innerHTML="";for(const n of vt.fields.scopeOptions){const r=document.createElement("option");r.value=n.value,r.textContent=n.label[this.locale],this.scopeSelectEl.appendChild(r)}t&&(this.scopeSelectEl.value=t),this.messageLabelEl.textContent=vt.fields.messageLabel[this.locale],this.messageInputEl.placeholder=vt.fields.messagePlaceholder[this.locale],this.resetBtnEl.textContent=e.resetForm,this.directTitleEl.textContent=e.directTitle,this.socialTitleEl.textContent=e.socialTitle,this.syncCopyButton(),this.syncSubmitButton(),this.renderSocialLinks(),this.status==="success"?this.renderStatusBanner("success"):this.status==="error"&&this.validateFields()}renderSocialLinks(){this.socialListEl.innerHTML="";const e=Ko.filter(t=>t.placements.includes("contact"));for(const t of e){const n=document.createElement("a");n.className="contact__social-link",n.href=t.href,n.setAttribute("aria-label",t.ariaLabel[this.locale]),t.external&&(n.target="_blank",n.rel="noopener noreferrer");const r=document.createElement("span");r.className="contact__social-meta",r.innerHTML=rt(Zo(t.id));const s=document.createElement("span");s.textContent=t.label,r.appendChild(s);const a=document.createElement("span");a.className="font-mono text-xs",a.textContent=t.handle,n.append(r,a),n.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.socialListEl.appendChild(n)}}clearFieldError(e){e==="name"?(this.nameInputEl.removeAttribute("aria-invalid"),this.nameErrorEl.textContent=""):e==="email"?(this.emailInputEl.removeAttribute("aria-invalid"),this.emailErrorEl.textContent=""):(this.messageInputEl.removeAttribute("aria-invalid"),this.messageErrorEl.textContent=""),this.status==="error"&&(this.statusBannerEl.hidden=!0,this.status="idle")}validateFields(){const e=vt.validationErrors;let t=!0;this.nameInputEl.value.trim()?(this.nameInputEl.removeAttribute("aria-invalid"),this.nameErrorEl.textContent=""):(this.nameInputEl.setAttribute("aria-invalid","true"),this.nameErrorEl.textContent=e.nameRequired[this.locale],t=!1);const r=this.emailInputEl.value.trim();return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r)?(this.emailInputEl.removeAttribute("aria-invalid"),this.emailErrorEl.textContent=""):(this.emailInputEl.setAttribute("aria-invalid","true"),this.emailErrorEl.textContent=e.emailInvalid[this.locale],t=!1),this.messageInputEl.value.trim().length<10?(this.messageInputEl.setAttribute("aria-invalid","true"),this.messageErrorEl.textContent=e.messageTooShort[this.locale],t=!1):(this.messageInputEl.removeAttribute("aria-invalid"),this.messageErrorEl.textContent=""),t}async handleSubmit(e){if(e.preventDefault(),this.status==="loading")return;if(!this.validateFields()){this.status="error",this.renderStatusBanner("error"),this.formEl.querySelector('[aria-invalid="true"]')?.focus();return}this.setLoading(!0);const t={name:this.nameInputEl.value.trim(),email:this.emailInputEl.value.trim(),scope:this.scopeSelectEl.value,message:this.messageInputEl.value.trim()};try{this.options.onSubmit?await this.options.onSubmit(t):await new Promise(n=>{this.submitTimer=window.setTimeout(n,650)}),this.setLoading(!1),this.status="success",this.options.onSuccessSound?.(),this.formEl.reset(),this.renderStatusBanner("success")}catch{this.setLoading(!1),this.status="error",this.renderStatusBanner("error")}}setLoading(e){this.status=e?"loading":"idle",this.nameInputEl.disabled=e,this.emailInputEl.disabled=e,this.scopeSelectEl.disabled=e,this.messageInputEl.disabled=e,this.submitBtnEl.disabled=e,this.resetBtnEl.disabled=e,e&&(this.statusBannerEl.hidden=!0),this.syncSubmitButton()}syncSubmitButton(){this.status==="loading"?this.submitBtnEl.innerHTML=`<span class="form-spinner" aria-hidden="true"></span><span>${vt.submittingLabel[this.locale]}</span>`:this.submitBtnEl.innerHTML=`<span>${vt.submitLabel[this.locale]}</span>${rt("arrow-right")}`}renderStatusBanner(e){const t=Nr[this.locale];if(this.statusBannerEl.hidden=!1,this.statusBannerEl.className=`form-status form-status--${e}`,this.statusBannerEl.innerHTML="",e==="error"){this.statusBannerEl.setAttribute("role","alert"),this.statusBannerEl.textContent=t.errorSummary;return}this.statusBannerEl.setAttribute("role","status");const n=document.createElement("p");n.textContent=vt.successMessage[this.locale];const r=document.createElement("button");r.type="button",r.className="btn btn--secondary btn--sm",r.textContent=t.sendAnother,r.addEventListener("click",()=>{this.resetForm(),this.nameInputEl.focus()}),this.statusBannerEl.append(n,r)}resetForm(){this.formEl.reset(),this.clearFieldError("name"),this.clearFieldError("email"),this.clearFieldError("message"),this.status="idle",this.statusBannerEl.hidden=!0,this.syncSubmitButton()}async copyEmail(){this.options.onActionSound?.();try{navigator.clipboard?.writeText&&await navigator.clipboard.writeText(ht.linkedinUrl),this.copied=!0,this.syncCopyButton(),this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copied=!1,this.syncCopyButton()},2200)}catch{this.copyStatusEl.textContent=ht.linkedinUrl}}syncCopyButton(){const e=Nr[this.locale];this.copied?(this.copyBtnEl.innerHTML=`${rt("check")}<span>${e.copiedEmail}</span>`,this.copyStatusEl.textContent=e.copiedEmail):(this.copyBtnEl.innerHTML=`${rt("copy")}<span>${e.copyEmail}</span>`,this.copyStatusEl.textContent="")}dispose(){this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.submitTimer!==null&&window.clearTimeout(this.submitTimer),this.sectionEl.remove()}}const Na={en:{navHeading:"Navigation",connectHeading:"Connect",controlsHeading:"Scene controls",pauseWebgl:"Pause WebGL scene",resumeWebgl:"Resume WebGL scene",backToTop:"Back to top"},hi:{navHeading:"नेविगेशन",connectHeading:"जुड़ें",controlsHeading:"दृश्य नियंत्रण",pauseWebgl:"WebGL दृश्य रोकें",resumeWebgl:"WebGL दृश्य शुरू करें",backToTop:"ऊपर जाएँ"}};class Xl{footerEl;taglineEl;navHeadingEl;navListEl;connectHeadingEl;socialListEl;controlsHeadingEl;webglToggleBtn;backToTopBtn;copyrightEl;locationEl;locale;webglPaused;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.webglPaused=t.webglPaused??!1,this.footerEl=document.createElement("footer"),this.footerEl.className="site-footer";const n=document.createElement("div");n.className="container";const r=document.createElement("div");r.className="footer__grid";const s=document.createElement("div");s.className="footer__brand";const a=document.createElement("div");a.className="footer__brand-row",a.innerHTML=ra();const o=document.createElement("span");o.className="footer__brand-title",o.textContent=ht.shortTitle,a.appendChild(o),this.taglineEl=document.createElement("p"),this.taglineEl.className="footer__tagline",s.append(a,this.taglineEl);const l=document.createElement("div");this.navHeadingEl=document.createElement("h2"),this.navHeadingEl.className="footer__col-title",this.navListEl=document.createElement("ul"),this.navListEl.className="footer__links",l.append(this.navHeadingEl,this.navListEl);const h=document.createElement("div");h.className="footer__controls",this.connectHeadingEl=document.createElement("h2"),this.connectHeadingEl.className="footer__col-title",this.socialListEl=document.createElement("ul"),this.socialListEl.className="footer__links",this.controlsHeadingEl=document.createElement("h2"),this.controlsHeadingEl.className="footer__col-title",this.controlsHeadingEl.style.marginTop="var(--space-4)",this.webglToggleBtn=document.createElement("button"),this.webglToggleBtn.type="button",this.webglToggleBtn.className="btn btn--ghost-dark btn--sm",this.webglToggleBtn.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.webglToggleBtn.addEventListener("click",()=>{this.options.onActionSound?.();const d=this.options.onToggleWebGL?.(),f=typeof d=="boolean"?d:!this.webglPaused;this.setWebGLPaused(f)}),this.backToTopBtn=document.createElement("button"),this.backToTopBtn.type="button",this.backToTopBtn.className="btn btn--ghost-dark btn--sm",this.backToTopBtn.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.backToTopBtn.addEventListener("click",()=>{if(this.options.onActionSound?.(),this.options.onBackToTop)this.options.onBackToTop();else{const d=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:0,behavior:d?"auto":"smooth"})}}),h.append(this.connectHeadingEl,this.socialListEl,this.controlsHeadingEl,this.webglToggleBtn,this.backToTopBtn),r.append(s,l,h);const u=document.createElement("div");u.className="footer__bottom",this.copyrightEl=document.createElement("span"),this.locationEl=document.createElement("span"),u.append(this.copyrightEl,this.locationEl),n.append(r,u),this.footerEl.appendChild(n),e.appendChild(this.footerEl),this.render()}setLocale(e){this.locale=e,this.render()}setWebGLPaused(e){this.webglPaused=e,this.syncWebGLButton()}render(){const e=Na[this.locale];this.taglineEl.textContent=ht.tagline[this.locale],this.navHeadingEl.textContent=e.navHeading,this.connectHeadingEl.textContent=e.connectHeading,this.controlsHeadingEl.textContent=e.controlsHeading,this.copyrightEl.textContent=ht.copyright[this.locale],this.locationEl.textContent=ht.location[this.locale],this.navListEl.innerHTML="";for(const n of mr){const r=document.createElement("li"),s=document.createElement("a");s.className="footer__link",s.href=n.href,s.textContent=n.label[this.locale],s.addEventListener("click",a=>{this.options.onNavigate&&(a.preventDefault(),this.options.onNavigate(n.id,n.href))}),r.appendChild(s),this.navListEl.appendChild(r)}this.socialListEl.innerHTML="";const t=Ko.filter(n=>n.placements.includes("footer"));for(const n of t){const r=document.createElement("li"),s=document.createElement("a");s.className="footer__link",s.href=n.href,s.setAttribute("aria-label",n.ariaLabel[this.locale]),n.external&&(s.target="_blank",s.rel="noopener noreferrer"),s.innerHTML=`${rt(Zo(n.id))}<span>${n.label}</span>`,r.appendChild(s),this.socialListEl.appendChild(r)}this.backToTopBtn.innerHTML=`${rt("arrow-up")}<span>${e.backToTop}</span>`,this.syncWebGLButton()}syncWebGLButton(){const e=Na[this.locale];this.webglToggleBtn.setAttribute("aria-pressed",String(this.webglPaused)),this.webglToggleBtn.innerHTML=this.webglPaused?`${rt("play")}<span>${e.resumeWebgl}</span>`:`${rt("pause")}<span>${e.pauseWebgl}</span>`}dispose(){this.footerEl.remove()}}const ql={en:{on:"Sound on",off:"Sound off",ariaOn:"Mute ambient audio and UI sound effects",ariaOff:"Enable ambient audio and UI sound effects"},hi:{on:"ध्वनि चालू",off:"ध्वनि बंद",ariaOn:"एम्बिएंट ऑडियो और ध्वनि प्रभाव म्यूट करें",ariaOff:"एम्बिएंट ऑडियो और ध्वनि प्रभाव चालू करें"}};class $l{headerEl;drawerEl;drawerPanelEl;navLinkEls=new Map;mobileLinkEls=new Map;langBtns=new Map;soundBtns=[];mobileToggleBtn;drawerCloseBtn;brandRoleEl;locale;soundEnabled;activeSection;drawerOpen=!1;previousFocused=null;options;handleScrollBound=()=>this.onScroll();handleKeyDownBound=e=>this.onKeyDown(e);constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.soundEnabled=t.soundEnabled??!1,this.activeSection=t.activeSection??"home",this.headerEl=document.createElement("header"),this.headerEl.className="site-header";const n=document.createElement("div");n.className="container site-header__inner";const r=document.createElement("a");r.className="brand-link",r.href="#home",r.setAttribute("aria-label",`${ht.shortTitle} — ${ht.subtitle}`),r.innerHTML=ra();const s=document.createElement("span");s.className="brand-link__text";const a=document.createElement("span");a.className="brand-link__name",a.textContent=ht.shortTitle,this.brandRoleEl=document.createElement("span"),this.brandRoleEl.className="brand-link__role",this.brandRoleEl.textContent=ht.brandRole,s.append(a,this.brandRoleEl),r.appendChild(s),r.addEventListener("click",c=>{this.handleNavClick(c,"home","#home")});const o=document.createElement("nav");o.className="header-nav",o.setAttribute("aria-label","Primary navigation");const l=document.createElement("ul");l.className="header-nav__list";for(const c of mr){const v=document.createElement("li"),S=document.createElement("a");S.className="header-nav__link",S.href=c.href,S.dataset.section=c.id,S.textContent=c.label[this.locale],S.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),S.addEventListener("click",E=>this.handleNavClick(E,c.id,c.href)),this.navLinkEls.set(c.id,S),v.appendChild(S),l.appendChild(v)}o.appendChild(l);const h=document.createElement("div");h.className="header-controls";const u=this.createLangSwitcher(),d=this.createSoundButton();this.mobileToggleBtn=document.createElement("button"),this.mobileToggleBtn.type="button",this.mobileToggleBtn.className="icon-btn mobile-menu-btn",this.mobileToggleBtn.setAttribute("aria-expanded","false"),this.mobileToggleBtn.setAttribute("aria-controls","mobile-nav-drawer"),this.mobileToggleBtn.setAttribute("aria-label","Open navigation menu"),this.mobileToggleBtn.innerHTML=rt("menu"),this.mobileToggleBtn.addEventListener("click",()=>this.openDrawer()),h.append(u,d,this.mobileToggleBtn),n.append(r,o,h),this.headerEl.appendChild(n),this.drawerEl=document.createElement("div"),this.drawerEl.id="mobile-nav-drawer",this.drawerEl.className="mobile-drawer",this.drawerEl.setAttribute("role","dialog"),this.drawerEl.setAttribute("aria-modal","true"),this.drawerEl.setAttribute("aria-label","Mobile navigation"),this.drawerEl.setAttribute("aria-hidden","true"),this.drawerEl.addEventListener("click",c=>{c.target===this.drawerEl&&this.closeDrawer()}),this.drawerPanelEl=document.createElement("div"),this.drawerPanelEl.className="mobile-drawer__panel";const f=document.createElement("div");f.className="mobile-drawer__top";const m=document.createElement("span");m.className="brand-link__name",m.textContent=ht.shortTitle,this.drawerCloseBtn=document.createElement("button"),this.drawerCloseBtn.type="button",this.drawerCloseBtn.className="icon-btn",this.drawerCloseBtn.setAttribute("aria-label","Close navigation menu"),this.drawerCloseBtn.innerHTML=rt("close"),this.drawerCloseBtn.addEventListener("click",()=>this.closeDrawer()),f.append(m,this.drawerCloseBtn);const g=document.createElement("nav");g.className="mobile-drawer__nav",g.setAttribute("aria-label","Mobile sections");for(const c of mr){const v=document.createElement("a");v.className="mobile-drawer__link",v.href=c.href,v.innerHTML=`<span>${c.label[this.locale]}</span><span class="font-mono text-xs text-muted">${c.indexCode}</span>`,v.addEventListener("click",S=>{this.closeDrawer(),this.handleNavClick(S,c.id,c.href)}),this.mobileLinkEls.set(c.id,v),g.appendChild(v)}const _=document.createElement("div");_.className="mobile-drawer__footer";const p=this.createSoundButton();_.append(p),this.drawerPanelEl.append(f,g,_),this.drawerEl.appendChild(this.drawerPanelEl),e.append(this.headerEl,this.drawerEl),this.syncActiveNav(),this.syncSoundButtons(),this.syncLanguageButtons(),window.addEventListener("scroll",this.handleScrollBound,{passive:!0}),document.addEventListener("keydown",this.handleKeyDownBound),this.onScroll()}createLangSwitcher(){const e=document.createElement("div");return e.className="lang-switch",e.setAttribute("role","group"),e.setAttribute("aria-label","Language switcher"),["en","hi"].forEach(t=>{const n=ht.languageToggle[t],r=document.createElement("button");r.type="button",r.className="lang-switch__btn",r.textContent=n.shortLabel,r.setAttribute("aria-label",n.ariaLabel),r.setAttribute("aria-pressed",String(this.locale===t)),r.addEventListener("click",()=>{this.locale!==t&&(this.setLocale(t),this.options.onLocaleChange?.(t))}),this.langBtns.set(t,r),e.appendChild(r)}),e}createSoundButton(){const e=document.createElement("button");return e.type="button",e.className="icon-btn sound-toggle",e.addEventListener("click",()=>{const t=this.options.onToggleSound?.(),n=typeof t=="boolean"?t:!this.soundEnabled;this.setSoundEnabled(n)}),this.soundBtns.push(e),e}handleNavClick(e,t,n){this.setActiveSection(t),this.options.onNavigate&&(e.preventDefault(),this.options.onNavigate(t,n))}setLocale(e){this.locale=e;for(const t of mr){const n=this.navLinkEls.get(t.id);n&&(n.textContent=t.label[e]);const r=this.mobileLinkEls.get(t.id);r&&(r.innerHTML=`<span>${t.label[e]}</span><span class="font-mono text-xs text-muted">${t.indexCode}</span>`)}this.syncLanguageButtons(),this.syncSoundButtons()}setSoundEnabled(e){this.soundEnabled=e,this.syncSoundButtons()}setActiveSection(e){this.activeSection=e,this.syncActiveNav()}syncActiveNav(){this.navLinkEls.forEach((e,t)=>{const n=t===this.activeSection;e.classList.toggle("header-nav__link--active",n),n?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")})}syncLanguageButtons(){this.langBtns.forEach((e,t)=>{e.setAttribute("aria-pressed",String(this.locale===t))})}syncSoundButtons(){const e=ql[this.locale],t=rt(this.soundEnabled?"sound-on":"sound-off"),n=this.soundEnabled?e.on:e.off,r=this.soundEnabled?e.ariaOn:e.ariaOff;for(const s of this.soundBtns)s.setAttribute("aria-pressed",String(this.soundEnabled)),s.setAttribute("aria-label",r),s.innerHTML=`${t}<span class="sound-toggle__label">${n}</span>`}openDrawer(){this.drawerOpen||(this.drawerOpen=!0,this.previousFocused=document.activeElement,this.drawerEl.classList.add("mobile-drawer--open"),this.drawerEl.setAttribute("aria-hidden","false"),this.mobileToggleBtn.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden",this.drawerCloseBtn.focus())}closeDrawer(){this.drawerOpen&&(this.drawerOpen=!1,this.drawerEl.classList.remove("mobile-drawer--open"),this.drawerEl.setAttribute("aria-hidden","true"),this.mobileToggleBtn.setAttribute("aria-expanded","false"),document.body.style.overflow="",this.previousFocused?.focus(),this.previousFocused=null)}onKeyDown(e){if(this.drawerOpen){if(e.key==="Escape"){e.preventDefault(),this.closeDrawer();return}if(e.key==="Tab"){const t=Array.from(this.drawerPanelEl.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(t.length===0)return;const n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}}}onScroll(){const e=window.scrollY>16;this.headerEl.classList.toggle("site-header--scrolled",e)}dispose(){window.removeEventListener("scroll",this.handleScrollBound),document.removeEventListener("keydown",this.handleKeyDownBound),this.drawerOpen&&(document.body.style.overflow=""),this.headerEl.remove(),this.drawerEl.remove()}}class Yl{sectionEl;canvasLayerEl;subheadlineEl;primaryBtnEl;secondaryBtnEl;telemetryReadoutEl;scrollLabelEl;availabilityEl;locale;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="home",this.sectionEl.className="hero",this.sectionEl.setAttribute("aria-labelledby","hero-heading"),this.canvasLayerEl=document.createElement("div"),this.canvasLayerEl.className="hero__canvas-layer",this.canvasLayerEl.setAttribute("aria-hidden","true");const n=document.createElement("div");n.className="container hero__container";const r=document.createElement("div");r.className="hero__content";const s=document.createElement("span");s.className="eyebrow",s.innerHTML=`<span class="eyebrow__dot eyebrow__dot--live" aria-hidden="true"></span><span>${_t.eyebrow}</span>`;const a=document.createElement("h1");a.id="hero-heading",a.className="hero__heading",a.innerHTML=`${_t.headline}<span class="hero__heading-accent">.</span>`,this.subheadlineEl=document.createElement("p"),this.subheadlineEl.className="hero__lead",this.subheadlineEl.textContent=_t.subheadline[this.locale];const o=document.createElement("div");o.className="hero__actions",this.primaryBtnEl=document.createElement("a"),this.primaryBtnEl.id=_t.primaryCta.id,this.primaryBtnEl.className="btn btn--primary",this.primaryBtnEl.href=_t.primaryCta.href,this.primaryBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.primaryBtnEl.addEventListener("click",p=>{this.options.onActionSound?.(),this.options.onNavigate&&(p.preventDefault(),this.options.onNavigate(_t.primaryCta.href))}),this.secondaryBtnEl=document.createElement("a"),this.secondaryBtnEl.id=_t.secondaryCta.id,this.secondaryBtnEl.className="btn btn--secondary",this.secondaryBtnEl.href=_t.secondaryCta.href,this.secondaryBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.secondaryBtnEl.addEventListener("click",p=>{this.options.onActionSound?.(),this.options.onNavigate&&(p.preventDefault(),this.options.onNavigate(_t.secondaryCta.href))}),o.append(this.primaryBtnEl,this.secondaryBtnEl);const l=document.createElement("div");l.className="hero__scroll-wrap";const h=document.createElement("a");h.className="scroll-indicator",h.href="#about",h.addEventListener("click",p=>{this.options.onActionSound?.(),this.options.onNavigate&&(p.preventDefault(),this.options.onNavigate("#about"))});const u=document.createElement("span");u.className="scroll-indicator__mouse",u.setAttribute("aria-hidden","true");const d=document.createElement("span");d.className="scroll-indicator__dot",u.appendChild(d),this.scrollLabelEl=document.createElement("span"),this.scrollLabelEl.className="scroll-indicator__text",this.scrollLabelEl.textContent=_t.scrollHint[this.locale],h.append(u,this.scrollLabelEl),l.appendChild(h),r.append(s,a,this.subheadlineEl,o,l);const f=document.createElement("div");f.className="hero__aside";const m=document.createElement("div");m.className="hero__telemetry";const g=document.createElement("span");g.className="hero__telemetry-badge",g.innerHTML=sa("shader","holo-badge__svg");const _=document.createElement("div");_.className="hero__telemetry-meta",this.availabilityEl=document.createElement("span"),this.availabilityEl.className="hero__telemetry-title",this.availabilityEl.textContent=ht.availabilityBadge[this.locale],this.telemetryReadoutEl=document.createElement("span"),this.telemetryReadoutEl.className="hero__telemetry-readout",this.telemetryReadoutEl.textContent=_t.telemetryReadout,_.append(this.availabilityEl,this.telemetryReadoutEl),m.append(g,_),f.appendChild(m),n.append(r,f),this.sectionEl.append(this.canvasLayerEl,n),e.appendChild(this.sectionEl),this.renderLocaleStrings()}getCanvasHost(){return this.canvasLayerEl}setTelemetry(e){this.telemetryReadoutEl.textContent=e}setLocale(e){this.locale=e,this.renderLocaleStrings()}renderLocaleStrings(){this.subheadlineEl.textContent=_t.subheadline[this.locale],this.primaryBtnEl.innerHTML=`<span>${_t.primaryCta.label[this.locale]}</span>${rt("arrow-right")}`,this.secondaryBtnEl.innerHTML=`<span>${_t.secondaryCta.label[this.locale]}</span>${rt("mail")}`,this.scrollLabelEl.textContent=_t.scrollHint[this.locale],this.availabilityEl.textContent=ht.availabilityBadge[this.locale]}dispose(){this.sectionEl.remove()}}const Ua={en:["Initializing WebGL context…","Compiling GLSL hologram shaders…","Ready for interaction"],hi:["WebGL संदर्भ प्रारंभ हो रहा है…","GLSL होलोग्राम शेडर संकलित हो रहे हैं…","इंटरैक्शन के लिए तैयार"]};class jl{root;fillEl;percentEl;statusEl;trackEl;subtitleEl;locale;progress=0;completed=!1;disposed=!1;rafId=null;hideTimer=null;onComplete;constructor(e,t={}){this.locale=t.locale??"en",this.onComplete=t.onComplete,this.root=document.createElement("div"),this.root.className="preloader",this.root.setAttribute("role","status"),this.root.setAttribute("aria-live","polite");const n=document.createElement("div");n.className="preloader__panel";const r=document.createElement("div");r.className="preloader__brand",r.innerHTML=ra("brand-mark__svg");const s=document.createElement("div"),a=document.createElement("p");a.className="preloader__title",a.textContent=ht.shortTitle,this.subtitleEl=document.createElement("p"),this.subtitleEl.className="preloader__subtitle",this.subtitleEl.textContent="HOLOGRAM // BOOT",s.append(a,this.subtitleEl);const o=document.createElement("span");o.innerHTML=sa("webgl","holo-badge__svg"),r.append(s,o);const l=document.createElement("div");l.className="preloader__progress-wrap",this.trackEl=document.createElement("div"),this.trackEl.className="preloader__track",this.trackEl.setAttribute("role","progressbar"),this.trackEl.setAttribute("aria-valuemin","0"),this.trackEl.setAttribute("aria-valuemax","100"),this.trackEl.setAttribute("aria-valuenow","0"),this.fillEl=document.createElement("div"),this.fillEl.className="preloader__fill",this.trackEl.appendChild(this.fillEl);const h=document.createElement("div");h.className="preloader__meta",this.statusEl=document.createElement("span"),this.statusEl.textContent=Ua[this.locale][0],this.percentEl=document.createElement("span"),this.percentEl.className="preloader__percent",this.percentEl.textContent="0%",h.append(this.statusEl,this.percentEl),l.append(this.trackEl,h),n.append(r,l),this.root.appendChild(n),e.appendChild(this.root)}setLocale(e){this.locale=e,this.updateStatusForProgress(this.progress)}setProgress(e,t){if(this.disposed)return;const n=Math.max(0,Math.min(100,Math.round(e)));this.progress=n,this.fillEl.style.width=`${n}%`,this.percentEl.textContent=`${n}%`,this.trackEl.setAttribute("aria-valuenow",String(n)),t?this.statusEl.textContent=t:this.updateStatusForProgress(n)}updateStatusForProgress(e){const t=Ua[this.locale];e>=98?this.statusEl.textContent=t[2]:e>=42?this.statusEl.textContent=t[1]:this.statusEl.textContent=t[0]}runAutoSequence(e=750){return this.disposed||this.completed?Promise.resolve():typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||e<=0?(this.setProgress(100),this.complete()):new Promise(n=>{const r=performance.now(),s=a=>{if(this.disposed||this.completed){n();return}const o=Math.min(1,(a-r)/e),l=1-Math.pow(1-o,3);this.setProgress(l*100),o<1?this.rafId=requestAnimationFrame(s):(this.rafId=null,this.complete().then(n))};this.rafId=requestAnimationFrame(s)})}complete(){return this.disposed||this.completed?Promise.resolve():(this.completed=!0,this.setProgress(100),new Promise(e=>{this.root.classList.add("preloader--hidden"),this.root.setAttribute("aria-hidden","true"),this.hideTimer=window.setTimeout(()=>{this.disposed||(this.root.style.display="none",this.onComplete?.()),e()},520)}))}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.hideTimer!==null&&(window.clearTimeout(this.hideTimer),this.hideTimer=null),this.root.remove()}}const Kl={en:{closeAria:"Close case study dialog",prevFrameAria:"Previous visual frame",nextFrameAria:"Next visual frame",challengeTitle:"Engineering challenge",solutionTitle:"Architecture & solution",liveCta:"Open live demo",repoCta:"View source",closeBtn:"Close"},hi:{closeAria:"केस स्टडी संवाद बंद करें",prevFrameAria:"पिछला दृश्य",nextFrameAria:"अगला दृश्य",challengeTitle:"इंजीनियरिंग चुनौती",solutionTitle:"आर्किटेक्चर और समाधान",liveCta:"लाइव डेमो खोलें",repoCta:"सोर्स कोड देखें",closeBtn:"बंद करें"}};class Zl{backdropEl;dialogEl;locale;currentProject=null;activeFrameIndex=0;triggerElement=null;options;handleKeyDownBound=e=>this.onKeyDown(e);constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.backdropEl=document.createElement("div"),this.backdropEl.className="modal-backdrop",this.backdropEl.setAttribute("aria-hidden","true"),this.backdropEl.addEventListener("click",n=>{n.target===this.backdropEl&&this.close()}),this.dialogEl=document.createElement("div"),this.dialogEl.className="project-modal",this.dialogEl.setAttribute("role","dialog"),this.dialogEl.setAttribute("aria-modal","true"),this.dialogEl.setAttribute("aria-labelledby","project-modal-title"),this.dialogEl.setAttribute("aria-describedby","project-modal-summary"),this.backdropEl.appendChild(this.dialogEl),e.appendChild(this.backdropEl),document.addEventListener("keydown",this.handleKeyDownBound)}isOpen(){return this.currentProject!==null}setLocale(e){this.locale=e,this.currentProject&&this.render()}open(e,t){this.triggerElement=t??document.activeElement,this.currentProject=e,this.activeFrameIndex=0,this.render(),this.backdropEl.classList.add("modal-backdrop--open"),this.backdropEl.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",this.dialogEl.querySelector('[data-role="modal-close"]')?.focus()}close(){this.currentProject&&(this.options.onActionSound?.(),this.currentProject=null,this.backdropEl.classList.remove("modal-backdrop--open"),this.backdropEl.setAttribute("aria-hidden","true"),document.body.style.overflow="",this.triggerElement?.focus(),this.triggerElement=null,this.options.onClose?.())}setFrame(e){if(!this.currentProject)return;const t=this.currentProject.visualTheme.gallery;t.length!==0&&(this.activeFrameIndex=(e%t.length+t.length)%t.length,this.options.onActionSound?.(),this.render())}render(){const e=this.currentProject;if(!e)return;const t=Kl[this.locale],n=e.visualTheme.gallery,r=n[this.activeFrameIndex]??n[0];this.dialogEl.innerHTML="";const s=document.createElement("div");s.className="project-modal__header";const a=document.createElement("div");a.className="project-modal__title-wrap";const o=document.createElement("span");o.className="eyebrow",o.textContent=`${e.indexCode} · ${e.category} · ${e.year} · ${e.role[this.locale]}`;const l=document.createElement("h2");l.id="project-modal-title",l.className="project-modal__title",l.textContent=e.title;const h=document.createElement("p");h.id="project-modal-summary",h.className="section-lead",h.textContent=e.summary[this.locale],a.append(o,l,h);const u=document.createElement("button");u.type="button",u.className="icon-btn",u.dataset.role="modal-close",u.setAttribute("aria-label",t.closeAria),u.innerHTML=rt("close"),u.addEventListener("click",()=>this.close()),s.append(a,u);const d=document.createElement("div");d.className="project-modal__gallery";const f=document.createElement("div");if(f.className="project-modal__stage",r&&(f.innerHTML=ps({projectId:`${e.id}-${r.id}`,pattern:e.visualTheme.pattern,variant:r.variant,primaryToken:r.primaryToken,secondaryToken:r.secondaryToken,badgeText:`${r.title[this.locale].toUpperCase()} · ${r.highlightMetric}`,altText:`${r.title[this.locale]}: ${r.caption[this.locale]}`})),n.length>1){const F=document.createElement("div");F.className="project-modal__stage-nav";const k=document.createElement("button");k.type="button",k.className="icon-btn project-modal__nav-btn",k.setAttribute("aria-label",t.prevFrameAria),k.innerHTML=rt("chevron-left"),k.addEventListener("click",()=>this.setFrame(this.activeFrameIndex-1));const H=document.createElement("button");H.type="button",H.className="icon-btn project-modal__nav-btn",H.setAttribute("aria-label",t.nextFrameAria),H.innerHTML=rt("chevron-right"),H.addEventListener("click",()=>this.setFrame(this.activeFrameIndex+1)),F.append(k,H),f.appendChild(F)}const m=document.createElement("p");m.className="project-modal__block-copy",r&&(m.textContent=`${r.title[this.locale]} — ${r.caption[this.locale]}`);const g=document.createElement("div");g.className="project-modal__thumbs",n.forEach((F,k)=>{const H=document.createElement("button");H.type="button",H.className="project-modal__thumb-btn",H.setAttribute("aria-pressed",String(k===this.activeFrameIndex));const X=document.createElement("div");X.innerHTML=ps({projectId:`${e.id}-${F.id}`,pattern:e.visualTheme.pattern,variant:F.variant,primaryToken:F.primaryToken,secondaryToken:F.secondaryToken,badgeText:F.highlightMetric});const j=document.createElement("span");j.className="project-modal__thumb-caption",j.textContent=F.title[this.locale],H.append(X,j),H.addEventListener("click",()=>this.setFrame(k)),g.appendChild(H)}),d.append(f,m,g);const _=document.createElement("div");_.className="project-modal__metrics";for(const F of e.metrics){const k=document.createElement("div");k.className="modal-metric";const H=document.createElement("span");H.className="modal-metric__value",H.textContent=F.value;const X=document.createElement("span");X.className="modal-metric__label",X.textContent=F.label[this.locale],k.append(H,X),_.appendChild(k)}const p=document.createElement("div");p.className="project-modal__details";const c=document.createElement("div");c.className="project-modal__block";const v=document.createElement("h3");v.className="project-modal__block-title",v.textContent=t.challengeTitle;const S=document.createElement("p");S.className="project-modal__block-copy",S.textContent=e.challenge[this.locale],c.append(v,S);const E=document.createElement("div");E.className="project-modal__block";const P=document.createElement("h3");P.className="project-modal__block-title",P.textContent=t.solutionTitle;const w=document.createElement("p");w.className="project-modal__block-copy",w.textContent=e.solution[this.locale],E.append(P,w),p.append(c,E);const A=document.createElement("div");A.className="project-card__stack",A.style.paddingInline="0";for(const F of e.stack){const k=document.createElement("span");k.className="stack-chip",k.innerHTML=aa(F);const H=document.createElement("span");H.textContent=F,k.appendChild(H),A.appendChild(k)}const C=document.createElement("div");C.className="project-modal__footer";const M=document.createElement("div");M.className="project-modal__links";const x=document.createElement("a");x.className="btn btn--primary btn--sm",x.href=e.liveUrl,x.target="_blank",x.rel="noopener noreferrer",x.innerHTML=`<span>${t.liveCta}</span>${rt("arrow-up-right")}`;const R=document.createElement("a");R.className="btn btn--secondary btn--sm",R.href=e.repoUrl,R.target="_blank",R.rel="noopener noreferrer",R.innerHTML=`${rt("github")}<span>${t.repoCta}</span>`,M.append(x,R);const B=document.createElement("button");B.type="button",B.className="btn btn--secondary btn--sm",B.textContent=t.closeBtn,B.addEventListener("click",()=>this.close()),C.append(M,B),this.dialogEl.append(s,d,_,p,A,C)}onKeyDown(e){if(this.currentProject){if(e.key==="Escape"){e.preventDefault(),this.close();return}if(e.key==="Tab"){const t=Array.from(this.dialogEl.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(t.length===0)return;const n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}}}dispose(){document.removeEventListener("keydown",this.handleKeyDownBound),this.currentProject&&(document.body.style.overflow=""),this.backdropEl.remove()}}const Jl=["All","Cloud & AI","Full-Stack","ML & Systems"],Bi={en:{eyebrow:"GITHUB PROJECTS",heading:"Selected engineering & AI projects.",lead:"Production-inspired autonomous SRE agents, IoT computer vision, Spring Boot backends, and full-stack apps from github.com/SupriyaDutta167.",allLabel:"All",inspectBtn:"Inspect case study",liveLabel:"Live",repoLabel:"Code",showing:(i,e)=>`Showing ${i} of ${e} projects`,emptyTitle:"No projects match this filter",emptyBody:"Reset the category filter to view all Cloud & AI, Full-Stack, and ML & Systems projects.",resetFilter:"Reset filters"},hi:{eyebrow:"GITHUB प्रोजेक्ट्स",heading:"चयनित इंजीनियरिंग और AI प्रोजेक्ट्स।",lead:"github.com/SupriyaDutta167 से स्वायत्त SRE एजेंट, IoT कंप्यूटर विज़न, Spring Boot बैकएंड और फुल-स्टैक एप्लिकेशन।",allLabel:"सभी",inspectBtn:"केस स्टडी देखें",liveLabel:"लाइव",repoLabel:"कोड",showing:(i,e)=>`${e} में से ${i} प्रोजेक्ट्स दिखाए जा रहे हैं`,emptyTitle:"इस फ़िल्टर से कोई प्रोजेक्ट मेल नहीं खाता",emptyBody:"सभी Cloud & AI, Full-Stack और ML & Systems प्रोजेक्ट्स देखने के लिए फ़िल्टर रीसेट करें।",resetFilter:"फ़िल्टर रीसेट करें"}};class Ql{sectionEl;eyebrowTextEl;headingEl;leadEl;filtersWrapEl;statusEl;gridEl;locale;activeFilter;items;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.items=t.projects??Ol,this.activeFilter=t.initialCategory??"All",this.sectionEl=document.createElement("section"),this.sectionEl.id="projects",this.sectionEl.className="section projects",this.sectionEl.setAttribute("aria-labelledby","projects-heading");const n=document.createElement("div");n.className="container";const r=document.createElement("div");r.className="section-header";const s=document.createElement("span");s.className="eyebrow";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),s.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="projects-heading",this.headingEl.className="section-title",this.leadEl=document.createElement("p"),this.leadEl.className="section-lead",r.append(s,this.headingEl,this.leadEl);const o=document.createElement("div");o.className="projects__toolbar",this.filtersWrapEl=document.createElement("div"),this.filtersWrapEl.className="projects__filters",this.filtersWrapEl.setAttribute("role","group"),this.statusEl=document.createElement("span"),this.statusEl.className="projects__count-status",this.statusEl.setAttribute("aria-live","polite"),o.append(this.filtersWrapEl,this.statusEl),this.gridEl=document.createElement("div"),this.gridEl.className="projects__grid",n.append(r,o,this.gridEl),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.render()}setLocale(e){this.locale=e,this.render()}setFilter(e){this.activeFilter=e,this.renderFilters(),this.renderGrid()}render(){const e=Bi[this.locale];this.eyebrowTextEl.textContent=e.eyebrow,this.headingEl.textContent=e.heading,this.leadEl.textContent=e.lead,this.filtersWrapEl.setAttribute("aria-label",this.locale==="hi"?"श्रेणी के अनुसार प्रोजेक्ट फ़िल्टर करें":"Filter projects by category"),this.renderFilters(),this.renderGrid()}renderFilters(){const e=Bi[this.locale];this.filtersWrapEl.innerHTML="";for(const t of Jl){const n=t==="All"?this.items.length:this.items.filter(a=>a.category===t).length,r=document.createElement("button");r.type="button",r.className="filter-pill",r.setAttribute("aria-pressed",String(this.activeFilter===t));const s=t==="All"?e.allLabel:t;r.innerHTML=`<span>${s}</span><span class="filter-pill__count">${n}</span>`,r.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),r.addEventListener("click",()=>{this.options.onActionSound?.(),this.setFilter(t)}),this.filtersWrapEl.appendChild(r)}}renderGrid(){const e=Bi[this.locale],t=this.activeFilter==="All"?this.items:this.items.filter(n=>n.category===this.activeFilter);if(this.statusEl.textContent=e.showing(t.length,this.items.length),this.gridEl.innerHTML="",t.length===0){const n=document.createElement("div");n.className="projects__empty";const r=document.createElement("h3");r.className="projects__empty-title",r.textContent=e.emptyTitle;const s=document.createElement("p");s.className="projects__empty-copy",s.textContent=e.emptyBody;const a=document.createElement("button");a.type="button",a.className="btn btn--primary btn--sm",a.innerHTML=`${rt("reset")}<span>${e.resetFilter}</span>`,a.addEventListener("click",()=>{this.options.onActionSound?.(),this.setFilter("All")}),n.append(r,s,a),this.gridEl.appendChild(n);return}for(const n of t)this.gridEl.appendChild(this.createProjectCard(n))}createProjectCard(e){const t=Bi[this.locale],n=document.createElement("article");n.className="project-card";const r=document.createElement("button");r.type="button",r.className="project-card__trigger",r.setAttribute("aria-label",`${e.title} — ${t.inspectBtn}`);const s=document.createElement("div");s.className="project-card__media",s.innerHTML=ps({projectId:e.id,pattern:e.visualTheme.pattern,variant:"thumb",primaryToken:e.visualTheme.primaryToken,secondaryToken:e.visualTheme.secondaryToken,badgeText:`${e.indexCode} // ${e.category.toUpperCase()}`,altText:e.visualTheme.thumbnailAlt[this.locale]});const a=e.metrics[0];if(a){const S=document.createElement("span");S.className="project-card__metric",S.textContent=`${a.value} · ${a.label[this.locale]}`,s.appendChild(S)}const o=document.createElement("div");o.className="project-card__body";const l=document.createElement("div");l.className="project-card__meta-row";const h=document.createElement("span");h.className="project-card__category",h.textContent=e.category;const u=document.createElement("span");u.className="project-card__year",u.textContent=e.year,l.append(h,u);const d=document.createElement("h3");d.className="project-card__title",d.textContent=e.title;const f=document.createElement("p");f.className="project-card__summary",f.textContent=e.summary[this.locale],o.append(l,d,f),r.append(s,o),r.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),r.addEventListener("click",()=>{this.options.onActionSound?.(),this.options.onSelectProject?.(e,r)});const m=document.createElement("div");m.className="project-card__stack";for(const S of e.stack.slice(0,4)){const E=document.createElement("span");E.className="stack-chip",E.innerHTML=aa(S);const P=document.createElement("span");P.textContent=S,E.appendChild(P),m.appendChild(E)}const g=document.createElement("div");g.className="project-card__footer";const _=document.createElement("button");_.type="button",_.className="btn btn--secondary btn--sm",_.innerHTML=`<span>${t.inspectBtn}</span>${rt("arrow-right")}`,_.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),_.addEventListener("click",()=>{this.options.onActionSound?.(),this.options.onSelectProject?.(e,_)});const p=document.createElement("div");p.className="project-card__links";const c=document.createElement("a");c.className="project-card__ext-link",c.href=e.liveUrl,c.target="_blank",c.rel="noopener noreferrer",c.setAttribute("aria-label",`${e.title} ${t.liveLabel}`),c.innerHTML=`<span>${t.liveLabel}</span>${rt("arrow-up-right")}`;const v=document.createElement("a");return v.className="project-card__ext-link",v.href=e.repoUrl,v.target="_blank",v.rel="noopener noreferrer",v.setAttribute("aria-label",`${e.title} ${t.repoLabel}`),v.innerHTML=`${rt("github")}<span>${t.repoLabel}</span>`,p.append(c,v),g.append(_,p),n.append(r,m,g),n}dispose(){this.sectionEl.remove()}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oa="170",ec=0,Fa=1,tc=2,Jo=1,nc=2,an=3,Sn=0,Tt=1,Dt=2,yn=0,ri=1,$t=2,ka=3,Ba=4,ic=5,Dn=100,rc=101,sc=102,ac=103,oc=104,lc=200,cc=201,hc=202,dc=203,ms=204,gs=205,uc=206,fc=207,pc=208,mc=209,gc=210,_c=211,vc=212,xc=213,Ec=214,_s=0,vs=1,xs=2,oi=3,Es=4,ys=5,Ms=6,Ss=7,Qo=0,yc=1,Mc=2,Mn=0,Sc=1,bc=2,Tc=3,el=4,wc=5,Ac=6,Cc=7,tl=300,li=301,ci=302,bs=303,Ts=304,Cr=306,ws=1e3,Un=1001,As=1002,Xt=1003,Rc=1004,Oi=1005,jt=1006,Ur=1007,Fn=1008,hn=1009,nl=1010,il=1011,Ri=1012,la=1013,Bn=1014,on=1015,Li=1016,ca=1017,ha=1018,hi=1020,rl=35902,sl=1021,al=1022,Wt=1023,ol=1024,ll=1025,si=1026,di=1027,cl=1028,da=1029,hl=1030,ua=1031,fa=1033,gr=33776,_r=33777,vr=33778,xr=33779,Cs=35840,Rs=35841,Ls=35842,Ps=35843,Is=36196,Ds=37492,Ns=37496,Us=37808,Fs=37809,ks=37810,Bs=37811,Os=37812,zs=37813,Gs=37814,Hs=37815,Vs=37816,Ws=37817,Xs=37818,qs=37819,$s=37820,Ys=37821,Er=36492,js=36494,Ks=36495,dl=36283,Zs=36284,Js=36285,Qs=36286,Lc=3200,Pc=3201,ul=0,Ic=1,En="",Pt="srgb",fi="srgb-linear",Rr="linear",Ye="srgb",Hn=7680,Oa=519,Dc=512,Nc=513,Uc=514,fl=515,Fc=516,kc=517,Bc=518,Oc=519,za=35044,Ga="300 es",ln=2e3,Sr=2001;class pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yr=Math.PI/180,ea=180/Math.PI;function Pi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mt[i&255]+mt[i>>8&255]+mt[i>>16&255]+mt[i>>24&255]+"-"+mt[e&255]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[t&63|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[n&255]+mt[n>>8&255]+mt[n>>16&255]+mt[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function zc(i,e){return(i%e+e)%e}function Fr(i,e,t){return(1-t)*i+t*e}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(e,t,n,r,s,a,o,l,h){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,h)}set(e,t,n,r,s,a,o,l,h){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],d=n[7],f=n[2],m=n[5],g=n[8],_=r[0],p=r[3],c=r[6],v=r[1],S=r[4],E=r[7],P=r[2],w=r[5],A=r[8];return s[0]=a*_+o*v+l*P,s[3]=a*p+o*S+l*w,s[6]=a*c+o*E+l*A,s[1]=h*_+u*v+d*P,s[4]=h*p+u*S+d*w,s[7]=h*c+u*E+d*A,s[2]=f*_+m*v+g*P,s[5]=f*p+m*S+g*w,s[8]=f*c+m*E+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*s*u+n*o*l+r*s*h-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],d=u*a-o*h,f=o*l-u*s,m=h*s-a*l,g=t*d+n*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(r*h-u*n)*_,e[2]=(o*n-r*a)*_,e[3]=f*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=m*_,e[7]=(n*l-h*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kr.makeScale(e,t)),this}rotate(e){return this.premultiply(kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const kr=new De;function pl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gc(){const i=br("canvas");return i.style.display="block",i}const Ha={};function wi(i){i in Ha||(Ha[i]=!0,console.warn(i))}function Hc(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Vc(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wc(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const He={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ye&&(i.r=cn(i.r),i.g=cn(i.g),i.b=cn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ye&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===En?Rr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ai(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Va=[.64,.33,.3,.6,.15,.06],Wa=[.2126,.7152,.0722],Xa=[.3127,.329],qa=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$a=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);He.define({[fi]:{primaries:Va,whitePoint:Xa,transfer:Rr,toXYZ:qa,fromXYZ:$a,luminanceCoefficients:Wa,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:Va,whitePoint:Xa,transfer:Ye,toXYZ:qa,fromXYZ:$a,luminanceCoefficients:Wa,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});let Vn;class Xc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vn===void 0&&(Vn=br("canvas")),Vn.width=e.width,Vn.height=e.height;const n=Vn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=cn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cn(t[n]/255)*255):t[n]=cn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qc=0;class ml{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Br(r[a].image)):s.push(Br(r[a]))}else s=Br(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Br(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $c=0;class wt extends pi{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,n=Un,r=Un,s=jt,a=Fn,o=Wt,l=hn,h=wt.DEFAULT_ANISOTROPY,u=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Pi(),this.name="",this.source=new ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case As:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case As:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=tl;wt.DEFAULT_ANISOTROPY=1;class je{constructor(e=0,t=0,n=0,r=1){je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,h=l[0],u=l[4],d=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],c=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(h+1)/2,E=(m+1)/2,P=(c+1)/2,w=(u+f)/4,A=(d+_)/4,C=(g+p)/4;return S>E&&S>P?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=w/n,s=A/n):E>P?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=w/r,s=C/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=A/s,r=C/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(f-u)/v,this.w=Math.acos((h+m+c-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yc extends pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new wt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ml(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends Yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gl extends wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jc extends wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],h=n[r+1],u=n[r+2],d=n[r+3];const f=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||h!==m||u!==g){let p=1-o;const c=l*f+h*m+u*g+d*_,v=c>=0?1:-1,S=1-c*c;if(S>Number.EPSILON){const P=Math.sqrt(S),w=Math.atan2(P,c*v);p=Math.sin(p*w)/P,o=Math.sin(o*w)/P}const E=o*v;if(l=l*p+f*E,h=h*p+m*E,u=u*p+g*E,d=d*p+_*E,p===1-o){const P=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=P,h*=P,u*=P,d*=P}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],h=n[r+2],u=n[r+3],d=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*m-h*f,e[t+1]=l*g+u*f+h*d-o*m,e[t+2]=h*g+u*m+o*f-l*d,e[t+3]=u*g-o*d-l*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(r/2),d=o(s/2),f=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*d+h*m*g,this._y=h*m*d-f*u*g,this._z=h*u*g+f*m*d,this._w=h*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+h*m*g,this._y=h*m*d-f*u*g,this._z=h*u*g-f*m*d,this._w=h*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-h*m*g,this._y=h*m*d+f*u*g,this._z=h*u*g+f*m*d,this._w=h*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-h*m*g,this._y=h*m*d+f*u*g,this._z=h*u*g-f*m*d,this._w=h*u*d+f*m*g;break;case"YZX":this._x=f*u*d+h*m*g,this._y=h*m*d+f*u*g,this._z=h*u*g-f*m*d,this._w=h*u*d-f*m*g;break;case"XZY":this._x=f*u*d-h*m*g,this._y=h*m*d-f*u*g,this._z=h*u*g+f*m*d,this._w=h*u*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-h)*m,this._z=(a-r)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+h)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(s-h)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-r)/m,this._x=(s+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+r*h-s*l,this._y=r*u+a*l+s*o-n*h,this._z=s*u+a*h+n*l-r*o,this._w=a*u-n*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const h=Math.sqrt(l),u=Math.atan2(h,o),d=Math.sin((1-t)*u)/h,f=Math.sin(t*u)/h;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ya.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ya.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*h+a*d-o*u,this.y=n+l*u+o*h-s*d,this.z=r+l*d+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Or.copy(this).projectOnVector(e),this.sub(Or)}reflect(e){return this.sub(Or.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new L,Ya=new Ii;class Di{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gt):Gt.fromBufferAttribute(s,a),Gt.applyMatrix4(e.matrixWorld),this.expandByPoint(Gt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zi.copy(n.boundingBox)),zi.applyMatrix4(e.matrixWorld),this.union(zi)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gt),Gt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ei),Gi.subVectors(this.max,Ei),Wn.subVectors(e.a,Ei),Xn.subVectors(e.b,Ei),qn.subVectors(e.c,Ei),fn.subVectors(Xn,Wn),pn.subVectors(qn,Xn),Tn.subVectors(Wn,qn);let t=[0,-fn.z,fn.y,0,-pn.z,pn.y,0,-Tn.z,Tn.y,fn.z,0,-fn.x,pn.z,0,-pn.x,Tn.z,0,-Tn.x,-fn.y,fn.x,0,-pn.y,pn.x,0,-Tn.y,Tn.x,0];return!zr(t,Wn,Xn,qn,Gi)||(t=[1,0,0,0,1,0,0,0,1],!zr(t,Wn,Xn,qn,Gi))?!1:(Hi.crossVectors(fn,pn),t=[Hi.x,Hi.y,Hi.z],zr(t,Wn,Xn,qn,Gi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qt=[new L,new L,new L,new L,new L,new L,new L,new L],Gt=new L,zi=new Di,Wn=new L,Xn=new L,qn=new L,fn=new L,pn=new L,Tn=new L,Ei=new L,Gi=new L,Hi=new L,wn=new L;function zr(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){wn.fromArray(i,s);const o=r.x*Math.abs(wn.x)+r.y*Math.abs(wn.y)+r.z*Math.abs(wn.z),l=e.dot(wn),h=t.dot(wn),u=n.dot(wn);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}const Kc=new Di,yi=new L,Gr=new L;class Ni{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Kc.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yi.subVectors(e,this.center);const t=yi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(yi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yi.copy(e.center).add(Gr)),this.expandByPoint(yi.copy(e.center).sub(Gr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const en=new L,Hr=new L,Vi=new L,mn=new L,Vr=new L,Wi=new L,Wr=new L;class Lr{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,en)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=en.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(en.copy(this.origin).addScaledVector(this.direction,t),en.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hr.copy(e).add(t).multiplyScalar(.5),Vi.copy(t).sub(e).normalize(),mn.copy(this.origin).sub(Hr);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Vi),o=mn.dot(this.direction),l=-mn.dot(Vi),h=mn.lengthSq(),u=Math.abs(1-a*a);let d,f,m,g;if(u>0)if(d=a*l-o,f=a*o-l,g=s*u,d>=0)if(f>=-g)if(f<=g){const _=1/u;d*=_,f*=_,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+h}else f=s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;else f=-s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+h):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+h):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+h);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Hr).addScaledVector(Vi,f),m}intersectSphere(e,t){en.subVectors(e.center,this.origin);const n=en.dot(this.direction),r=en.dot(en)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,r=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,r=(e.min.x-f.x)*h),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,en)!==null}intersectTriangle(e,t,n,r,s){Vr.subVectors(t,e),Wi.subVectors(n,e),Wr.crossVectors(Vr,Wi);let a=this.direction.dot(Wr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mn.subVectors(this.origin,e);const l=o*this.direction.dot(Wi.crossVectors(mn,Wi));if(l<0)return null;const h=o*this.direction.dot(Vr.cross(mn));if(h<0||l+h>a)return null;const u=-o*mn.dot(Wr);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,r,s,a,o,l,h,u,d,f,m,g,_,p){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,h,u,d,f,m,g,_,p)}set(e,t,n,r,s,a,o,l,h,u,d,f,m,g,_,p){const c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=r,c[1]=s,c[5]=a,c[9]=o,c[13]=l,c[2]=h,c[6]=u,c[10]=d,c[14]=f,c[3]=m,c[7]=g,c[11]=_,c[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/$n.setFromMatrixColumn(e,0).length(),s=1/$n.setFromMatrixColumn(e,1).length(),a=1/$n.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),h=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,m=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=h,t[1]=m+g*h,t[5]=f-_*h,t[9]=-o*l,t[2]=_-f*h,t[6]=g+m*h,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,g=h*u,_=h*d;t[0]=f+_*o,t[4]=g*o-m,t[8]=a*h,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,g=h*u,_=h*d;t[0]=f-_*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,m=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*h-m,t[8]=f*h+_,t[1]=l*d,t[5]=_*h+f,t[9]=m*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*h,g=o*l,_=o*h;t[0]=l*u,t[4]=_-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=m*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,m=a*h,g=o*l,_=o*h;t[0]=l*u,t[4]=-d,t[8]=h*u,t[1]=f*d+_,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zc,e,Jc)}lookAt(e,t,n){const r=this.elements;return Ct.subVectors(e,t),Ct.lengthSq()===0&&(Ct.z=1),Ct.normalize(),gn.crossVectors(n,Ct),gn.lengthSq()===0&&(Math.abs(n.z)===1?Ct.x+=1e-4:Ct.z+=1e-4,Ct.normalize(),gn.crossVectors(n,Ct)),gn.normalize(),Xi.crossVectors(Ct,gn),r[0]=gn.x,r[4]=Xi.x,r[8]=Ct.x,r[1]=gn.y,r[5]=Xi.y,r[9]=Ct.y,r[2]=gn.z,r[6]=Xi.z,r[10]=Ct.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],d=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],c=n[14],v=n[3],S=n[7],E=n[11],P=n[15],w=r[0],A=r[4],C=r[8],M=r[12],x=r[1],R=r[5],B=r[9],F=r[13],k=r[2],H=r[6],X=r[10],j=r[14],W=r[3],V=r[7],J=r[11],ie=r[15];return s[0]=a*w+o*x+l*k+h*W,s[4]=a*A+o*R+l*H+h*V,s[8]=a*C+o*B+l*X+h*J,s[12]=a*M+o*F+l*j+h*ie,s[1]=u*w+d*x+f*k+m*W,s[5]=u*A+d*R+f*H+m*V,s[9]=u*C+d*B+f*X+m*J,s[13]=u*M+d*F+f*j+m*ie,s[2]=g*w+_*x+p*k+c*W,s[6]=g*A+_*R+p*H+c*V,s[10]=g*C+_*B+p*X+c*J,s[14]=g*M+_*F+p*j+c*ie,s[3]=v*w+S*x+E*k+P*W,s[7]=v*A+S*R+E*H+P*V,s[11]=v*C+S*B+E*X+P*J,s[15]=v*M+S*F+E*j+P*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],c=e[15];return g*(+s*l*d-r*h*d-s*o*f+n*h*f+r*o*m-n*l*m)+_*(+t*l*m-t*h*f+s*a*f-r*a*m+r*h*u-s*l*u)+p*(+t*h*d-t*o*m-s*a*d+n*a*m+s*o*u-n*h*u)+c*(-r*o*u-t*l*d+t*o*f+r*a*d-n*a*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],c=e[15],v=d*p*h-_*f*h+_*l*m-o*p*m-d*l*c+o*f*c,S=g*f*h-u*p*h-g*l*m+a*p*m+u*l*c-a*f*c,E=u*_*h-g*d*h+g*o*m-a*_*m-u*o*c+a*d*c,P=g*d*l-u*_*l-g*o*f+a*_*f+u*o*p-a*d*p,w=t*v+n*S+r*E+s*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=v*A,e[1]=(_*f*s-d*p*s-_*r*m+n*p*m+d*r*c-n*f*c)*A,e[2]=(o*p*s-_*l*s+_*r*h-n*p*h-o*r*c+n*l*c)*A,e[3]=(d*l*s-o*f*s-d*r*h+n*f*h+o*r*m-n*l*m)*A,e[4]=S*A,e[5]=(u*p*s-g*f*s+g*r*m-t*p*m-u*r*c+t*f*c)*A,e[6]=(g*l*s-a*p*s-g*r*h+t*p*h+a*r*c-t*l*c)*A,e[7]=(a*f*s-u*l*s+u*r*h-t*f*h-a*r*m+t*l*m)*A,e[8]=E*A,e[9]=(g*d*s-u*_*s-g*n*m+t*_*m+u*n*c-t*d*c)*A,e[10]=(a*_*s-g*o*s+g*n*h-t*_*h-a*n*c+t*o*c)*A,e[11]=(u*o*s-a*d*s-u*n*h+t*d*h+a*n*m-t*o*m)*A,e[12]=P*A,e[13]=(u*_*r-g*d*r+g*n*f-t*_*f-u*n*p+t*d*p)*A,e[14]=(g*o*r-a*_*r-g*n*l+t*_*l+a*n*p-t*o*p)*A,e[15]=(a*d*r-u*o*r+u*n*l-t*d*l-a*n*f+t*o*f)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,h=s*a,u=s*o;return this.set(h*a+n,h*o-r*l,h*l+r*o,0,h*o+r*l,u*o+n,u*l-r*a,0,h*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,u=a+a,d=o+o,f=s*h,m=s*u,g=s*d,_=a*u,p=a*d,c=o*d,v=l*h,S=l*u,E=l*d,P=n.x,w=n.y,A=n.z;return r[0]=(1-(_+c))*P,r[1]=(m+E)*P,r[2]=(g-S)*P,r[3]=0,r[4]=(m-E)*w,r[5]=(1-(f+c))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(g+S)*A,r[9]=(p-v)*A,r[10]=(1-(f+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=$n.set(r[0],r[1],r[2]).length();const a=$n.set(r[4],r[5],r[6]).length(),o=$n.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ht.copy(this);const h=1/s,u=1/a,d=1/o;return Ht.elements[0]*=h,Ht.elements[1]*=h,Ht.elements[2]*=h,Ht.elements[4]*=u,Ht.elements[5]*=u,Ht.elements[6]*=u,Ht.elements[8]*=d,Ht.elements[9]*=d,Ht.elements[10]*=d,t.setFromRotationMatrix(Ht),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ln){const l=this.elements,h=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let m,g;if(o===ln)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Sr)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ln){const l=this.elements,h=1/(t-e),u=1/(n-r),d=1/(a-s),f=(t+e)*h,m=(n+r)*u;let g,_;if(o===ln)g=(a+s)*d,_=-2*d;else if(o===Sr)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const $n=new L,Ht=new Je,Zc=new L(0,0,0),Jc=new L(1,1,1),gn=new L,Xi=new L,Ct=new L,ja=new Je,Ka=new Ii;class Mt{constructor(e=0,t=0,n=0,r=Mt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],u=r[9],d=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ja.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ja,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ka.setFromEuler(this),this.setFromQuaternion(Ka,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mt.DEFAULT_ORDER="XYZ";class pa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qc=0;const Za=new L,Yn=new Ii,tn=new Je,qi=new L,Mi=new L,eh=new L,th=new Ii,Ja=new L(1,0,0),Qa=new L(0,1,0),eo=new L(0,0,1),to={type:"added"},nh={type:"removed"},jn={type:"childadded",child:null},Xr={type:"childremoved",child:null};class dt extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dt.DEFAULT_UP.clone();const e=new L,t=new Mt,n=new Ii,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new De}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yn.setFromAxisAngle(e,t),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(e,t){return Yn.setFromAxisAngle(e,t),this.quaternion.premultiply(Yn),this}rotateX(e){return this.rotateOnAxis(Ja,e)}rotateY(e){return this.rotateOnAxis(Qa,e)}rotateZ(e){return this.rotateOnAxis(eo,e)}translateOnAxis(e,t){return Za.copy(e).applyQuaternion(this.quaternion),this.position.add(Za.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ja,e)}translateY(e){return this.translateOnAxis(Qa,e)}translateZ(e){return this.translateOnAxis(eo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qi.copy(e):qi.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Mi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(Mi,qi,this.up):tn.lookAt(qi,Mi,this.up),this.quaternion.setFromRotationMatrix(tn),r&&(tn.extractRotation(r.matrixWorld),Yn.setFromRotationMatrix(tn),this.quaternion.premultiply(Yn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(to),jn.child=e,this.dispatchEvent(jn),jn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nh),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(to),jn.child=e,this.dispatchEvent(jn),jn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mi,e,eh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mi,th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const d=l[h];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const h in o){const u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}dt.DEFAULT_UP=new L(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vt=new L,nn=new L,qr=new L,rn=new L,Kn=new L,Zn=new L,no=new L,$r=new L,Yr=new L,jr=new L,Kr=new je,Zr=new je,Jr=new je;class Bt{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vt.subVectors(e,t),r.cross(Vt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Vt.subVectors(r,t),nn.subVectors(n,t),qr.subVectors(e,t);const a=Vt.dot(Vt),o=Vt.dot(nn),l=Vt.dot(qr),h=nn.dot(nn),u=nn.dot(qr),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,m=(h*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rn.x),l.addScaledVector(a,rn.y),l.addScaledVector(o,rn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Kr.setScalar(0),Zr.setScalar(0),Jr.setScalar(0),Kr.fromBufferAttribute(e,t),Zr.fromBufferAttribute(e,n),Jr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kr,s.x),a.addScaledVector(Zr,s.y),a.addScaledVector(Jr,s.z),a}static isFrontFacing(e,t,n,r){return Vt.subVectors(n,t),nn.subVectors(e,t),Vt.cross(nn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vt.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Vt.cross(nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Bt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Bt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Kn.subVectors(r,n),Zn.subVectors(s,n),$r.subVectors(e,n);const l=Kn.dot($r),h=Zn.dot($r);if(l<=0&&h<=0)return t.copy(n);Yr.subVectors(e,r);const u=Kn.dot(Yr),d=Zn.dot(Yr);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*h;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Kn,a);jr.subVectors(e,s);const m=Kn.dot(jr),g=Zn.dot(jr);if(g>=0&&m<=g)return t.copy(s);const _=m*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(n).addScaledVector(Zn,o);const p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return no.subVectors(s,r),o=(d-u)/(d-u+(m-g)),t.copy(r).addScaledVector(no,o);const c=1/(p+_+f);return a=_*c,o=f*c,t.copy(n).addScaledVector(Kn,a).addScaledVector(Zn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},$i={h:0,s:0,l:0};function Qr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=He.workingColorSpace){if(e=zc(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Qr(a,s,e+1/3),this.g=Qr(a,s,e),this.b=Qr(a,s,e-1/3)}return He.toWorkingColorSpace(this,r),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=_l[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return He.fromWorkingColorSpace(gt.copy(this),e),Math.round(Et(gt.r*255,0,255))*65536+Math.round(Et(gt.g*255,0,255))*256+Math.round(Et(gt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(gt.copy(this),t);const n=gt.r,r=gt.g,s=gt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,h;const u=(o+a)/2;if(o===a)l=0,h=0;else{const d=a-o;switch(h=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(gt.copy(this),t),e.r=gt.r,e.g=gt.g,e.b=gt.b,e}getStyle(e=Pt){He.fromWorkingColorSpace(gt.copy(this),e);const t=gt.r,n=gt.g,r=gt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL($i);const n=Fr(_n.h,$i.h,t),r=Fr(_n.s,$i.s,t),s=Fr(_n.l,$i.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gt=new Le;Le.NAMES=_l;let ih=0;class zn extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Pi(),this.name="",this.blending=ri,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ms,this.blendDst=gs,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ms&&(n.blendSrc=this.blendSrc),this.blendDst!==gs&&(n.blendDst=this.blendDst),this.blendEquation!==Dn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ci extends zn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mt,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const at=new L,Yi=new _e;class yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yi.fromBufferAttribute(this,t),Yi.applyMatrix3(e),this.setXY(t,Yi.x,Yi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix3(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix4(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyNormalMatrix(e),this.setXYZ(t,at.x,at.y,at.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.transformDirection(e),this.setXYZ(t,at.x,at.y,at.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==za&&(e.usage=this.usage),e}}class vl extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xl extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class We extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let rh=0;const kt=new Je,es=new dt,Jn=new L,Rt=new Di,Si=new Di,ct=new L;class ut extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?xl:vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new De().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kt.makeRotationFromQuaternion(e),this.applyMatrix4(kt),this}rotateX(e){return kt.makeRotationX(e),this.applyMatrix4(kt),this}rotateY(e){return kt.makeRotationY(e),this.applyMatrix4(kt),this}rotateZ(e){return kt.makeRotationZ(e),this.applyMatrix4(kt),this}translate(e,t,n){return kt.makeTranslation(e,t,n),this.applyMatrix4(kt),this}scale(e,t,n){return kt.makeScale(e,t,n),this.applyMatrix4(kt),this}lookAt(e){return es.lookAt(e),es.updateMatrix(),this.applyMatrix4(es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{for(let n=0,r=t.count;n<r;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Rt.setFromBufferAttribute(s),this.morphTargetsRelative?(ct.addVectors(this.boundingBox.min,Rt.min),this.boundingBox.expandByPoint(ct),ct.addVectors(this.boundingBox.max,Rt.max),this.boundingBox.expandByPoint(ct)):(this.boundingBox.expandByPoint(Rt.min),this.boundingBox.expandByPoint(Rt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Rt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Si.setFromBufferAttribute(o),this.morphTargetsRelative?(ct.addVectors(Rt.min,Si.min),Rt.expandByPoint(ct),ct.addVectors(Rt.max,Si.max),Rt.expandByPoint(ct)):(Rt.expandByPoint(Si.min),Rt.expandByPoint(Si.max))}Rt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)ct.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ct));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ct.fromBufferAttribute(o,h),l&&(Jn.fromBufferAttribute(e,h),ct.add(Jn)),r=Math.max(r,n.distanceToSquared(ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;const h=new L,u=new L,d=new L,f=new _e,m=new _e,g=new _e,_=new L,p=new L;function c(C,M,x){h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),f.fromBufferAttribute(s,C),m.fromBufferAttribute(s,M),g.fromBufferAttribute(s,x),u.sub(h),d.sub(h),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),o[C].add(_),o[M].add(_),o[x].add(_),l[C].add(p),l[M].add(p),l[x].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,M=v.length;C<M;++C){const x=v[C],R=x.start,B=x.count;for(let F=R,k=R+B;F<k;F+=3)c(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new L,E=new L,P=new L,w=new L;function A(C){P.fromBufferAttribute(r,C),w.copy(P);const M=o[C];S.copy(M),S.sub(P.multiplyScalar(P.dot(M))).normalize(),E.crossVectors(w,M);const R=E.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,R)}for(let C=0,M=v.length;C<M;++C){const x=v[C],R=x.start,B=x.count;for(let F=R,k=R+B;F<k;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new L,s=new L,a=new L,o=new L,l=new L,h=new L,u=new L,d=new L;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,p),o.add(u),l.add(u),h.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ct.fromBufferAttribute(e,t),ct.normalize(),e.setXYZ(t,ct.x,ct.y,ct.z)}toNonIndexed(){function e(o,l){const h=o.array,u=o.itemSize,d=o.normalized,f=new h.constructor(l.length*u);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let c=0;c<u;c++)f[g++]=h[m++]}return new yt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ut,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],h=e(l,n);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let u=0,d=h.length;u<d;u++){const f=h[u],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let d=0,f=h.length;d<f;d++){const m=h[d];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const h in r){const u=r[h];this.setAttribute(h,u.clone(t))}const s=e.morphAttributes;for(const h in s){const u=[],d=s[h];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,u=a.length;h<u;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const io=new Je,An=new Lr,ji=new Ni,ro=new L,Ki=new L,Zi=new L,Ji=new L,ts=new L,Qi=new L,so=new L,er=new L;class ft extends dt{constructor(e=new ut,t=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Qi.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const u=o[l],d=s[l];u!==0&&(ts.fromBufferAttribute(d,e),a?Qi.addScaledVector(ts,u):Qi.addScaledVector(ts.sub(t),u))}t.add(Qi)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ji.copy(n.boundingSphere),ji.applyMatrix4(s),An.copy(e.ray).recast(e.near),!(ji.containsPoint(An.origin)===!1&&(An.intersectSphere(ji,ro)===null||An.origin.distanceToSquared(ro)>(e.far-e.near)**2))&&(io.copy(s).invert(),An.copy(e.ray).applyMatrix4(io),!(n.boundingBox!==null&&An.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,An)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],c=a[p.materialIndex],v=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=v,P=S;E<P;E+=3){const w=o.getX(E),A=o.getX(E+1),C=o.getX(E+2);r=tr(this,c,e,n,h,u,d,w,A,C),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,c=_;p<c;p+=3){const v=o.getX(p),S=o.getX(p+1),E=o.getX(p+2);r=tr(this,a,e,n,h,u,d,v,S,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],c=a[p.materialIndex],v=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=v,P=S;E<P;E+=3){const w=E,A=E+1,C=E+2;r=tr(this,c,e,n,h,u,d,w,A,C),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,c=_;p<c;p+=3){const v=p,S=p+1,E=p+2;r=tr(this,a,e,n,h,u,d,v,S,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function sh(i,e,t,n,r,s,a,o){let l;if(e.side===Tt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Sn,o),l===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(er);return h<t.near||h>t.far?null:{distance:h,point:er.clone(),object:i}}function tr(i,e,t,n,r,s,a,o,l,h){i.getVertexPosition(o,Ki),i.getVertexPosition(l,Zi),i.getVertexPosition(h,Ji);const u=sh(i,e,t,n,Ki,Zi,Ji,so);if(u){const d=new L;Bt.getBarycoord(so,Ki,Zi,Ji,d),r&&(u.uv=Bt.getInterpolatedAttribute(r,o,l,h,d,new _e)),s&&(u.uv1=Bt.getInterpolatedAttribute(s,o,l,h,d,new _e)),a&&(u.normal=Bt.getInterpolatedAttribute(a,o,l,h,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c:h,normal:new L,materialIndex:0};Bt.getNormal(Ki,Zi,Ji,f.normal),u.face=f,u.barycoord=d}return u}class mi extends ut{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],u=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(d,2));function g(_,p,c,v,S,E,P,w,A,C,M){const x=E/A,R=P/C,B=E/2,F=P/2,k=w/2,H=A+1,X=C+1;let j=0,W=0;const V=new L;for(let J=0;J<X;J++){const ie=J*R-F;for(let be=0;be<H;be++){const Ce=be*x-B;V[_]=Ce*v,V[p]=ie*S,V[c]=k,h.push(V.x,V.y,V.z),V[_]=0,V[p]=0,V[c]=w>0?1:-1,u.push(V.x,V.y,V.z),d.push(be/A),d.push(1-J/C),j+=1}}for(let J=0;J<C;J++)for(let ie=0;ie<A;ie++){const be=f+ie+H*J,Ce=f+ie+H*(J+1),$=f+(ie+1)+H*(J+1),ne=f+(ie+1)+H*J;l.push(be,Ce,ne),l.push(Ce,$,ne),W+=6}o.addGroup(m,W,M),m+=W,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ui(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function xt(i){const e={};for(let t=0;t<i.length;t++){const n=ui(i[t]);for(const r in n)e[r]=n[r]}return e}function ah(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function El(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const oh={clone:ui,merge:xt};var lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ch=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nt extends zn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lh,this.fragmentShader=ch,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ui(e.uniforms),this.uniformsGroups=ah(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yl extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vn=new L,ao=new _e,oo=new _e;class It extends yl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vn.x,vn.y).multiplyScalar(-e/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vn.x,vn.y).multiplyScalar(-e/vn.z)}getViewSize(e,t){return this.getViewBounds(e,ao,oo),t.subVectors(oo,ao)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/h,r*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qn=-90,ei=1;class hh extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new It(Qn,ei,e,t);r.layers=this.layers,this.add(r);const s=new It(Qn,ei,e,t);s.layers=this.layers,this.add(s);const a=new It(Qn,ei,e,t);a.layers=this.layers,this.add(a);const o=new It(Qn,ei,e,t);o.layers=this.layers,this.add(o);const l=new It(Qn,ei,e,t);l.layers=this.layers,this.add(l);const h=new It(Qn,ei,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const h of t)this.remove(h);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ml extends wt{constructor(e,t,n,r,s,a,o,l,h,u){e=e!==void 0?e:[],t=t!==void 0?t:li,super(e,t,n,r,s,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dh extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ml(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mi(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:yn});s.uniforms.tEquirect.value=t;const a=new ft(r,s),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=jt),new hh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const ns=new L,uh=new L,fh=new De;class Pn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ns.subVectors(n,t).cross(uh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ns),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fh.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cn=new Ni,nr=new L;class ma{constructor(e=new Pn,t=new Pn,n=new Pn,r=new Pn,s=new Pn,a=new Pn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],_=r[10],p=r[11],c=r[12],v=r[13],S=r[14],E=r[15];if(n[0].setComponents(l-s,f-h,p-m,E-c).normalize(),n[1].setComponents(l+s,f+h,p+m,E+c).normalize(),n[2].setComponents(l+a,f+u,p+g,E+v).normalize(),n[3].setComponents(l-a,f-u,p-g,E-v).normalize(),n[4].setComponents(l-o,f-d,p-_,E-S).normalize(),t===ln)n[5].setComponents(l+o,f+d,p+_,E+S).normalize();else if(t===Sr)n[5].setComponents(o,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cn)}intersectsSprite(e){return Cn.center.set(0,0,0),Cn.radius=.7071067811865476,Cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(nr.x=r.normal.x>0?e.max.x:e.min.x,nr.y=r.normal.y>0?e.max.y:e.min.y,nr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Sl(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ph(i){const e=new WeakMap;function t(o,l){const h=o.array,u=o.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const u=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,u);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];i.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:r,remove:s,update:a}}class Pr extends ut{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),h=o+1,u=l+1,d=e/o,f=t/l,m=[],g=[],_=[],p=[];for(let c=0;c<u;c++){const v=c*f-a;for(let S=0;S<h;S++){const E=S*d-s;g.push(E,-v,0),_.push(0,0,1),p.push(S/o),p.push(1-c/l)}}for(let c=0;c<l;c++)for(let v=0;v<o;v++){const S=v+h*c,E=v+h*(c+1),P=v+1+h*(c+1),w=v+1+h*c;m.push(S,E,w),m.push(E,P,w)}this.setIndex(m),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.width,e.height,e.widthSegments,e.heightSegments)}}var mh=`#ifdef USE_ALPHAHASH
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
#endif`,_h=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yh=`#ifdef USE_AOMAP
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
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bh=`#define PI 3.141592653589793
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
} // validated`,Oh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zh=`#ifdef USE_ENVMAP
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
#endif`,Jh=`#ifdef USE_FOG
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
#endif`,rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#endif`,_d=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yd=`#ifdef USE_MAP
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
#endif`,Ld=`#ifdef USE_MORPHTARGETS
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
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ru=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,su=`#ifdef USE_SPECULARMAP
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
}`,_u=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vu=`varying vec3 vWorldDirection;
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
}`,Eu=`#include <common>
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
}`,yu=`#if DEPTH_PACKING == 3200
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
}`,Lu=`#define LAMBERT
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
}`,Pu=`#define LAMBERT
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
}`,Bu=`#define STANDARD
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
}`,Ou=`#define STANDARD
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
}`,Ue={alphahash_fragment:mh,alphahash_pars_fragment:gh,alphamap_fragment:_h,alphamap_pars_fragment:vh,alphatest_fragment:xh,alphatest_pars_fragment:Eh,aomap_fragment:yh,aomap_pars_fragment:Mh,batching_pars_vertex:Sh,batching_vertex:bh,begin_vertex:Th,beginnormal_vertex:wh,bsdfs:Ah,iridescence_fragment:Ch,bumpmap_pars_fragment:Rh,clipping_planes_fragment:Lh,clipping_planes_pars_fragment:Ph,clipping_planes_pars_vertex:Ih,clipping_planes_vertex:Dh,color_fragment:Nh,color_pars_fragment:Uh,color_pars_vertex:Fh,color_vertex:kh,common:Bh,cube_uv_reflection_fragment:Oh,defaultnormal_vertex:zh,displacementmap_pars_vertex:Gh,displacementmap_vertex:Hh,emissivemap_fragment:Vh,emissivemap_pars_fragment:Wh,colorspace_fragment:Xh,colorspace_pars_fragment:qh,envmap_fragment:$h,envmap_common_pars_fragment:Yh,envmap_pars_fragment:jh,envmap_pars_vertex:Kh,envmap_physical_pars_fragment:od,envmap_vertex:Zh,fog_vertex:Jh,fog_pars_vertex:Qh,fog_fragment:ed,fog_pars_fragment:td,gradientmap_pars_fragment:nd,lightmap_pars_fragment:id,lights_lambert_fragment:rd,lights_lambert_pars_fragment:sd,lights_pars_begin:ad,lights_toon_fragment:ld,lights_toon_pars_fragment:cd,lights_phong_fragment:hd,lights_phong_pars_fragment:dd,lights_physical_fragment:ud,lights_physical_pars_fragment:fd,lights_fragment_begin:pd,lights_fragment_maps:md,lights_fragment_end:gd,logdepthbuf_fragment:_d,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:xd,logdepthbuf_vertex:Ed,map_fragment:yd,map_pars_fragment:Md,map_particle_fragment:Sd,map_particle_pars_fragment:bd,metalnessmap_fragment:Td,metalnessmap_pars_fragment:wd,morphinstance_vertex:Ad,morphcolor_vertex:Cd,morphnormal_vertex:Rd,morphtarget_pars_vertex:Ld,morphtarget_vertex:Pd,normal_fragment_begin:Id,normal_fragment_maps:Dd,normal_pars_fragment:Nd,normal_pars_vertex:Ud,normal_vertex:Fd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Bd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Gd,opaque_fragment:Hd,packing:Vd,premultiplied_alpha_fragment:Wd,project_vertex:Xd,dithering_fragment:qd,dithering_pars_fragment:$d,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:jd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Zd,shadowmap_vertex:Jd,shadowmask_pars_fragment:Qd,skinbase_vertex:eu,skinning_pars_vertex:tu,skinning_vertex:nu,skinnormal_vertex:iu,specularmap_fragment:ru,specularmap_pars_fragment:su,tonemapping_fragment:au,tonemapping_pars_fragment:ou,transmission_fragment:lu,transmission_pars_fragment:cu,uv_pars_fragment:hu,uv_pars_vertex:du,uv_vertex:uu,worldpos_vertex:fu,background_vert:pu,background_frag:mu,backgroundCube_vert:gu,backgroundCube_frag:_u,cube_vert:vu,cube_frag:xu,depth_vert:Eu,depth_frag:yu,distanceRGBA_vert:Mu,distanceRGBA_frag:Su,equirect_vert:bu,equirect_frag:Tu,linedashed_vert:wu,linedashed_frag:Au,meshbasic_vert:Cu,meshbasic_frag:Ru,meshlambert_vert:Lu,meshlambert_frag:Pu,meshmatcap_vert:Iu,meshmatcap_frag:Du,meshnormal_vert:Nu,meshnormal_frag:Uu,meshphong_vert:Fu,meshphong_frag:ku,meshphysical_vert:Bu,meshphysical_frag:Ou,meshtoon_vert:zu,meshtoon_frag:Gu,points_vert:Hu,points_frag:Vu,shadow_vert:Wu,shadow_frag:Xu,sprite_vert:qu,sprite_frag:$u},re={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Yt={basic:{uniforms:xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:xt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:xt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:xt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:xt([re.points,re.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:xt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:xt([re.common,re.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:xt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:xt([re.sprite,re.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:xt([re.common,re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:xt([re.lights,re.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Yt.physical={uniforms:xt([Yt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const ir={r:0,b:0,g:0},Rn=new Mt,Yu=new Je;function ju(i,e,t,n,r,s,a){const o=new Le(0);let l=s===!0?0:1,h,u,d=null,f=0,m=null;function g(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?t:e).get(S)),S}function _(v){let S=!1;const E=g(v);E===null?c(o,l):E&&E.isColor&&(c(E,1),S=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,S){const E=g(S);E&&(E.isCubeTexture||E.mapping===Cr)?(u===void 0&&(u=new ft(new mi(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:ui(Yt.backgroundCube.uniforms),vertexShader:Yt.backgroundCube.vertexShader,fragmentShader:Yt.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Rn.copy(S.backgroundRotation),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yu.makeRotationFromEuler(Rn)),u.material.toneMapped=He.getTransfer(E.colorSpace)!==Ye,(d!==E||f!==E.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=E,f=E.version,m=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new ft(new Pr(2,2),new Nt({name:"BackgroundMaterial",uniforms:ui(Yt.background.uniforms),vertexShader:Yt.background.vertexShader,fragmentShader:Yt.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=He.getTransfer(E.colorSpace)!==Ye,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,f=E.version,m=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function c(v,S){v.getRGB(ir,El(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),l=S,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,c(o,l)},render:_,addToRenderList:p}}function Ku(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(x,R,B,F,k){let H=!1;const X=d(F,B,R);s!==X&&(s=X,h(s.object)),H=m(x,F,B,k),H&&g(x,F,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,E(x,R,B,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function h(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function d(x,R,B){const F=B.wireframe===!0;let k=n[x.id];k===void 0&&(k={},n[x.id]=k);let H=k[R.id];H===void 0&&(H={},k[R.id]=H);let X=H[F];return X===void 0&&(X=f(l()),H[F]=X),X}function f(x){const R=[],B=[],F=[];for(let k=0;k<t;k++)R[k]=0,B[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:F,object:x,attributes:{},index:null}}function m(x,R,B,F){const k=s.attributes,H=R.attributes;let X=0;const j=B.getAttributes();for(const W in j)if(j[W].location>=0){const J=k[W];let ie=H[W];if(ie===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor)),J===void 0||J.attribute!==ie||ie&&J.data!==ie.data)return!0;X++}return s.attributesNum!==X||s.index!==F}function g(x,R,B,F){const k={},H=R.attributes;let X=0;const j=B.getAttributes();for(const W in j)if(j[W].location>=0){let J=H[W];J===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(J=x.instanceColor));const ie={};ie.attribute=J,J&&J.data&&(ie.data=J.data),k[W]=ie,X++}s.attributes=k,s.attributesNum=X,s.index=F}function _(){const x=s.newAttributes;for(let R=0,B=x.length;R<B;R++)x[R]=0}function p(x){c(x,0)}function c(x,R){const B=s.newAttributes,F=s.enabledAttributes,k=s.attributeDivisors;B[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),k[x]!==R&&(i.vertexAttribDivisor(x,R),k[x]=R)}function v(){const x=s.newAttributes,R=s.enabledAttributes;for(let B=0,F=R.length;B<F;B++)R[B]!==x[B]&&(i.disableVertexAttribArray(B),R[B]=0)}function S(x,R,B,F,k,H,X){X===!0?i.vertexAttribIPointer(x,R,B,k,H):i.vertexAttribPointer(x,R,B,F,k,H)}function E(x,R,B,F){_();const k=F.attributes,H=B.getAttributes(),X=R.defaultAttributeValues;for(const j in H){const W=H[j];if(W.location>=0){let V=k[j];if(V===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(V=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(V=x.instanceColor)),V!==void 0){const J=V.normalized,ie=V.itemSize,be=e.get(V);if(be===void 0)continue;const Ce=be.buffer,$=be.type,ne=be.bytesPerElement,ve=$===i.INT||$===i.UNSIGNED_INT||V.gpuType===la;if(V.isInterleavedBufferAttribute){const ae=V.data,Te=ae.stride,Re=V.offset;if(ae.isInstancedInterleavedBuffer){for(let Fe=0;Fe<W.locationSize;Fe++)c(W.location+Fe,ae.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)p(W.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let Fe=0;Fe<W.locationSize;Fe++)S(W.location+Fe,ie/W.locationSize,$,J,Te*ne,(Re+ie/W.locationSize*Fe)*ne,ve)}else{if(V.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)c(W.location+ae,V.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ae=0;ae<W.locationSize;ae++)p(W.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let ae=0;ae<W.locationSize;ae++)S(W.location+ae,ie/W.locationSize,$,J,ie*ne,ie/W.locationSize*ae*ne,ve)}}else if(X!==void 0){const J=X[j];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(W.location,J);break;case 3:i.vertexAttrib3fv(W.location,J);break;case 4:i.vertexAttrib4fv(W.location,J);break;default:i.vertexAttrib1fv(W.location,J)}}}}v()}function P(){C();for(const x in n){const R=n[x];for(const B in R){const F=R[B];for(const k in F)u(F[k].object),delete F[k];delete R[B]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const B in R){const F=R[B];for(const k in F)u(F[k].object),delete F[k];delete R[B]}delete n[x.id]}function A(x){for(const R in n){const B=n[R];if(B[x.id]===void 0)continue;const F=B[x.id];for(const k in F)u(F[k].object),delete F[k];delete B[x.id]}}function C(){M(),a=!0,s!==r&&(s=r,h(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Zu(i,e,t){let n;function r(h){n=h}function s(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),t.update(u,n,d))}function o(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,n,1)}function l(h,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)a(h[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ju(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Wt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==on&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:c,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:E,vertexTextures:P,maxSamples:w}}function Qu(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Pn,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||r;return r=f,n=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,c=i.get(d);if(!r||g===null||g.length===0||s&&!p)s?u(null):h();else{const v=s?0:n,S=v*4;let E=c.clippingState||null;l.value=E,E=u(g,f,S,m);for(let P=0;P!==S;++P)E[P]=t[P];c.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const c=m+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<c)&&(p=new Float32Array(c));for(let S=0,E=m;S!==_;++S,E+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function ef(i){let e=new WeakMap;function t(a,o){return o===bs?a.mapping=li:o===Ts&&(a.mapping=ci),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===bs||o===Ts)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new dh(l.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class bl extends yl{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ni=4,lo=[.125,.215,.35,.446,.526,.582],Nn=20,is=new bl,co=new Le;let rs=null,ss=0,as=0,os=!1;const In=(1+Math.sqrt(5))/2,ti=1/In,ho=[new L(-In,ti,0),new L(In,ti,0),new L(-ti,0,In),new L(ti,0,In),new L(0,In,-ti),new L(0,In,ti),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class uo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){rs=this._renderer.getRenderTarget(),ss=this._renderer.getActiveCubeFace(),as=this._renderer.getActiveMipmapLevel(),os=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=po(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rs,ss,as),this._renderer.xr.enabled=os,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===li||e.mapping===ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rs=this._renderer.getRenderTarget(),ss=this._renderer.getActiveCubeFace(),as=this._renderer.getActiveMipmapLevel(),os=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Li,format:Wt,colorSpace:fi,depthBuffer:!1},r=fo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fo(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tf(s)),this._blurMaterial=nf(s,e,t)}return r}_compileMaterial(e){const t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,is)}_sceneToCubeUV(e,t,n,r){const o=new It(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(co),u.toneMapping=Mn,u.autoClear=!1;const m=new Ci({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),g=new ft(new mi,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(co),_=!0);for(let c=0;c<6;c++){const v=c%3;v===0?(o.up.set(0,l[c],0),o.lookAt(h[c],0,0)):v===1?(o.up.set(0,0,l[c]),o.lookAt(0,h[c],0)):(o.up.set(0,l[c],0),o.lookAt(0,0,h[c]));const S=this._cubeSize;rr(r,v*S,c>2?S:0,S,S),u.setRenderTarget(r),_&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===li||e.mapping===ci;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=po());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;rr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,is)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ho[(r-s-1)%ho.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ft(this._lodPlanes[r],h),f=h.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Nn-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Nn;p>Nn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Nn}`);const c=[];let v=0;for(let A=0;A<Nn;++A){const C=A/_,M=Math.exp(-C*C/2);c.push(M),A===0?v+=M:A<p&&(v+=2*M)}for(let A=0;A<c.length;A++)c[A]=c[A]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=c,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const E=this._sizeLods[r],P=3*E*(r>S-ni?r-S+ni:0),w=4*(this._cubeSize-E);rr(t,P,w,3*E,2*E),l.setRenderTarget(t),l.render(d,is)}}function tf(i){const e=[],t=[],n=[];let r=i;const s=i-ni+1+lo.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-ni?l=lo[a-i+ni-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,_=3,p=2,c=1,v=new Float32Array(_*g*m),S=new Float32Array(p*g*m),E=new Float32Array(c*g*m);for(let w=0;w<m;w++){const A=w%3*2/3-1,C=w>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(M,_*g*w),S.set(f,p*g*w);const x=[w,w,w,w,w,w];E.set(x,c*g*w)}const P=new ut;P.setAttribute("position",new yt(v,_)),P.setAttribute("uv",new yt(S,p)),P.setAttribute("faceIndex",new yt(E,c)),e.push(P),r>ni&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fo(i,e,t){const n=new On(i,e,t);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function nf(i,e,t){const n=new Float32Array(Nn),r=new L(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Nn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ga(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function po(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ga(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function mo(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function ga(){return`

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
	`}function rf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===bs||l===Ts,u=l===li||l===ci;if(h||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new uo(i)),d=h?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return h&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new uo(i)),d=h?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function s(o){const l=o.target;l.removeEventListener("dispose",s);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function sf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&wi("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function af(i,e,t,n){const r={},s=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,c=_.length;p<c;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const _=m[g];for(let p=0,c=_.length;p<c;p++)e.update(_[p],i.ARRAY_BUFFER)}}function h(d){const f=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const v=m.array;_=m.version;for(let S=0,E=v.length;S<E;S+=3){const P=v[S+0],w=v[S+1],A=v[S+2];f.push(P,w,w,A,A,P)}}else if(g!==void 0){const v=g.array;_=g.version;for(let S=0,E=v.length/3-1;S<E;S+=3){const P=S+0,w=S+1,A=S+2;f.push(P,w,w,A,A,P)}}else return;const p=new(pl(f)?xl:vl)(f,1);p.version=_;const c=s.get(d);c&&e.remove(c),s.set(d,p)}function u(d){const f=s.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function of(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,s,f*a),t.update(m,n,1)}function h(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,f*a,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,g);let p=0;for(let c=0;c<g;c++)p+=m[c];t.update(p,n,1)}function d(f,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let c=0;c<f.length;c++)h(f[c]/a,m[c],_[c]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,_,0,g);let c=0;for(let v=0;v<g;v++)c+=m[v]*_[v];t.update(c,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function lf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function cf(i,e,t){const n=new WeakMap,r=new je;function s(a,o,l){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let x=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var m=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),_===!0&&(E=2),p===!0&&(E=3);let P=o.attributes.position.count*E,w=1;P>e.maxTextureSize&&(w=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const A=new Float32Array(P*w*4*d),C=new gl(A,P,w,d);C.type=on,C.needsUpdate=!0;const M=E*4;for(let R=0;R<d;R++){const B=c[R],F=v[R],k=S[R],H=P*w*4*R;for(let X=0;X<B.count;X++){const j=X*M;g===!0&&(r.fromBufferAttribute(B,X),A[H+j+0]=r.x,A[H+j+1]=r.y,A[H+j+2]=r.z,A[H+j+3]=0),_===!0&&(r.fromBufferAttribute(F,X),A[H+j+4]=r.x,A[H+j+5]=r.y,A[H+j+6]=r.z,A[H+j+7]=0),p===!0&&(r.fromBufferAttribute(k,X),A[H+j+8]=r.x,A[H+j+9]=r.y,A[H+j+10]=r.z,A[H+j+11]=k.itemSize===4?r.w:1)}}f={count:d,texture:C,size:new _e(P,w)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function hf(i,e,t,n){let r=new WeakMap;function s(l){const h=n.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}class Tl extends wt{constructor(e,t,n,r,s,a,o,l,h,u=si){if(u!==si&&u!==di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===si&&(n=Bn),n===void 0&&u===di&&(n=hi),super(null,r,s,a,o,l,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const wl=new wt,go=new Tl(1,1),Al=new gl,Cl=new jc,Rl=new Ml,_o=[],vo=[],xo=new Float32Array(16),Eo=new Float32Array(9),yo=new Float32Array(4);function gi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=_o[r];if(s===void 0&&(s=new Float32Array(r),_o[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ir(i,e){let t=vo[e];t===void 0&&(t=new Int32Array(e),vo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function df(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;i.uniform2fv(this.addr,e),lt(t,e)}}function ff(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ot(t,e))return;i.uniform3fv(this.addr,e),lt(t,e)}}function pf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;i.uniform4fv(this.addr,e),lt(t,e)}}function mf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,n))return;yo.set(n),i.uniformMatrix2fv(this.addr,!1,yo),lt(t,n)}}function gf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,n))return;Eo.set(n),i.uniformMatrix3fv(this.addr,!1,Eo),lt(t,n)}}function _f(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,n))return;xo.set(n),i.uniformMatrix4fv(this.addr,!1,xo),lt(t,n)}}function vf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;i.uniform2iv(this.addr,e),lt(t,e)}}function Ef(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ot(t,e))return;i.uniform3iv(this.addr,e),lt(t,e)}}function yf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;i.uniform4iv(this.addr,e),lt(t,e)}}function Mf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;i.uniform2uiv(this.addr,e),lt(t,e)}}function bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ot(t,e))return;i.uniform3uiv(this.addr,e),lt(t,e)}}function Tf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;i.uniform4uiv(this.addr,e),lt(t,e)}}function wf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(go.compareFunction=fl,s=go):s=wl,t.setTexture2D(e||s,r)}function Af(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Cl,r)}function Cf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Rl,r)}function Rf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Al,r)}function Lf(i){switch(i){case 5126:return df;case 35664:return uf;case 35665:return ff;case 35666:return pf;case 35674:return mf;case 35675:return gf;case 35676:return _f;case 5124:case 35670:return vf;case 35667:case 35671:return xf;case 35668:case 35672:return Ef;case 35669:case 35673:return yf;case 5125:return Mf;case 36294:return Sf;case 36295:return bf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return wf;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return Rf}}function Pf(i,e){i.uniform1fv(this.addr,e)}function If(i,e){const t=gi(e,this.size,2);i.uniform2fv(this.addr,t)}function Df(i,e){const t=gi(e,this.size,3);i.uniform3fv(this.addr,t)}function Nf(i,e){const t=gi(e,this.size,4);i.uniform4fv(this.addr,t)}function Uf(i,e){const t=gi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ff(i,e){const t=gi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kf(i,e){const t=gi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bf(i,e){i.uniform1iv(this.addr,e)}function Of(i,e){i.uniform2iv(this.addr,e)}function zf(i,e){i.uniform3iv(this.addr,e)}function Gf(i,e){i.uniform4iv(this.addr,e)}function Hf(i,e){i.uniform1uiv(this.addr,e)}function Vf(i,e){i.uniform2uiv(this.addr,e)}function Wf(i,e){i.uniform3uiv(this.addr,e)}function Xf(i,e){i.uniform4uiv(this.addr,e)}function qf(i,e,t){const n=this.cache,r=e.length,s=Ir(t,r);ot(n,s)||(i.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||wl,s[a])}function $f(i,e,t){const n=this.cache,r=e.length,s=Ir(t,r);ot(n,s)||(i.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Cl,s[a])}function Yf(i,e,t){const n=this.cache,r=e.length,s=Ir(t,r);ot(n,s)||(i.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Rl,s[a])}function jf(i,e,t){const n=this.cache,r=e.length,s=Ir(t,r);ot(n,s)||(i.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Al,s[a])}function Kf(i){switch(i){case 5126:return Pf;case 35664:return If;case 35665:return Df;case 35666:return Nf;case 35674:return Uf;case 35675:return Ff;case 35676:return kf;case 5124:case 35670:return Bf;case 35667:case 35671:return Of;case 35668:case 35672:return zf;case 35669:case 35673:return Gf;case 5125:return Hf;case 36294:return Vf;case 36295:return Wf;case 36296:return Xf;case 35678:case 36198:case 36298:case 36306:case 35682:return qf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return jf}}class Zf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lf(t.type)}}class Jf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kf(t.type)}}class Qf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const ls=/(\w+)(\])?(\[|\.)?/g;function Mo(i,e){i.seq.push(e),i.map[e.id]=e}function ep(i,e,t){const n=i.name,r=n.length;for(ls.lastIndex=0;;){const s=ls.exec(n),a=ls.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){Mo(t,h===void 0?new Zf(o,i,e):new Jf(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Qf(o),Mo(t,d)),t=d}}}class Mr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ep(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function So(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const tp=37297;let np=0;function ip(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const bo=new De;function rp(i){He._getMatrix(bo,He.workingColorSpace,i);const e=`mat3( ${bo.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function To(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ip(i.getShaderSource(e),a)}else return r}function sp(i,e){const t=rp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ap(i,e){let t;switch(e){case Sc:t="Linear";break;case bc:t="Reinhard";break;case Tc:t="Cineon";break;case el:t="ACESFilmic";break;case Ac:t="AgX";break;case Cc:t="Neutral";break;case wc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sr=new L;function op(){He.getLuminanceCoefficients(sr);const i=sr.x.toFixed(4),e=sr.y.toFixed(4),t=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ai).join(`
`)}function cp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ai(i){return i!==""}function wo(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ao(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ta(i){return i.replace(dp,fp)}const up=new Map;function fp(i,e){let t=Ue[e];if(t===void 0){const n=up.get(e);if(n!==void 0)t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ta(t)}const pp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Co(i){return i.replace(pp,mp)}function mp(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ro(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===an&&(e="SHADOWMAP_TYPE_VSM"),e}function _p(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case li:case ci:e="ENVMAP_TYPE_CUBE";break;case Cr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ci:e="ENVMAP_MODE_REFRACTION";break}return e}function xp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qo:e="ENVMAP_BLENDING_MULTIPLY";break;case yc:e="ENVMAP_BLENDING_MIX";break;case Mc:e="ENVMAP_BLENDING_ADD";break}return e}function Ep(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yp(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=gp(t),h=_p(t),u=vp(t),d=xp(t),f=Ep(t),m=lp(t),g=cp(s),_=r.createProgram();let p,c,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ai).join(`
`),p.length>0&&(p+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ai).join(`
`),c.length>0&&(c+=`
`)):(p=[Ro(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ai).join(`
`),c=[Ro(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mn?"#define TONE_MAPPING":"",t.toneMapping!==Mn?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Mn?ap("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,sp("linearToOutputTexel",t.outputColorSpace),op(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ai).join(`
`)),a=ta(a),a=wo(a,t),a=Ao(a,t),o=ta(o),o=wo(o,t),o=Ao(o,t),a=Co(a),o=Co(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,c=["#define varying in",t.glslVersion===Ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const S=v+p+a,E=v+c+o,P=So(r,r.VERTEX_SHADER,S),w=So(r,r.FRAGMENT_SHADER,E);r.attachShader(_,P),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(R){if(i.debug.checkShaderErrors){const B=r.getProgramInfoLog(_).trim(),F=r.getShaderInfoLog(P).trim(),k=r.getShaderInfoLog(w).trim();let H=!0,X=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,P,w);else{const j=To(r,P,"vertex"),W=To(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+j+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||k==="")&&(X=!1);X&&(R.diagnostics={runnable:H,programLog:B,vertexShader:{log:F,prefix:p},fragmentShader:{log:k,prefix:c}})}r.deleteShader(P),r.deleteShader(w),C=new Mr(r,_),M=hp(r,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,tp)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=np++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=w,this}let Mp=0;class Sp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bp(e),t.set(e,n)),n}}class bp{constructor(e){this.id=Mp++,this.code=e,this.usedTimes=0}}function Tp(i,e,t,n,r,s,a){const o=new pa,l=new Sp,h=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return h.add(M),M===0?"uv":`uv${M}`}function p(M,x,R,B,F){const k=B.fog,H=F.geometry,X=M.isMeshStandardMaterial?B.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),W=j&&j.mapping===Cr?j.image.height:null,V=g[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=J!==void 0?J.length:0;let be=0;H.morphAttributes.position!==void 0&&(be=1),H.morphAttributes.normal!==void 0&&(be=2),H.morphAttributes.color!==void 0&&(be=3);let Ce,$,ne,ve;if(V){const $e=Yt[V];Ce=$e.vertexShader,$=$e.fragmentShader}else Ce=M.vertexShader,$=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),ve=l.getFragmentShaderID(M);const ae=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Re=F.isInstancedMesh===!0,Fe=F.isBatchedMesh===!0,nt=!!M.map,ze=!!M.matcap,st=!!j,U=!!M.aoMap,Ut=!!M.lightMap,ke=!!M.bumpMap,Be=!!M.normalMap,Me=!!M.displacementMap,Qe=!!M.emissiveMap,ye=!!M.metalnessMap,T=!!M.roughnessMap,y=M.anisotropy>0,O=M.clearcoat>0,K=M.dispersion>0,Q=M.iridescence>0,Y=M.sheen>0,xe=M.transmission>0,oe=y&&!!M.anisotropyMap,de=O&&!!M.clearcoatMap,Ge=O&&!!M.clearcoatNormalMap,ee=O&&!!M.clearcoatRoughnessMap,ue=Q&&!!M.iridescenceMap,Se=Q&&!!M.iridescenceThicknessMap,we=Y&&!!M.sheenColorMap,fe=Y&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,Ne=!!M.specularColorMap,Ke=!!M.specularIntensityMap,I=xe&&!!M.transmissionMap,se=xe&&!!M.thicknessMap,q=!!M.gradientMap,Z=!!M.alphaMap,he=M.alphaTest>0,le=!!M.alphaHash,Pe=!!M.extensions;let it=Mn;M.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(it=i.toneMapping);const pt={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:$,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Fe,batchingColor:Fe&&F._colorsTexture!==null,instancing:Re,instancingColor:Re&&F.instanceColor!==null,instancingMorph:Re&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:fi,alphaToCoverage:!!M.alphaToCoverage,map:nt,matcap:ze,envMap:st,envMapMode:st&&j.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:Ut,bumpMap:ke,normalMap:Be,displacementMap:f&&Me,emissiveMap:Qe,normalMapObjectSpace:Be&&M.normalMapType===Ic,normalMapTangentSpace:Be&&M.normalMapType===ul,metalnessMap:ye,roughnessMap:T,anisotropy:y,anisotropyMap:oe,clearcoat:O,clearcoatMap:de,clearcoatNormalMap:Ge,clearcoatRoughnessMap:ee,dispersion:K,iridescence:Q,iridescenceMap:ue,iridescenceThicknessMap:Se,sheen:Y,sheenColorMap:we,sheenRoughnessMap:fe,specularMap:Oe,specularColorMap:Ne,specularIntensityMap:Ke,transmission:xe,transmissionMap:I,thicknessMap:se,gradientMap:q,opaque:M.transparent===!1&&M.blending===ri&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:he,alphaHash:le,combine:M.combine,mapUv:nt&&_(M.map.channel),aoMapUv:U&&_(M.aoMap.channel),lightMapUv:Ut&&_(M.lightMap.channel),bumpMapUv:ke&&_(M.bumpMap.channel),normalMapUv:Be&&_(M.normalMap.channel),displacementMapUv:Me&&_(M.displacementMap.channel),emissiveMapUv:Qe&&_(M.emissiveMap.channel),metalnessMapUv:ye&&_(M.metalnessMap.channel),roughnessMapUv:T&&_(M.roughnessMap.channel),anisotropyMapUv:oe&&_(M.anisotropyMap.channel),clearcoatMapUv:de&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(M.sheenRoughnessMap.channel),specularMapUv:Oe&&_(M.specularMap.channel),specularColorMapUv:Ne&&_(M.specularColorMap.channel),specularIntensityMapUv:Ke&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:se&&_(M.thicknessMap.channel),alphaMapUv:Z&&_(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Be||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(nt||Z),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:be,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&He.getTransfer(M.map.colorSpace)===Ye,decodeVideoTextureEmissive:Qe&&M.emissiveMap.isVideoTexture===!0&&He.getTransfer(M.emissiveMap.colorSpace)===Ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Dt,flipSided:M.side===Tt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pt.vertexUv1s=h.has(1),pt.vertexUv2s=h.has(2),pt.vertexUv3s=h.has(3),h.clear(),pt}function c(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)x.push(R),x.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(x,M),S(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function v(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function E(M){const x=g[M.type];let R;if(x){const B=Yt[x];R=oh.clone(B.uniforms)}else R=M.uniforms;return R}function P(M,x){let R;for(let B=0,F=u.length;B<F;B++){const k=u[B];if(k.cacheKey===x){R=k,++R.usedTimes;break}}return R===void 0&&(R=new yp(i,x,M,s),u.push(R)),R}function w(M){if(--M.usedTimes===0){const x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:c,getUniforms:E,acquireProgram:P,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:C}}function wp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Po(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,f,m,g,_,p){let c=i[e];return c===void 0?(c={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[e]=c):(c.id=d.id,c.object=d,c.geometry=f,c.material=m,c.groupOrder=g,c.renderOrder=d.renderOrder,c.z=_,c.group=p),e++,c}function o(d,f,m,g,_,p){const c=a(d,f,m,g,_,p);m.transmission>0?n.push(c):m.transparent===!0?r.push(c):t.push(c)}function l(d,f,m,g,_,p){const c=a(d,f,m,g,_,p);m.transmission>0?n.unshift(c):m.transparent===!0?r.unshift(c):t.unshift(c)}function h(d,f){t.length>1&&t.sort(d||Ap),n.length>1&&n.sort(f||Lo),r.length>1&&r.sort(f||Lo)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:h}}function Cp(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Po,i.set(n,[a])):r>=s.length?(a=new Po,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Lp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Pp=0;function Ip(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dp(i){const e=new Rp,t=Lp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);const r=new L,s=new Je,a=new Je;function o(h){let u=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,_=0,p=0,c=0,v=0,S=0,E=0,P=0,w=0,A=0;h.sort(Ip);for(let M=0,x=h.length;M<x;M++){const R=h[M],B=R.color,F=R.intensity,k=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=B.r*F,d+=B.g*F,f+=B.b*F;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],F);A++}else if(R.isDirectionalLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,W=t.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=R.shadow.matrix,v++}n.directional[m]=X,m++}else if(R.isSpotLight){const X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(B).multiplyScalar(F),X.distance=k,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[_]=X;const j=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,j.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[_]=j.matrix,R.castShadow){const W=t.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=H,E++}_++}else if(R.isRectAreaLight){const X=e.get(R);X.color.copy(B).multiplyScalar(F),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=X,p++}else if(R.isPointLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const j=R.shadow,W=t.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=X,g++}else if(R.isHemisphereLight){const X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(F),X.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[c]=X,c++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==c||C.numDirectionalShadows!==v||C.numPointShadows!==S||C.numSpotShadows!==E||C.numSpotMaps!==P||C.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=c,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=E+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=c,C.numDirectionalShadows=v,C.numPointShadows=S,C.numSpotShadows=E,C.numSpotMaps=P,C.numLightProbes=A,n.version=Pp++)}function l(h,u){let d=0,f=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let c=0,v=h.length;c<v;c++){const S=h[c];if(S.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(S.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const E=n.hemi[_];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Io(i){const e=new Dp(i),t=[],n=[];function r(u){h.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Np(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Io(i),e.set(r,[o])):s>=a.length?(o=new Io(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Up extends zn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fp extends zn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bp=`uniform sampler2D shadow_pass;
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
}`;function Op(i,e,t){let n=new ma;const r=new _e,s=new _e,a=new je,o=new Up({depthPacking:Pc}),l=new Fp,h={},u=t.maxTextureSize,d={[Sn]:Tt,[Tt]:Sn,[Dt]:Dt},f=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:kp,fragmentShader:Bp}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new ut;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ft(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let c=this.type;this.render=function(w,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const M=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(yn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const F=c!==an&&this.type===an,k=c===an&&this.type!==an;for(let H=0,X=w.length;H<X;H++){const j=w[H],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const V=W.getFrameExtents();if(r.multiply(V),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,W.mapSize.y=s.y)),W.map===null||F===!0||k===!0){const ie=this.type!==an?{minFilter:Xt,magFilter:Xt}:{};W.map!==null&&W.map.dispose(),W.map=new On(r.x,r.y,ie),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const J=W.getViewportCount();for(let ie=0;ie<J;ie++){const be=W.getViewport(ie);a.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),B.viewport(a),W.updateMatrices(j,ie),n=W.getFrustum(),E(A,C,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===an&&v(W,C),W.needsUpdate=!1}c=this.type,p.needsUpdate=!1,i.setRenderTarget(M,x,R)};function v(w,A){const C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new On(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,C,m,_,null)}function S(w,A,C,M){let x=null;const R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=x.uuid,F=A.uuid;let k=h[B];k===void 0&&(k={},h[B]=k);let H=k[F];H===void 0&&(H=x.clone(),k[F]=H,A.addEventListener("dispose",P)),x=H}if(x.visible=A.visible,x.wireframe=A.wireframe,M===an?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:d[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const B=i.properties.get(x);B.light=C}return x}function E(w,A,C,M,x){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===an)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const F=e.update(w),k=w.material;if(Array.isArray(k)){const H=F.groups;for(let X=0,j=H.length;X<j;X++){const W=H[X],V=k[W.materialIndex];if(V&&V.visible){const J=S(w,V,M,x);w.onBeforeShadow(i,w,A,C,F,J,W),i.renderBufferDirect(C,null,F,J,w,W),w.onAfterShadow(i,w,A,C,F,J,W)}}}else if(k.visible){const H=S(w,k,M,x);w.onBeforeShadow(i,w,A,C,F,H,null),i.renderBufferDirect(C,null,F,H,w,null),w.onAfterShadow(i,w,A,C,F,H,null)}}const B=w.children;for(let F=0,k=B.length;F<k;F++)E(B[F],A,C,M,x)}function P(w){w.target.removeEventListener("dispose",P);for(const C in h){const M=h[C],x=w.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const zp={[_s]:vs,[xs]:Ms,[Es]:Ss,[oi]:ys,[vs]:_s,[Ms]:xs,[Ss]:Es,[ys]:oi};function Gp(i,e){function t(){let I=!1;const se=new je;let q=null;const Z=new je(0,0,0,0);return{setMask:function(he){q!==he&&!I&&(i.colorMask(he,he,he,he),q=he)},setLocked:function(he){I=he},setClear:function(he,le,Pe,it,pt){pt===!0&&(he*=it,le*=it,Pe*=it),se.set(he,le,Pe,it),Z.equals(se)===!1&&(i.clearColor(he,le,Pe,it),Z.copy(se))},reset:function(){I=!1,q=null,Z.set(-1,0,0,0)}}}function n(){let I=!1,se=!1,q=null,Z=null,he=null;return{setReversed:function(le){if(se!==le){const Pe=e.get("EXT_clip_control");se?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);const it=he;he=null,this.setClear(it)}se=le},getReversed:function(){return se},setTest:function(le){le?ae(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(le){q!==le&&!I&&(i.depthMask(le),q=le)},setFunc:function(le){if(se&&(le=zp[le]),Z!==le){switch(le){case _s:i.depthFunc(i.NEVER);break;case vs:i.depthFunc(i.ALWAYS);break;case xs:i.depthFunc(i.LESS);break;case oi:i.depthFunc(i.LEQUAL);break;case Es:i.depthFunc(i.EQUAL);break;case ys:i.depthFunc(i.GEQUAL);break;case Ms:i.depthFunc(i.GREATER);break;case Ss:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=le}},setLocked:function(le){I=le},setClear:function(le){he!==le&&(se&&(le=1-le),i.clearDepth(le),he=le)},reset:function(){I=!1,q=null,Z=null,he=null,se=!1}}}function r(){let I=!1,se=null,q=null,Z=null,he=null,le=null,Pe=null,it=null,pt=null;return{setTest:function($e){I||($e?ae(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function($e){se!==$e&&!I&&(i.stencilMask($e),se=$e)},setFunc:function($e,Ot,Kt){(q!==$e||Z!==Ot||he!==Kt)&&(i.stencilFunc($e,Ot,Kt),q=$e,Z=Ot,he=Kt)},setOp:function($e,Ot,Kt){(le!==$e||Pe!==Ot||it!==Kt)&&(i.stencilOp($e,Ot,Kt),le=$e,Pe=Ot,it=Kt)},setLocked:function($e){I=$e},setClear:function($e){pt!==$e&&(i.clearStencil($e),pt=$e)},reset:function(){I=!1,se=null,q=null,Z=null,he=null,le=null,Pe=null,it=null,pt=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,h=new WeakMap;let u={},d={},f=new WeakMap,m=[],g=null,_=!1,p=null,c=null,v=null,S=null,E=null,P=null,w=null,A=new Le(0,0,0),C=0,M=!1,x=null,R=null,B=null,F=null,k=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=j>=2);let V=null,J={};const ie=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Ce=new je().fromArray(ie),$=new je().fromArray(be);function ne(I,se,q,Z){const he=new Uint8Array(4),le=i.createTexture();i.bindTexture(I,le),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<q;Pe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(se+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return le}const ve={};ve[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(oi),ke(!1),Be(Fa),ae(i.CULL_FACE),U(yn);function ae(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Te(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Re(I,se){return d[I]!==se?(i.bindFramebuffer(I,se),d[I]=se,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Fe(I,se){let q=m,Z=!1;if(I){q=f.get(se),q===void 0&&(q=[],f.set(se,q));const he=I.textures;if(q.length!==he.length||q[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Pe=he.length;le<Pe;le++)q[le]=i.COLOR_ATTACHMENT0+le;q.length=he.length,Z=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Z=!0);Z&&i.drawBuffers(q)}function nt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const ze={[Dn]:i.FUNC_ADD,[rc]:i.FUNC_SUBTRACT,[sc]:i.FUNC_REVERSE_SUBTRACT};ze[ac]=i.MIN,ze[oc]=i.MAX;const st={[lc]:i.ZERO,[cc]:i.ONE,[hc]:i.SRC_COLOR,[ms]:i.SRC_ALPHA,[gc]:i.SRC_ALPHA_SATURATE,[pc]:i.DST_COLOR,[uc]:i.DST_ALPHA,[dc]:i.ONE_MINUS_SRC_COLOR,[gs]:i.ONE_MINUS_SRC_ALPHA,[mc]:i.ONE_MINUS_DST_COLOR,[fc]:i.ONE_MINUS_DST_ALPHA,[_c]:i.CONSTANT_COLOR,[vc]:i.ONE_MINUS_CONSTANT_COLOR,[xc]:i.CONSTANT_ALPHA,[Ec]:i.ONE_MINUS_CONSTANT_ALPHA};function U(I,se,q,Z,he,le,Pe,it,pt,$e){if(I===yn){_===!0&&(Te(i.BLEND),_=!1);return}if(_===!1&&(ae(i.BLEND),_=!0),I!==ic){if(I!==p||$e!==M){if((c!==Dn||E!==Dn)&&(i.blendEquation(i.FUNC_ADD),c=Dn,E=Dn),$e)switch(I){case ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $t:i.blendFunc(i.ONE,i.ONE);break;case ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ba:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $t:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ba:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,S=null,P=null,w=null,A.set(0,0,0),C=0,p=I,M=$e}return}he=he||se,le=le||q,Pe=Pe||Z,(se!==c||he!==E)&&(i.blendEquationSeparate(ze[se],ze[he]),c=se,E=he),(q!==v||Z!==S||le!==P||Pe!==w)&&(i.blendFuncSeparate(st[q],st[Z],st[le],st[Pe]),v=q,S=Z,P=le,w=Pe),(it.equals(A)===!1||pt!==C)&&(i.blendColor(it.r,it.g,it.b,pt),A.copy(it),C=pt),p=I,M=!1}function Ut(I,se){I.side===Dt?Te(i.CULL_FACE):ae(i.CULL_FACE);let q=I.side===Tt;se&&(q=!q),ke(q),I.blending===ri&&I.transparent===!1?U(yn):U(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Qe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(I){x!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),x=I)}function Be(I){I!==ec?(ae(i.CULL_FACE),I!==R&&(I===Fa?i.cullFace(i.BACK):I===tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),R=I}function Me(I){I!==B&&(X&&i.lineWidth(I),B=I)}function Qe(I,se,q){I?(ae(i.POLYGON_OFFSET_FILL),(F!==se||k!==q)&&(i.polygonOffset(se,q),F=se,k=q)):Te(i.POLYGON_OFFSET_FILL)}function ye(I){I?ae(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function T(I){I===void 0&&(I=i.TEXTURE0+H-1),V!==I&&(i.activeTexture(I),V=I)}function y(I,se,q){q===void 0&&(V===null?q=i.TEXTURE0+H-1:q=V);let Z=J[q];Z===void 0&&(Z={type:void 0,texture:void 0},J[q]=Z),(Z.type!==I||Z.texture!==se)&&(V!==q&&(i.activeTexture(q),V=q),i.bindTexture(I,se||ve[I]),Z.type=I,Z.texture=se)}function O(){const I=J[V];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(I){Ce.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ce.copy(I))}function fe(I){$.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),$.copy(I))}function Oe(I,se){let q=h.get(se);q===void 0&&(q=new WeakMap,h.set(se,q));let Z=q.get(I);Z===void 0&&(Z=i.getUniformBlockIndex(se,I.name),q.set(I,Z))}function Ne(I,se){const Z=h.get(se).get(I);l.get(se)!==Z&&(i.uniformBlockBinding(se,Z,I.__bindingPointIndex),l.set(se,Z))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},V=null,J={},d={},f=new WeakMap,m=[],g=null,_=!1,p=null,c=null,v=null,S=null,E=null,P=null,w=null,A=new Le(0,0,0),C=0,M=!1,x=null,R=null,B=null,F=null,k=null,Ce.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Te,bindFramebuffer:Re,drawBuffers:Fe,useProgram:nt,setBlending:U,setMaterial:Ut,setFlipSided:ke,setCullFace:Be,setLineWidth:Me,setPolygonOffset:Qe,setScissorTest:ye,activeTexture:T,bindTexture:y,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:ue,texImage3D:Se,updateUBOMapping:Oe,uniformBlockBinding:Ne,texStorage2D:Ge,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:xe,compressedTexSubImage2D:oe,compressedTexSubImage3D:de,scissor:we,viewport:fe,reset:Ke}}function Do(i,e,t,n){const r=Hp(n);switch(t){case sl:return i*e;case ol:return i*e;case ll:return i*e*2;case cl:return i*e/r.components*r.byteLength;case da:return i*e/r.components*r.byteLength;case hl:return i*e*2/r.components*r.byteLength;case ua:return i*e*2/r.components*r.byteLength;case al:return i*e*3/r.components*r.byteLength;case Wt:return i*e*4/r.components*r.byteLength;case fa:return i*e*4/r.components*r.byteLength;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rs:case Ps:return Math.max(i,16)*Math.max(e,8)/4;case Cs:case Ls:return Math.max(i,8)*Math.max(e,8)/2;case Is:case Ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ks:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bs:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Os:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zs:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Gs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hs:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ws:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xs:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qs:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $s:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ys:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Er:case js:case Ks:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dl:case Zs:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Js:case Qs:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hp(i){switch(i){case hn:case nl:return{byteLength:1,components:1};case Ri:case il:case Li:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case Bn:case la:case on:return{byteLength:4,components:1};case rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Vp(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _e,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return m?new OffscreenCanvas(T,y):br("canvas")}function _(T,y,O){let K=1;const Q=ye(T);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(K*Q.width),xe=Math.floor(K*Q.height);d===void 0&&(d=g(Y,xe));const oe=y?g(Y,xe):d;return oe.width=Y,oe.height=xe,oe.getContext("2d").drawImage(T,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+xe+")."),oe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function p(T){return T.generateMipmaps}function c(T){i.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,y,O,K,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=y;if(y===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),y===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),y===i.RGBA){const xe=Q?Rr:He.getTransfer(K);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=xe===Ye?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function E(T,y){let O;return T?y===null||y===Bn||y===hi?O=i.DEPTH24_STENCIL8:y===on?O=i.DEPTH32F_STENCIL8:y===Ri&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bn||y===hi?O=i.DEPTH_COMPONENT24:y===on?O=i.DEPTH_COMPONENT32F:y===Ri&&(O=i.DEPTH_COMPONENT16),O}function P(T,y){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xt&&T.minFilter!==jt?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function w(T){const y=T.target;y.removeEventListener("dispose",w),C(y),y.isVideoTexture&&u.delete(y)}function A(T){const y=T.target;y.removeEventListener("dispose",A),x(y)}function C(T){const y=n.get(T);if(y.__webglInit===void 0)return;const O=T.source,K=f.get(O);if(K){const Q=K[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(T),Object.keys(K).length===0&&f.delete(O)}n.remove(T)}function M(T){const y=n.get(T);i.deleteTexture(y.__webglTexture);const O=T.source,K=f.get(O);delete K[y.__cacheKey],a.memory.textures--}function x(T){const y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let Q=0;Q<y.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=T.textures;for(let K=0,Q=O.length;K<Q;K++){const Y=n.get(O[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[K])}n.remove(T)}let R=0;function B(){R=0}function F(){const T=R;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),R+=1,T}function k(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function H(T,y){const O=n.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,T,y);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function X(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){$(O,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function j(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){$(O,T,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function W(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){ne(O,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}const V={[ws]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[As]:i.MIRRORED_REPEAT},J={[Xt]:i.NEAREST,[Rc]:i.NEAREST_MIPMAP_NEAREST,[Oi]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Ur]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},ie={[Dc]:i.NEVER,[Oc]:i.ALWAYS,[Nc]:i.LESS,[fl]:i.LEQUAL,[Uc]:i.EQUAL,[Bc]:i.GEQUAL,[Fc]:i.GREATER,[kc]:i.NOTEQUAL};function be(T,y){if(y.type===on&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===jt||y.magFilter===Ur||y.magFilter===Oi||y.magFilter===Fn||y.minFilter===jt||y.minFilter===Ur||y.minFilter===Oi||y.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,V[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,V[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,V[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,J[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,J[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xt||y.minFilter!==Oi&&y.minFilter!==Fn||y.type===on&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ce(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",w));const K=y.source;let Q=f.get(K);Q===void 0&&(Q={},f.set(K,Q));const Y=k(y);if(Y!==T.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[Y].usedTimes++;const xe=Q[T.__cacheKey];xe!==void 0&&(Q[T.__cacheKey].usedTimes--,xe.usedTimes===0&&M(y)),T.__cacheKey=Y,T.__webglTexture=Q[Y].texture}return O}function $(T,y,O){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);const Q=Ce(T,y),Y=y.source;t.bindTexture(K,T.__webglTexture,i.TEXTURE0+O);const xe=n.get(Y);if(Y.version!==xe.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);const oe=He.getPrimaries(He.workingColorSpace),de=y.colorSpace===En?null:He.getPrimaries(y.colorSpace),Ge=y.colorSpace===En||oe===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let ee=_(y.image,!1,r.maxTextureSize);ee=Qe(y,ee);const ue=s.convert(y.format,y.colorSpace),Se=s.convert(y.type);let we=S(y.internalFormat,ue,Se,y.colorSpace,y.isVideoTexture);be(K,y);let fe;const Oe=y.mipmaps,Ne=y.isVideoTexture!==!0,Ke=xe.__version===void 0||Q===!0,I=Y.dataReady,se=P(y,ee);if(y.isDepthTexture)we=E(y.format===di,y.type),Ke&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,we,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,we,ee.width,ee.height,0,ue,Se,null));else if(y.isDataTexture)if(Oe.length>0){Ne&&Ke&&t.texStorage2D(i.TEXTURE_2D,se,we,Oe[0].width,Oe[0].height);for(let q=0,Z=Oe.length;q<Z;q++)fe=Oe[q],Ne?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,fe.width,fe.height,ue,Se,fe.data):t.texImage2D(i.TEXTURE_2D,q,we,fe.width,fe.height,0,ue,Se,fe.data);y.generateMipmaps=!1}else Ne?(Ke&&t.texStorage2D(i.TEXTURE_2D,se,we,ee.width,ee.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,ue,Se,ee.data)):t.texImage2D(i.TEXTURE_2D,0,we,ee.width,ee.height,0,ue,Se,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ne&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,we,Oe[0].width,Oe[0].height,ee.depth);for(let q=0,Z=Oe.length;q<Z;q++)if(fe=Oe[q],y.format!==Wt)if(ue!==null)if(Ne){if(I)if(y.layerUpdates.size>0){const he=Do(fe.width,fe.height,y.format,y.type);for(const le of y.layerUpdates){const Pe=fe.data.subarray(le*he/fe.data.BYTES_PER_ELEMENT,(le+1)*he/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,le,fe.width,fe.height,1,ue,Pe)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,fe.width,fe.height,ee.depth,ue,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,we,fe.width,fe.height,ee.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,fe.width,fe.height,ee.depth,ue,Se,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,we,fe.width,fe.height,ee.depth,0,ue,Se,fe.data)}else{Ne&&Ke&&t.texStorage2D(i.TEXTURE_2D,se,we,Oe[0].width,Oe[0].height);for(let q=0,Z=Oe.length;q<Z;q++)fe=Oe[q],y.format!==Wt?ue!==null?Ne?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,q,we,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,fe.width,fe.height,ue,Se,fe.data):t.texImage2D(i.TEXTURE_2D,q,we,fe.width,fe.height,0,ue,Se,fe.data)}else if(y.isDataArrayTexture)if(Ne){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,we,ee.width,ee.height,ee.depth),I)if(y.layerUpdates.size>0){const q=Do(ee.width,ee.height,y.format,y.type);for(const Z of y.layerUpdates){const he=ee.data.subarray(Z*q/ee.data.BYTES_PER_ELEMENT,(Z+1)*q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,ue,Se,he)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Se,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,ee.width,ee.height,ee.depth,0,ue,Se,ee.data);else if(y.isData3DTexture)Ne?(Ke&&t.texStorage3D(i.TEXTURE_3D,se,we,ee.width,ee.height,ee.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Se,ee.data)):t.texImage3D(i.TEXTURE_3D,0,we,ee.width,ee.height,ee.depth,0,ue,Se,ee.data);else if(y.isFramebufferTexture){if(Ke)if(Ne)t.texStorage2D(i.TEXTURE_2D,se,we,ee.width,ee.height);else{let q=ee.width,Z=ee.height;for(let he=0;he<se;he++)t.texImage2D(i.TEXTURE_2D,he,we,q,Z,0,ue,Se,null),q>>=1,Z>>=1}}else if(Oe.length>0){if(Ne&&Ke){const q=ye(Oe[0]);t.texStorage2D(i.TEXTURE_2D,se,we,q.width,q.height)}for(let q=0,Z=Oe.length;q<Z;q++)fe=Oe[q],Ne?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,ue,Se,fe):t.texImage2D(i.TEXTURE_2D,q,we,ue,Se,fe);y.generateMipmaps=!1}else if(Ne){if(Ke){const q=ye(ee);t.texStorage2D(i.TEXTURE_2D,se,we,q.width,q.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Se,ee)}else t.texImage2D(i.TEXTURE_2D,0,we,ue,Se,ee);p(y)&&c(K),xe.__version=Y.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ne(T,y,O){if(y.image.length!==6)return;const K=Ce(T,y),Q=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const Y=n.get(Q);if(Q.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+O);const xe=He.getPrimaries(He.workingColorSpace),oe=y.colorSpace===En?null:He.getPrimaries(y.colorSpace),de=y.colorSpace===En||xe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Ge=y.isCompressedTexture||y.image[0].isCompressedTexture,ee=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let Z=0;Z<6;Z++)!Ge&&!ee?ue[Z]=_(y.image[Z],!0,r.maxCubemapSize):ue[Z]=ee?y.image[Z].image:y.image[Z],ue[Z]=Qe(y,ue[Z]);const Se=ue[0],we=s.convert(y.format,y.colorSpace),fe=s.convert(y.type),Oe=S(y.internalFormat,we,fe,y.colorSpace),Ne=y.isVideoTexture!==!0,Ke=Y.__version===void 0||K===!0,I=Q.dataReady;let se=P(y,Se);be(i.TEXTURE_CUBE_MAP,y);let q;if(Ge){Ne&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,Oe,Se.width,Se.height);for(let Z=0;Z<6;Z++){q=ue[Z].mipmaps;for(let he=0;he<q.length;he++){const le=q[he];y.format!==Wt?we!==null?Ne?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,le.width,le.height,we,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,Oe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,le.width,le.height,we,fe,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,Oe,le.width,le.height,0,we,fe,le.data)}}}else{if(q=y.mipmaps,Ne&&Ke){q.length>0&&se++;const Z=ye(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,Oe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ue[Z].width,ue[Z].height,we,fe,ue[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Oe,ue[Z].width,ue[Z].height,0,we,fe,ue[Z].data);for(let he=0;he<q.length;he++){const Pe=q[he].image[Z].image;Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,Pe.width,Pe.height,we,fe,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,Oe,Pe.width,Pe.height,0,we,fe,Pe.data)}}else{Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,we,fe,ue[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Oe,we,fe,ue[Z]);for(let he=0;he<q.length;he++){const le=q[he];Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,we,fe,le.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,Oe,we,fe,le.image[Z])}}}p(y)&&c(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ve(T,y,O,K,Q,Y){const xe=s.convert(O.format,O.colorSpace),oe=s.convert(O.type),de=S(O.internalFormat,xe,oe,O.colorSpace),Ge=n.get(y),ee=n.get(O);if(ee.__renderTarget=y,!Ge.__hasExternalTextures){const ue=Math.max(1,y.width>>Y),Se=Math.max(1,y.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,de,ue,Se,y.depth,0,xe,oe,null):t.texImage2D(Q,Y,de,ue,Se,0,xe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,ee.__webglTexture,0,ke(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,ee.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(T,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){const K=y.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=E(y.stencilBuffer,Q),xe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=ke(y);Be(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Y,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,T)}else{const K=y.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],xe=s.convert(Y.format,Y.colorSpace),oe=s.convert(Y.type),de=S(Y.internalFormat,xe,oe,Y.colorSpace),Ge=ke(y);O&&Be(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,de,y.width,y.height):Be(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,de,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,de,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);const Q=K.__webglTexture,Y=ke(y);if(y.depthTexture.format===si)Be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===di)Be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Re(T){const y=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=K}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Te(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),ae(y.__webglDepthbuffer[K],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ae(y.__webglDepthbuffer,T,!1);else{const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(T,y,O){const K=n.get(T);y!==void 0&&ve(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Re(T)}function nt(T){const y=T.texture,O=n.get(T),K=n.get(y);T.addEventListener("dispose",A);const Q=T.textures,Y=T.isWebGLCubeRenderTarget===!0,xe=Q.length>1;if(xe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[oe]=[];for(let de=0;de<y.mipmaps.length;de++)O.__webglFramebuffer[oe][de]=i.createFramebuffer()}else O.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let oe=0;oe<y.mipmaps.length;oe++)O.__webglFramebuffer[oe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(xe)for(let oe=0,de=Q.length;oe<de;oe++){const Ge=n.get(Q[oe]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Be(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){const de=Q[oe];O.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[oe]);const Ge=s.convert(de.format,de.colorSpace),ee=s.convert(de.type),ue=S(de.internalFormat,Ge,ee,de.colorSpace,T.isXRRenderTarget===!0),Se=ke(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ue,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,O.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),be(i.TEXTURE_CUBE_MAP,y);for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0)for(let de=0;de<y.mipmaps.length;de++)ve(O.__webglFramebuffer[oe][de],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else ve(O.__webglFramebuffer[oe],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(y)&&c(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let oe=0,de=Q.length;oe<de;oe++){const Ge=Q[oe],ee=n.get(Ge);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),be(i.TEXTURE_2D,Ge),ve(O.__webglFramebuffer,T,Ge,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),p(Ge)&&c(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,K.__webglTexture),be(oe,y),y.mipmaps&&y.mipmaps.length>0)for(let de=0;de<y.mipmaps.length;de++)ve(O.__webglFramebuffer[de],T,y,i.COLOR_ATTACHMENT0,oe,de);else ve(O.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,oe,0);p(y)&&c(oe),t.unbindTexture()}T.depthBuffer&&Re(T)}function ze(T){const y=T.textures;for(let O=0,K=y.length;O<K;O++){const Q=y[O];if(p(Q)){const Y=v(T),xe=n.get(Q).__webglTexture;t.bindTexture(Y,xe),c(Y),t.unbindTexture()}}}const st=[],U=[];function Ut(T){if(T.samples>0){if(Be(T)===!1){const y=T.textures,O=T.width,K=T.height;let Q=i.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(T),oe=y.length>1;if(oe)for(let de=0;de<y.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let de=0;de<y.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[de]);const Ge=n.get(y[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,Q,i.NEAREST),l===!0&&(st.length=0,U.length=0,st.push(i.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.resolveDepthBuffer===!1&&(st.push(Y),U.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let de=0;de<y.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,xe.__webglColorRenderbuffer[de]);const Ge=n.get(y[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ke(T){return Math.min(r.maxSamples,T.samples)}function Be(T){const y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Me(T){const y=a.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function Qe(T,y){const O=T.colorSpace,K=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==fi&&O!==En&&(He.getTransfer(O)===Ye?(K!==Wt||Q!==hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Fe,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Be}function Wp(i,e){function t(n,r=En){let s;const a=He.getTransfer(r);if(n===hn)return i.UNSIGNED_BYTE;if(n===ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.BYTE;if(n===il)return i.SHORT;if(n===Ri)return i.UNSIGNED_SHORT;if(n===la)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===sl)return i.ALPHA;if(n===al)return i.RGB;if(n===Wt)return i.RGBA;if(n===ol)return i.LUMINANCE;if(n===ll)return i.LUMINANCE_ALPHA;if(n===si)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===da)return i.RED_INTEGER;if(n===hl)return i.RG;if(n===ua)return i.RG_INTEGER;if(n===fa)return i.RGBA_INTEGER;if(n===gr||n===_r||n===vr||n===xr)if(a===Ye)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cs||n===Rs||n===Ls||n===Ps)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Cs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ls)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ps)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Is||n===Ds||n===Ns)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Is||n===Ds)return a===Ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ns)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Us||n===Fs||n===ks||n===Bs||n===Os||n===zs||n===Gs||n===Hs||n===Vs||n===Ws||n===Xs||n===qs||n===$s||n===Ys)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Us)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fs)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ks)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bs)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Os)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zs)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gs)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hs)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vs)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ws)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xs)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qs)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$s)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ys)return a===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===js||n===Ks)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Er)return a===Ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===js)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ks)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===Zs||n===Js||n===Qs)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Er)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zs)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Js)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qs)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Xp extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ii extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qp={type:"move"};class cs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),c=this._getHandJoint(h,_);p!==null&&(c.matrix.fromArray(p.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=p.radius),c.visible=p!==null}const u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;h.inputState.pinching&&f>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const $p=`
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

}`;class jp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new wt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nt({vertexShader:$p,fragmentShader:Yp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kp extends pi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,h=null,u=null,d=null,f=null,m=null,g=null;const _=new jp,p=t.getContextAttributes();let c=null,v=null;const S=[],E=[],P=new _e;let w=null;const A=new It;A.viewport=new je;const C=new It;C.viewport=new je;const M=[A,C],x=new Xp;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=S[$];return ne===void 0&&(ne=new cs,S[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=S[$];return ne===void 0&&(ne=new cs,S[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=S[$];return ne===void 0&&(ne=new cs,S[$]=ne),ne.getHandSpace()};function F($){const ne=E.indexOf($.inputSource);if(ne===-1)return;const ve=S[ne];ve!==void 0&&(ve.update($.inputSource,$.frame,h||a),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",H);for(let $=0;$<S.length;$++){const ne=E[$];ne!==null&&(E[$]=null,S[$].disconnect(ne))}R=null,B=null,_.reset(),e.setRenderTarget(c),m=null,f=null,d=null,r=null,v=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(c=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",k),r.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){const ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new On(m.framebufferWidth,m.framebufferHeight,{format:Wt,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ne=null,ve=null,ae=null;p.depth&&(ae=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?di:si,ve=p.stencil?hi:Bn);const Te={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(Te),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new On(f.textureWidth,f.textureHeight,{format:Wt,type:hn,depthTexture:new Tl(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H($){for(let ne=0;ne<$.removed.length;ne++){const ve=$.removed[ne],ae=E.indexOf(ve);ae>=0&&(E[ae]=null,S[ae].disconnect(ve))}for(let ne=0;ne<$.added.length;ne++){const ve=$.added[ne];let ae=E.indexOf(ve);if(ae===-1){for(let Re=0;Re<S.length;Re++)if(Re>=E.length){E.push(ve),ae=Re;break}else if(E[Re]===null){E[Re]=ve,ae=Re;break}if(ae===-1)break}const Te=S[ae];Te&&Te.connect(ve)}}const X=new L,j=new L;function W($,ne,ve){X.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(ve.matrixWorld);const ae=X.distanceTo(j),Te=ne.projectionMatrix.elements,Re=ve.projectionMatrix.elements,Fe=Te[14]/(Te[10]-1),nt=Te[14]/(Te[10]+1),ze=(Te[9]+1)/Te[5],st=(Te[9]-1)/Te[5],U=(Te[8]-1)/Te[0],Ut=(Re[8]+1)/Re[0],ke=Fe*U,Be=Fe*Ut,Me=ae/(-U+Ut),Qe=Me*-U;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Qe),$.translateZ(Me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Te[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const ye=Fe+Me,T=nt+Me,y=ke-Qe,O=Be+(ae-Qe),K=ze*nt/T*ye,Q=st*nt/T*ye;$.projectionMatrix.makePerspective(y,O,K,Q,ye,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function V($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ne=$.near,ve=$.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),x.near=C.near=A.near=ne,x.far=C.far=A.far=ve,(R!==x.near||B!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,B=x.far),A.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,x.layers.mask=A.layers.mask|C.layers.mask;const ae=$.parent,Te=x.cameras;V(x,ae);for(let Re=0;Re<Te.length;Re++)V(Te[Re],ae);Te.length===2?W(x,A,C):x.projectionMatrix.copy(A.projectionMatrix),J($,x,ae)};function J($,ne,ve){ve===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ea*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let ie=null;function be($,ne){if(u=ne.getViewerPose(h||a),g=ne,u!==null){const ve=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let ae=!1;ve.length!==x.cameras.length&&(x.cameras.length=0,ae=!0);for(let Re=0;Re<ve.length;Re++){const Fe=ve[Re];let nt=null;if(m!==null)nt=m.getViewport(Fe);else{const st=d.getViewSubImage(f,Fe);nt=st.viewport,Re===0&&(e.setRenderTargetTextures(v,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),e.setRenderTarget(v))}let ze=M[Re];ze===void 0&&(ze=new It,ze.layers.enable(Re),ze.viewport=new je,M[Re]=ze),ze.matrix.fromArray(Fe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Fe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(nt.x,nt.y,nt.width,nt.height),Re===0&&(x.matrix.copy(ze.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ae===!0&&x.cameras.push(ze)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Re=d.getDepthInformation(ve[0]);Re&&Re.isValid&&Re.texture&&_.init(e,Re,r.renderState)}}for(let ve=0;ve<S.length;ve++){const ae=E[ve],Te=S[ve];ae!==null&&Te!==void 0&&Te.update(ae,ne,h||a)}ie&&ie($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Ce=new Sl;Ce.setAnimationLoop(be),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}}const Ln=new Mt,Zp=new Je;function Jp(i,e){function t(p,c){p.matrixAutoUpdate===!0&&p.updateMatrix(),c.value.copy(p.matrix)}function n(p,c){c.color.getRGB(p.fogColor.value,El(i)),c.isFog?(p.fogNear.value=c.near,p.fogFar.value=c.far):c.isFogExp2&&(p.fogDensity.value=c.density)}function r(p,c,v,S,E){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(p,c):c.isMeshToonMaterial?(s(p,c),d(p,c)):c.isMeshPhongMaterial?(s(p,c),u(p,c)):c.isMeshStandardMaterial?(s(p,c),f(p,c),c.isMeshPhysicalMaterial&&m(p,c,E)):c.isMeshMatcapMaterial?(s(p,c),g(p,c)):c.isMeshDepthMaterial?s(p,c):c.isMeshDistanceMaterial?(s(p,c),_(p,c)):c.isMeshNormalMaterial?s(p,c):c.isLineBasicMaterial?(a(p,c),c.isLineDashedMaterial&&o(p,c)):c.isPointsMaterial?l(p,c,v,S):c.isSpriteMaterial?h(p,c):c.isShadowMaterial?(p.color.value.copy(c.color),p.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(p,c){p.opacity.value=c.opacity,c.color&&p.diffuse.value.copy(c.color),c.emissive&&p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.bumpMap&&(p.bumpMap.value=c.bumpMap,t(c.bumpMap,p.bumpMapTransform),p.bumpScale.value=c.bumpScale,c.side===Tt&&(p.bumpScale.value*=-1)),c.normalMap&&(p.normalMap.value=c.normalMap,t(c.normalMap,p.normalMapTransform),p.normalScale.value.copy(c.normalScale),c.side===Tt&&p.normalScale.value.negate()),c.displacementMap&&(p.displacementMap.value=c.displacementMap,t(c.displacementMap,p.displacementMapTransform),p.displacementScale.value=c.displacementScale,p.displacementBias.value=c.displacementBias),c.emissiveMap&&(p.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,p.emissiveMapTransform)),c.specularMap&&(p.specularMap.value=c.specularMap,t(c.specularMap,p.specularMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest);const v=e.get(c),S=v.envMap,E=v.envMapRotation;S&&(p.envMap.value=S,Ln.copy(E),Ln.x*=-1,Ln.y*=-1,Ln.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ln.y*=-1,Ln.z*=-1),p.envMapRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(Ln)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=c.reflectivity,p.ior.value=c.ior,p.refractionRatio.value=c.refractionRatio),c.lightMap&&(p.lightMap.value=c.lightMap,p.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,p.lightMapTransform)),c.aoMap&&(p.aoMap.value=c.aoMap,p.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,p.aoMapTransform))}function a(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform))}function o(p,c){p.dashSize.value=c.dashSize,p.totalSize.value=c.dashSize+c.gapSize,p.scale.value=c.scale}function l(p,c,v,S){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.size.value=c.size*v,p.scale.value=S*.5,c.map&&(p.map.value=c.map,t(c.map,p.uvTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function h(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.rotation.value=c.rotation,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function u(p,c){p.specular.value.copy(c.specular),p.shininess.value=Math.max(c.shininess,1e-4)}function d(p,c){c.gradientMap&&(p.gradientMap.value=c.gradientMap)}function f(p,c){p.metalness.value=c.metalness,c.metalnessMap&&(p.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,p.metalnessMapTransform)),p.roughness.value=c.roughness,c.roughnessMap&&(p.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,p.roughnessMapTransform)),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)}function m(p,c,v){p.ior.value=c.ior,c.sheen>0&&(p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),p.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(p.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,p.sheenColorMapTransform)),c.sheenRoughnessMap&&(p.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,p.sheenRoughnessMapTransform))),c.clearcoat>0&&(p.clearcoat.value=c.clearcoat,p.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(p.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,p.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(p.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Tt&&p.clearcoatNormalScale.value.negate())),c.dispersion>0&&(p.dispersion.value=c.dispersion),c.iridescence>0&&(p.iridescence.value=c.iridescence,p.iridescenceIOR.value=c.iridescenceIOR,p.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(p.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,p.iridescenceMapTransform)),c.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),c.transmission>0&&(p.transmission.value=c.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(p.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,p.transmissionMapTransform)),p.thickness.value=c.thickness,c.thicknessMap&&(p.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=c.attenuationDistance,p.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(p.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(p.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=c.specularIntensity,p.specularColor.value.copy(c.specularColor),c.specularColorMap&&(p.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,p.specularColorMapTransform)),c.specularIntensityMap&&(p.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,c){c.matcap&&(p.matcap.value=c.matcap)}function _(p,c){const v=e.get(c).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Qp(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const E=S.program;n.uniformBlockBinding(v,E)}function h(v,S){let E=r[v.id];E===void 0&&(g(v),E=u(v),r[v.id]=E,v.addEventListener("dispose",p));const P=S.program;n.updateUBOMapping(v,P);const w=e.render.frame;s[v.id]!==w&&(f(v),s[v.id]=w)}function u(v){const S=d();v.__bindingPointIndex=S;const E=i.createBuffer(),P=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,P,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,E),E}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const S=r[v.id],E=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,A=E.length;w<A;w++){const C=Array.isArray(E[w])?E[w]:[E[w]];for(let M=0,x=C.length;M<x;M++){const R=C[M];if(m(R,w,M,P)===!0){const B=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let H=0;H<F.length;H++){const X=F[H],j=_(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,B+k,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,S,E,P){const w=v.value,A=S+"_"+E;if(P[A]===void 0)return typeof w=="number"||typeof w=="boolean"?P[A]=w:P[A]=w.clone(),!0;{const C=P[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return P[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(v){const S=v.uniforms;let E=0;const P=16;for(let A=0,C=S.length;A<C;A++){const M=Array.isArray(S[A])?S[A]:[S[A]];for(let x=0,R=M.length;x<R;x++){const B=M[x],F=Array.isArray(B.value)?B.value:[B.value];for(let k=0,H=F.length;k<H;k++){const X=F[k],j=_(X),W=E%P,V=W%j.boundary,J=W+V;E+=V,J!==0&&P-J<j.storage&&(E+=P-J),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=j.storage}}}const w=E%P;return w>0&&(E+=P-w),v.__size=E,v.__cache={},this}function _(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function p(v){const S=v.target;S.removeEventListener("dispose",p);const E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function c(){for(const v in r)i.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:h,dispose:c}}class em{constructor(e={}){const{canvas:t=Gc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,c=null;const v=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Mn,this.toneMappingExposure=1;const E=this;let P=!1,w=0,A=0,C=null,M=-1,x=null;const R=new je,B=new je;let F=null;const k=new Le(0);let H=0,X=t.width,j=t.height,W=1,V=null,J=null;const ie=new je(0,0,X,j),be=new je(0,0,X,j);let Ce=!1;const $=new ma;let ne=!1,ve=!1;const ae=new Je,Te=new Je,Re=new L,Fe=new je,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function st(){return C===null?W:1}let U=n;function Ut(b,D){return t.getContext(b,D)}try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oa}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),U===null){const D="webgl2";if(U=Ut(D,b),U===null)throw Ut(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ke,Be,Me,Qe,ye,T,y,O,K,Q,Y,xe,oe,de,Ge,ee,ue,Se,we,fe,Oe,Ne,Ke,I;function se(){ke=new sf(U),ke.init(),Ne=new Wp(U,ke),Be=new Ju(U,ke,e,Ne),Me=new Gp(U,ke),Be.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Qe=new lf(U),ye=new wp,T=new Vp(U,ke,Me,ye,Be,Ne,Qe),y=new ef(E),O=new rf(E),K=new ph(U),Ke=new Ku(U,K),Q=new af(U,K,Qe,Ke),Y=new hf(U,Q,K,Qe),we=new cf(U,Be,T),ee=new Qu(ye),xe=new Tp(E,y,O,ke,Be,Ke,ee),oe=new Jp(E,ye),de=new Cp,Ge=new Np(ke),Se=new ju(E,y,O,Me,Y,m,l),ue=new Op(E,Y,Be),I=new Qp(U,Qe,Be,Me),fe=new Zu(U,ke,Qe),Oe=new of(U,ke,Qe),Qe.programs=xe.programs,E.capabilities=Be,E.extensions=ke,E.properties=ye,E.renderLists=de,E.shadowMap=ue,E.state=Me,E.info=Qe}se();const q=new Kp(E,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(X,j,!1))},this.getSize=function(b){return b.set(X,j)},this.setSize=function(b,D,z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,j=D,t.width=Math.floor(b*W),t.height=Math.floor(D*W),z===!0&&(t.style.width=b+"px",t.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(X*W,j*W).floor()},this.setDrawingBufferSize=function(b,D,z){X=b,j=D,W=z,t.width=Math.floor(b*z),t.height=Math.floor(D*z),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(ie)},this.setViewport=function(b,D,z,G){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,D,z,G),Me.viewport(R.copy(ie).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(be)},this.setScissor=function(b,D,z,G){b.isVector4?be.set(b.x,b.y,b.z,b.w):be.set(b,D,z,G),Me.scissor(B.copy(be).multiplyScalar(W).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(b){Me.setScissorTest(Ce=b)},this.setOpaqueSort=function(b){V=b},this.setTransparentSort=function(b){J=b},this.getClearColor=function(b){return b.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(b=!0,D=!0,z=!0){let G=0;if(b){let N=!1;if(C!==null){const te=C.texture.format;N=te===fa||te===ua||te===da}if(N){const te=C.texture.type,ce=te===hn||te===Bn||te===Ri||te===hi||te===ca||te===ha,pe=Se.getClearColor(),me=Se.getClearAlpha(),Ae=pe.r,Ie=pe.g,ge=pe.b;ce?(g[0]=Ae,g[1]=Ie,g[2]=ge,g[3]=me,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ae,_[1]=Ie,_[2]=ge,_[3]=me,U.clearBufferiv(U.COLOR,0,_))}else G|=U.COLOR_BUFFER_BIT}D&&(G|=U.DEPTH_BUFFER_BIT),z&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),de.dispose(),Ge.dispose(),ye.dispose(),y.dispose(),O.dispose(),Y.dispose(),Ke.dispose(),I.dispose(),xe.dispose(),q.dispose(),q.removeEventListener("sessionstart",wa),q.removeEventListener("sessionend",Aa),bn.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=Qe.autoReset,D=ue.enabled,z=ue.autoUpdate,G=ue.needsUpdate,N=ue.type;se(),Qe.autoReset=b,ue.enabled=D,ue.autoUpdate=z,ue.needsUpdate=G,ue.type=N}function le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Pe(b){const D=b.target;D.removeEventListener("dispose",Pe),it(D)}function it(b){pt(b),ye.remove(b)}function pt(b){const D=ye.get(b).programs;D!==void 0&&(D.forEach(function(z){xe.releaseProgram(z)}),b.isShaderMaterial&&xe.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,z,G,N,te){D===null&&(D=nt);const ce=N.isMesh&&N.matrixWorld.determinant()<0,pe=Dl(b,D,z,G,N);Me.setMaterial(G,ce);let me=z.index,Ae=1;if(G.wireframe===!0){if(me=Q.getWireframeAttribute(z),me===void 0)return;Ae=2}const Ie=z.drawRange,ge=z.attributes.position;let Ve=Ie.start*Ae,Ze=(Ie.start+Ie.count)*Ae;te!==null&&(Ve=Math.max(Ve,te.start*Ae),Ze=Math.min(Ze,(te.start+te.count)*Ae)),me!==null?(Ve=Math.max(Ve,0),Ze=Math.min(Ze,me.count)):ge!=null&&(Ve=Math.max(Ve,0),Ze=Math.min(Ze,ge.count));const et=Ze-Ve;if(et<0||et===1/0)return;Ke.setup(N,G,pe,z,me);let St,Xe=fe;if(me!==null&&(St=K.get(me),Xe=Oe,Xe.setIndex(St)),N.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*st()),Xe.setMode(U.LINES)):Xe.setMode(U.TRIANGLES);else if(N.isLine){let Ee=G.linewidth;Ee===void 0&&(Ee=1),Me.setLineWidth(Ee*st()),N.isLineSegments?Xe.setMode(U.LINES):N.isLineLoop?Xe.setMode(U.LINE_LOOP):Xe.setMode(U.LINE_STRIP)}else N.isPoints?Xe.setMode(U.POINTS):N.isSprite&&Xe.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Xe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))Xe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ee=N._multiDrawStarts,Zt=N._multiDrawCounts,qe=N._multiDrawCount,zt=me?K.get(me).bytesPerElement:1,Gn=ye.get(G).currentProgram.getUniforms();for(let At=0;At<qe;At++)Gn.setValue(U,"_gl_DrawID",At),Xe.render(Ee[At]/zt,Zt[At])}else if(N.isInstancedMesh)Xe.renderInstances(Ve,et,N.count);else if(z.isInstancedBufferGeometry){const Ee=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Zt=Math.min(z.instanceCount,Ee);Xe.renderInstances(Ve,et,Zt)}else Xe.render(Ve,et)};function $e(b,D,z){b.transparent===!0&&b.side===Dt&&b.forceSinglePass===!1?(b.side=Tt,b.needsUpdate=!0,ki(b,D,z),b.side=Sn,b.needsUpdate=!0,ki(b,D,z),b.side=Dt):ki(b,D,z)}this.compile=function(b,D,z=null){z===null&&(z=b),c=Ge.get(z),c.init(D),S.push(c),z.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),b!==z&&b.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),c.setupLights();const G=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){const pe=te[ce];$e(pe,z,N),G.add(pe)}else $e(te,z,N),G.add(te)}),S.pop(),c=null,G},this.compileAsync=function(b,D,z=null){const G=this.compile(b,D,z);return new Promise(N=>{function te(){if(G.forEach(function(ce){ye.get(ce).currentProgram.isReady()&&G.delete(ce)}),G.size===0){N(b);return}setTimeout(te,10)}ke.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Ot=null;function Kt(b){Ot&&Ot(b)}function wa(){bn.stop()}function Aa(){bn.start()}const bn=new Sl;bn.setAnimationLoop(Kt),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(b){Ot=b,q.setAnimationLoop(b),b===null?bn.stop():bn.start()},q.addEventListener("sessionstart",wa),q.addEventListener("sessionend",Aa),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(D),D=q.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,D,C),c=Ge.get(b,S.length),c.init(D),S.push(c),Te.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),$.setFromProjectionMatrix(Te),ve=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,ve),p=de.get(b,v.length),p.init(),v.push(p),q.enabled===!0&&q.isPresenting===!0){const te=E.xr.getDepthSensingMesh();te!==null&&Dr(te,D,-1/0,E.sortObjects)}Dr(b,D,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(V,J),ze=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ze&&Se.addToRenderList(p,b),this.info.render.frame++,ne===!0&&ee.beginShadows();const z=c.state.shadowsArray;ue.render(z,b,D),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=p.opaque,N=p.transmissive;if(c.setupLights(),D.isArrayCamera){const te=D.cameras;if(N.length>0)for(let ce=0,pe=te.length;ce<pe;ce++){const me=te[ce];Ra(G,N,b,me)}ze&&Se.render(b);for(let ce=0,pe=te.length;ce<pe;ce++){const me=te[ce];Ca(p,b,me,me.viewport)}}else N.length>0&&Ra(G,N,b,D),ze&&Se.render(b),Ca(p,b,D);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(E,b,D),Ke.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(c=S[S.length-1],ne===!0&&ee.setGlobalState(E.clippingPlanes,c.state.camera)):c=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Dr(b,D,z,G){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)c.pushLight(b),b.castShadow&&c.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){G&&Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Te);const ce=Y.update(b),pe=b.material;pe.visible&&p.push(b,ce,pe,z,Fe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){const ce=Y.update(b),pe=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fe.copy(b.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Fe.copy(ce.boundingSphere.center)),Fe.applyMatrix4(b.matrixWorld).applyMatrix4(Te)),Array.isArray(pe)){const me=ce.groups;for(let Ae=0,Ie=me.length;Ae<Ie;Ae++){const ge=me[Ae],Ve=pe[ge.materialIndex];Ve&&Ve.visible&&p.push(b,ce,Ve,z,Fe.z,ge)}}else pe.visible&&p.push(b,ce,pe,z,Fe.z,null)}}const te=b.children;for(let ce=0,pe=te.length;ce<pe;ce++)Dr(te[ce],D,z,G)}function Ca(b,D,z,G){const N=b.opaque,te=b.transmissive,ce=b.transparent;c.setupLightsView(z),ne===!0&&ee.setGlobalState(E.clippingPlanes,z),G&&Me.viewport(R.copy(G)),N.length>0&&Fi(N,D,z),te.length>0&&Fi(te,D,z),ce.length>0&&Fi(ce,D,z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ra(b,D,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[G.id]===void 0&&(c.state.transmissionRenderTarget[G.id]=new On(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Li:hn,minFilter:Fn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));const te=c.state.transmissionRenderTarget[G.id],ce=G.viewport||R;te.setSize(ce.z,ce.w);const pe=E.getRenderTarget();E.setRenderTarget(te),E.getClearColor(k),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),ze&&Se.render(z);const me=E.toneMapping;E.toneMapping=Mn;const Ae=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),c.setupLightsView(G),ne===!0&&ee.setGlobalState(E.clippingPlanes,G),Fi(b,z,G),T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ge=0,Ve=D.length;ge<Ve;ge++){const Ze=D[ge],et=Ze.object,St=Ze.geometry,Xe=Ze.material,Ee=Ze.group;if(Xe.side===Dt&&et.layers.test(G.layers)){const Zt=Xe.side;Xe.side=Tt,Xe.needsUpdate=!0,La(et,z,G,St,Xe,Ee),Xe.side=Zt,Xe.needsUpdate=!0,Ie=!0}}Ie===!0&&(T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te))}E.setRenderTarget(pe),E.setClearColor(k,H),Ae!==void 0&&(G.viewport=Ae),E.toneMapping=me}function Fi(b,D,z){const G=D.isScene===!0?D.overrideMaterial:null;for(let N=0,te=b.length;N<te;N++){const ce=b[N],pe=ce.object,me=ce.geometry,Ae=G===null?ce.material:G,Ie=ce.group;pe.layers.test(z.layers)&&La(pe,D,z,me,Ae,Ie)}}function La(b,D,z,G,N,te){b.onBeforeRender(E,D,z,G,N,te),b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(E,D,z,G,b,te),N.transparent===!0&&N.side===Dt&&N.forceSinglePass===!1?(N.side=Tt,N.needsUpdate=!0,E.renderBufferDirect(z,D,G,N,b,te),N.side=Sn,N.needsUpdate=!0,E.renderBufferDirect(z,D,G,N,b,te),N.side=Dt):E.renderBufferDirect(z,D,G,N,b,te),b.onAfterRender(E,D,z,G,N,te)}function ki(b,D,z){D.isScene!==!0&&(D=nt);const G=ye.get(b),N=c.state.lights,te=c.state.shadowsArray,ce=N.state.version,pe=xe.getParameters(b,N.state,te,D,z),me=xe.getProgramCacheKey(pe);let Ae=G.programs;G.environment=b.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(b.isMeshStandardMaterial?O:y).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ae===void 0&&(b.addEventListener("dispose",Pe),Ae=new Map,G.programs=Ae);let Ie=Ae.get(me);if(Ie!==void 0){if(G.currentProgram===Ie&&G.lightsStateVersion===ce)return Ia(b,pe),Ie}else pe.uniforms=xe.getUniforms(b),b.onBeforeCompile(pe,E),Ie=xe.acquireProgram(pe,me),Ae.set(me,Ie),G.uniforms=pe.uniforms;const ge=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ge.clippingPlanes=ee.uniform),Ia(b,pe),G.needsLights=Ul(b),G.lightsStateVersion=ce,G.needsLights&&(ge.ambientLightColor.value=N.state.ambient,ge.lightProbe.value=N.state.probe,ge.directionalLights.value=N.state.directional,ge.directionalLightShadows.value=N.state.directionalShadow,ge.spotLights.value=N.state.spot,ge.spotLightShadows.value=N.state.spotShadow,ge.rectAreaLights.value=N.state.rectArea,ge.ltc_1.value=N.state.rectAreaLTC1,ge.ltc_2.value=N.state.rectAreaLTC2,ge.pointLights.value=N.state.point,ge.pointLightShadows.value=N.state.pointShadow,ge.hemisphereLights.value=N.state.hemi,ge.directionalShadowMap.value=N.state.directionalShadowMap,ge.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ge.spotShadowMap.value=N.state.spotShadowMap,ge.spotLightMatrix.value=N.state.spotLightMatrix,ge.spotLightMap.value=N.state.spotLightMap,ge.pointShadowMap.value=N.state.pointShadowMap,ge.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ie,G.uniformsList=null,Ie}function Pa(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=Mr.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Ia(b,D){const z=ye.get(b);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function Dl(b,D,z,G,N){D.isScene!==!0&&(D=nt),T.resetTextureUnits();const te=D.fog,ce=G.isMeshStandardMaterial?D.environment:null,pe=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:fi,me=(G.isMeshStandardMaterial?O:y).get(G.envMap||ce),Ae=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ie=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ge=!!z.morphAttributes.position,Ve=!!z.morphAttributes.normal,Ze=!!z.morphAttributes.color;let et=Mn;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(et=E.toneMapping);const St=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Xe=St!==void 0?St.length:0,Ee=ye.get(G),Zt=c.state.lights;if(ne===!0&&(ve===!0||b!==x)){const Ft=b===x&&G.id===M;ee.setState(G,b,Ft)}let qe=!1;G.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Zt.state.version||Ee.outputColorSpace!==pe||N.isBatchedMesh&&Ee.batching===!1||!N.isBatchedMesh&&Ee.batching===!0||N.isBatchedMesh&&Ee.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ee.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ee.instancing===!1||!N.isInstancedMesh&&Ee.instancing===!0||N.isSkinnedMesh&&Ee.skinning===!1||!N.isSkinnedMesh&&Ee.skinning===!0||N.isInstancedMesh&&Ee.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ee.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ee.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ee.instancingMorph===!1&&N.morphTexture!==null||Ee.envMap!==me||G.fog===!0&&Ee.fog!==te||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ee.numPlanes||Ee.numIntersection!==ee.numIntersection)||Ee.vertexAlphas!==Ae||Ee.vertexTangents!==Ie||Ee.morphTargets!==ge||Ee.morphNormals!==Ve||Ee.morphColors!==Ze||Ee.toneMapping!==et||Ee.morphTargetsCount!==Xe)&&(qe=!0):(qe=!0,Ee.__version=G.version);let zt=Ee.currentProgram;qe===!0&&(zt=ki(G,D,N));let Gn=!1,At=!1,_i=!1;const tt=zt.getUniforms(),qt=Ee.uniforms;if(Me.useProgram(zt.program)&&(Gn=!0,At=!0,_i=!0),G.id!==M&&(M=G.id,At=!0),Gn||x!==b){Me.buffers.depth.getReversed()?(ae.copy(b.projectionMatrix),Vc(ae),Wc(ae),tt.setValue(U,"projectionMatrix",ae)):tt.setValue(U,"projectionMatrix",b.projectionMatrix),tt.setValue(U,"viewMatrix",b.matrixWorldInverse);const dn=tt.map.cameraPosition;dn!==void 0&&dn.setValue(U,Re.setFromMatrixPosition(b.matrixWorld)),Be.logarithmicDepthBuffer&&tt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&tt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,At=!0,_i=!0)}if(N.isSkinnedMesh){tt.setOptional(U,N,"bindMatrix"),tt.setOptional(U,N,"bindMatrixInverse");const Ft=N.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),tt.setValue(U,"boneTexture",Ft.boneTexture,T))}N.isBatchedMesh&&(tt.setOptional(U,N,"batchingTexture"),tt.setValue(U,"batchingTexture",N._matricesTexture,T),tt.setOptional(U,N,"batchingIdTexture"),tt.setValue(U,"batchingIdTexture",N._indirectTexture,T),tt.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&tt.setValue(U,"batchingColorTexture",N._colorsTexture,T));const vi=z.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&we.update(N,z,zt),(At||Ee.receiveShadow!==N.receiveShadow)&&(Ee.receiveShadow=N.receiveShadow,tt.setValue(U,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(qt.envMap.value=me,qt.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(qt.envMapIntensity.value=D.environmentIntensity),At&&(tt.setValue(U,"toneMappingExposure",E.toneMappingExposure),Ee.needsLights&&Nl(qt,_i),te&&G.fog===!0&&oe.refreshFogUniforms(qt,te),oe.refreshMaterialUniforms(qt,G,W,j,c.state.transmissionRenderTarget[b.id]),Mr.upload(U,Pa(Ee),qt,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Mr.upload(U,Pa(Ee),qt,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&tt.setValue(U,"center",N.center),tt.setValue(U,"modelViewMatrix",N.modelViewMatrix),tt.setValue(U,"normalMatrix",N.normalMatrix),tt.setValue(U,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ft=G.uniformsGroups;for(let dn=0,un=Ft.length;dn<un;dn++){const Da=Ft[dn];I.update(Da,zt),I.bind(Da,zt)}}return zt}function Nl(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Ul(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,D,z){ye.get(b.texture).__webglTexture=D,ye.get(b.depthTexture).__webglTexture=z;const G=ye.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){const z=ye.get(b);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,z=0){C=b,w=D,A=z;let G=!0,N=null,te=!1,ce=!1;if(b){const me=ye.get(b);if(me.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(U.FRAMEBUFFER,null),G=!1;else if(me.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(me.__hasExternalTextures)T.rebindTextures(b,ye.get(b.texture).__webglTexture,ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ge=b.depthTexture;if(me.__boundDepthTexture!==ge){if(ge!==null&&ye.has(ge)&&(b.width!==ge.image.width||b.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ce=!0);const Ie=ye.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?N=Ie[D][z]:N=Ie[D],te=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?N=ye.get(b).__webglMultisampledFramebuffer:Array.isArray(Ie)?N=Ie[z]:N=Ie,R.copy(b.viewport),B.copy(b.scissor),F=b.scissorTest}else R.copy(ie).multiplyScalar(W).floor(),B.copy(be).multiplyScalar(W).floor(),F=Ce;if(Me.bindFramebuffer(U.FRAMEBUFFER,N)&&G&&Me.drawBuffers(b,N),Me.viewport(R),Me.scissor(B),Me.setScissorTest(F),te){const me=ye.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,z)}else if(ce){const me=ye.get(b.texture),Ae=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.__webglTexture,z||0,Ae)}M=-1},this.readRenderTargetPixels=function(b,D,z,G,N,te,ce){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ce!==void 0&&(pe=pe[ce]),pe){Me.bindFramebuffer(U.FRAMEBUFFER,pe);try{const me=b.texture,Ae=me.format,Ie=me.type;if(!Be.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-G&&z>=0&&z<=b.height-N&&U.readPixels(D,z,G,N,Ne.convert(Ae),Ne.convert(Ie),te)}finally{const me=C!==null?ye.get(C).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(b,D,z,G,N,te,ce){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ce!==void 0&&(pe=pe[ce]),pe){const me=b.texture,Ae=me.format,Ie=me.type;if(!Be.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-G&&z>=0&&z<=b.height-N){Me.bindFramebuffer(U.FRAMEBUFFER,pe);const ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ge),U.bufferData(U.PIXEL_PACK_BUFFER,te.byteLength,U.STREAM_READ),U.readPixels(D,z,G,N,Ne.convert(Ae),Ne.convert(Ie),0);const Ve=C!==null?ye.get(C).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Ve);const Ze=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hc(U,Ze,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,te),U.deleteBuffer(ge),U.deleteSync(Ze),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,z=0){b.isTexture!==!0&&(wi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);const G=Math.pow(2,-z),N=Math.floor(b.image.width*G),te=Math.floor(b.image.height*G),ce=D!==null?D.x:0,pe=D!==null?D.y:0;T.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,ce,pe,N,te),Me.unbindTexture()},this.copyTextureToTexture=function(b,D,z=null,G=null,N=0){b.isTexture!==!0&&(wi("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],D=arguments[2],N=arguments[3]||0,z=null);let te,ce,pe,me,Ae,Ie,ge,Ve,Ze;const et=b.isCompressedTexture?b.mipmaps[N]:b.image;z!==null?(te=z.max.x-z.min.x,ce=z.max.y-z.min.y,pe=z.isBox3?z.max.z-z.min.z:1,me=z.min.x,Ae=z.min.y,Ie=z.isBox3?z.min.z:0):(te=et.width,ce=et.height,pe=et.depth||1,me=0,Ae=0,Ie=0),G!==null?(ge=G.x,Ve=G.y,Ze=G.z):(ge=0,Ve=0,Ze=0);const St=Ne.convert(D.format),Xe=Ne.convert(D.type);let Ee;D.isData3DTexture?(T.setTexture3D(D,0),Ee=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),Ee=U.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),Ee=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const Zt=U.getParameter(U.UNPACK_ROW_LENGTH),qe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),zt=U.getParameter(U.UNPACK_SKIP_PIXELS),Gn=U.getParameter(U.UNPACK_SKIP_ROWS),At=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,et.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,et.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,me),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ae),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ie);const _i=b.isDataArrayTexture||b.isData3DTexture,tt=D.isDataArrayTexture||D.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const qt=ye.get(b),vi=ye.get(D),Ft=ye.get(qt.__renderTarget),dn=ye.get(vi.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,Ft.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let un=0;un<pe;un++)_i&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(b).__webglTexture,N,Ie+un),b.isDepthTexture?(tt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(D).__webglTexture,N,Ze+un),U.blitFramebuffer(me,Ae,te,ce,ge,Ve,te,ce,U.DEPTH_BUFFER_BIT,U.NEAREST)):tt?U.copyTexSubImage3D(Ee,N,ge,Ve,Ze+un,me,Ae,te,ce):U.copyTexSubImage2D(Ee,N,ge,Ve,Ze+un,me,Ae,te,ce);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else tt?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ee,N,ge,Ve,Ze,te,ce,pe,St,Xe,et.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,N,ge,Ve,Ze,te,ce,pe,St,et.data):U.texSubImage3D(Ee,N,ge,Ve,Ze,te,ce,pe,St,Xe,et):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,ge,Ve,te,ce,St,Xe,et.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,ge,Ve,et.width,et.height,St,et.data):U.texSubImage2D(U.TEXTURE_2D,N,ge,Ve,te,ce,St,Xe,et);U.pixelStorei(U.UNPACK_ROW_LENGTH,Zt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,At),N===0&&D.generateMipmaps&&U.generateMipmap(Ee),Me.unbindTexture()},this.copyTextureToTexture3D=function(b,D,z=null,G=null,N=0){return b.isTexture!==!0&&(wi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,G=arguments[1]||null,b=arguments[2],D=arguments[3],N=arguments[4]||0),wi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,z,G,N)},this.initRenderTarget=function(b){ye.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,Me.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}class tm extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mt,this.environmentIntensity=1,this.environmentRotation=new Mt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ll extends zn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tr=new L,wr=new L,No=new Je,bi=new Lr,ar=new Ni,hs=new L,Uo=new L;class nm extends dt{constructor(e=new ut,t=new Ll){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Tr.fromBufferAttribute(t,r-1),wr.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Tr.distanceTo(wr);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),ar.radius+=s,e.ray.intersectsSphere(ar)===!1)return;No.copy(r).invert(),bi.copy(e.ray).applyMatrix4(No);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=h){const c=u.getX(_),v=u.getX(_+1),S=or(this,e,bi,l,c,v);S&&t.push(S)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(m),c=or(this,e,bi,l,_,p);c&&t.push(c)}}else{const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=h){const c=or(this,e,bi,l,_,_+1);c&&t.push(c)}if(this.isLineLoop){const _=or(this,e,bi,l,g-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function or(i,e,t,n,r,s){const a=i.geometry.attributes.position;if(Tr.fromBufferAttribute(a,r),wr.fromBufferAttribute(a,s),t.distanceSqToSegment(Tr,wr,hs,Uo)>n)return;hs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(hs);if(!(l<e.near||l>e.far))return{distance:l,point:Uo.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Fo=new L,ko=new L;class im extends nm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Fo.fromBufferAttribute(t,r),ko.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Fo.distanceTo(ko);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rm extends zn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bo=new Je,na=new Lr,lr=new Ni,cr=new L;class sm extends dt{constructor(e=new ut,t=new rm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),lr.radius+=s,e.ray.intersectsSphere(lr)===!1)return;Bo.copy(r).invert(),na.copy(e.ray).applyMatrix4(Bo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,_=m;g<_;g++){const p=h.getX(g);cr.fromBufferAttribute(d,p),Oo(cr,p,l,r,e,t,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,_=m;g<_;g++)cr.fromBufferAttribute(d,g),Oo(cr,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Oo(i,e,t,n,r,s,a){const o=na.distanceSqToPoint(i);if(o<t){const l=new L;na.closestPointToPoint(i,l),l.applyMatrix4(n);const h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class _a extends ut{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Et(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],h=[],u=1/t,d=new L,f=new _e,m=new L,g=new L,_=new L;let p=0,c=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,c=e[v+1].y-e[v].y,m.x=c*1,m.y=-p,m.z=c*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,c=e[v+1].y-e[v].y,m.x=c*1,m.y=-p,m.z=c*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let v=0;v<=t;v++){const S=n+v*u*r,E=Math.sin(S),P=Math.cos(S);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*E,d.y=e[w].y,d.z=e[w].x*P,a.push(d.x,d.y,d.z),f.x=v/t,f.y=w/(e.length-1),o.push(f.x,f.y);const A=l[3*w+0]*E,C=l[3*w+1],M=l[3*w+0]*P;h.push(A,C,M)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){const E=S+v*e.length,P=E,w=E+e.length,A=E+e.length+1,C=E+1;s.push(P,w,C),s.push(A,C,w)}this.setIndex(s),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.points,e.segments,e.phiStart,e.phiLength)}}class va extends ut{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],h=new L,u=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const m=n+d/t*r;h.x=e*Math.cos(m),h.y=e*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xa extends ut{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const h=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],m=[];let g=0;const _=[],p=n/2;let c=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(m,2));function v(){const E=new L,P=new L;let w=0;const A=(t-e)/n;for(let C=0;C<=s;C++){const M=[],x=C/s,R=x*(t-e)+e;for(let B=0;B<=r;B++){const F=B/r,k=F*l+o,H=Math.sin(k),X=Math.cos(k);P.x=R*H,P.y=-x*n+p,P.z=R*X,d.push(P.x,P.y,P.z),E.set(H,A,X).normalize(),f.push(E.x,E.y,E.z),m.push(F,1-x),M.push(g++)}_.push(M)}for(let C=0;C<r;C++)for(let M=0;M<s;M++){const x=_[M][C],R=_[M+1][C],B=_[M+1][C+1],F=_[M][C+1];(e>0||M!==0)&&(u.push(x,R,F),w+=3),(t>0||M!==s-1)&&(u.push(R,B,F),w+=3)}h.addGroup(c,w,0),c+=w}function S(E){const P=g,w=new _e,A=new L;let C=0;const M=E===!0?e:t,x=E===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,p*x,0),f.push(0,x,0),m.push(.5,.5),g++;const R=g;for(let B=0;B<=r;B++){const k=B/r*l+o,H=Math.cos(k),X=Math.sin(k);A.x=M*X,A.y=p*x,A.z=M*H,d.push(A.x,A.y,A.z),f.push(0,x,0),w.x=H*.5+.5,w.y=X*.5*x+.5,m.push(w.x,w.y),g++}for(let B=0;B<r;B++){const F=P+B,k=R+B;E===!0?u.push(k,k+1,F):u.push(k+1,k,F),C+=3}h.addGroup(c,C,E===!0?1:2),c+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ui extends ut{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),h(n),u(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new L,E=new L,P=new L;for(let w=0;w<t.length;w+=3)m(t[w+0],S),m(t[w+1],E),m(t[w+2],P),l(S,E,P,v)}function l(v,S,E,P){const w=P+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const M=v.clone().lerp(E,C/w),x=S.clone().lerp(E,C/w),R=w-C;for(let B=0;B<=R;B++)B===0&&C===w?A[C][B]=M:A[C][B]=M.clone().lerp(x,B/R)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){const x=Math.floor(M/2);M%2===0?(f(A[C][x+1]),f(A[C+1][x]),f(A[C][x])):(f(A[C][x+1]),f(A[C+1][x+1]),f(A[C+1][x]))}}function h(v){const S=new L;for(let E=0;E<s.length;E+=3)S.x=s[E+0],S.y=s[E+1],S.z=s[E+2],S.normalize().multiplyScalar(v),s[E+0]=S.x,s[E+1]=S.y,s[E+2]=S.z}function u(){const v=new L;for(let S=0;S<s.length;S+=3){v.x=s[S+0],v.y=s[S+1],v.z=s[S+2];const E=p(v)/2/Math.PI+.5,P=c(v)/Math.PI+.5;a.push(E,1-P)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){const S=a[v+0],E=a[v+2],P=a[v+4],w=Math.max(S,E,P),A=Math.min(S,E,P);w>.9&&A<.1&&(S<.2&&(a[v+0]+=1),E<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function m(v,S){const E=v*3;S.x=e[E+0],S.y=e[E+1],S.z=e[E+2]}function g(){const v=new L,S=new L,E=new L,P=new L,w=new _e,A=new _e,C=new _e;for(let M=0,x=0;M<s.length;M+=9,x+=6){v.set(s[M+0],s[M+1],s[M+2]),S.set(s[M+3],s[M+4],s[M+5]),E.set(s[M+6],s[M+7],s[M+8]),w.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),P.copy(v).add(S).add(E).divideScalar(3);const R=p(P);_(w,x+0,v,R),_(A,x+2,S,R),_(C,x+4,E,R)}}function _(v,S,E,P){P<0&&v.x===1&&(a[S]=v.x-1),E.x===0&&E.z===0&&(a[S]=P/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function c(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.vertices,e.indices,e.radius,e.details)}}const hr=new L,dr=new L,ds=new L,ur=new Bt;class am extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(yr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],u=["a","b","c"],d=new Array(3),f={},m=[];for(let g=0;g<l;g+=3){a?(h[0]=a.getX(g),h[1]=a.getX(g+1),h[2]=a.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);const{a:_,b:p,c}=ur;if(_.fromBufferAttribute(o,h[0]),p.fromBufferAttribute(o,h[1]),c.fromBufferAttribute(o,h[2]),ur.getNormal(ds),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(c.x*r)},${Math.round(c.y*r)},${Math.round(c.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){const S=(v+1)%3,E=d[v],P=d[S],w=ur[u[v]],A=ur[u[S]],C=`${E}_${P}`,M=`${P}_${E}`;M in f&&f[M]?(ds.dot(f[M].normal)<=s&&(m.push(w.x,w.y,w.z),m.push(A.x,A.y,A.z)),f[M]=null):C in f||(f[C]={index0:h[v],index1:h[S],normal:ds.clone()})}}for(const g in f)if(f[g]){const{index0:_,index1:p}=f[g];hr.fromBufferAttribute(o,_),dr.fromBufferAttribute(o,p),m.push(hr.x,hr.y,hr.z),m.push(dr.x,dr.y,dr.z)}this.setAttribute("position",new We(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ar extends Ui{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ar(e.radius,e.detail)}}class Ea extends Ui{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ea(e.radius,e.detail)}}class ya extends ut{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],h=[],u=[];let d=e;const f=(t-e)/r,m=new L,g=new _e;for(let _=0;_<=r;_++){for(let p=0;p<=n;p++){const c=s+p/n*a;m.x=d*Math.cos(c),m.y=d*Math.sin(c),l.push(m.x,m.y,m.z),h.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let _=0;_<r;_++){const p=_*(n+1);for(let c=0;c<n;c++){const v=c+p,S=v,E=v+n+1,P=v+n+2,w=v+1;o.push(S,E,w),o.push(E,P,w)}}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ma extends ut{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const u=[],d=new L,f=new L,m=[],g=[],_=[],p=[];for(let c=0;c<=n;c++){const v=[],S=c/n;let E=0;c===0&&a===0?E=.5/t:c===n&&l===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){const w=P/t;d.x=-e*Math.cos(r+w*s)*Math.sin(a+S*o),d.y=e*Math.cos(a+S*o),d.z=e*Math.sin(r+w*s)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(w+E,1-S),v.push(h++)}u.push(v)}for(let c=0;c<n;c++)for(let v=0;v<t;v++){const S=u[c][v+1],E=u[c][v],P=u[c+1][v],w=u[c+1][v+1];(c!==0||a>0)&&m.push(S,E,w),(c!==n-1||l<Math.PI)&&m.push(E,P,w)}this.setIndex(m),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ma(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Sa extends Ui{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sa(e.radius,e.detail)}}class ba extends ut{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],h=[],u=new L,d=new L,f=new L;for(let m=0;m<=n;m++)for(let g=0;g<=r;g++){const _=g/r*s,p=m/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),o.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),h.push(g/r),h.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=r;g++){const _=(r+1)*m+g-1,p=(r+1)*(m-1)+g-1,c=(r+1)*(m-1)+g,v=(r+1)*m+g;a.push(_,p,v),a.push(p,c,v)}this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class om extends zn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ta extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const us=new Je,zo=new L,Go=new L;class Pl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(zo),Go.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Go),t.updateMatrixWorld(),us.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(us),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(us)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ho=new Je,Ti=new L,fs=new L;class lm extends Pl{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ti.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ti),fs.copy(n.position),fs.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fs),n.updateMatrixWorld(),r.makeTranslation(-Ti.x,-Ti.y,-Ti.z),Ho.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho)}}class Vo extends Ta{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new lm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class cm extends Pl{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hm extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new cm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class dm extends Ta{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Wo=new Je;class um{constructor(e,t,n=0,r=1/0){this.ray=new Lr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wo),this}intersectObject(e,t=!0,n=[]){return ia(e,this,n,t),n.sort(Xo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ia(e[r],this,n,t);return n.sort(Xo),n}}function Xo(i,e){return i.distance-e.distance}function ia(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)ia(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oa);const sn={hologramBottom:"#005291",accentCyan:"#0086BB",accentBlue:"#176CFE",accentGreen:"#22904B",backgroundNavy:"#263E82",highlightIce:"#E9EDF6"},fm=`
  uniform float uTime;
  uniform float uPulse;
  uniform float uGlitch;
  uniform float uReducedMotion;
  uniform float uWaveAmplitude;

  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;
  varying vec3 vLocalPosition;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  varying float vWaveSignal;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vUv = uv;
    float motionScale = mix(1.0, 0.15, uReducedMotion);
    float t = uTime * motionScale;

    vec3 pos = position;

    // Multi-harmonic holographic wave distortion along height and angle
    float primaryWave = sin(pos.y * 5.2 - t * 2.1 + pos.x * 2.4);
    float secondaryWave = cos(pos.y * 11.0 + t * 3.4 - pos.z * 3.1) * 0.45;
    float harmonic = (primaryWave + secondaryWave) * 0.5;

    // Pulse surge expands radially from vertical scan band
    float pulseBand = exp(-pow((pos.y - sin(t * 2.5) * 0.85) * 2.6, 2.0));
    float displacement =
      (harmonic * uWaveAmplitude + pulseBand * uPulse * 0.085) * motionScale;

    // Subtle horizontal slice jitter during high pulse or glitch bursts
    float sliceBand = floor(pos.y * 14.0 + t * 4.0);
    float sliceNoise = hash11(sliceBand + floor(t * 9.0)) - 0.5;
    float sliceTrigger = step(0.82, hash11(floor(t * 5.5) + sliceBand * 0.37));
    float glitchOffset =
      sliceNoise * sliceTrigger * (uGlitch + uPulse * 0.65) * 0.055 * (1.0 - uReducedMotion);

    pos += normal * displacement;
    pos.x += glitchOffset;
    pos.z += glitchOffset * 0.35;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPosition = worldPosition.xyz;
    vLocalPosition = pos;
    vWaveSignal = harmonic;

    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDirection = normalize(cameraPosition - worldPosition.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,pm=`
  uniform float uTime;
  uniform float uPulse;
  uniform float uAlpha;
  uniform float uScanlineDensity;
  uniform float uReducedMotion;
  uniform float uSectionAccent;
  uniform vec3 uColorBottom;
  uniform vec3 uColorMid;
  uniform vec3 uColorTop;
  uniform vec3 uColorAccentGreen;

  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;
  varying vec3 vLocalPosition;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  varying float vWaveSignal;

  void main() {
    float motionScale = mix(1.0, 0.15, uReducedMotion);
    float t = uTime * motionScale;

    vec3 N = normalize(vNormalWorld);
    if (!gl_FrontFacing) {
      N = -N;
    }
    vec3 V = normalize(vViewDirection);

    // Fresnel rim glow
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.35);
    float innerCore = pow(ndotv, 1.5) * 0.24;

    // Height normalization (-1.1 .. 1.1 local space)
    float heightFactor = clamp((vLocalPosition.y + 1.05) / 2.15, 0.0, 1.0);

    // Color ramp: #005291 (bottom) -> #0086BB (cyan mid) -> #176CFE (blue top/rim)
    vec3 baseGradient = mix(uColorBottom, uColorMid, smoothstep(0.05, 0.58, heightFactor));
    baseGradient = mix(baseGradient, uColorTop, smoothstep(0.45, 0.98, heightFactor));

    // Subtle green-cyan energy accent when shifting sections or pulsing
    vec3 rimTint = mix(uColorTop, uColorAccentGreen, clamp(uSectionAccent * 0.35, 0.0, 0.35));
    vec3 color = mix(baseGradient, rimTint, clamp(fresnel * 0.85, 0.0, 1.0));

    // Dual-frequency horizontal scanlines
    float fineScan = sin(vWorldPosition.y * uScanlineDensity - t * 4.8) * 0.5 + 0.5;
    float crispScan = smoothstep(0.28, 0.88, fineScan);
    float macroBand = sin(vWorldPosition.y * 8.0 - t * 1.9) * 0.5 + 0.5;
    float scanMask = mix(0.58, 1.15, crispScan) * mix(0.84, 1.12, macroBand);

    // Traveling hologram sweep beam
    float sweepPos = fract(t * 0.24) * 2.6 - 1.3;
    float sweepBeam = exp(-pow((vLocalPosition.y - sweepPos) * 4.5, 2.0));

    // Vertical & edge alpha falloff so bottom projector blends smoothly
    float bottomFade = smoothstep(-1.15, -0.55, vLocalPosition.y);
    float topFade = 1.0 - smoothstep(1.05, 1.35, vLocalPosition.y) * 0.25;

    float pulseBoost = 1.0 + uPulse * 0.85;
    float energy = (fresnel * 1.35 + innerCore + sweepBeam * 0.45 + abs(vWaveSignal) * 0.12) * pulseBoost;

    color *= scanMask;
    color += uColorMid * sweepBeam * (0.45 + uPulse * 0.65);
    color += vec3(0.55, 0.82, 1.0) * pow(fresnel, 4.0) * (0.45 + uPulse * 0.55);

    float alpha = clamp(energy * scanMask * bottomFade * topFade * uAlpha, 0.0, 0.96);

    gl_FragColor = vec4(color, alpha);
  }
`,mm=`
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
`,gm=`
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
`,_m=`
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDirection = normalize(cameraPosition - worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,vm=`
  uniform float uTime;
  uniform float uPulse;
  uniform float uReducedMotion;
  uniform vec3 uColorBottom;
  uniform vec3 uColorTop;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;

  void main() {
    float motionScale = mix(1.0, 0.15, uReducedMotion);
    float t = uTime * motionScale;

    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewDirection);

    // Soft side-edge falloff so cone borders dissolve cleanly
    float edgeFade = pow(clamp(abs(dot(N, V)), 0.0, 1.0), 1.35);

    // Strongest at emitter base (vUv.y == 0), fading upward (vUv.y == 1)
    float verticalFade = pow(1.0 - vUv.y, 1.65) * smoothstep(0.0, 0.08, vUv.y);

    // Subtle rising projection scan streaks
    float streaks = sin(vUv.x * 37.6991 + t * 0.8) * 0.5 + 0.5;
    float upwardFlow = sin(vUv.y * 28.0 - t * 3.2) * 0.5 + 0.5;
    float modulation = mix(0.65, 1.15, streaks * 0.5 + upwardFlow * 0.5);

    vec3 color = mix(uColorBottom, uColorTop, vUv.y);
    float alpha = verticalFade * edgeFade * modulation * (0.24 + uPulse * 0.22);

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.65));
  }
`,xm=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Em=`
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
`,fr={vertexShader:fm,fragmentShader:pm},qo={vertexShader:mm,fragmentShader:gm},$o={vertexShader:_m,fragmentShader:vm},Yo={vertexShader:xm,fragmentShader:Em},jo={hero:{rigOffset:new L(.45,-.05,0),rigRotation:new Mt(.05,-.22,.02),rigScale:1,cameraOffset:new L(0,.15,6.2),lookAtOffset:new L(.15,.05,0),ringSpread:1,accentBias:0},about:{rigOffset:new L(-.95,.08,.2),rigRotation:new Mt(.12,.35,-.05),rigScale:1.06,cameraOffset:new L(-.35,.35,5.75),lookAtOffset:new L(-.35,.12,0),ringSpread:1.12,accentBias:.35},projects:{rigOffset:new L(.85,.15,-.15),rigRotation:new Mt(-.08,-.52,.06),rigScale:.94,cameraOffset:new L(.45,.42,6.55),lookAtOffset:new L(.25,.1,0),ringSpread:1.24,accentBias:.65},contact:{rigOffset:new L(0,-.1,.15),rigRotation:new Mt(.08,.1,0),rigScale:1.02,cameraOffset:new L(0,.28,5.9),lookAtOffset:new L(0,.15,0),ringSpread:.94,accentBias:.9}};function xn(i,e,t){return Math.min(t,Math.max(e,i))}function Lt(i,e,t){return i+(e-i)*t}class ym{hostElement;canvas;ownsCanvas;options;renderer=null;scene=null;camera=null;rigGroup=null;bustGroup=null;orbitalRings=[];wireframeCage=null;satellites=[];hitProxy=null;coreMaterial=null;innerCoreMaterial=null;coneMaterial=null;discMaterial=null;particleMaterial=null;disposables=[];webglSupported=!1;disposed=!1;paused=!1;reducedMotion=!1;activeSection;scrollProgress=0;smoothedScroll=0;targetPointer=new _e(0,0);currentPointer=new _e(0,0);raycaster=new um;pointerNdc=new _e(99,99);hovered=!1;hoverBlend=0;pulseIntensity=0;sectionAccentBlend=0;currentRigPos=new L;currentRigRot=new Mt;currentRigScale=1;currentCamPos=new L(0,.15,6.2);currentLookAt=new L(.15,.05,0);rafId=null;lastFrameTime=0;elapsedTime=0;fpsFrames=0;fpsLastSample=0;currentFps=0;resizeObserver=null;motionMediaQuery=null;handleResizeBound=()=>this.resize();handlePointerMoveBound=e=>this.onPointerMove(e);handlePointerLeaveBound=()=>this.onPointerLeave();handleClickBound=e=>this.onCanvasClick(e);handleMotionChangeBound=e=>{this.reducedMotion=e.matches};handleContextLostBound=e=>{e.preventDefault(),this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)};handleContextRestoredBound=()=>{!this.paused&&!this.disposed&&this.webglSupported&&(this.lastFrameTime=performance.now(),this.startLoop())};constructor(e,t={}){this.options={maxPixelRatio:Math.min(t.maxPixelRatio??2,2),particleCount:t.particleCount??720,initialSection:t.initialSection??"hero",interactiveClick:t.interactiveClick??!0,onFallback:t.onFallback,onInteract:t.onInteract},this.activeSection=this.options.initialSection,e instanceof HTMLCanvasElement?(this.canvas=e,this.hostElement=e.parentElement??e,this.ownsCanvas=!1):(this.hostElement=e,this.canvas=document.createElement("canvas"),this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.setAttribute("aria-hidden","true"),this.hostElement.appendChild(this.canvas),this.ownsCanvas=!0),this.detectReducedMotion(),this.initRendererAndScene()}detectReducedMotion(){if(typeof window>"u"||typeof window.matchMedia!="function"){this.reducedMotion=!1;return}this.motionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)"),this.reducedMotion=this.motionMediaQuery.matches,typeof this.motionMediaQuery.addEventListener=="function"&&this.motionMediaQuery.addEventListener("change",this.handleMotionChangeBound)}initRendererAndScene(){try{const r=new em({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!r.getContext()){r.dispose(),this.activateFallback("WebGL context returned null.");return}const a=Math.min(window.devicePixelRatio||1,this.options.maxPixelRatio);r.setPixelRatio(a),r.setClearColor(0,0),r.outputColorSpace=Pt,r.toneMapping=el,r.toneMappingExposure=1.1,this.renderer=r,this.webglSupported=!0}catch(r){const s=r instanceof Error?r.message:"WebGL initialization failed.";this.activateFallback(s);return}this.scene=new tm;const{width:e,height:t}=this.measureHost();this.camera=new It(42,e/Math.max(t,1),.1,100);const n=jo[this.activeSection];this.currentRigPos.copy(n.rigOffset),this.currentRigRot.copy(n.rigRotation),this.currentRigScale=n.rigScale,this.currentCamPos.copy(n.cameraOffset),this.currentLookAt.copy(n.lookAtOffset),this.sectionAccentBlend=n.accentBias,this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt),this.setupLighting(),this.buildHologramRig(),this.buildAmbientParticles(),this.resize(e,t),this.bindEvents(),this.lastFrameTime=performance.now(),this.fpsLastSample=this.lastFrameTime,this.startLoop()}activateFallback(e){this.webglSupported=!1,this.hostElement.setAttribute("data-webgl-fallback","true"),this.ownsCanvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas),this.options.onFallback?.(e)}measureHost(){const e=this.ownsCanvas?this.hostElement:this.canvas,t=e.getBoundingClientRect(),n=this.hostElement.getBoundingClientRect(),r=Math.max(1,Math.round(t.width||n.width||e.clientWidth||window.innerWidth)),s=Math.max(1,Math.round(t.height||n.height||e.clientHeight||window.innerHeight));return{width:r,height:s}}setupLighting(){if(!this.scene)return;const e=new dm(15330806,.75);this.scene.add(e);const t=new hm(1535230,2.2);t.position.set(3.5,4.5,4),this.scene.add(t);const n=new Vo(34491,3.2,14,1.8);n.position.set(-2.6,-.8,2.5),this.scene.add(n);const r=new Vo(2265163,1.5,12,2);r.position.set(2.4,1.8,-2.5),this.scene.add(r)}buildHologramRig(){if(!this.scene)return;const e=new ii;e.position.copy(this.currentRigPos),e.rotation.copy(this.currentRigRot),e.scale.setScalar(this.currentRigScale),this.rigGroup=e,this.scene.add(e);const t=new Le(sn.hologramBottom),n=new Le(sn.accentCyan),r=new Le(sn.accentBlue),s=new Le(sn.accentGreen),a=new ii;this.bustGroup=a,e.add(a);const o=[new _e(.01,-.92),new _e(.46,-.9),new _e(.58,-.74),new _e(.68,-.45),new _e(.62,-.2),new _e(.24,-.06),new _e(.18,.08),new _e(.28,.22),new _e(.37,.42),new _e(.36,.68),new _e(.26,.88),new _e(.11,.99),new _e(.005,1.02)],l=new _a(o,36);this.disposables.push(l),this.coreMaterial=new Nt({vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader,uniforms:{uTime:{value:0},uPulse:{value:0},uGlitch:{value:.14},uReducedMotion:{value:this.reducedMotion?1:0},uWaveAmplitude:{value:.028},uAlpha:{value:.92},uScanlineDensity:{value:44},uSectionAccent:{value:this.sectionAccentBlend},uColorBottom:{value:t},uColorMid:{value:n},uColorTop:{value:r},uColorAccentGreen:{value:s}},transparent:!0,depthWrite:!1,blending:$t,side:Dt}),this.disposables.push(this.coreMaterial);const h=new ft(l,this.coreMaterial);a.add(h);const u=new Ar(.38,1);this.disposables.push(u),this.innerCoreMaterial=new Nt({vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader,uniforms:{uTime:{value:0},uPulse:{value:0},uGlitch:{value:.06},uReducedMotion:{value:this.reducedMotion?1:0},uWaveAmplitude:{value:.015},uAlpha:{value:.65},uScanlineDensity:{value:26},uSectionAccent:{value:this.sectionAccentBlend},uColorBottom:{value:n},uColorMid:{value:r},uColorTop:{value:new Le(sn.highlightIce)},uColorAccentGreen:{value:s}},transparent:!0,depthWrite:!1,wireframe:!0,blending:$t}),this.disposables.push(this.innerCoreMaterial);const d=new ft(u,this.innerCoreMaterial);d.position.set(0,-.42,0),a.add(d);const f=new Ar(1.38,1),m=new am(f);f.dispose(),this.disposables.push(m);const g=new Ll({color:34491,transparent:!0,opacity:.42,blending:$t,depthWrite:!1});this.disposables.push(g);const _=new im(m,g);this.wireframeCage=_,e.add(_);const p=[{radius:1.52,tube:.013,color:1535230,opacity:.72,tiltX:1.18,tiltY:.34,tiltZ:.2},{radius:1.78,tube:.01,color:34491,opacity:.58,tiltX:-.92,tiltY:.65,tiltZ:-.4},{radius:2.04,tube:.008,color:15330806,opacity:.36,tiltX:.48,tiltY:-1.05,tiltZ:.85}];for(const k of p){const H=new ba(k.radius,k.tube,12,96),X=new Ci({color:k.color,transparent:!0,opacity:k.opacity,blending:$t,depthWrite:!1});this.disposables.push(H,X);const j=new ft(H,X);j.rotation.set(k.tiltX,k.tiltY,k.tiltZ),this.orbitalRings.push(j),e.add(j)}const c=new xa(1.55,.36,2.5,48,1,!0);this.disposables.push(c),this.coneMaterial=new Nt({vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader,uniforms:{uTime:{value:0},uPulse:{value:0},uReducedMotion:{value:this.reducedMotion?1:0},uColorBottom:{value:t},uColorTop:{value:n}},transparent:!0,depthWrite:!1,blending:$t,side:Dt}),this.disposables.push(this.coneMaterial);const v=new ft(c,this.coneMaterial);v.position.set(0,-.05,0),e.add(v);const S=new va(1.36,64);this.disposables.push(S),this.discMaterial=new Nt({vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,uniforms:{uTime:{value:0},uPulse:{value:0},uReducedMotion:{value:this.reducedMotion?1:0},uColorInner:{value:r},uColorOuter:{value:t}},transparent:!0,depthWrite:!1,blending:$t,side:Dt}),this.disposables.push(this.discMaterial);const E=new ft(S,this.discMaterial);E.rotation.x=-Math.PI/2,E.position.y=-1.3,e.add(E);const P=new ya(1.35,1.41,64),w=new Ci({color:34491,transparent:!0,opacity:.52,blending:$t,side:Dt,depthWrite:!1});this.disposables.push(P,w);const A=new ft(P,w);A.rotation.x=-Math.PI/2,A.position.y=-1.295,e.add(A);const C=[new Ea(.068,0),new mi(.088,.088,.088),new Sa(.072,0)],x=[1535230,34491,2265163].map(k=>new om({color:k,emissive:k,emissiveIntensity:.75,metalness:.35,roughness:.25,transparent:!0,opacity:.9}));this.disposables.push(...C,...x);const R=10;for(let k=0;k<R;k++){const H=C[k%C.length],X=x[k%x.length],j=new ft(H,X),W=1.55+k%4*.24,V=(k%2===0?1:-1)*(.28+k%5*.08),J=k/R*Math.PI*2,ie=(k%3-1)*.42,be=k*.62,Ce=.16+k%3*.1;e.add(j),this.satellites.push({mesh:j,radius:W,speed:V,phase:J,inclination:ie,azimuthOffset:be,verticalAmp:Ce,spinSpeed:new L(.6+k%3*.3,.9+k%2*.4,.4)})}const B=new Ma(1.65,16,12),F=new Ci({visible:!1});this.disposables.push(B,F),this.hitProxy=new ft(B,F),e.add(this.hitProxy)}buildAmbientParticles(){if(!this.scene)return;const e=this.reducedMotion?Math.min(this.options.particleCount,320):this.options.particleCount,t=new Float32Array(e*3),n=new Float32Array(e),r=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(e*3),o=[new Le(sn.accentBlue),new Le(sn.accentCyan),new Le(sn.accentGreen),new Le(sn.backgroundNavy)];for(let d=0;d<e;d++){const f=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),g=3.2+Math.random()*11.5;t[d*3]=g*Math.sin(m)*Math.cos(f)*1.35,t[d*3+1]=(Math.random()-.46)*10.5,t[d*3+2]=g*Math.cos(m)-2.4,n[d]=.65+Math.random()*1.85,r[d]=Math.random(),s[d]=Math.random();const _=Math.random(),p=_<.36?o[0]:_<.7?o[1]:_<.86?o[2]:o[3];a[d*3]=p.r,a[d*3+1]=p.g,a[d*3+2]=p.b}const l=new ut;l.setAttribute("position",new yt(t,3)),l.setAttribute("aScale",new yt(n,1)),l.setAttribute("aSeed",new yt(r,1)),l.setAttribute("aShape",new yt(s,1)),l.setAttribute("aColor",new yt(a,3)),this.disposables.push(l);const h=this.renderer?.getPixelRatio()??1;this.particleMaterial=new Nt({vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,uniforms:{uTime:{value:0},uPixelRatio:{value:h},uPulse:{value:0},uReducedMotion:{value:this.reducedMotion?1:0},uPointer:{value:new _e(0,0)}},transparent:!0,depthWrite:!1,blending:$t}),this.disposables.push(this.particleMaterial);const u=new sm(l,this.particleMaterial);u.frustumCulled=!1,this.scene.add(u)}bindEvents(){window.addEventListener("resize",this.handleResizeBound,{passive:!0}),window.addEventListener("pointermove",this.handlePointerMoveBound,{passive:!0}),window.addEventListener("pointerleave",this.handlePointerLeaveBound,{passive:!0}),this.canvas.addEventListener("webglcontextlost",this.handleContextLostBound),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestoredBound),this.options.interactiveClick&&this.canvas.addEventListener("click",this.handleClickBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.hostElement))}onPointerMove(e){const t=Math.max(window.innerWidth,1),n=Math.max(window.innerHeight,1),r=e.clientX/t*2-1,s=-(e.clientY/n)*2+1;this.targetPointer.set(xn(r,-1,1),xn(s,-1,1));const a=this.canvas.getBoundingClientRect();if(a.width>0&&a.height>0){const o=(e.clientX-a.left)/a.width*2-1,l=-((e.clientY-a.top)/a.height)*2+1;this.pointerNdc.set(o,l),this.updateHoverRaycast()}}onPointerLeave(){this.targetPointer.set(0,0),this.pointerNdc.set(99,99),this.setHovered(!1)}onCanvasClick(e){if(!this.webglSupported||this.disposed)return;const t=this.canvas.getBoundingClientRect();t.width>0&&t.height>0&&(this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.updateHoverRaycast()),this.triggerPulse(this.hovered?1.25:.9),this.options.onInteract?.("click")}updateHoverRaycast(){if(!this.camera||!this.hitProxy)return;if(Math.abs(this.pointerNdc.x)>1||Math.abs(this.pointerNdc.y)>1){this.setHovered(!1);return}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObject(this.hitProxy,!1).length>0;t&&!this.hovered&&this.options.onInteract?.("hover"),this.setHovered(t)}setPointer(e,t){this.targetPointer.set(xn(e,-1,1),xn(t,-1,1))}setScrollProgress(e){this.scrollProgress=xn(e,0,1)}setActiveSection(e){this.activeSection=e}setHovered(e){this.hovered=e,this.canvas.style.cursor=e?"pointer":""}triggerPulse(e=1){if(!this.webglSupported||this.disposed)return;const t=this.reducedMotion?.35:1;this.pulseIntensity=xn(Math.max(this.pulseIntensity,e*t),0,2)}setPaused(e){this.paused!==e&&(this.paused=e,e?this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null):this.webglSupported&&!this.disposed&&(this.lastFrameTime=performance.now(),this.fpsLastSample=this.lastFrameTime,this.fpsFrames=0,this.startLoop()))}resize(e,t){if(!this.renderer||!this.camera||this.disposed)return;const n=this.measureHost(),r=Math.max(1,e??n.width),s=Math.max(1,t??n.height),a=Math.min(window.devicePixelRatio||1,this.options.maxPixelRatio);this.renderer.setPixelRatio(a),this.renderer.setSize(r,s,!1),this.camera.aspect=r/s,this.camera.updateProjectionMatrix(),this.particleMaterial&&(this.particleMaterial.uniforms.uPixelRatio.value=a)}isWebGLAvailable(){return this.webglSupported}getStats(){const e=this.renderer?.info.render,t=this.renderer?.info.memory;return{fps:this.paused?0:this.currentFps,drawCalls:e?.calls??0,triangles:e?.triangles??0,geometries:t?.geometries??0,textures:t?.textures??0,webglAvailable:this.webglSupported,paused:this.paused,activeSection:this.activeSection}}startLoop(){if(this.rafId!==null||this.paused||this.disposed)return;const e=t=>{if(this.paused||this.disposed){this.rafId=null;return}this.update(t),this.render(),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}update(e){const t=(e-this.lastFrameTime)/1e3,n=xn(t,1e-4,.1);this.lastFrameTime=e,this.fpsFrames++;const r=e-this.fpsLastSample;r>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/r),this.fpsFrames=0,this.fpsLastSample=e);const s=this.reducedMotion?.16:1;this.elapsedTime+=n*s;const a=1-Math.exp(-n*6.5);this.currentPointer.lerp(this.targetPointer,a),this.smoothedScroll=Lt(this.smoothedScroll,this.scrollProgress,a),this.hoverBlend=Lt(this.hoverBlend,this.hovered?1:0,a),this.pulseIntensity=Math.max(0,this.pulseIntensity-n*1.45);const o=jo[this.activeSection];this.sectionAccentBlend=Lt(this.sectionAccentBlend,o.accentBias,1-Math.exp(-n*3.5));const l=this.smoothedScroll*Math.PI*1.35,h=Math.sin(this.smoothedScroll*Math.PI)*.25,u=Math.sin(this.smoothedScroll*Math.PI*2)*.35,d=this.reducedMotion?.08:.28,f=o.rigOffset.x+this.currentPointer.x*d*.55,m=o.rigOffset.y+h+this.currentPointer.y*d*.4+Math.sin(this.elapsedTime*1.35)*(this.reducedMotion?.015:.065),g=o.rigOffset.z,_=1-Math.exp(-n*4.2);this.currentRigPos.x=Lt(this.currentRigPos.x,f,_),this.currentRigPos.y=Lt(this.currentRigPos.y,m,_),this.currentRigPos.z=Lt(this.currentRigPos.z,g,_);const p=o.rigRotation.x-this.currentPointer.y*d*.45,c=o.rigRotation.y+l*.45+this.currentPointer.x*d*.85,v=o.rigRotation.z-this.currentPointer.x*d*.15;this.currentRigRot.x=Lt(this.currentRigRot.x,p,_),this.currentRigRot.y=Lt(this.currentRigRot.y,c,_),this.currentRigRot.z=Lt(this.currentRigRot.z,v,_);const S=o.rigScale*(1+this.hoverBlend*.03+this.pulseIntensity*.04);if(this.currentRigScale=Lt(this.currentRigScale,S,_),this.rigGroup&&(this.rigGroup.position.copy(this.currentRigPos),this.rigGroup.rotation.copy(this.currentRigRot),this.rigGroup.scale.setScalar(this.currentRigScale)),this.bustGroup&&(this.bustGroup.rotation.y=Math.sin(this.elapsedTime*.55)*.25,this.bustGroup.position.y=Math.sin(this.elapsedTime*1.6)*(this.reducedMotion?.01:.045)),this.wireframeCage){this.wireframeCage.rotation.y-=n*.24*s,this.wireframeCage.rotation.x+=n*.11*s;const C=o.ringSpread*(1+Math.sin(this.elapsedTime*1.1)*.025+this.pulseIntensity*.08);this.wireframeCage.scale.setScalar(C)}const E=1+this.hoverBlend*.65+this.pulseIntensity*1.8;for(let C=0;C<this.orbitalRings.length;C++){const M=this.orbitalRings[C],x=C%2===0?1:-1,R=.22+C*.09;M.rotation.z+=n*R*x*E*s,M.rotation.x+=n*.06*x*s;const B=o.ringSpread+this.pulseIntensity*.06*(C+1)*.35;M.scale.setScalar(B)}const P=1+this.hoverBlend*.08+this.pulseIntensity*.22;for(let C=0;C<this.satellites.length;C++){const M=this.satellites[C],x=this.elapsedTime*M.speed+M.phase+this.smoothedScroll*1.2,R=M.radius*P,B=Math.cos(x)*R,F=Math.sin(x)*R,k=Math.sin(x*1.5+M.azimuthOffset)*M.verticalAmp+Math.sin(x)*M.inclination;M.mesh.position.set(B,k,F),M.mesh.rotation.x+=n*M.spinSpeed.x*s,M.mesh.rotation.y+=n*M.spinSpeed.y*s,M.mesh.rotation.z+=n*M.spinSpeed.z*s}if(this.camera){const C=o.cameraOffset.x-this.currentPointer.x*(this.reducedMotion?.08:.38),M=o.cameraOffset.y-this.currentPointer.y*(this.reducedMotion?.06:.24)+this.smoothedScroll*.25,x=o.cameraOffset.z+u;this.currentCamPos.x=Lt(this.currentCamPos.x,C,_),this.currentCamPos.y=Lt(this.currentCamPos.y,M,_),this.currentCamPos.z=Lt(this.currentCamPos.z,x,_),this.currentLookAt.lerp(o.lookAtOffset,_),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt)}const w=xn(this.pulseIntensity+this.hoverBlend*.28,0,2),A=this.reducedMotion?1:0;this.coreMaterial&&(this.coreMaterial.uniforms.uTime.value=this.elapsedTime,this.coreMaterial.uniforms.uPulse.value=w,this.coreMaterial.uniforms.uReducedMotion.value=A,this.coreMaterial.uniforms.uSectionAccent.value=this.sectionAccentBlend),this.innerCoreMaterial&&(this.innerCoreMaterial.uniforms.uTime.value=this.elapsedTime,this.innerCoreMaterial.uniforms.uPulse.value=w,this.innerCoreMaterial.uniforms.uReducedMotion.value=A,this.innerCoreMaterial.uniforms.uSectionAccent.value=this.sectionAccentBlend),this.coneMaterial&&(this.coneMaterial.uniforms.uTime.value=this.elapsedTime,this.coneMaterial.uniforms.uPulse.value=w,this.coneMaterial.uniforms.uReducedMotion.value=A),this.discMaterial&&(this.discMaterial.uniforms.uTime.value=this.elapsedTime,this.discMaterial.uniforms.uPulse.value=w,this.discMaterial.uniforms.uReducedMotion.value=A),this.particleMaterial&&(this.particleMaterial.uniforms.uTime.value=this.elapsedTime,this.particleMaterial.uniforms.uPulse.value=w,this.particleMaterial.uniforms.uReducedMotion.value=A,this.particleMaterial.uniforms.uPointer.value.copy(this.currentPointer))}render(){!this.renderer||!this.scene||!this.camera||this.renderer.render(this.scene,this.camera)}dispose(){if(!this.disposed){this.disposed=!0,this.paused=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResizeBound),window.removeEventListener("pointermove",this.handlePointerMoveBound),window.removeEventListener("pointerleave",this.handlePointerLeaveBound),this.canvas.removeEventListener("webglcontextlost",this.handleContextLostBound),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestoredBound),this.options.interactiveClick&&this.canvas.removeEventListener("click",this.handleClickBound),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.motionMediaQuery&&typeof this.motionMediaQuery.removeEventListener=="function"&&this.motionMediaQuery.removeEventListener("change",this.handleMotionChangeBound);for(const e of this.disposables)e.dispose();this.disposables.length=0,this.scene?.clear(),this.renderer&&(this.renderer.dispose(),this.renderer=null),this.ownsCanvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas),this.scene=null,this.camera=null,this.rigGroup=null,this.bustGroup=null,this.orbitalRings.length=0,this.satellites.length=0,this.wireframeCage=null,this.hitProxy=null}}}const Il="dh-portfolio-locale",Mm={home:"hero",about:"about",projects:"projects",contact:"contact"},Sm={home:"home",about:"about",projects:"projects",contact:"contact"},bm=[".hero__content",".hero__aside",".section-header",".about__bio-card",".about__emblem-card",".experience-panel",".skill-tabs",".projects__toolbar",".project-card",".contact__form-card",".contact__info-card"].join(", ");function Tm(){try{const i=window.localStorage.getItem(Il);if(i==="en"||i==="hi")return i}catch{}return"en"}function wm(i){try{window.localStorage.setItem(Il,i)}catch{}}function pr(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Am(){const i=document.getElementById("app");if(!i)throw new Error('Portfolio mount element "#app" was not found.');let e=Tm(),t=!1,n=!0;document.documentElement.lang=e,document.title=ht.title;const r=new Fl,s=document.createElement("div");s.className="app-shell";const a=document.createElement("a");a.className="skip-link",a.href="#main-content";const o=V=>{a.textContent=V==="hi"?"मुख्य सामग्री पर जाएँ":"Skip to main content"};o(e),s.appendChild(a);const l=V=>{const J=V.startsWith("#")?V.slice(1):V,ie=document.getElementById(J)??(J==="lab"?document.getElementById("projects"):null);ie&&(ie.scrollIntoView({behavior:pr()?"auto":"smooth",block:"start"}),J==="lab"&&S.triggerPulse(1.1),window.location.hash!==`#${J}`&&window.history.replaceState(null,"",`#${J}`))};let h=()=>{};const u=new $l(s,{locale:e,soundEnabled:!r.isMuted(),activeSection:"home",onLocaleChange:V=>h(V),onToggleSound:()=>{const V=r.toggle();return V&&r.playClick(),V},onHoverSound:()=>r.playHover(),onNavigate:(V,J)=>{r.playClick(),l(J)}}),d=document.createElement("main");d.id="main-content",d.className="app-main",d.tabIndex=-1,s.appendChild(d);const f=new Yl(d,{locale:e,onNavigate:V=>l(V),onHoverSound:()=>r.playHover(),onActionSound:()=>r.playClick()}),m=new Vl(d,{locale:e,onHoverSound:()=>r.playHover(),onSelectTabSound:()=>r.playClick()}),g=new Zl(s,{locale:e,onActionSound:()=>r.playClick()}),_=new Ql(d,{locale:e,onSelectProject:(V,J)=>g.open(V,J),onHoverSound:()=>r.playHover(),onActionSound:()=>r.playClick()}),p=new Wl(d,{locale:e,onHoverSound:()=>r.playHover(),onActionSound:()=>r.playClick(),onSuccessSound:()=>r.playSuccess()}),c=()=>{if(!n){f.setTelemetry(e==="hi"?"WebGL-फ़ॉलबैक · 2D मोड":"WebGL fallback · 2D mode");return}if(t){f.setTelemetry(e==="hi"?"WebGL रुका हुआ · Three.js · GLSL":"WebGL paused · Three.js · GLSL");return}f.setTelemetry(_t.telemetryReadout)},v=new Xl(s,{locale:e,webglPaused:t,onToggleWebGL:()=>n?(t=!t,S.setPaused(t),c(),t):!0,onNavigate:(V,J)=>{r.playClick(),l(J)},onBackToTop:()=>{window.scrollTo({top:0,behavior:pr()?"auto":"smooth"}),u.setActiveSection("home"),S.setActiveSection("hero")},onHoverSound:()=>r.playHover(),onActionSound:()=>r.playClick()}),S=new ym(f.getCanvasHost(),{initialSection:"hero",maxPixelRatio:2,onInteract:V=>{V==="hover"&&r.playHover(),V==="click"&&r.playClick()},onFallback:()=>{n=!1,t=!0,v.setWebGLPaused(!0),c()}}),E=V=>{const J=Math.max(window.innerWidth,1),ie=Math.max(window.innerHeight,1),be=V.clientX/J*2-1,Ce=-(V.clientY/ie)*2+1;S.setPointer(be,Ce)},P=()=>{S.setPointer(0,0)};window.addEventListener("pointermove",E,{passive:!0}),window.addEventListener("pointerleave",P,{passive:!0});let w=!1;const A=()=>{w=!1;const V=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),J=Math.min(1,Math.max(0,window.scrollY/V));S.setScrollProgress(J)},C=()=>{w||(w=!0,requestAnimationFrame(A))};window.addEventListener("scroll",C,{passive:!0}),A();const M=()=>{!n||t||S.setPaused(document.hidden)};document.addEventListener("visibilitychange",M);const x=["home","about","projects","contact"].map(V=>document.getElementById(V)).filter(V=>V!==null);let R=null;if(typeof IntersectionObserver<"u"&&x.length>0){const V=new Map;R=new IntersectionObserver(J=>{for(const Ce of J)V.set(Ce.target.id,Ce.isIntersecting?Ce.intersectionRect.height:0);let ie=null,be=0;if(V.forEach((Ce,$)=>{Ce>be&&(be=Ce,ie=$)}),ie){const Ce=Mm[ie],$=Sm[ie];Ce&&S.setActiveSection(Ce),$&&u.setActiveSection($)}},{threshold:[.05,.2,.4,.65]});for(const J of x)R.observe(J)}let B=null;const F=V=>{V.setAttribute("data-reveal","visible"),B?.unobserve(V)},k=()=>{const V=d.querySelectorAll(bm),J=pr();V.forEach(ie=>{if(ie.hasAttribute("data-reveal"))return;if(ie.classList.contains("project-card")){const Ce=Array.from(ie.parentElement?.children??[]).indexOf(ie);ie.style.setProperty("--reveal-delay",`${Math.max(0,Ce)*55}ms`)}if(J||!B){ie.setAttribute("data-reveal","visible");return}ie.setAttribute("data-reveal","");const be=ie.getBoundingClientRect();be.top<window.innerHeight*.92&&be.bottom>0?F(ie):B.observe(ie)})};typeof IntersectionObserver<"u"&&!pr()&&(B=new IntersectionObserver(V=>{for(const J of V)(J.isIntersecting||J.boundingClientRect.top<window.innerHeight)&&F(J.target)},{threshold:.08,rootMargin:"0px 0px -40px 0px"}));const H=new MutationObserver(()=>{k()});H.observe(d,{childList:!0,subtree:!0});let X=0;const j=()=>{const V=performance.now();V-X<40||(X=V,r.playClick())};s.addEventListener("mouseover",V=>{const J=V.target;if(!(J instanceof Element))return;const ie=J.closest("button, .btn, .icon-btn, .filter-pill, .lang-switch__btn, .skill-tabs__tab, .project-modal__thumb-btn");ie&&(V.relatedTarget instanceof Node&&ie.contains(V.relatedTarget)||r.playHover())}),s.addEventListener("click",V=>{const J=V.target;if(!(J instanceof Element))return;J.closest(".lang-switch__btn, .mobile-menu-btn, .mobile-drawer__top .icon-btn, .mobile-drawer__link, .brand-link, .footer__link, .project-card__ext-link, .contact__social-link, .form-status .btn")&&j()});const W=new jl(s,{locale:e,onComplete:()=>{k(),S.triggerPulse(.9)}});h=V=>{e=V,wm(V),document.documentElement.lang=V,o(V),W.setLocale(V),u.setLocale(V),f.setLocale(V),m.setLocale(V),_.setLocale(V),g.setLocale(V),p.setLocale(V),v.setLocale(V),c(),k()},i.replaceChildren(s),k(),W.runAutoSequence(750),window.addEventListener("pagehide",()=>{window.removeEventListener("pointermove",E),window.removeEventListener("pointerleave",P),window.removeEventListener("scroll",C),document.removeEventListener("visibilitychange",M),R?.disconnect(),B?.disconnect(),H.disconnect(),W.dispose(),u.dispose(),f.dispose(),m.dispose(),_.dispose(),g.dispose(),p.dispose(),v.dispose(),S.dispose(),r.dispose()})}Am();
