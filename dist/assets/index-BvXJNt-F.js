(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();class kl{masterVolume;padVolume;ctx=null;masterGain=null;padGain=null;padFilter=null;padLfo=null;padLfoGain=null;padVoices=[];muted=!0;disposed=!1;lastHoverAt=0;handleVisibilityBound=()=>this.onVisibilityChange();constructor(e={}){this.masterVolume=Math.min(1,Math.max(0,e.masterVolume??.75)),this.padVolume=Math.min(1,Math.max(0,e.padVolume??.055)),typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityBound)}isMuted(){return this.muted}toggle(){return this.setMuted(!this.muted),!this.muted}setMuted(e){if(!(this.disposed||this.muted===e))if(this.muted=e,e){if(this.ctx&&this.masterGain&&this.padGain){const t=this.ctx.currentTime;this.padGain.gain.cancelScheduledValues(t),this.padGain.gain.setTargetAtTime(1e-4,t,.14),this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.08)}}else{if(this.ensureContext(),!this.ctx||!this.masterGain||!this.padGain){this.muted=!0;return}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.masterVolume,t,.06),this.padGain.gain.cancelScheduledValues(t),this.padGain.gain.setTargetAtTime(this.padVolume,t,.45)}}playHover(){if(this.muted||this.disposed)return;const e=performance.now();if(e-this.lastHoverAt<45)return;this.lastHoverAt=e;const t=this.ensureActiveContext();if(!t||!this.masterGain)return;const n=t.currentTime,s=t.createOscillator(),r=t.createGain();s.type="sine",s.frequency.setValueAtTime(980,n),s.frequency.exponentialRampToValueAtTime(1340,n+.032),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.028,n+.006),r.gain.exponentialRampToValueAtTime(1e-4,n+.042),s.connect(r),r.connect(this.masterGain),s.start(n),s.stop(n+.048)}playClick(){if(this.muted||this.disposed)return;const e=this.ensureActiveContext();if(!e||!this.masterGain)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="triangle",n.frequency.setValueAtTime(280,t),n.frequency.exponentialRampToValueAtTime(92,t+.048),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.065,t+.004),s.gain.exponentialRampToValueAtTime(1e-4,t+.056),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+.062);const r=e.createOscillator(),a=e.createGain();r.type="sine",r.frequency.setValueAtTime(1620,t),r.frequency.exponentialRampToValueAtTime(740,t+.018),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.032,t+.002),a.gain.exponentialRampToValueAtTime(1e-4,t+.022),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.026)}playSuccess(){if(this.muted||this.disposed)return;const e=this.ensureActiveContext();if(!e||!this.masterGain)return;const t=e.currentTime;[587.33,739.99,880,1318.51].forEach((s,r)=>{const a=t+r*.055,o=e.createOscillator(),l=e.createGain();o.type=r%2===0?"sine":"triangle",o.frequency.setValueAtTime(s,a),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(.042/(1+r*.18),a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(l),l.connect(this.masterGain),o.start(a),o.stop(a+.36)})}ensureActiveContext(){return this.ensureContext(),this.ctx?(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx):null}ensureContext(){if(this.ctx||this.disposed||typeof window>"u")return;const e=window.AudioContext??window.webkitAudioContext;if(e)try{const t=new e,n=t.currentTime,s=t.createDynamicsCompressor();s.threshold.setValueAtTime(-18,n),s.knee.setValueAtTime(12,n),s.ratio.setValueAtTime(4,n),s.attack.setValueAtTime(.005,n),s.release.setValueAtTime(.15,n),s.connect(t.destination);const r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.connect(s);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(420,n),a.Q.setValueAtTime(.85,n);const o=t.createGain();o.gain.setValueAtTime(1e-4,n),a.connect(o),o.connect(r);const l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.setValueAtTime(.11,n),c.gain.setValueAtTime(110,n),l.connect(c),c.connect(a.frequency),l.start(n);const d=[{freq:146.83,type:"sine",detune:0,level:.42},{freq:220,type:"triangle",detune:-4,level:.24},{freq:329.63,type:"sine",detune:3,level:.2},{freq:369.99,type:"sine",detune:-2,level:.14}].map(f=>{const p=t.createOscillator(),g=t.createGain();return p.type=f.type,p.frequency.setValueAtTime(f.freq,n),p.detune.setValueAtTime(f.detune,n),g.gain.setValueAtTime(f.level,n),p.connect(g),g.connect(a),p.start(n),{oscillator:p,gain:g}});this.ctx=t,this.masterGain=r,this.padGain=o,this.padFilter=a,this.padLfo=l,this.padLfoGain=c,this.padVoices=d}catch{this.ctx=null}}onVisibilityChange(){if(!this.ctx||!this.padGain||this.muted||this.disposed)return;const e=this.ctx.currentTime;document.hidden?(this.padGain.gain.cancelScheduledValues(e),this.padGain.gain.setTargetAtTime(1e-4,e,.15)):(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.padGain.gain.cancelScheduledValues(e),this.padGain.gain.setTargetAtTime(this.padVolume,e,.45))}dispose(){if(!this.disposed){this.disposed=!0,this.muted=!0,typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityBound);for(const e of this.padVoices)try{e.oscillator.stop(),e.oscillator.disconnect(),e.gain.disconnect()}catch{}this.padVoices=[];try{this.padLfo?.stop(),this.padLfo?.disconnect(),this.padLfoGain?.disconnect(),this.padFilter?.disconnect(),this.padGain?.disconnect(),this.masterGain?.disconnect()}catch{}this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.masterGain=null,this.padGain=null,this.padFilter=null,this.padLfo=null,this.padLfoGain=null}}}const mt={title:"Supriya Dutta - Software & Cloud Engineer (AWS, AI & WebGL)",shortTitle:"Supriya Dutta",subtitle:"SDE Intern @ Amazon · Cloud, Search & AI Systems",brandRole:"AWS · AI · WebGL",tagline:{en:"Engineering low-latency search infrastructure, resilient AWS serverless pipelines, and autonomous AI SRE systems.",hi:"कम-विलंबता सर्च इन्फ्रास्ट्रक्चर, लचीली AWS सर्वरलेस पाइपलाइन और स्वायत्त AI SRE सिस्टम का निर्माण।"},availabilityBadge:{en:"SDE Intern @ Amazon · Open to SWE & Cloud roles",hi:"SDE इंटर्न @ Amazon · SWE और क्लाउड भूमिकाओं के लिए उपलब्ध"},linkedinUrl:"https://www.linkedin.com/in/dsupriya167/",linkedinHandle:"linkedin.com/in/dsupriya167",githubUrl:"https://github.com/SupriyaDutta167",githubHandle:"github.com/SupriyaDutta167",location:{en:"Chandigarh, India · Remote Worldwide",hi:"चंडीगढ़, भारत · रिमोट वर्ल्डवाइड"},languageToggle:{en:{code:"en",shortLabel:"EN",label:"English",ariaLabel:"Switch language to English"},hi:{code:"hi",shortLabel:"HI",label:"हिन्दी",ariaLabel:"भाषा हिन्दी में बदलें"}},copyright:{en:"© 2026 Supriya Dutta. Built with Three.js, TypeScript & GLSL.",hi:"© 2026 सुप्रिया दत्ता। Three.js, TypeScript और GLSL के साथ निर्मित।"}},Ts=[{id:"home",href:"#home",label:{en:"Home",hi:"होम"},indexCode:"01"},{id:"about",href:"#about",label:{en:"Experience",hi:"अनुभव"},indexCode:"02"},{id:"projects",href:"#projects",label:{en:"Projects",hi:"प्रोजेक्ट्स"},indexCode:"03"},{id:"lab",href:"#lab",label:{en:"Skills & Impact",hi:"कौशल"},indexCode:"04"},{id:"contact",href:"#contact",label:{en:"Contact",hi:"संपर्क"},indexCode:"05"}],Et={eyebrow:"SDE INTERN @ AMAZON · AWS & AI SYSTEMS",headline:"Supriya Dutta",subheadline:{en:"Computer Science & Cloud Systems Engineer cutting Elasticsearch costs by ~60%, slashing query latency by 83%, hardening AWS serverless pipelines, and shipping AI-powered SRE & full-stack systems.",hi:"कंप्यूटर साइंस और क्लाउड सिस्टम्स इंजीनियर — Elasticsearch लागत में ~60% और क्वेरी विलंबता में 83% की कमी, AWS सर्वरलेस पाइपलाइनों का सुदृढ़ीकरण, और AI-आधारित SRE व फुल-स्टैक सिस्टम निर्माण।"},primaryCta:{id:"hero-explore-work",label:{en:"Explore GitHub projects",hi:"GitHub प्रोजेक्ट्स देखें"},href:"#projects"},secondaryCta:{id:"hero-get-in-touch",label:{en:"Connect & inquire",hi:"संपर्क करें"},href:"#contact"},telemetryReadout:"AWS Lambda · Elasticsearch · Python · Java · AI Agents",scrollHint:{en:"Scroll to inspect experience & systems",hi:"अनुभव और सिस्टम देखने के लिए स्क्रॉल करें"}},Ol=[{id:"aws-cloud",title:{en:"AWS & Cloud Infra",hi:"AWS और क्लाउड इन्फ्रा"},subtitle:{en:"Serverless pipelines, IaC & zero-downtime migrations",hi:"सर्वरलेस पाइपलाइन, IaC और ज़ीरो-डाउनटाइम माइग्रेशन"},iconKey:"nodejs",accentToken:"--color-accent-green",skills:[{name:"AWS Lambda",proficiency:"Production"},{name:"DynamoDB Streams",proficiency:"Production"},{name:"S3",proficiency:"Core"},{name:"CloudFormation",proficiency:"Production"},{name:"CloudWatch",proficiency:"Specialist"},{name:"io1 → gp3 Storage Tuning",proficiency:"Specialist"}]},{id:"search-observability",title:{en:"Search & Observability",hi:"सर्च और ऑब्ज़र्वेबिलिटी"},subtitle:{en:"Elasticsearch performance, load testing & SRE reliability",hi:"Elasticsearch प्रदर्शन, लोड टेस्टिंग और SRE विश्वसनीयता"},iconKey:"webgl",accentToken:"--color-accent-blue",skills:[{name:"Elasticsearch",proficiency:"Specialist"},{name:"Shard Pruning & Query Tuning",proficiency:"Specialist"},{name:"Locust Load Testing",proficiency:"Production"},{name:"180-Day Performance Dashboards",proficiency:"Production"},{name:"Ticketed CloudWatch Alarms",proficiency:"Specialist"},{name:"TLS & CI/CD Recovery",proficiency:"Production"}]},{id:"languages-ai-web",title:{en:"Languages, AI & Web",hi:"भाषाएँ, AI और वेब"},subtitle:{en:"Autonomous RCA agents, backend APIs & full-stack apps",hi:"स्वायत्त RCA एजेंट, बैकएंड API और फुल-स्टैक ऐप्स"},iconKey:"motion",accentToken:"--color-accent-cyan",skills:[{name:"Python",proficiency:"Core"},{name:"Java / Spring Boot",proficiency:"Core"},{name:"AI Agents (RCA & FinOps)",proficiency:"Specialist"},{name:"React & TypeScript",proficiency:"Core"},{name:"Flask & REST APIs",proficiency:"Production"},{name:"Three.js / WebGL",proficiency:"Production"}]}],Bl=[{id:"es-cluster-cost",metric:"~60% Cost Cut",domain:"Elasticsearch",summary:{en:"Cut Elasticsearch cost ~60% by retiring a duplicate internet-facing cluster, mapping every consumer from 365 days of logs and moving all traffic to a private multi-AZ cluster with zero customer impact.",hi:"365 दिनों के लॉग से हर उपभोक्ता को मैप करके और डुप्लिकेट इंटरनेट-फेसिंग क्लस्टर को हटाकर सभी ट्रैफिक को निजी मल्टी-AZ क्लस्टर में ले जाकर Elasticsearch लागत ~60% कम की (शून्य ग्राहक प्रभाव)।"}},{id:"es-shard-pruning",metric:"480 → 83 ms",domain:"Query Pruning",summary:{en:"Reduced query latency 83% (480 ms → 83 ms) and shards searched per lookup from 368 to 4, by moving filters to the top-level query to enable shard pruning, with byte-identical results.",hi:"शार्ड प्रूनिंग सक्षम करने के लिए फ़िल्टर को टॉप-लेवल क्वेरी में ले जाकर क्वेरी विलंबता 83% (480 ms → 83 ms) और प्रति लुकअप खोजे गए शार्ड 368 से घटाकर 4 किए, बाइट-समान परिणामों के साथ।"}},{id:"es-locust-migration",metric:"1.8M / month",domain:"Locust Load Test",summary:{en:"Migrated 1.8M searches/month to the private cluster with identical output, by load testing peak traffic with Locust and comparing both clusters before each switch.",hi:"पीक ट्रैफिक पर Locust से लोड टेस्टिंग कर और हर स्विच से पहले दोनों क्लस्टर के आउटपुट की तुलना करके 1.8M सर्च/माह को समान परिणामों के साथ निजी क्लस्टर में माइग्रेट किया।"}},{id:"shared-client-redirect",metric:"11 Workers → 1 Edit",domain:"Shared Library",summary:{en:"Moved 11 test workers off direct cluster access with 1 change instead of 13, by adding a redirect in a shared client library.",hi:"शेयर्ड क्लाइंट लाइब्रेरी में रीडायरेक्ट जोड़कर 13 के बजाय केवल 1 बदलाव के साथ 11 टेस्ट वर्कर्स को डायरेक्ट क्लस्टर एक्सेस से हटाया।"}},{id:"oncall-time-bound",metric:"58% Faster · 0 Loss",domain:"Reliability",summary:{en:"Removed the top on-call ticket driver (~17/year) and made lookups 58% faster, by adding a time bound validated on 9,758 items with zero data loss.",hi:"9,758 आइटम पर मान्य टाइम बाउंड जोड़कर प्रमुख ऑन-कॉल टिकट कारण (~17/वर्ष) समाप्त किया और शून्य डेटा हानि के साथ लुकअप 58% तेज़ किए।"}},{id:"io1-gp3-migration",metric:"~89% Storage Cut",domain:"AWS FinOps",summary:{en:"Lowered storage and IOPS cost ~89% with zero downtime, by migrating 12 nodes from io1 to gp3 in place under go/no-go latency limits.",hi:"गो/नो-गो विलंबता सीमाओं के भीतर 12 नोड्स को io1 से gp3 में इन-प्लेस माइग्रेट करके ज़ीरो डाउनटाइम के साथ स्टोरेज और IOPS लागत ~89% कम की।"}},{id:"s3-dynamodb-streams",metric:"40% Fewer S3 Calls",domain:"AWS Lambda",summary:{en:"Cut S3 requests 40% and stopped 2 recurring alarms, by removing a redundant S3 call and isolating per-record failures in a DynamoDB Streams pipeline.",hi:"अनावश्यक S3 कॉल हटाकर और DynamoDB Streams पाइपलाइन में प्रति-रिकॉर्ड विफलताओं को अलग करके S3 अनुरोध 40% कम किए और 2 आवर्ती अलार्म रोके।"}},{id:"sev3-ai-rca",metric:"AI First-Pass RCA",domain:"AI Agents",summary:{en:"Reduced on-call triage effort on every Sev-3 ticket, by setting up an AI agent that posts an automatic first-pass RCA comment with likely cause and next steps.",hi:"संभावित कारण और अगले कदमों के साथ स्वचालित फ़र्स्ट-पास RCA टिप्पणी पोस्ट करने वाला AI एजेंट स्थापित करके हर Sev-3 टिकट पर ऑन-कॉल ट्रायेज प्रयास कम किया।"}},{id:"cloudwatch-observability",metric:"0 False Tickets",domain:"CloudWatch",summary:{en:"Added 10+ ticketed alarms with 0 false tickets over a 60-day replay, plus 180-day performance dashboards.",hi:"60-दिवसीय रीप्ले पर 0 गलत टिकट के साथ 10+ टिकट किए गए अलार्म और 180-दिवसीय प्रदर्शन डैशबोर्ड जोड़े।"}},{id:"sev2-tls-cicd",metric:"Sev-2 & CI/CD Fix",domain:"Production Ops",summary:{en:"Resolved a Sev-2 production TLS certificate expiry with zero downtime, and unblocked a CI/CD pipeline that had not deployed to prod in over a year.",hi:"ज़ीरो डाउनटाइम के साथ Sev-2 प्रोडक्शन TLS प्रमाणपत्र समाप्ति हल की और एक साल से अधिक समय से रुकी CI/CD पाइपलाइन को अनब्लॉक किया।"}}],rn={eyebrow:{en:"EXPERIENCE & ENGINEERING IMPACT",hi:"अनुभव और इंजीनियरिंग प्रभाव"},heading:{en:"Building high-reliability cloud systems, fast search & AI tooling.",hi:"उच्च-विश्वसनीयता क्लाउड सिस्टम, तेज़ सर्च और AI टूलिंग का निर्माण।"},bio:{en:["I am Supriya Dutta, an SDE Intern at Amazon and Computer Science student at Chandigarh University focused on distributed search, serverless AWS infrastructure, observability, and AI-assisted reliability engineering.","In production, I have driven major cost and latency wins across Elasticsearch and AWS — cutting cluster costs by ~60%, reducing query latency by 83% (480 ms to 83 ms), migrating 12 nodes from io1 to gp3 for ~89% storage savings, and cutting S3 requests by 40% in DynamoDB Streams pipelines.","Beyond production infrastructure, I build autonomous SRE/FinOps agents in Java and Python, real-time AI vision tools for embedded hardware, and full-stack web applications."],hi:["मैं सुप्रिया दत्ता हूँ — Amazon में SDE इंटर्न और चंडीगढ़ विश्वविद्यालय में कंप्यूटर साइंस की छात्रा। मेरा कार्य वितरित सर्च, सर्वरलेस AWS इन्फ्रास्ट्रक्चर, ऑब्ज़र्वेबिलिटी और AI-सहायता प्राप्त विश्वसनीयता इंजीनियरिंग पर केंद्रित है।","प्रोडक्शन में मैंने Elasticsearch और AWS पर बड़े लागत और विलंबता सुधार किए हैं — क्लस्टर लागत ~60% घटाई, क्वेरी विलंबता 83% (480 ms से 83 ms) कम की, io1 से gp3 माइग्रेशन द्वारा ~89% स्टोरेज बचत हासिल की, और DynamoDB Streams पाइपलाइन में S3 अनुरोध 40% कम किए।","प्रोडक्शन इन्फ्रास्ट्रक्चर के साथ-साथ मैं Java और Python में स्वायत्त SRE/FinOps एजेंट, एम्बेडेड हार्डवेयर के लिए रीयल-टाइम AI विज़न टूल और फुल-स्टैक वेब एप्लिकेशन भी बनाती हूँ।"]},stats:[{id:"es-cost",value:"~60%",label:{en:"Elasticsearch cost cut",hi:"Elasticsearch लागत में कमी"},detail:{en:"Retired duplicate cluster across 365 days of logs",hi:"365 दिनों के लॉग मैपिंग से डुप्लिकेट क्लस्टर हटाया"},accentToken:"--color-accent-blue"},{id:"query-latency",value:"83%",label:{en:"Query latency drop",hi:"क्वेरी विलंबता में गिरावट"},detail:{en:"480 ms → 83 ms · Shards pruned 368 → 4",hi:"480 ms → 83 ms · शार्ड 368 → 4"},accentToken:"--color-accent-cyan"},{id:"storage-savings",value:"~89%",label:{en:"Storage & IOPS savings",hi:"स्टोरेज और IOPS बचत"},detail:{en:"12 nodes migrated io1 → gp3 with zero downtime",hi:"ज़ीरो डाउनटाइम के साथ 12 नोड्स io1 → gp3"},accentToken:"--color-accent-green"},{id:"s3-requests",value:"40%",label:{en:"S3 requests reduced",hi:"S3 अनुरोधों में कमी"},detail:{en:"DynamoDB Streams isolation + 2 alarms stopped",hi:"DynamoDB Streams आइसोलेशन + 2 अलार्म बंद"},accentToken:"--color-hologram-bottom"}],experienceTitle:{en:"Production Experience & Verified Outcomes",hi:"प्रोडक्शन अनुभव और प्रमाणित परिणाम"},experienceSubtitle:{en:"SDE Intern @ Amazon · LinkedIn Production Highlights",hi:"SDE इंटर्न @ Amazon · प्रोडक्शन उपलब्धियाँ"},experiences:Bl,skillGroups:Ol},ei="/Portfolio/",zl=[{id:"autonomous-sre-finops-agent",slug:"autonomous-sre-finops-agent",indexCode:"01",title:"Autonomous SRE & FinOps Agent",category:"Cloud & AI",year:"2026",role:{en:"Creator & Cloud AI Engineer",hi:"निर्माता एवं क्लाउड AI इंजीनियर"},summary:{en:"AI-powered autonomous SRE and FinOps agent built in Java that uses Gemini to analyze cloud telemetry, safely recommend and execute infrastructure actions, verify outcomes, and optimize cloud spend.",hi:"Java में निर्मित AI-संचालित स्वायत्त SRE और FinOps एजेंट जो क्लाउड टेलीमेट्री का विश्लेषण करने, सुरक्षित इन्फ्रास्ट्रक्चर कार्रवाइयों की सिफारिश व निष्पादन करने और क्लाउड लागत अनुकूलित करने के लिए Gemini का उपयोग करता है।"},challenge:{en:"Automate incident triage and cloud cost optimization without risking unsafe production mutations when telemetry signals spike.",hi:"टेलीमेट्री स्पाइक के दौरान असुरक्षित प्रोडक्शन बदलावों के जोखिम के बिना घटना ट्रायेज और क्लाउड लागत अनुकूलन को स्वचालित करना।"},solution:{en:"Designed a guarded action loop combining Gemini reasoning over telemetry traces, policy validation before execution, and post-action verification checks.",hi:"टेलीमेट्री ट्रेस पर Gemini तर्क, निष्पादन से पहले नीति सत्यापन और कार्रवाई के बाद परिणाम सत्यापन जांच को जोड़ने वाला सुरक्षित एक्शन लूप डिज़ाइन किया।"},metrics:[{label:{en:"Primary runtime",hi:"मुख्य रनटाइम"},value:"Java"},{label:{en:"AI reasoning",hi:"AI इंजन"},value:"Gemini"},{label:{en:"Workflow",hi:"कार्यप्रवाह"},value:"Verify Loop"}],stack:["Java","AI Agents","Gemini","FinOps","Cloud Telemetry"],accentToken:"--color-accent-orange",liveUrl:"https://github.com/SupriyaDutta167/autonomous-sre-finops-agent",repoUrl:"https://github.com/SupriyaDutta167/autonomous-sre-finops-agent",visualTheme:{imageUrl:`${ei}images/projects/sre-finops-agent.jpg`,accentName:"orange",pattern:"telemetry-nodes",primaryToken:"--color-accent-orange",secondaryToken:"--color-accent-cyan",surfaceToken:"--color-bg-hero",thumbnailAlt:{en:"Autonomous SRE and FinOps agent telemetry decision graph",hi:"स्वायत्त SRE और FinOps एजेंट टेलीमेट्री निर्णय ग्राफ़"},svgViewBox:"0 0 640 400",gallery:[{id:"sre-frame-1",title:{en:"Telemetry Analysis Graph",hi:"टेलीमेट्री विश्लेषण ग्राफ़"},caption:{en:"Ingests cloud metrics and anomalies into structured Gemini RCA context.",hi:"क्लाउड मेट्रिक्स और विसंगतियों को संरचित Gemini RCA संदर्भ में संसाधित करता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"RCA + FinOps",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-cyan"},{id:"sre-frame-2",title:{en:"Guarded Execution Pipeline",hi:"सुरक्षित निष्पादन पाइपलाइन"},caption:{en:"Validates action safety constraints before applying infrastructure changes.",hi:"इन्फ्रास्ट्रक्चर बदलाव लागू करने से पहले सुरक्षा बाधाओं की पुष्टि करता है।"},variant:"architecture",aspectRatio:"16/10",highlightMetric:"Safe Guardrails",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-green"},{id:"sre-frame-3",title:{en:"Outcome Verification Loop",hi:"परिणाम सत्यापन लूप"},caption:{en:"Confirms latency, error rates, and cost deltas after remediation.",hi:"सुधार के बाद विलंबता, त्रुटि दर और लागत में अंतर की पुष्टि करता है।"},variant:"render",aspectRatio:"4/3",highlightMetric:"Closed-Loop",primaryToken:"--color-accent-cyan",secondaryToken:"--color-text-cobalt"}]}},{id:"microplastic-detector",slug:"microplastic-detector",indexCode:"02",title:"MicroplasticDetector (AI + ESP32-CAM)",category:"Cloud & AI",year:"2026",role:{en:"Full-Stack & AI Vision Developer",hi:"फुल-स्टैक एवं AI विज़न डेवलपर"},summary:{en:"AI-powered microplastic detector supporting live video feeds (ESP32-CAM, microscopic, or phone cameras) and image uploads. Built with Flask + React to analyze water quality, log data, and alert on unsafe levels.",hi:"लाइव वीडियो फ़ीड (ESP32-CAM, माइक्रोस्कोपिक या फोन कैमरा) और इमेज अपलोड सपोर्ट वाला AI माइक्रोप्लास्टिक डिटेक्टर। Flask + React से निर्मित, जो पानी की गुणवत्ता का विश्लेषण कर अलर्ट भेजता है।"},challenge:{en:"Process heterogeneous camera streams in real time while maintaining accurate particle detection logs and instant safety threshold alerts.",hi:"सटीक कण पहचान लॉग और त्वरित सुरक्षा सीमा अलर्ट बनाए रखते हुए विभिन्न कैमरा स्ट्रीम को रीयल-टाइम में प्रोसेस करना।"},solution:{en:"Built a Flask computer-vision inference backend paired with a responsive React monitoring dashboard supporting ESP32-CAM streams, uploads, and threshold logs.",hi:"ESP32-CAM स्ट्रीम, अपलोड और थ्रेशोल्ड लॉग का समर्थन करने वाले रिस्पॉन्सिव React डैशबोर्ड के साथ Flask कंप्यूटर-विज़न बैकएंड तैयार किया।"},metrics:[{label:{en:"GitHub stars",hi:"GitHub स्टार्स"},value:"2 ★"},{label:{en:"Hardware",hi:"हार्डवेयर"},value:"ESP32-CAM"},{label:{en:"Stack",hi:"तकनीकी स्टैक"},value:"Flask + React"}],stack:["Python","Flask","React","JavaScript","ESP32-CAM"],accentToken:"--color-accent-cyan",liveUrl:"https://github.com/SupriyaDutta167/MicroplasticDetector",repoUrl:"https://github.com/SupriyaDutta167/MicroplasticDetector",visualTheme:{imageUrl:`${ei}images/projects/microplastic-detector.jpg`,accentName:"cyan",pattern:"shader-grid",primaryToken:"--color-accent-cyan",secondaryToken:"--color-accent-green",surfaceToken:"--color-bg-elevated-dark",thumbnailAlt:{en:"AI water quality and microplastic particle detection stream visualization",hi:"AI जल गुणवत्ता और माइक्रोप्लास्टिक कण पहचान विज़ुअलाइज़ेशन"},svgViewBox:"0 0 640 400",gallery:[{id:"mp-frame-1",title:{en:"Live Camera Particle Feed",hi:"लाइव कैमरा कण फ़ीड"},caption:{en:"Supports ESP32-CAM, microscopic optics, and mobile camera video streams.",hi:"ESP32-CAM, माइक्रोस्कोपिक लेंस और मोबाइल कैमरा वीडियो स्ट्रीम का समर्थन।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Live Stream",primaryToken:"--color-accent-cyan",secondaryToken:"--color-accent-blue"},{id:"mp-frame-2",title:{en:"Threshold Alert Pipeline",hi:"थ्रेशोल्ड अलर्ट पाइपलाइन"},caption:{en:"Logs water-quality readings and fires alerts when counts exceed safe limits.",hi:"जल-गुणवत्ता रीडिंग लॉग करता है और सुरक्षित सीमा पार होने पर अलर्ट भेजता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"Water Alerting",primaryToken:"--color-accent-green",secondaryToken:"--color-hologram-bottom"},{id:"mp-frame-3",title:{en:"Flask + React Architecture",hi:"Flask + React आर्किटेक्चर"},caption:{en:"Clean API boundary between Python inference endpoints and React UI.",hi:"Python इन्फरेंस एंडपॉइंट्स और React UI के बीच स्पष्ट API संरचना।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Dual Input",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-cyan"}]}},{id:"seat-booking-system",slug:"seat-booking-system",indexCode:"03",title:"Seat Booking System",category:"Full-Stack",year:"2026",role:{en:"Full-Stack Developer (Wissen Challenge)",hi:"फुल-स्टैक डेवलपर (Wissen चैलेंज)"},summary:{en:"Interactive seat reservation web application built for the Wissen AI coding challenge, deployed live on Vercel with responsive layout selection and instant booking feedback.",hi:"Wissen AI कोडिंग चैलेंज के लिए निर्मित इंटरैक्टिव सीट आरक्षण वेब एप्लिकेशन, रिस्पॉन्सिव सीट चयन और त्वरित बुकिंग प्रतिक्रिया के साथ Vercel पर लाइव।"},challenge:{en:"Deliver an intuitive multi-row seat selection experience with deterministic state transitions and zero double-booking edge cases.",hi:"बिना डबल-बुकिंग त्रुटियों के स्पष्ट मल्टी-रो सीट चयन अनुभव और त्वरित स्टेट अपडेट प्रदान करना।"},solution:{en:"Implemented clean seat state management, visual availability indicators, and fast Vercel deployment for instant interactive testing.",hi:"स्वच्छ सीट स्टेट प्रबंधन, विज़ुअल उपलब्धता संकेतक और त्वरित इंटरैक्टिव परीक्षण के लिए Vercel परिनियोजन लागू किया।"},metrics:[{label:{en:"Deployment",hi:"परिनियोजन"},value:"Vercel Live"},{label:{en:"Challenge",hi:"चैलेंज"},value:"Wissen AI"},{label:{en:"Language",hi:"भाषा"},value:"JavaScript"}],stack:["JavaScript","React","Vercel","State Management"],accentToken:"--color-accent-green",liveUrl:"https://seat-booking-system-beta.vercel.app",repoUrl:"https://github.com/SupriyaDutta167/Seat-Booking-System",visualTheme:{imageUrl:`${ei}images/projects/seat-booking-system.jpg`,accentName:"green",pattern:"kinetic-wave",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-gold",surfaceToken:"--color-bg-secondary",thumbnailAlt:{en:"Interactive seat map grid and reservation workflow preview",hi:"इंटरैक्टिव सीट मैप ग्रिड और आरक्षण कार्यप्रवाह पूर्वावलोकन"},svgViewBox:"0 0 640 400",gallery:[{id:"seat-frame-1",title:{en:"Interactive Seat Matrix",hi:"इंटरैक्टिव सीट मैट्रिक्स"},caption:{en:"Color-coded available, selected, and reserved seats with keyboard clarity.",hi:"उपलब्ध, चयनित और आरक्षित सीटों का स्पष्ट रंग-संकेतित दृश्य।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Live Demo",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-blue"},{id:"seat-frame-2",title:{en:"Reservation State Machine",hi:"आरक्षण स्टेट मशीन"},caption:{en:"Prevents conflicting bookings with atomic client-side confirmation.",hi:"स्पष्ट कन्फर्मेशन के साथ विरोधाभासी बुकिंग को रोकता है।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"Conflict-Free",primaryToken:"--color-accent-cyan",secondaryToken:"--color-text-cobalt"},{id:"seat-frame-3",title:{en:"Vercel Edge Preview",hi:"Vercel एज प्रीव्यू"},caption:{en:"Publicly hosted live demo ready for immediate evaluation.",hi:"त्वरित मूल्यांकन के लिए सार्वजनिक रूप से होस्ट किया गया लाइव डेमो।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Fast Load",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-green"}]}},{id:"globacart-ecommerce",slug:"globacart-ecommerce",indexCode:"04",title:"GlobaCart E-Commerce Platform",category:"Full-Stack",year:"2025",role:{en:"Backend & Full-Stack Engineer",hi:"बैकएंड और फुल-स्टैक इंजीनियर"},summary:{en:"Spring Boot-based e-commerce backend application managing products, users, and orders with RESTful APIs, JPA persistence, and secure authentication.",hi:"उत्पादों, उपयोगकर्ताओं और ऑर्डर के प्रबंधन के लिए RESTful API, JPA परसिस्टेंस और सुरक्षित प्रमाणीकरण के साथ Spring Boot आधारित ई-कॉमर्स बैकएंड एप्लिकेशन।"},challenge:{en:"Model relational product catalogs, user sessions, and transactional order workflows cleanly across modular REST endpoints.",hi:"मॉड्यूलर REST एंडपॉइंट्स पर रिलेशनल उत्पाद कैटलॉग, उपयोगकर्ता सत्र और ऑर्डर वर्कफ़्लो को स्वच्छता से मॉडल करना।"},solution:{en:"Built layered Spring Boot controllers, services, and JPA repositories with structured authentication and extensible order-processing APIs.",hi:"संरचित प्रमाणीकरण और विस्तार योग्य ऑर्डर-प्रोसेसिंग API के साथ लेयर्ड Spring Boot कंट्रोलर, सेवाएँ और JPA रिपॉज़िटरी बनाई।"},metrics:[{label:{en:"Framework",hi:"फ्रेमवर्क"},value:"Spring Boot"},{label:{en:"Data layer",hi:"डेटा लेयर"},value:"JPA / SQL"},{label:{en:"API style",hi:"API शैली"},value:"REST + Auth"}],stack:["Java","Spring Boot","JPA","REST API","JavaScript"],accentToken:"--color-accent-gold",liveUrl:"https://github.com/SupriyaDutta167/GlobaCart",repoUrl:"https://github.com/SupriyaDutta167/GlobaCart",visualTheme:{imageUrl:`${ei}images/projects/globacart-platform.jpg`,accentName:"gold",pattern:"hologram-mesh",primaryToken:"--color-accent-gold",secondaryToken:"--color-accent-orange",surfaceToken:"--color-bg-hero",thumbnailAlt:{en:"GlobaCart Spring Boot REST and JPA service topology diagram",hi:"GlobaCart Spring Boot REST और JPA सेवा संरचना आरेख"},svgViewBox:"0 0 640 400",gallery:[{id:"gc-frame-1",title:{en:"Spring Boot Service Layers",hi:"Spring Boot सेवा स्तर"},caption:{en:"Controller, service, and JPA persistence separation for clean maintainability.",hi:"आसान रखरखाव के लिए कंट्रोलर, सर्विस और JPA लेयर का पृथक्करण।"},variant:"architecture",aspectRatio:"16/10",highlightMetric:"RESTful",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-cyan"},{id:"gc-frame-2",title:{en:"Product & Order Entities",hi:"उत्पाद और ऑर्डर मॉडल"},caption:{en:"Relational JPA schema linking inventory, user accounts, and order records.",hi:"इन्वेंटरी, उपयोगकर्ता खातों और ऑर्डर रिकॉर्ड को जोड़ने वाला JPA स्कीमा।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"JPA Schema",primaryToken:"--color-accent-blue",secondaryToken:"--color-text-cobalt"},{id:"gc-frame-3",title:{en:"Authenticated Checkout API",hi:"प्रमाणीकृत चेकआउट API"},caption:{en:"Token-verified endpoints safeguarding user profiles and order history.",hi:"उपयोगकर्ता प्रोफ़ाइल और ऑर्डर इतिहास की सुरक्षा करने वाले सत्यापित एंडपॉइंट्स।"},variant:"telemetry",aspectRatio:"4/3",highlightMetric:"Secure Auth",primaryToken:"--color-accent-green",secondaryToken:"--color-accent-blue"}]}},{id:"automated-job-notifier",slug:"automated-job-notifier",indexCode:"05",title:"Automated Job Notifier",category:"ML & Systems",year:"2026",role:{en:"Python Automation Developer",hi:"Python ऑटोमेशन डेवलपर"},summary:{en:"Python automation service that continuously tracks relevant engineering job openings and dispatches instant, formatted Telegram alerts.",hi:"Python ऑटोमेशन सेवा जो प्रासंगिक इंजीनियरिंग नौकरी के अवसरों को लगातार ट्रैक करती है और तुरंत स्वरूपित Telegram अलर्ट भेजती है।"},challenge:{en:"Avoid missed opportunities and noisy duplicate alerts across frequent polling runs.",hi:"बार-बार पोलिंग के दौरान छूटे हुए अवसरों और दोहराए गए शोर वाले अलर्ट से बचना।"},solution:{en:"Implemented scheduled Python scraping/fetching with deduplication state and clean Telegram Bot API notifications.",hi:"डिडुप्लिकेशन स्टेट और स्पष्ट Telegram Bot API सूचनाओं के साथ शेड्यूल्ड Python फेचिंग लागू की।"},metrics:[{label:{en:"Language",hi:"भाषा"},value:"Python"},{label:{en:"Channel",hi:"माध्यम"},value:"Telegram Bot"},{label:{en:"GitHub stars",hi:"GitHub स्टार्स"},value:"1 ★"}],stack:["Python","Telegram API","Automation","Deduplication"],accentToken:"--color-accent-coral",liveUrl:"https://github.com/SupriyaDutta167/Job-Notifier",repoUrl:"https://github.com/SupriyaDutta167/Job-Notifier",visualTheme:{imageUrl:`${ei}images/projects/job-notifier.jpg`,accentName:"coral",pattern:"audio-spectrum",primaryToken:"--color-accent-coral",secondaryToken:"--color-accent-sky",surfaceToken:"--color-bg-tertiary",thumbnailAlt:{en:"Automated Python job polling and Telegram dispatch pipeline",hi:"स्वचालित Python जॉब पोलिंग और Telegram अलर्ट पाइपलाइन"},svgViewBox:"0 0 640 400",gallery:[{id:"jn-frame-1",title:{en:"Polling & Filter Pipeline",hi:"पोलिंग और फ़िल्टर पाइपलाइन"},caption:{en:"Extracts matching listings and filters out previously seen postings.",hi:"उपयुक्त अवसरों को निकालता है और पहले देखे गए पदों को फ़िल्टर करता है।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"0 Duplicates",primaryToken:"--color-text-cobalt",secondaryToken:"--color-accent-cyan"},{id:"jn-frame-2",title:{en:"Instant Telegram Dispatch",hi:"त्वरित Telegram संदेश"},caption:{en:"Delivers concise role links and metadata directly to Telegram.",hi:"सीधे Telegram पर संक्षिप्त भूमिका लिंक और विवरण भेजता है।"},variant:"render",aspectRatio:"16/10",highlightMetric:"Real-Time",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-green"},{id:"jn-frame-3",title:{en:"Lightweight Worker Loop",hi:"हल्का वर्कर लूप"},caption:{en:"Minimal Python footprint designed for reliable unattended runs.",hi:"विश्वसनीय स्वचालित संचालन के लिए न्यूनतम Python संसाधन उपयोग।"},variant:"architecture",aspectRatio:"4/3",highlightMetric:"Python 3",primaryToken:"--color-accent-cyan",secondaryToken:"--color-hologram-bottom"}]}},{id:"realtime-news-classification",slug:"realtime-news-classification",indexCode:"06",title:"Real-Time News Classification",category:"ML & Systems",year:"2025",role:{en:"Machine Learning Developer",hi:"मशीन लर्निंग डेवलपर"},summary:{en:"Fast article categorization pipeline using TF-IDF feature extraction, NLP preprocessing, and Logistic Regression with comprehensive model evaluation for dynamic content filtering.",hi:"गतिशील सामग्री फ़िल्टरिंग के लिए TF-IDF फ़ीचर निष्कर्षण, NLP प्रीप्रोसेसिंग और लॉजिस्टिक रिग्रेशन का उपयोग करने वाली तेज़ समाचार वर्गीकरण पाइपलाइन।"},challenge:{en:"Classify incoming news streams with low inference overhead compared to heavy transformer baselines.",hi:"भारी ट्रांसफ़ॉर्मर मॉडलों की तुलना में कम कंप्यूट लागत के साथ आने वाली समाचार स्ट्रीम को वर्गीकृत करना।"},solution:{en:"Engineered a reproducible Python + scikit-learn TF-IDF and Logistic Regression workflow achieving high accuracy and rapid inference.",hi:"उच्च सटीकता और तेज़ इन्फरेंस प्राप्त करने वाला Python + scikit-learn TF-IDF और लॉजिस्टिक रिग्रेशन वर्कफ़्लो तैयार किया।"},metrics:[{label:{en:"Vectorizer",hi:"वेक्टराइज़र"},value:"TF-IDF"},{label:{en:"Classifier",hi:"मॉडल"},value:"LogReg"},{label:{en:"Runtime",hi:"रनटाइम"},value:"Low-Latency"}],stack:["Python","TF-IDF","Logistic Regression","NLP","Jupyter"],accentToken:"--color-accent-blue",liveUrl:"https://github.com/SupriyaDutta167/Real-Time-News-Classification-Using-Logistic-Regression-and-Traditional-Machine-Learning-Techniques",repoUrl:"https://github.com/SupriyaDutta167/Real-Time-News-Classification-Using-Logistic-Regression-and-Traditional-Machine-Learning-Techniques",visualTheme:{imageUrl:`${ei}images/projects/news-classification.jpg`,accentName:"blue",pattern:"arcade-physics",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-green",surfaceToken:"--color-surface-primary",thumbnailAlt:{en:"TF-IDF feature matrix and Logistic Regression classification accuracy visual",hi:"TF-IDF फ़ीचर मैट्रिक्स और लॉजिस्टिक रिग्रेशन वर्गीकरण दृश्य"},svgViewBox:"0 0 640 400",gallery:[{id:"nc-frame-1",title:{en:"NLP Preprocessing & TF-IDF",hi:"NLP प्रीप्रोसेसिंग और TF-IDF"},caption:{en:"Tokenization, stopword cleanup, and weighted n-gram term matrices.",hi:"टोकनाइज़ेशन, स्टॉपवर्ड सफ़ाई और भारित n-gram शब्द मैट्रिक्स।"},variant:"wireframe",aspectRatio:"16/10",highlightMetric:"TF-IDF",primaryToken:"--color-accent-blue",secondaryToken:"--color-accent-cyan"},{id:"nc-frame-2",title:{en:"Model Evaluation Metrics",hi:"मॉडल मूल्यांकन मेट्रिक्स"},caption:{en:"Confusion matrices, precision-recall curves, and multi-class F1 scores.",hi:"कन्फ्यूज़न मैट्रिक्स, प्रिसिज़न-रिकॉल वक्र और मल्टी-क्लास F1 स्कोर।"},variant:"telemetry",aspectRatio:"16/10",highlightMetric:"Benchmarked",primaryToken:"--color-accent-green",secondaryToken:"--color-text-cobalt"},{id:"nc-frame-3",title:{en:"Fast Category Routing",hi:"तेज़ श्रेणी रूटिंग"},caption:{en:"Lightweight classifier built for real-time article tagging pipelines.",hi:"रीयल-टाइम लेख टैगिंग पाइपलाइनों के लिए निर्मित हल्का क्लासिफ़ायर।"},variant:"render",aspectRatio:"4/3",highlightMetric:"MIT License",primaryToken:"--color-hologram-bottom",secondaryToken:"--color-accent-blue"}]}}],Jo=[{id:"linkedin",label:"LinkedIn",handle:"in/dsupriya167",href:"https://www.linkedin.com/in/dsupriya167/",ariaLabel:{en:"Connect with Supriya Dutta on LinkedIn (opens in new tab)",hi:"LinkedIn पर सुप्रिया दत्ता से जुड़ें (नए टैब में खुलता है)"},external:!0,placements:["about","contact","footer"]},{id:"github",label:"GitHub",handle:"@SupriyaDutta167",href:"https://github.com/SupriyaDutta167",ariaLabel:{en:"Visit Supriya Dutta on GitHub (opens in new tab)",hi:"GitHub पर सुप्रिया दत्ता की प्रोफ़ाइल देखें (नए टैब में खुलता है)"},external:!0,placements:["about","contact","footer"]},{id:"awwwards",label:"Seat Booking (Live)",handle:"seat-booking-system-beta",href:"https://seat-booking-system-beta.vercel.app",ariaLabel:{en:"Open Seat Booking System live demo on Vercel (opens in new tab)",hi:"Vercel पर सीट बुकिंग सिस्टम लाइव डेमो खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]},{id:"codepen",label:"FriendsGram (Live)",handle:"social-media-app",href:"https://social-media-app-two-kappa.vercel.app",ariaLabel:{en:"Open FriendsGram live web application (opens in new tab)",hi:"FriendsGram लाइव वेब एप्लिकेशन खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]},{id:"twitter",label:"To-Do App (Live)",handle:"to-do-app-gamma-ebon",href:"https://to-do-app-gamma-ebon.vercel.app",ariaLabel:{en:"Open To-Do App live web application (opens in new tab)",hi:"To-Do App लाइव वेब एप्लिकेशन खोलें (नए टैब में खुलता है)"},external:!0,placements:["contact","footer"]}],Mt={eyebrow:{en:"START A CONVERSATION",hi:"संपर्क शुरू करें"},heading:{en:"Let us engineer reliable cloud & AI systems together.",hi:"आइए साथ मिलकर विश्वसनीय क्लाउड और AI सिस्टम बनाएँ।"},description:{en:"Interested in collaborating on AWS architectures, Elasticsearch optimization, AI SRE agents, or full-stack engineering? Send a brief note or connect via LinkedIn and GitHub.",hi:"AWS आर्किटेक्चर, Elasticsearch अनुकूलन, AI SRE एजेंट या फुल-स्टैक इंजीनियरिंग पर सहयोग करना चाहते हैं? संक्षिप्त संदेश भेजें या LinkedIn व GitHub पर जुड़ें।"},fields:{nameLabel:{en:"Your name",hi:"आपका नाम"},namePlaceholder:{en:"Aarav Sharma",hi:"आरव शर्मा"},emailLabel:{en:"Email address",hi:"ईमेल पता"},emailPlaceholder:{en:"aarav@company.example",hi:"aarav@company.example"},scopeLabel:{en:"Focus area",hi:"मुख्य विषय"},scopeOptions:[{value:"cloud-sre",label:{en:"AWS Serverless & SRE Reliability",hi:"AWS सर्वरलेस और SRE विश्वसनीयता"}},{value:"search-finops",label:{en:"Elasticsearch & Cloud FinOps",hi:"Elasticsearch और क्लाउड FinOps"}},{value:"ai-agents",label:{en:"AI Agents & Automated RCA",hi:"AI एजेंट और स्वचालित RCA"}},{value:"fullstack-web",label:{en:"Full-Stack / WebGL Engineering",hi:"फुल-स्टैक / WebGL इंजीनियरिंग"}}],messageLabel:{en:"Project or role details",hi:"प्रोजेक्ट या भूमिका का विवरण"},messagePlaceholder:{en:"Share your team, technical stack, or problem statement.",hi:"अपनी टीम, तकनीकी स्टैक या समस्या का संक्षिप्त विवरण साझा करें।"}},submitLabel:{en:"Send inquiry",hi:"संदेश भेजें"},submittingLabel:{en:"Sending message…",hi:"संदेश भेजा जा रहा है…"},successMessage:{en:"Thanks for reaching out — your message has been queued and Supriya will reply shortly.",hi:"संपर्क करने के लिए धन्यवाद — आपका संदेश प्राप्त हो गया है और सुप्रिया शीघ्र उत्तर देंगी।"},validationErrors:{nameRequired:{en:"Please enter your name so I know who to reply to.",hi:"कृपया अपना नाम दर्ज करें।"},emailInvalid:{en:"Please enter a valid email address.",hi:"कृपया एक मान्य ईमेल पता दर्ज करें।"},messageTooShort:{en:"Please share at least a short sentence about your inquiry.",hi:"कृपया अपने संदेश के बारे में कम से कम एक छोटा वाक्य लिखें।"}}};function Gl(i){let e=2166136261;for(let t=0;t<i.length;t+=1)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Yn(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ga(i="brand-mark__svg"){return`
    <svg class="${Yn(i)}" viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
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
  `.trim()}function Hl(i="about-emblem__svg"){return`
    <svg class="${Yn(i)}" viewBox="0 0 320 320" width="320" height="320" fill="none" role="img" aria-label="Holographic architectural emblem">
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
  `.trim()}function va(i="webgl",e="holo-badge__svg"){const t=i==="node"?"var(--color-accent-green)":i==="audio"||i==="motion"?"var(--color-accent-cyan)":i==="shader"?"var(--color-accent-blue)":"var(--color-accent-cyan)",n={webgl:`<polygon points="20,9 30,15 30,25 20,31 10,25 10,15" stroke="${t}" stroke-width="1.6" fill="var(--color-accent-blue)" fill-opacity="0.2" /><polyline points="10,15 20,21 30,15" stroke="var(--color-background-mist)" stroke-width="1.4" /><line x1="20" y1="21" x2="20" y2="31" stroke="var(--color-background-mist)" stroke-width="1.4" />`,node:`<circle cx="20" cy="12" r="2.6" fill="${t}" /><circle cx="12" cy="26" r="2.6" fill="var(--color-background-mist)" /><circle cx="28" cy="26" r="2.6" fill="var(--color-background-mist)" /><path d="M20 14.5L13.5 24M20 14.5L26.5 24M14.5 26H25.5" stroke="${t}" stroke-width="1.5" />`,audio:`<path d="M9 20h3l2.5-6 3.5 12 3.5-10 2.5 4h7" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,motion:`<path d="M9 22c3.5-7 7.5-7 11 0s7.5 7 11 0" stroke="${t}" stroke-width="1.8" stroke-linecap="round" /><circle cx="20" cy="20" r="2.4" fill="var(--color-background-mist)" />`,shader:`<circle cx="20" cy="20" r="8" stroke="${t}" stroke-width="1.6" /><ellipse cx="20" cy="20" rx="12" ry="4.5" transform="rotate(-28 20 20)" stroke="var(--color-background-mist)" stroke-width="1.3" />`};return`
    <svg class="${Yn(e)}" viewBox="0 0 40 40" width="32" height="32" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="var(--color-background-navy)" stroke="${t}" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="20" cy="20" r="14.5" stroke="var(--color-background-mist)" stroke-opacity="0.2" stroke-dasharray="2 3" />
      ${n[i]}
    </svg>
  `.trim()}function _a(i,e="tech-chip__icon"){const t=i.toLowerCase();let n="";return t.includes("three")||t.includes("webgl")||t.includes("3d")?n=`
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
    <svg class="${Yn(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      ${n}
    </svg>
  `.trim()}function Ko(i){return i==="email"?"mail":i}function at(i,e="ui-icon"){const t={"arrow-right":'<path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"arrow-up":'<path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"arrow-up-right":'<path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"sound-on":'<path d="M4 10v4h4l5 4V6l-5 4H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16.5 9.2a4.2 4.2 0 010 5.6M19 7a7.5 7.5 0 010 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',"sound-off":'<path d="M4 10v4h4l5 4V6l-5 4H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',menu:'<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />',close:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />',copy:'<rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.8" /><path d="M5 15H4.5A2.5 2.5 0 012 12.5v-8A2.5 2.5 0 014.5 2h8A2.5 2.5 0 0115 4.5V5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',check:'<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />',globe:'<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" /><ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" stroke-width="1.5" /><path d="M3.5 9h17M3.5 15h17" stroke="currentColor" stroke-width="1.5" />',play:'<polygon points="7,5 19,12 7,19" fill="currentColor" />',pause:'<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />',github:'<path d="M9 19c-4.5 1.4-4.5-2.3-6.3-2.8M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />',linkedin:'<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M7.5 10.5v6M7.5 7.5v.1M11.5 16.5v-3.5a2.5 2.5 0 015 0v3.5M11.5 10.5v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',twitter:'<path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',awwwards:'<path d="M4 17L8.5 7l3.5 7 3.5-7L20 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',codepen:'<polygon points="12,3 21,8.5 21,15.5 12,21 3,15.5 3,8.5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" /><polyline points="3,8.5 12,14 21,8.5" stroke="currentColor" stroke-width="1.5" /><polyline points="3,15.5 12,10 21,15.5" stroke="currentColor" stroke-width="1.5" />',mail:'<rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />',filter:'<path d="M4 6h16l-6 7v5l-4 2v-7L4 6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />',reset:'<path d="M4 12a8 8 0 102.3-5.6L4 8.7M4 4v4.7h4.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',"chevron-left":'<path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',"chevron-right":'<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />',sun:'<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8" /><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />',moon:'<path d="M20 14.5A8 8 0 019.5 4a7.5 7.5 0 1010.5 10.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />'};return`
    <svg class="${Yn(e)}" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      ${t[i]}
    </svg>
  `.trim()}function Tr(i){const{projectId:e,pattern:t,variant:n="thumb",primaryToken:s="--color-accent-blue",secondaryToken:r="--color-accent-cyan",badgeText:a,altText:o}=i,l=Gl(`${e}:${t}:${n}`),c=`dh-art-${l.toString(36)}`,h=`var(${s})`,d=`var(${r})`,f=a??(n==="render"?"PASS 01 // RENDER":n==="wireframe"?"PASS 02 // WIREFRAME":n==="telemetry"?"PASS 03 // TELEMETRY":n==="architecture"?"PASS 02 // TOPOLOGY":`${t.toUpperCase()}`),p=[];for(let m=40;m<=600;m+=40)p.push(`<line x1="${m}" y1="24" x2="${m}" y2="376" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`);for(let m=32;m<=368;m+=32)p.push(`<line x1="24" y1="${m}" x2="616" y2="${m}" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`);let g="";const v=n==="wireframe"?290:n==="telemetry"?350:320;if(t==="hologram-mesh"||t==="shader-grid"){const m=[],u=n==="wireframe"?12:n==="telemetry"?-10:0;for(let M=0;M<6;M+=1){const S=220+M*18,x=22+M%3*8+u,P=`M 64 ${S} Q 192 ${S-x} 320 ${S} T 576 ${S+(M%2===0?10:-10)}`;m.push(`<path d="${P}" stroke="${d}" stroke-opacity="${(.28+M*.11).toFixed(2)}" stroke-width="1.8" fill="none" />`)}g=`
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
      ${[{x:140,y:146,r:20},{x:320,y:112,r:28},{x:500,y:152,r:20},{x:224,y:246,r:19},{x:422,y:248,r:22}].map((u,M)=>`
        <circle cx="${u.x}" cy="${u.y}" r="${u.r+10}" fill="${h}" fill-opacity="0.14" />
        <circle cx="${u.x}" cy="${u.y}" r="${u.r}" fill="var(--color-background-navy)" stroke="${M===1?h:"var(--color-background-mist)"}" stroke-width="2" />
        <circle cx="${u.x}" cy="${u.y}" r="5" fill="${M%2===0?h:d}" />
      `).join("")}
      <rect x="96" y="302" width="448" height="34" rx="12" fill="var(--color-background-navy)" fill-opacity="0.78" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      ${Array.from({length:18},(u,M)=>{const S=8+(l+M*11)%16;return`<rect x="${120+M*22}" y="${328-S}" width="11" height="${S}" rx="3" fill="${M%3===0?h:d}" fill-opacity="0.88" />`}).join("")}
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
    `;else if(t==="audio-spectrum"){const m=Array.from({length:24},(u,M)=>{const S=28+(l+M*17)%108,x=96+M*19,P=248-S,w=M%3===0?h:d;return`<rect x="${x}" y="${P}" width="11" height="${S}" rx="5" fill="${w}" fill-opacity="0.82" />`}).join("");g=`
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
    <svg class="project-art__svg" viewBox="0 0 640 400" width="640" height="400" fill="none" role="img" aria-label="${Yn(o??`${e} ${t} visual preview`)}">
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
      <text x="58" y="42" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="11.5" letter-spacing="0.06em">${Yn(f)}</text>
      <text x="606" y="42" text-anchor="end" fill="var(--color-background-ice)" fill-opacity="0.8" font-family="var(--font-mono)" font-size="11.5">DH // 0${l%9+1}</text>
    </svg>
  `.trim()}const Vl={webgl:"webgl",nodejs:"node",motion:"motion"};class Wl{sectionEl;eyebrowTextEl;headingEl;bioWrapEl;statsGridEl;experienceTitleEl;experienceSubEl;experienceGridEl;tabsTitleEl;tabListEl;panelsWrapEl;locale;activeGroupIndex=0;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="about",this.sectionEl.className="section about",this.sectionEl.setAttribute("aria-labelledby","about-heading");const n=document.createElement("div");n.className="container";const s=document.createElement("div");s.className="section-header";const r=document.createElement("span");r.className="eyebrow eyebrow--on-dark";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),r.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="about-heading",this.headingEl.className="section-title section-title--on-dark",s.append(r,this.headingEl);const o=document.createElement("div");o.className="about__grid";const l=document.createElement("article");l.className="about__bio-card",this.bioWrapEl=document.createElement("div"),this.bioWrapEl.className="about__bio-list";const c=document.createElement("div");c.className="about__highlights";const h=document.createElement("span");h.className="about__highlight-pill",h.dataset.role="location-pill";const d=document.createElement("span");d.className="about__highlight-pill",d.textContent="AWS · Elasticsearch · Python · Java · AI Agents",c.append(h,d),this.statsGridEl=document.createElement("div"),this.statsGridEl.className="about__stats",l.append(this.bioWrapEl,c,this.statsGridEl);const f=document.createElement("div");f.className="about__visual-col";const p=document.createElement("div");p.className="about__emblem-card",p.innerHTML=Hl(),f.appendChild(p),o.append(l,f);const g=document.createElement("div");g.className="experience-panel";const v=document.createElement("div");v.className="experience-panel__header",this.experienceTitleEl=document.createElement("h3"),this.experienceTitleEl.className="experience-panel__title",this.experienceSubEl=document.createElement("p"),this.experienceSubEl.className="experience-panel__subtitle",v.append(this.experienceTitleEl,this.experienceSubEl),this.experienceGridEl=document.createElement("div"),this.experienceGridEl.className="experience-grid",g.append(v,this.experienceGridEl);const m=document.createElement("div");m.id="lab",m.className="skill-tabs";const u=document.createElement("div");u.className="skill-tabs__header",this.tabsTitleEl=document.createElement("h3"),this.tabsTitleEl.className="skill-tabs__title",this.tabListEl=document.createElement("div"),this.tabListEl.className="skill-tabs__list",this.tabListEl.setAttribute("role","tablist"),u.append(this.tabsTitleEl,this.tabListEl),this.panelsWrapEl=document.createElement("div"),m.append(u,this.panelsWrapEl),n.append(s,o,g,m),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.render()}setLocale(e){this.locale=e,this.render()}selectGroup(e,t=!1){const n=rn.skillGroups;n.length!==0&&(this.activeGroupIndex=(e%n.length+n.length)%n.length,this.options.onSelectTabSound?.(),this.renderTabs(t))}render(){this.eyebrowTextEl.textContent=rn.eyebrow[this.locale],this.headingEl.textContent=rn.heading[this.locale];const e=this.sectionEl.querySelector('[data-role="location-pill"]');e&&(e.textContent=mt.location[this.locale]),this.bioWrapEl.innerHTML="",rn.bio[this.locale].forEach((s,r)=>{const a=document.createElement("p");a.className=r===0?"about__bio-lead":"about__bio-copy",r>0&&(a.style.marginTop="var(--space-4)"),a.textContent=s,this.bioWrapEl.appendChild(a)}),this.statsGridEl.innerHTML="";const t=["orange","cyan","green","gold"];rn.stats.forEach((s,r)=>{const a=document.createElement("div");a.className="stat-card",a.dataset.accent=t[r%t.length];const o=document.createElement("span");o.className="stat-card__value",o.textContent=s.value;const l=document.createElement("span");l.className="stat-card__label",l.textContent=s.label[this.locale],a.append(o,l),this.statsGridEl.appendChild(a)}),this.experienceTitleEl.textContent=rn.experienceTitle[this.locale],this.experienceSubEl.textContent=rn.experienceSubtitle[this.locale],this.experienceGridEl.innerHTML="";const n=["orange","cyan","green","gold","coral","blue"];rn.experiences.forEach((s,r)=>{const a=document.createElement("article");a.className="experience-card",a.dataset.accent=n[r%n.length];const o=document.createElement("div");o.className="experience-card__top";const l=document.createElement("span");l.className="experience-card__metric",l.textContent=s.metric;const c=document.createElement("span");c.className="experience-card__domain",c.textContent=s.domain,o.append(l,c);const h=document.createElement("p");h.className="experience-card__summary",h.textContent=s.summary[this.locale],a.append(o,h),this.experienceGridEl.appendChild(a)}),this.tabsTitleEl.textContent=this.locale==="hi"?"तकनीकी स्टैक और क्षमताएँ":"Technical Stack & Capabilities",this.tabListEl.setAttribute("aria-label",this.locale==="hi"?"कौशल श्रेणियाँ":"Skill categories"),this.renderTabs(!1)}renderTabs(e){this.tabListEl.innerHTML="",this.panelsWrapEl.innerHTML="";const t=rn.skillGroups;t.forEach((n,s)=>{const r=s===this.activeGroupIndex,a=`skill-tab-${n.id}`,o=`skill-panel-${n.id}`,l=document.createElement("button");l.type="button",l.id=a,l.className="skill-tabs__tab",l.setAttribute("role","tab"),l.setAttribute("aria-selected",String(r)),l.setAttribute("aria-controls",o),l.tabIndex=r?0:-1;const c=va(Vl[n.iconKey],"tech-chip__icon"),h=document.createElement("span");h.textContent=n.title[this.locale],l.innerHTML=c,l.appendChild(h),l.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),l.addEventListener("click",()=>this.selectGroup(s,!1)),l.addEventListener("keydown",f=>{f.key==="ArrowRight"?(f.preventDefault(),this.selectGroup(s+1,!0)):f.key==="ArrowLeft"?(f.preventDefault(),this.selectGroup(s-1,!0)):f.key==="Home"?(f.preventDefault(),this.selectGroup(0,!0)):f.key==="End"&&(f.preventDefault(),this.selectGroup(t.length-1,!0))}),this.tabListEl.appendChild(l),e&&r&&l.focus();const d=document.createElement("div");d.id=o,d.className="skill-tabs__panel",d.setAttribute("role","tabpanel"),d.setAttribute("aria-labelledby",a),r||(d.hidden=!0);for(const f of n.skills){const p=document.createElement("div");p.className="skill-card";const g=document.createElement("div");g.className="skill-card__top";const v=document.createElement("span");v.className="skill-card__name-wrap",v.innerHTML=_a(f.name);const m=document.createElement("span");m.className="skill-card__name",m.textContent=f.name,v.appendChild(m);const u=document.createElement("span");u.className="skill-card__level",u.textContent=f.proficiency,g.append(v,u);const M=document.createElement("p");M.className="skill-card__detail",M.textContent=n.subtitle[this.locale],p.append(g,M),d.appendChild(p)}this.panelsWrapEl.appendChild(d)})}dispose(){this.sectionEl.remove()}}const Vs={en:{directTitle:"Direct contact (LinkedIn / GitHub)",copyEmail:"Copy LinkedIn URL",copiedEmail:"Copied to clipboard",socialTitle:"Profiles & live demos",sendAnother:"Send another inquiry",errorSummary:"Please fix the highlighted fields before sending.",resetForm:"Clear form"},hi:{directTitle:"सीधा संपर्क (LinkedIn / GitHub)",copyEmail:"LinkedIn कॉपी करें",copiedEmail:"क्लिपबोर्ड पर कॉपी हो गया",socialTitle:"ऑनलाइन प्रोफ़ाइल और लाइव डेमो",sendAnother:"एक और संदेश भेजें",errorSummary:"कृपया भेजने से पहले हाइलाइट किए गए फ़ील्ड ठीक करें।",resetForm:"फ़ॉर्म साफ़ करें"}};class Xl{sectionEl;eyebrowTextEl;headingEl;leadEl;formEl;nameLabelEl;nameInputEl;nameErrorEl;emailLabelEl;emailInputEl;emailErrorEl;scopeLabelEl;scopeSelectEl;messageLabelEl;messageInputEl;messageErrorEl;submitBtnEl;resetBtnEl;statusBannerEl;directTitleEl;copyBtnEl;copyStatusEl;socialTitleEl;socialListEl;locale;status="idle";copied=!1;copyTimer=null;submitTimer=null;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="contact",this.sectionEl.className="section contact",this.sectionEl.setAttribute("aria-labelledby","contact-heading");const n=document.createElement("div");n.className="container";const s=document.createElement("div");s.className="section-header";const r=document.createElement("span");r.className="eyebrow";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),r.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="contact-heading",this.headingEl.className="section-title",this.leadEl=document.createElement("p"),this.leadEl.className="section-lead",s.append(r,this.headingEl,this.leadEl);const o=document.createElement("div");o.className="contact__grid";const l=document.createElement("div");l.className="contact__form-card",this.formEl=document.createElement("form"),this.formEl.className="contact__form",this.formEl.noValidate=!0;const c=document.createElement("div");c.className="contact__row";const h=document.createElement("div");h.className="form-field",this.nameLabelEl=document.createElement("label"),this.nameLabelEl.className="form-label",this.nameLabelEl.htmlFor="contact-name",this.nameInputEl=document.createElement("input"),this.nameInputEl.id="contact-name",this.nameInputEl.name="name",this.nameInputEl.type="text",this.nameInputEl.required=!0,this.nameInputEl.className="form-input",this.nameInputEl.setAttribute("aria-describedby","contact-name-error"),this.nameErrorEl=document.createElement("span"),this.nameErrorEl.id="contact-name-error",this.nameErrorEl.className="form-error",this.nameErrorEl.setAttribute("aria-live","polite"),h.append(this.nameLabelEl,this.nameInputEl,this.nameErrorEl);const d=document.createElement("div");d.className="form-field",this.emailLabelEl=document.createElement("label"),this.emailLabelEl.className="form-label",this.emailLabelEl.htmlFor="contact-email",this.emailInputEl=document.createElement("input"),this.emailInputEl.id="contact-email",this.emailInputEl.name="email",this.emailInputEl.type="email",this.emailInputEl.required=!0,this.emailInputEl.className="form-input",this.emailInputEl.setAttribute("aria-describedby","contact-email-error"),this.emailErrorEl=document.createElement("span"),this.emailErrorEl.id="contact-email-error",this.emailErrorEl.className="form-error",this.emailErrorEl.setAttribute("aria-live","polite"),d.append(this.emailLabelEl,this.emailInputEl,this.emailErrorEl),c.append(h,d);const f=document.createElement("div");f.className="form-field",this.scopeLabelEl=document.createElement("label"),this.scopeLabelEl.className="form-label",this.scopeLabelEl.htmlFor="contact-scope",this.scopeSelectEl=document.createElement("select"),this.scopeSelectEl.id="contact-scope",this.scopeSelectEl.name="scope",this.scopeSelectEl.className="form-input",f.append(this.scopeLabelEl,this.scopeSelectEl);const p=document.createElement("div");p.className="form-field",this.messageLabelEl=document.createElement("label"),this.messageLabelEl.className="form-label",this.messageLabelEl.htmlFor="contact-message",this.messageInputEl=document.createElement("textarea"),this.messageInputEl.id="contact-message",this.messageInputEl.name="message",this.messageInputEl.required=!0,this.messageInputEl.className="form-textarea",this.messageInputEl.setAttribute("aria-describedby","contact-message-error"),this.messageErrorEl=document.createElement("span"),this.messageErrorEl.id="contact-message-error",this.messageErrorEl.className="form-error",this.messageErrorEl.setAttribute("aria-live","polite"),p.append(this.messageLabelEl,this.messageInputEl,this.messageErrorEl);const g=document.createElement("div");g.className="form-actions",this.submitBtnEl=document.createElement("button"),this.submitBtnEl.type="submit",this.submitBtnEl.className="btn btn--primary",this.submitBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.resetBtnEl=document.createElement("button"),this.resetBtnEl.type="button",this.resetBtnEl.className="btn btn--secondary btn--sm",this.resetBtnEl.addEventListener("click",()=>{this.options.onActionSound?.(),this.resetForm()}),g.append(this.submitBtnEl,this.resetBtnEl),this.statusBannerEl=document.createElement("div"),this.statusBannerEl.className="form-status",this.statusBannerEl.setAttribute("aria-live","polite"),this.statusBannerEl.hidden=!0,this.formEl.append(c,f,p,g,this.statusBannerEl),l.appendChild(this.formEl);const v=document.createElement("aside");v.className="contact__info-card";const m=document.createElement("div");m.className="contact__direct-box",this.directTitleEl=document.createElement("h3"),this.directTitleEl.className="project-modal__block-title";const u=document.createElement("p");u.className="contact__email-display",u.textContent=mt.linkedinHandle;const M=document.createElement("div");M.className="form-actions",this.copyBtnEl=document.createElement("button"),this.copyBtnEl.type="button",this.copyBtnEl.className="btn btn--secondary btn--sm",this.copyBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.copyBtnEl.addEventListener("click",()=>void this.copyEmail()),this.copyStatusEl=document.createElement("span"),this.copyStatusEl.className="font-mono text-xs text-positive",this.copyStatusEl.setAttribute("aria-live","polite"),M.append(this.copyBtnEl,this.copyStatusEl),m.append(this.directTitleEl,u,M),this.socialTitleEl=document.createElement("h3"),this.socialTitleEl.className="project-modal__block-title",this.socialListEl=document.createElement("div"),this.socialListEl.className="contact__social-list",v.append(m,this.socialTitleEl,this.socialListEl),o.append(l,v),n.append(s,o),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.nameInputEl.addEventListener("input",()=>this.clearFieldError("name")),this.emailInputEl.addEventListener("input",()=>this.clearFieldError("email")),this.messageInputEl.addEventListener("input",()=>this.clearFieldError("message")),this.formEl.addEventListener("submit",S=>void this.handleSubmit(S)),this.renderLocale()}setLocale(e){this.locale=e,this.renderLocale()}renderLocale(){const e=Vs[this.locale];this.eyebrowTextEl.textContent=Mt.eyebrow[this.locale],this.headingEl.textContent=Mt.heading[this.locale],this.leadEl.textContent=Mt.description[this.locale],this.nameLabelEl.textContent=Mt.fields.nameLabel[this.locale],this.nameInputEl.placeholder=Mt.fields.namePlaceholder[this.locale],this.emailLabelEl.textContent=Mt.fields.emailLabel[this.locale],this.emailInputEl.placeholder=Mt.fields.emailPlaceholder[this.locale],this.scopeLabelEl.textContent=Mt.fields.scopeLabel[this.locale];const t=this.scopeSelectEl.value;this.scopeSelectEl.innerHTML="";for(const n of Mt.fields.scopeOptions){const s=document.createElement("option");s.value=n.value,s.textContent=n.label[this.locale],this.scopeSelectEl.appendChild(s)}t&&(this.scopeSelectEl.value=t),this.messageLabelEl.textContent=Mt.fields.messageLabel[this.locale],this.messageInputEl.placeholder=Mt.fields.messagePlaceholder[this.locale],this.resetBtnEl.textContent=e.resetForm,this.directTitleEl.textContent=e.directTitle,this.socialTitleEl.textContent=e.socialTitle,this.syncCopyButton(),this.syncSubmitButton(),this.renderSocialLinks(),this.status==="success"?this.renderStatusBanner("success"):this.status==="error"&&this.validateFields()}renderSocialLinks(){this.socialListEl.innerHTML="";const e=Jo.filter(t=>t.placements.includes("contact"));for(const t of e){const n=document.createElement("a");n.className="contact__social-link",n.href=t.href,n.setAttribute("aria-label",t.ariaLabel[this.locale]),t.external&&(n.target="_blank",n.rel="noopener noreferrer");const s=document.createElement("span");s.className="contact__social-meta",s.innerHTML=at(Ko(t.id));const r=document.createElement("span");r.textContent=t.label,s.appendChild(r);const a=document.createElement("span");a.className="font-mono text-xs",a.textContent=t.handle,n.append(s,a),n.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.socialListEl.appendChild(n)}}clearFieldError(e){e==="name"?(this.nameInputEl.removeAttribute("aria-invalid"),this.nameErrorEl.textContent=""):e==="email"?(this.emailInputEl.removeAttribute("aria-invalid"),this.emailErrorEl.textContent=""):(this.messageInputEl.removeAttribute("aria-invalid"),this.messageErrorEl.textContent=""),this.status==="error"&&(this.statusBannerEl.hidden=!0,this.status="idle")}validateFields(){const e=Mt.validationErrors;let t=!0;this.nameInputEl.value.trim()?(this.nameInputEl.removeAttribute("aria-invalid"),this.nameErrorEl.textContent=""):(this.nameInputEl.setAttribute("aria-invalid","true"),this.nameErrorEl.textContent=e.nameRequired[this.locale],t=!1);const s=this.emailInputEl.value.trim();return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)?(this.emailInputEl.removeAttribute("aria-invalid"),this.emailErrorEl.textContent=""):(this.emailInputEl.setAttribute("aria-invalid","true"),this.emailErrorEl.textContent=e.emailInvalid[this.locale],t=!1),this.messageInputEl.value.trim().length<10?(this.messageInputEl.setAttribute("aria-invalid","true"),this.messageErrorEl.textContent=e.messageTooShort[this.locale],t=!1):(this.messageInputEl.removeAttribute("aria-invalid"),this.messageErrorEl.textContent=""),t}async handleSubmit(e){if(e.preventDefault(),this.status==="loading")return;if(!this.validateFields()){this.status="error",this.renderStatusBanner("error"),this.formEl.querySelector('[aria-invalid="true"]')?.focus();return}this.setLoading(!0);const t={name:this.nameInputEl.value.trim(),email:this.emailInputEl.value.trim(),scope:this.scopeSelectEl.value,message:this.messageInputEl.value.trim()};try{this.options.onSubmit?await this.options.onSubmit(t):await new Promise(n=>{this.submitTimer=window.setTimeout(n,650)}),this.setLoading(!1),this.status="success",this.options.onSuccessSound?.(),this.formEl.reset(),this.renderStatusBanner("success")}catch{this.setLoading(!1),this.status="error",this.renderStatusBanner("error")}}setLoading(e){this.status=e?"loading":"idle",this.nameInputEl.disabled=e,this.emailInputEl.disabled=e,this.scopeSelectEl.disabled=e,this.messageInputEl.disabled=e,this.submitBtnEl.disabled=e,this.resetBtnEl.disabled=e,e&&(this.statusBannerEl.hidden=!0),this.syncSubmitButton()}syncSubmitButton(){this.status==="loading"?this.submitBtnEl.innerHTML=`<span class="form-spinner" aria-hidden="true"></span><span>${Mt.submittingLabel[this.locale]}</span>`:this.submitBtnEl.innerHTML=`<span>${Mt.submitLabel[this.locale]}</span>${at("arrow-right")}`}renderStatusBanner(e){const t=Vs[this.locale];if(this.statusBannerEl.hidden=!1,this.statusBannerEl.className=`form-status form-status--${e}`,this.statusBannerEl.innerHTML="",e==="error"){this.statusBannerEl.setAttribute("role","alert"),this.statusBannerEl.textContent=t.errorSummary;return}this.statusBannerEl.setAttribute("role","status");const n=document.createElement("p");n.textContent=Mt.successMessage[this.locale];const s=document.createElement("button");s.type="button",s.className="btn btn--secondary btn--sm",s.textContent=t.sendAnother,s.addEventListener("click",()=>{this.resetForm(),this.nameInputEl.focus()}),this.statusBannerEl.append(n,s)}resetForm(){this.formEl.reset(),this.clearFieldError("name"),this.clearFieldError("email"),this.clearFieldError("message"),this.status="idle",this.statusBannerEl.hidden=!0,this.syncSubmitButton()}async copyEmail(){this.options.onActionSound?.();try{navigator.clipboard?.writeText&&await navigator.clipboard.writeText(mt.linkedinUrl),this.copied=!0,this.syncCopyButton(),this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copied=!1,this.syncCopyButton()},2200)}catch{this.copyStatusEl.textContent=mt.linkedinUrl}}syncCopyButton(){const e=Vs[this.locale];this.copied?(this.copyBtnEl.innerHTML=`${at("check")}<span>${e.copiedEmail}</span>`,this.copyStatusEl.textContent=e.copiedEmail):(this.copyBtnEl.innerHTML=`${at("copy")}<span>${e.copyEmail}</span>`,this.copyStatusEl.textContent="")}dispose(){this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.submitTimer!==null&&window.clearTimeout(this.submitTimer),this.sectionEl.remove()}}class ql{dotEl;ringEl;labelEl;enabled;rafId=null;targetX=-200;targetY=-200;currentX=-200;currentY=-200;ringX=-200;ringY=-200;visible=!1;pressed=!1;activeKind="default";activeMagneticEl=null;activeTiltEl=null;handleMoveBound=e=>this.onPointerMove(e);handleDownBound=()=>this.onPointerDown();handleUpBound=()=>this.onPointerUp();handleLeaveBound=()=>this.onPointerLeave();constructor(e,t={}){const n=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,s=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(this.enabled=!n&&!s,this.dotEl=document.createElement("div"),this.dotEl.className="cursor-dot",this.dotEl.setAttribute("aria-hidden","true"),this.ringEl=document.createElement("div"),this.ringEl.className="cursor-ring",this.ringEl.setAttribute("aria-hidden","true"),this.labelEl=document.createElement("span"),this.labelEl.className="cursor-ring__label",this.ringEl.appendChild(this.labelEl),!this.enabled){this.dotEl.hidden=!0,this.ringEl.hidden=!0;return}e.append(this.ringEl,this.dotEl),window.addEventListener("pointermove",this.handleMoveBound,{passive:!0}),window.addEventListener("pointerdown",this.handleDownBound,{passive:!0}),window.addEventListener("pointerup",this.handleUpBound,{passive:!0}),document.addEventListener("mouseleave",this.handleLeaveBound),this.tick()}onPointerMove(e){this.targetX=e.clientX,this.targetY=e.clientY,this.visible||(this.visible=!0,this.currentX=e.clientX,this.currentY=e.clientY,this.ringX=e.clientX,this.ringY=e.clientY,this.dotEl.classList.add("cursor-dot--visible"),this.ringEl.classList.add("cursor-ring--visible"));const t=Math.max(window.innerWidth,1),n=Math.max(window.innerHeight,1);document.documentElement.style.setProperty("--cursor-x",`${e.clientX/t*100}%`),document.documentElement.style.setProperty("--cursor-y",`${e.clientY/n*100}%`);const s=e.target;this.updateHoverTarget(s,e.clientX,e.clientY)}updateHoverTarget(e,t,n){if(!e){this.resetInteractiveEffects();return}const s=e.closest(".project-card, .experience-card, .stat-card, .about__emblem-card");if(this.activeTiltEl&&this.activeTiltEl!==s&&this.clearCardTilt(this.activeTiltEl),s){this.activeTiltEl=s;const c=s.getBoundingClientRect(),h=(t-c.left)/Math.max(c.width,1)-.5,d=(n-c.top)/Math.max(c.height,1)-.5,f=(h*10).toFixed(2),p=(-d*10).toFixed(2);s.style.setProperty("--card-rx",`${p}deg`),s.style.setProperty("--card-ry",`${f}deg`),s.style.setProperty("--sheen-x",`${((h+.5)*100).toFixed(1)}%`),s.style.setProperty("--sheen-y",`${((d+.5)*100).toFixed(1)}%`),s.classList.add("is-tilting")}else this.activeTiltEl=null;const r=e.closest(".btn, .filter-pill, .skill-tabs__tab");if(this.activeMagneticEl&&this.activeMagneticEl!==r&&(this.activeMagneticEl.style.removeProperty("--mag-x"),this.activeMagneticEl.style.removeProperty("--mag-y")),r&&!r.hasAttribute("disabled")){this.activeMagneticEl=r;const c=r.getBoundingClientRect(),h=(t-(c.left+c.width/2))*.18,d=(n-(c.top+c.height/2))*.22;r.style.setProperty("--mag-x",`${h.toFixed(1)}px`),r.style.setProperty("--mag-y",`${d.toFixed(1)}px`)}else this.activeMagneticEl=null;const a=e.closest(".project-card__trigger"),o=e.closest(".hero__canvas-layer, .hero"),l=e.closest("a, button, input, select, textarea");a?this.setCursorKind("card","OPEN"):l?this.setCursorKind("link",""):o?this.setCursorKind("canvas","3D"):this.setCursorKind("default","")}setCursorKind(e,t){this.activeKind===e&&this.labelEl.textContent===t||(this.activeKind=e,this.ringEl.dataset.kind=e,this.dotEl.dataset.kind=e,this.labelEl.textContent=t)}clearCardTilt(e){e.classList.remove("is-tilting"),e.style.removeProperty("--card-rx"),e.style.removeProperty("--card-ry"),e.style.removeProperty("--sheen-x"),e.style.removeProperty("--sheen-y")}resetInteractiveEffects(){this.activeTiltEl&&(this.clearCardTilt(this.activeTiltEl),this.activeTiltEl=null),this.activeMagneticEl&&(this.activeMagneticEl.style.removeProperty("--mag-x"),this.activeMagneticEl.style.removeProperty("--mag-y"),this.activeMagneticEl=null)}onPointerDown(){this.pressed=!0,this.ringEl.classList.add("cursor-ring--pressed"),this.dotEl.classList.add("cursor-dot--pressed")}onPointerUp(){this.pressed=!1,this.ringEl.classList.remove("cursor-ring--pressed"),this.dotEl.classList.remove("cursor-dot--pressed")}onPointerLeave(){this.visible=!1,this.dotEl.classList.remove("cursor-dot--visible"),this.ringEl.classList.remove("cursor-ring--visible"),this.resetInteractiveEffects()}tick=()=>{this.enabled&&(this.currentX+=(this.targetX-this.currentX)*.45,this.currentY+=(this.targetY-this.currentY)*.45,this.ringX+=(this.targetX-this.ringX)*.16,this.ringY+=(this.targetY-this.ringY)*.16,this.dotEl.style.transform=`translate3d(${this.currentX}px, ${this.currentY}px, 0) translate(-50%, -50%) scale(${this.pressed?.75:1})`,this.ringEl.style.transform=`translate3d(${this.ringX}px, ${this.ringY}px, 0) translate(-50%, -50%) scale(${this.pressed?.88:1})`,this.rafId=requestAnimationFrame(this.tick))};dispose(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("pointermove",this.handleMoveBound),window.removeEventListener("pointerdown",this.handleDownBound),window.removeEventListener("pointerup",this.handleUpBound),document.removeEventListener("mouseleave",this.handleLeaveBound),this.resetInteractiveEffects(),this.dotEl.remove(),this.ringEl.remove()}}const Oa={en:{navHeading:"Navigation",connectHeading:"Connect",controlsHeading:"Scene controls",pauseWebgl:"Pause WebGL scene",resumeWebgl:"Resume WebGL scene",backToTop:"Back to top"},hi:{navHeading:"नेविगेशन",connectHeading:"जुड़ें",controlsHeading:"दृश्य नियंत्रण",pauseWebgl:"WebGL दृश्य रोकें",resumeWebgl:"WebGL दृश्य शुरू करें",backToTop:"ऊपर जाएँ"}};class $l{footerEl;taglineEl;navHeadingEl;navListEl;connectHeadingEl;socialListEl;controlsHeadingEl;webglToggleBtn;backToTopBtn;copyrightEl;locationEl;locale;webglPaused;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.webglPaused=t.webglPaused??!1,this.footerEl=document.createElement("footer"),this.footerEl.className="site-footer";const n=document.createElement("div");n.className="container";const s=document.createElement("div");s.className="footer__grid";const r=document.createElement("div");r.className="footer__brand";const a=document.createElement("div");a.className="footer__brand-row",a.innerHTML=ga();const o=document.createElement("span");o.className="footer__brand-title",o.textContent=mt.shortTitle,a.appendChild(o),this.taglineEl=document.createElement("p"),this.taglineEl.className="footer__tagline",r.append(a,this.taglineEl);const l=document.createElement("div");this.navHeadingEl=document.createElement("h2"),this.navHeadingEl.className="footer__col-title",this.navListEl=document.createElement("ul"),this.navListEl.className="footer__links",l.append(this.navHeadingEl,this.navListEl);const c=document.createElement("div");c.className="footer__controls",this.connectHeadingEl=document.createElement("h2"),this.connectHeadingEl.className="footer__col-title",this.socialListEl=document.createElement("ul"),this.socialListEl.className="footer__links",this.controlsHeadingEl=document.createElement("h2"),this.controlsHeadingEl.className="footer__col-title",this.controlsHeadingEl.style.marginTop="var(--space-4)",this.webglToggleBtn=document.createElement("button"),this.webglToggleBtn.type="button",this.webglToggleBtn.className="btn btn--ghost-dark btn--sm",this.webglToggleBtn.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.webglToggleBtn.addEventListener("click",()=>{this.options.onActionSound?.();const d=this.options.onToggleWebGL?.(),f=typeof d=="boolean"?d:!this.webglPaused;this.setWebGLPaused(f)}),this.backToTopBtn=document.createElement("button"),this.backToTopBtn.type="button",this.backToTopBtn.className="btn btn--ghost-dark btn--sm",this.backToTopBtn.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.backToTopBtn.addEventListener("click",()=>{if(this.options.onActionSound?.(),this.options.onBackToTop)this.options.onBackToTop();else{const d=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:0,behavior:d?"auto":"smooth"})}}),c.append(this.connectHeadingEl,this.socialListEl,this.controlsHeadingEl,this.webglToggleBtn,this.backToTopBtn),s.append(r,l,c);const h=document.createElement("div");h.className="footer__bottom",this.copyrightEl=document.createElement("span"),this.locationEl=document.createElement("span"),h.append(this.copyrightEl,this.locationEl),n.append(s,h),this.footerEl.appendChild(n),e.appendChild(this.footerEl),this.render()}setLocale(e){this.locale=e,this.render()}setWebGLPaused(e){this.webglPaused=e,this.syncWebGLButton()}render(){const e=Oa[this.locale];this.taglineEl.textContent=mt.tagline[this.locale],this.navHeadingEl.textContent=e.navHeading,this.connectHeadingEl.textContent=e.connectHeading,this.controlsHeadingEl.textContent=e.controlsHeading,this.copyrightEl.textContent=mt.copyright[this.locale],this.locationEl.textContent=mt.location[this.locale],this.navListEl.innerHTML="";for(const n of Ts){const s=document.createElement("li"),r=document.createElement("a");r.className="footer__link",r.href=n.href,r.textContent=n.label[this.locale],r.addEventListener("click",a=>{this.options.onNavigate&&(a.preventDefault(),this.options.onNavigate(n.id,n.href))}),s.appendChild(r),this.navListEl.appendChild(s)}this.socialListEl.innerHTML="";const t=Jo.filter(n=>n.placements.includes("footer"));for(const n of t){const s=document.createElement("li"),r=document.createElement("a");r.className="footer__link",r.href=n.href,r.setAttribute("aria-label",n.ariaLabel[this.locale]),n.external&&(r.target="_blank",r.rel="noopener noreferrer"),r.innerHTML=`${at(Ko(n.id))}<span>${n.label}</span>`,s.appendChild(r),this.socialListEl.appendChild(s)}this.backToTopBtn.innerHTML=`${at("arrow-up")}<span>${e.backToTop}</span>`,this.syncWebGLButton()}syncWebGLButton(){const e=Oa[this.locale];this.webglToggleBtn.setAttribute("aria-pressed",String(this.webglPaused)),this.webglToggleBtn.innerHTML=this.webglPaused?`${at("play")}<span>${e.resumeWebgl}</span>`:`${at("pause")}<span>${e.pauseWebgl}</span>`}dispose(){this.footerEl.remove()}}const Yl={en:{light:"Light",dark:"Dark",ariaToDark:"Switch to dark theme",ariaToLight:"Switch to light theme"},hi:{light:"लाइट",dark:"डार्क",ariaToDark:"डार्क थीम चालू करें",ariaToLight:"लाइट थीम चालू करें"}},jl={en:{on:"Sound on",off:"Sound off",ariaOn:"Mute ambient audio and UI sound effects",ariaOff:"Enable ambient audio and UI sound effects"},hi:{on:"ध्वनि चालू",off:"ध्वनि बंद",ariaOn:"एम्बिएंट ऑडियो और ध्वनि प्रभाव म्यूट करें",ariaOff:"एम्बिएंट ऑडियो और ध्वनि प्रभाव चालू करें"}};class Jl{headerEl;drawerEl;drawerPanelEl;navLinkEls=new Map;mobileLinkEls=new Map;langBtns=new Map;themeBtns=[];soundBtns=[];mobileToggleBtn;drawerCloseBtn;brandRoleEl;locale;theme;soundEnabled;activeSection;drawerOpen=!1;previousFocused=null;options;handleScrollBound=()=>this.onScroll();handleKeyDownBound=e=>this.onKeyDown(e);constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.theme=t.theme??"light",this.soundEnabled=t.soundEnabled??!1,this.activeSection=t.activeSection??"home",this.headerEl=document.createElement("header"),this.headerEl.className="site-header";const n=document.createElement("div");n.className="container site-header__inner";const s=document.createElement("a");s.className="brand-link",s.href="#home",s.setAttribute("aria-label",`${mt.shortTitle} — ${mt.subtitle}`),s.innerHTML=ga();const r=document.createElement("span");r.className="brand-link__text";const a=document.createElement("span");a.className="brand-link__name",a.textContent=mt.shortTitle,this.brandRoleEl=document.createElement("span"),this.brandRoleEl.className="brand-link__role",this.brandRoleEl.textContent=mt.brandRole,r.append(a,this.brandRoleEl),s.appendChild(r),s.addEventListener("click",S=>{this.handleNavClick(S,"home","#home")});const o=document.createElement("nav");o.className="header-nav",o.setAttribute("aria-label","Primary navigation");const l=document.createElement("ul");l.className="header-nav__list";for(const S of Ts){const x=document.createElement("li"),P=document.createElement("a");P.className="header-nav__link",P.href=S.href,P.dataset.section=S.id,P.textContent=S.label[this.locale],P.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),P.addEventListener("click",w=>this.handleNavClick(w,S.id,S.href)),this.navLinkEls.set(S.id,P),x.appendChild(P),l.appendChild(x)}o.appendChild(l);const c=document.createElement("div");c.className="header-controls";const h=this.createThemeButton(),d=this.createLangSwitcher(),f=this.createSoundButton();this.mobileToggleBtn=document.createElement("button"),this.mobileToggleBtn.type="button",this.mobileToggleBtn.className="icon-btn mobile-menu-btn",this.mobileToggleBtn.setAttribute("aria-expanded","false"),this.mobileToggleBtn.setAttribute("aria-controls","mobile-nav-drawer"),this.mobileToggleBtn.setAttribute("aria-label","Open navigation menu"),this.mobileToggleBtn.innerHTML=at("menu"),this.mobileToggleBtn.addEventListener("click",()=>this.openDrawer()),c.append(h,d,f,this.mobileToggleBtn),n.append(s,o,c),this.headerEl.appendChild(n),this.drawerEl=document.createElement("div"),this.drawerEl.id="mobile-nav-drawer",this.drawerEl.className="mobile-drawer",this.drawerEl.setAttribute("role","dialog"),this.drawerEl.setAttribute("aria-modal","true"),this.drawerEl.setAttribute("aria-label","Mobile navigation"),this.drawerEl.setAttribute("aria-hidden","true"),this.drawerEl.addEventListener("click",S=>{S.target===this.drawerEl&&this.closeDrawer()}),this.drawerPanelEl=document.createElement("div"),this.drawerPanelEl.className="mobile-drawer__panel";const p=document.createElement("div");p.className="mobile-drawer__top";const g=document.createElement("span");g.className="brand-link__name",g.textContent=mt.shortTitle,this.drawerCloseBtn=document.createElement("button"),this.drawerCloseBtn.type="button",this.drawerCloseBtn.className="icon-btn",this.drawerCloseBtn.setAttribute("aria-label","Close navigation menu"),this.drawerCloseBtn.innerHTML=at("close"),this.drawerCloseBtn.addEventListener("click",()=>this.closeDrawer()),p.append(g,this.drawerCloseBtn);const v=document.createElement("nav");v.className="mobile-drawer__nav",v.setAttribute("aria-label","Mobile sections");for(const S of Ts){const x=document.createElement("a");x.className="mobile-drawer__link",x.href=S.href,x.innerHTML=`<span>${S.label[this.locale]}</span><span class="font-mono text-xs text-muted">${S.indexCode}</span>`,x.addEventListener("click",P=>{this.closeDrawer(),this.handleNavClick(P,S.id,S.href)}),this.mobileLinkEls.set(S.id,x),v.appendChild(x)}const m=document.createElement("div");m.className="mobile-drawer__footer";const u=this.createThemeButton(),M=this.createSoundButton();m.append(u,M),this.drawerPanelEl.append(p,v,m),this.drawerEl.appendChild(this.drawerPanelEl),e.append(this.headerEl,this.drawerEl),this.syncActiveNav(),this.syncThemeButtons(),this.syncSoundButtons(),this.syncLanguageButtons(),window.addEventListener("scroll",this.handleScrollBound,{passive:!0}),document.addEventListener("keydown",this.handleKeyDownBound),this.onScroll()}createLangSwitcher(){const e=document.createElement("div");return e.className="lang-switch",e.setAttribute("role","group"),e.setAttribute("aria-label","Language switcher"),["en","hi"].forEach(t=>{const n=mt.languageToggle[t],s=document.createElement("button");s.type="button",s.className="lang-switch__btn",s.textContent=n.shortLabel,s.setAttribute("aria-label",n.ariaLabel),s.setAttribute("aria-pressed",String(this.locale===t)),s.addEventListener("click",()=>{this.locale!==t&&(this.setLocale(t),this.options.onLocaleChange?.(t))}),this.langBtns.set(t,s),e.appendChild(s)}),e}createThemeButton(){const e=document.createElement("button");return e.type="button",e.className="icon-btn theme-toggle",e.addEventListener("click",()=>{const t=this.options.onToggleTheme?.(),n=t==="light"||t==="dark"?t:this.theme==="dark"?"light":"dark";this.setTheme(n)}),this.themeBtns.push(e),e}createSoundButton(){const e=document.createElement("button");return e.type="button",e.className="icon-btn sound-toggle",e.addEventListener("click",()=>{const t=this.options.onToggleSound?.(),n=typeof t=="boolean"?t:!this.soundEnabled;this.setSoundEnabled(n)}),this.soundBtns.push(e),e}handleNavClick(e,t,n){this.setActiveSection(t),this.options.onNavigate&&(e.preventDefault(),this.options.onNavigate(t,n))}setLocale(e){this.locale=e;for(const t of Ts){const n=this.navLinkEls.get(t.id);n&&(n.textContent=t.label[e]);const s=this.mobileLinkEls.get(t.id);s&&(s.innerHTML=`<span>${t.label[e]}</span><span class="font-mono text-xs text-muted">${t.indexCode}</span>`)}this.syncLanguageButtons(),this.syncThemeButtons(),this.syncSoundButtons()}setTheme(e){this.theme=e,this.syncThemeButtons()}setSoundEnabled(e){this.soundEnabled=e,this.syncSoundButtons()}setActiveSection(e){this.activeSection=e,this.syncActiveNav()}syncActiveNav(){this.navLinkEls.forEach((e,t)=>{const n=t===this.activeSection;e.classList.toggle("header-nav__link--active",n),n?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")})}syncLanguageButtons(){this.langBtns.forEach((e,t)=>{e.setAttribute("aria-pressed",String(this.locale===t))})}syncThemeButtons(){const e=Yl[this.locale],t=this.theme==="dark",n=at(t?"sun":"moon"),s=t?e.light:e.dark,r=t?e.ariaToLight:e.ariaToDark;for(const a of this.themeBtns)a.setAttribute("aria-pressed",String(t)),a.setAttribute("aria-label",r),a.innerHTML=`${n}<span class="theme-toggle__label">${s}</span>`}syncSoundButtons(){const e=jl[this.locale],t=at(this.soundEnabled?"sound-on":"sound-off"),n=this.soundEnabled?e.on:e.off,s=this.soundEnabled?e.ariaOn:e.ariaOff;for(const r of this.soundBtns)r.setAttribute("aria-pressed",String(this.soundEnabled)),r.setAttribute("aria-label",s),r.innerHTML=`${t}<span class="sound-toggle__label">${n}</span>`}openDrawer(){this.drawerOpen||(this.drawerOpen=!0,this.previousFocused=document.activeElement,this.drawerEl.classList.add("mobile-drawer--open"),this.drawerEl.setAttribute("aria-hidden","false"),this.mobileToggleBtn.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden",this.drawerCloseBtn.focus())}closeDrawer(){this.drawerOpen&&(this.drawerOpen=!1,this.drawerEl.classList.remove("mobile-drawer--open"),this.drawerEl.setAttribute("aria-hidden","true"),this.mobileToggleBtn.setAttribute("aria-expanded","false"),document.body.style.overflow="",this.previousFocused?.focus(),this.previousFocused=null)}onKeyDown(e){if(this.drawerOpen){if(e.key==="Escape"){e.preventDefault(),this.closeDrawer();return}if(e.key==="Tab"){const t=Array.from(this.drawerPanelEl.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(t.length===0)return;const n=t[0],s=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),s.focus()):!e.shiftKey&&document.activeElement===s&&(e.preventDefault(),n.focus())}}}onScroll(){const e=window.scrollY>16;this.headerEl.classList.toggle("site-header--scrolled",e)}dispose(){window.removeEventListener("scroll",this.handleScrollBound),document.removeEventListener("keydown",this.handleKeyDownBound),this.drawerOpen&&(document.body.style.overflow=""),this.headerEl.remove(),this.drawerEl.remove()}}class Kl{sectionEl;canvasLayerEl;subheadlineEl;primaryBtnEl;secondaryBtnEl;telemetryReadoutEl;scrollLabelEl;availabilityEl;locale;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.sectionEl=document.createElement("section"),this.sectionEl.id="home",this.sectionEl.className="hero",this.sectionEl.setAttribute("aria-labelledby","hero-heading"),this.canvasLayerEl=document.createElement("div"),this.canvasLayerEl.className="hero__canvas-layer",this.canvasLayerEl.setAttribute("aria-hidden","true");const n=document.createElement("div");n.className="container hero__container";const s=document.createElement("div");s.className="hero__content";const r=document.createElement("span");r.className="eyebrow",r.innerHTML=`<span class="eyebrow__dot eyebrow__dot--live" aria-hidden="true"></span><span>${Et.eyebrow}</span>`;const a=document.createElement("h1");a.id="hero-heading",a.className="hero__heading",a.innerHTML=`${Et.headline}<span class="hero__heading-accent">.</span>`,this.subheadlineEl=document.createElement("p"),this.subheadlineEl.className="hero__lead",this.subheadlineEl.textContent=Et.subheadline[this.locale];const o=document.createElement("div");o.className="hero__actions",this.primaryBtnEl=document.createElement("a"),this.primaryBtnEl.id=Et.primaryCta.id,this.primaryBtnEl.className="btn btn--primary",this.primaryBtnEl.href=Et.primaryCta.href,this.primaryBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.primaryBtnEl.addEventListener("click",m=>{this.options.onActionSound?.(),this.options.onNavigate&&(m.preventDefault(),this.options.onNavigate(Et.primaryCta.href))}),this.secondaryBtnEl=document.createElement("a"),this.secondaryBtnEl.id=Et.secondaryCta.id,this.secondaryBtnEl.className="btn btn--secondary",this.secondaryBtnEl.href=Et.secondaryCta.href,this.secondaryBtnEl.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),this.secondaryBtnEl.addEventListener("click",m=>{this.options.onActionSound?.(),this.options.onNavigate&&(m.preventDefault(),this.options.onNavigate(Et.secondaryCta.href))}),o.append(this.primaryBtnEl,this.secondaryBtnEl);const l=document.createElement("div");l.className="hero__scroll-wrap";const c=document.createElement("a");c.className="scroll-indicator",c.href="#about",c.addEventListener("click",m=>{this.options.onActionSound?.(),this.options.onNavigate&&(m.preventDefault(),this.options.onNavigate("#about"))});const h=document.createElement("span");h.className="scroll-indicator__mouse",h.setAttribute("aria-hidden","true");const d=document.createElement("span");d.className="scroll-indicator__dot",h.appendChild(d),this.scrollLabelEl=document.createElement("span"),this.scrollLabelEl.className="scroll-indicator__text",this.scrollLabelEl.textContent=Et.scrollHint[this.locale],c.append(h,this.scrollLabelEl),l.appendChild(c),s.append(r,a,this.subheadlineEl,o,l);const f=document.createElement("div");f.className="hero__aside";const p=document.createElement("div");p.className="hero__telemetry";const g=document.createElement("span");g.className="hero__telemetry-badge",g.innerHTML=va("shader","holo-badge__svg");const v=document.createElement("div");v.className="hero__telemetry-meta",this.availabilityEl=document.createElement("span"),this.availabilityEl.className="hero__telemetry-title",this.availabilityEl.textContent=mt.availabilityBadge[this.locale],this.telemetryReadoutEl=document.createElement("span"),this.telemetryReadoutEl.className="hero__telemetry-readout",this.telemetryReadoutEl.textContent=Et.telemetryReadout,v.append(this.availabilityEl,this.telemetryReadoutEl),p.append(g,v),f.appendChild(p),n.append(s,f),this.sectionEl.append(this.canvasLayerEl,n),e.appendChild(this.sectionEl),this.renderLocaleStrings()}getCanvasHost(){return this.canvasLayerEl}setTelemetry(e){this.telemetryReadoutEl.textContent=e}setLocale(e){this.locale=e,this.renderLocaleStrings()}renderLocaleStrings(){this.subheadlineEl.textContent=Et.subheadline[this.locale],this.primaryBtnEl.innerHTML=`<span>${Et.primaryCta.label[this.locale]}</span>${at("arrow-right")}`,this.secondaryBtnEl.innerHTML=`<span>${Et.secondaryCta.label[this.locale]}</span>${at("mail")}`,this.scrollLabelEl.textContent=Et.scrollHint[this.locale],this.availabilityEl.textContent=mt.availabilityBadge[this.locale]}dispose(){this.sectionEl.remove()}}const Ba={en:["Initializing WebGL context…","Compiling GLSL hologram shaders…","Ready for interaction"],hi:["WebGL संदर्भ प्रारंभ हो रहा है…","GLSL होलोग्राम शेडर संकलित हो रहे हैं…","इंटरैक्शन के लिए तैयार"]};class Zl{root;fillEl;percentEl;statusEl;trackEl;subtitleEl;locale;progress=0;completed=!1;disposed=!1;rafId=null;hideTimer=null;onComplete;constructor(e,t={}){this.locale=t.locale??"en",this.onComplete=t.onComplete,this.root=document.createElement("div"),this.root.className="preloader",this.root.setAttribute("role","status"),this.root.setAttribute("aria-live","polite");const n=document.createElement("div");n.className="preloader__panel";const s=document.createElement("div");s.className="preloader__brand",s.innerHTML=ga("brand-mark__svg");const r=document.createElement("div"),a=document.createElement("p");a.className="preloader__title",a.textContent=mt.shortTitle,this.subtitleEl=document.createElement("p"),this.subtitleEl.className="preloader__subtitle",this.subtitleEl.textContent="HOLOGRAM // BOOT",r.append(a,this.subtitleEl);const o=document.createElement("span");o.innerHTML=va("webgl","holo-badge__svg"),s.append(r,o);const l=document.createElement("div");l.className="preloader__progress-wrap",this.trackEl=document.createElement("div"),this.trackEl.className="preloader__track",this.trackEl.setAttribute("role","progressbar"),this.trackEl.setAttribute("aria-valuemin","0"),this.trackEl.setAttribute("aria-valuemax","100"),this.trackEl.setAttribute("aria-valuenow","0"),this.fillEl=document.createElement("div"),this.fillEl.className="preloader__fill",this.trackEl.appendChild(this.fillEl);const c=document.createElement("div");c.className="preloader__meta",this.statusEl=document.createElement("span"),this.statusEl.textContent=Ba[this.locale][0],this.percentEl=document.createElement("span"),this.percentEl.className="preloader__percent",this.percentEl.textContent="0%",c.append(this.statusEl,this.percentEl),l.append(this.trackEl,c),n.append(s,l),this.root.appendChild(n),e.appendChild(this.root)}setLocale(e){this.locale=e,this.updateStatusForProgress(this.progress)}setProgress(e,t){if(this.disposed)return;const n=Math.max(0,Math.min(100,Math.round(e)));this.progress=n,this.fillEl.style.width=`${n}%`,this.percentEl.textContent=`${n}%`,this.trackEl.setAttribute("aria-valuenow",String(n)),t?this.statusEl.textContent=t:this.updateStatusForProgress(n)}updateStatusForProgress(e){const t=Ba[this.locale];e>=98?this.statusEl.textContent=t[2]:e>=42?this.statusEl.textContent=t[1]:this.statusEl.textContent=t[0]}runAutoSequence(e=750){return this.disposed||this.completed?Promise.resolve():typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||e<=0?(this.setProgress(100),this.complete()):new Promise(n=>{const s=performance.now(),r=a=>{if(this.disposed||this.completed){n();return}const o=Math.min(1,(a-s)/e),l=1-Math.pow(1-o,3);this.setProgress(l*100),o<1?this.rafId=requestAnimationFrame(r):(this.rafId=null,this.complete().then(n))};this.rafId=requestAnimationFrame(r)})}complete(){return this.disposed||this.completed?Promise.resolve():(this.completed=!0,this.setProgress(100),new Promise(e=>{this.root.classList.add("preloader--hidden"),this.root.setAttribute("aria-hidden","true"),this.hideTimer=window.setTimeout(()=>{this.disposed||(this.root.style.display="none",this.onComplete?.()),e()},520)}))}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.hideTimer!==null&&(window.clearTimeout(this.hideTimer),this.hideTimer=null),this.root.remove()}}const Ql={en:{closeAria:"Close case study dialog",prevFrameAria:"Previous visual frame",nextFrameAria:"Next visual frame",challengeTitle:"Engineering challenge",solutionTitle:"Architecture & solution",liveCta:"Open live demo",repoCta:"View source",closeBtn:"Close"},hi:{closeAria:"केस स्टडी संवाद बंद करें",prevFrameAria:"पिछला दृश्य",nextFrameAria:"अगला दृश्य",challengeTitle:"इंजीनियरिंग चुनौती",solutionTitle:"आर्किटेक्चर और समाधान",liveCta:"लाइव डेमो खोलें",repoCta:"सोर्स कोड देखें",closeBtn:"बंद करें"}};class ec{backdropEl;dialogEl;locale;currentProject=null;activeFrameIndex=0;triggerElement=null;options;handleKeyDownBound=e=>this.onKeyDown(e);constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.backdropEl=document.createElement("div"),this.backdropEl.className="modal-backdrop",this.backdropEl.setAttribute("aria-hidden","true"),this.backdropEl.addEventListener("click",n=>{n.target===this.backdropEl&&this.close()}),this.dialogEl=document.createElement("div"),this.dialogEl.className="project-modal",this.dialogEl.setAttribute("role","dialog"),this.dialogEl.setAttribute("aria-modal","true"),this.dialogEl.setAttribute("aria-labelledby","project-modal-title"),this.dialogEl.setAttribute("aria-describedby","project-modal-summary"),this.backdropEl.appendChild(this.dialogEl),e.appendChild(this.backdropEl),document.addEventListener("keydown",this.handleKeyDownBound)}isOpen(){return this.currentProject!==null}setLocale(e){this.locale=e,this.currentProject&&this.render()}open(e,t){this.triggerElement=t??document.activeElement,this.currentProject=e,this.activeFrameIndex=0,this.render(),this.backdropEl.classList.add("modal-backdrop--open"),this.backdropEl.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",this.dialogEl.querySelector('[data-role="modal-close"]')?.focus()}close(){this.currentProject&&(this.options.onActionSound?.(),this.currentProject=null,this.backdropEl.classList.remove("modal-backdrop--open"),this.backdropEl.setAttribute("aria-hidden","true"),document.body.style.overflow="",this.triggerElement?.focus(),this.triggerElement=null,this.options.onClose?.())}setFrame(e){if(!this.currentProject)return;const t=this.currentProject.visualTheme.gallery;t.length!==0&&(this.activeFrameIndex=(e%t.length+t.length)%t.length,this.options.onActionSound?.(),this.render())}render(){const e=this.currentProject;if(!e)return;const t=Ql[this.locale],n=e.visualTheme.gallery,s=n[this.activeFrameIndex]??n[0];this.dialogEl.innerHTML="";const r=document.createElement("div");r.className="project-modal__header";const a=document.createElement("div");a.className="project-modal__title-wrap";const o=document.createElement("span");o.className="eyebrow",o.textContent=`${e.indexCode} · ${e.category} · ${e.year} · ${e.role[this.locale]}`;const l=document.createElement("h2");l.id="project-modal-title",l.className="project-modal__title",l.textContent=e.title;const c=document.createElement("p");c.id="project-modal-summary",c.className="section-lead",c.textContent=e.summary[this.locale],a.append(o,l,c);const h=document.createElement("button");h.type="button",h.className="icon-btn",h.dataset.role="modal-close",h.setAttribute("aria-label",t.closeAria),h.innerHTML=at("close"),h.addEventListener("click",()=>this.close()),r.append(a,h);const d=document.createElement("div");d.className="project-modal__gallery";const f=document.createElement("div");if(f.className="project-modal__stage",this.activeFrameIndex===0){const F=document.createElement("img");F.className="project-modal__img",F.src=e.visualTheme.imageUrl,F.alt=e.visualTheme.thumbnailAlt[this.locale],f.appendChild(F)}else s&&(f.innerHTML=Tr({projectId:`${e.id}-${s.id}`,pattern:e.visualTheme.pattern,variant:s.variant,primaryToken:s.primaryToken,secondaryToken:s.secondaryToken,badgeText:`${s.title[this.locale].toUpperCase()} · ${s.highlightMetric}`,altText:`${s.title[this.locale]}: ${s.caption[this.locale]}`}));if(n.length>1){const F=document.createElement("div");F.className="project-modal__stage-nav";const B=document.createElement("button");B.type="button",B.className="icon-btn project-modal__nav-btn",B.setAttribute("aria-label",t.prevFrameAria),B.innerHTML=at("chevron-left"),B.addEventListener("click",()=>this.setFrame(this.activeFrameIndex-1));const V=document.createElement("button");V.type="button",V.className="icon-btn project-modal__nav-btn",V.setAttribute("aria-label",t.nextFrameAria),V.innerHTML=at("chevron-right"),V.addEventListener("click",()=>this.setFrame(this.activeFrameIndex+1)),F.append(B,V),f.appendChild(F)}const p=document.createElement("p");p.className="project-modal__block-copy",s&&(p.textContent=`${s.title[this.locale]} — ${s.caption[this.locale]}`);const g=document.createElement("div");g.className="project-modal__thumbs",n.forEach((F,B)=>{const V=document.createElement("button");V.type="button",V.className="project-modal__thumb-btn",V.setAttribute("aria-pressed",String(B===this.activeFrameIndex));const W=document.createElement("div");if(B===0){const H=document.createElement("img");H.className="project-modal__thumb-img",H.src=e.visualTheme.imageUrl,H.alt=F.title[this.locale],W.appendChild(H)}else W.innerHTML=Tr({projectId:`${e.id}-${F.id}`,pattern:e.visualTheme.pattern,variant:F.variant,primaryToken:F.primaryToken,secondaryToken:F.secondaryToken,badgeText:F.highlightMetric});const K=document.createElement("span");K.className="project-modal__thumb-caption",K.textContent=F.title[this.locale],V.append(W,K),V.addEventListener("click",()=>this.setFrame(B)),g.appendChild(V)}),d.append(f,p,g);const v=document.createElement("div");v.className="project-modal__metrics";for(const F of e.metrics){const B=document.createElement("div");B.className="modal-metric";const V=document.createElement("span");V.className="modal-metric__value",V.textContent=F.value;const W=document.createElement("span");W.className="modal-metric__label",W.textContent=F.label[this.locale],B.append(V,W),v.appendChild(B)}const m=document.createElement("div");m.className="project-modal__details";const u=document.createElement("div");u.className="project-modal__block";const M=document.createElement("h3");M.className="project-modal__block-title",M.textContent=t.challengeTitle;const S=document.createElement("p");S.className="project-modal__block-copy",S.textContent=e.challenge[this.locale],u.append(M,S);const x=document.createElement("div");x.className="project-modal__block";const P=document.createElement("h3");P.className="project-modal__block-title",P.textContent=t.solutionTitle;const w=document.createElement("p");w.className="project-modal__block-copy",w.textContent=e.solution[this.locale],x.append(P,w),m.append(u,x);const C=document.createElement("div");C.className="project-card__stack",C.style.paddingInline="0";for(const F of e.stack){const B=document.createElement("span");B.className="stack-chip",B.innerHTML=_a(F);const V=document.createElement("span");V.textContent=F,B.appendChild(V),C.appendChild(B)}const A=document.createElement("div");A.className="project-modal__footer";const E=document.createElement("div");E.className="project-modal__links";const _=document.createElement("a");_.className="btn btn--primary btn--sm",_.href=e.liveUrl,_.target="_blank",_.rel="noopener noreferrer",_.innerHTML=`<span>${t.liveCta}</span>${at("arrow-up-right")}`;const R=document.createElement("a");R.className="btn btn--secondary btn--sm",R.href=e.repoUrl,R.target="_blank",R.rel="noopener noreferrer",R.innerHTML=`${at("github")}<span>${t.repoCta}</span>`,E.append(_,R);const k=document.createElement("button");k.type="button",k.className="btn btn--secondary btn--sm",k.textContent=t.closeBtn,k.addEventListener("click",()=>this.close()),A.append(E,k),this.dialogEl.append(r,d,v,m,C,A)}onKeyDown(e){if(this.currentProject){if(e.key==="Escape"){e.preventDefault(),this.close();return}if(e.key==="Tab"){const t=Array.from(this.dialogEl.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(t.length===0)return;const n=t[0],s=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),s.focus()):!e.shiftKey&&document.activeElement===s&&(e.preventDefault(),n.focus())}}}dispose(){document.removeEventListener("keydown",this.handleKeyDownBound),this.currentProject&&(document.body.style.overflow=""),this.backdropEl.remove()}}const tc=["All","Cloud & AI","Full-Stack","ML & Systems"],Zi={en:{eyebrow:"GITHUB PROJECTS",heading:"Selected engineering & AI projects.",lead:"Production-inspired autonomous SRE agents, IoT computer vision, Spring Boot backends, and full-stack apps from github.com/SupriyaDutta167.",allLabel:"All",inspectBtn:"Inspect case study",liveLabel:"Live",repoLabel:"Code",showing:(i,e)=>`Showing ${i} of ${e} projects`,emptyTitle:"No projects match this filter",emptyBody:"Reset the category filter to view all Cloud & AI, Full-Stack, and ML & Systems projects.",resetFilter:"Reset filters"},hi:{eyebrow:"GITHUB प्रोजेक्ट्स",heading:"चयनित इंजीनियरिंग और AI प्रोजेक्ट्स।",lead:"github.com/SupriyaDutta167 से स्वायत्त SRE एजेंट, IoT कंप्यूटर विज़न, Spring Boot बैकएंड और फुल-स्टैक एप्लिकेशन।",allLabel:"सभी",inspectBtn:"केस स्टडी देखें",liveLabel:"लाइव",repoLabel:"कोड",showing:(i,e)=>`${e} में से ${i} प्रोजेक्ट्स दिखाए जा रहे हैं`,emptyTitle:"इस फ़िल्टर से कोई प्रोजेक्ट मेल नहीं खाता",emptyBody:"सभी Cloud & AI, Full-Stack और ML & Systems प्रोजेक्ट्स देखने के लिए फ़िल्टर रीसेट करें।",resetFilter:"फ़िल्टर रीसेट करें"}};class nc{sectionEl;eyebrowTextEl;headingEl;leadEl;filtersWrapEl;statusEl;gridEl;locale;activeFilter;items;options;constructor(e,t={}){this.options=t,this.locale=t.locale??"en",this.items=t.projects??zl,this.activeFilter=t.initialCategory??"All",this.sectionEl=document.createElement("section"),this.sectionEl.id="projects",this.sectionEl.className="section projects",this.sectionEl.setAttribute("aria-labelledby","projects-heading");const n=document.createElement("div");n.className="container";const s=document.createElement("div");s.className="section-header";const r=document.createElement("span");r.className="eyebrow";const a=document.createElement("span");a.className="eyebrow__dot",a.setAttribute("aria-hidden","true"),this.eyebrowTextEl=document.createElement("span"),r.append(a,this.eyebrowTextEl),this.headingEl=document.createElement("h2"),this.headingEl.id="projects-heading",this.headingEl.className="section-title",this.leadEl=document.createElement("p"),this.leadEl.className="section-lead",s.append(r,this.headingEl,this.leadEl);const o=document.createElement("div");o.className="projects__toolbar",this.filtersWrapEl=document.createElement("div"),this.filtersWrapEl.className="projects__filters",this.filtersWrapEl.setAttribute("role","group"),this.statusEl=document.createElement("span"),this.statusEl.className="projects__count-status",this.statusEl.setAttribute("aria-live","polite"),o.append(this.filtersWrapEl,this.statusEl),this.gridEl=document.createElement("div"),this.gridEl.className="projects__grid",n.append(s,o,this.gridEl),this.sectionEl.appendChild(n),e.appendChild(this.sectionEl),this.render()}setLocale(e){this.locale=e,this.render()}setFilter(e){this.activeFilter=e,this.renderFilters(),this.renderGrid()}render(){const e=Zi[this.locale];this.eyebrowTextEl.textContent=e.eyebrow,this.headingEl.textContent=e.heading,this.leadEl.textContent=e.lead,this.filtersWrapEl.setAttribute("aria-label",this.locale==="hi"?"श्रेणी के अनुसार प्रोजेक्ट फ़िल्टर करें":"Filter projects by category"),this.renderFilters(),this.renderGrid()}renderFilters(){const e=Zi[this.locale];this.filtersWrapEl.innerHTML="";for(const t of tc){const n=t==="All"?this.items.length:this.items.filter(a=>a.category===t).length,s=document.createElement("button");s.type="button",s.className="filter-pill",s.setAttribute("aria-pressed",String(this.activeFilter===t));const r=t==="All"?e.allLabel:t;s.innerHTML=`<span>${r}</span><span class="filter-pill__count">${n}</span>`,s.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),s.addEventListener("click",()=>{this.options.onActionSound?.(),this.setFilter(t)}),this.filtersWrapEl.appendChild(s)}}renderGrid(){const e=Zi[this.locale],t=this.activeFilter==="All"?this.items:this.items.filter(n=>n.category===this.activeFilter);if(this.statusEl.textContent=e.showing(t.length,this.items.length),this.gridEl.innerHTML="",t.length===0){const n=document.createElement("div");n.className="projects__empty";const s=document.createElement("h3");s.className="projects__empty-title",s.textContent=e.emptyTitle;const r=document.createElement("p");r.className="projects__empty-copy",r.textContent=e.emptyBody;const a=document.createElement("button");a.type="button",a.className="btn btn--primary btn--sm",a.innerHTML=`${at("reset")}<span>${e.resetFilter}</span>`,a.addEventListener("click",()=>{this.options.onActionSound?.(),this.setFilter("All")}),n.append(s,r,a),this.gridEl.appendChild(n);return}for(const n of t)this.gridEl.appendChild(this.createProjectCard(n))}createProjectCard(e){const t=Zi[this.locale],n=document.createElement("article");n.className="project-card",n.dataset.accent=e.visualTheme.accentName;const s=document.createElement("button");s.type="button",s.className="project-card__trigger",s.setAttribute("aria-label",`${e.title} — ${t.inspectBtn}`);const r=document.createElement("div");r.className="project-card__media";const a=document.createElement("img");a.className="project-card__img",a.src=e.visualTheme.imageUrl,a.alt=e.visualTheme.thumbnailAlt[this.locale],a.loading="lazy",a.decoding="async",a.addEventListener("error",()=>{a.remove();const P=document.createElement("div");P.className="project-card__svg-fallback",P.innerHTML=Tr({projectId:e.id,pattern:e.visualTheme.pattern,variant:"thumb",primaryToken:e.visualTheme.primaryToken,secondaryToken:e.visualTheme.secondaryToken,badgeText:`${e.indexCode} // ${e.category.toUpperCase()}`,altText:e.visualTheme.thumbnailAlt[this.locale]}),r.prepend(P)});const o=document.createElement("span");o.className="project-card__index-badge",o.textContent=`${e.indexCode} // ${e.category}`,r.append(a,o);const l=e.metrics[0];if(l){const P=document.createElement("span");P.className="project-card__metric",P.textContent=`${l.value} · ${l.label[this.locale]}`,r.appendChild(P)}const c=document.createElement("div");c.className="project-card__body";const h=document.createElement("div");h.className="project-card__meta-row";const d=document.createElement("span");d.className="project-card__category",d.textContent=e.category;const f=document.createElement("span");f.className="project-card__year",f.textContent=e.year,h.append(d,f);const p=document.createElement("h3");p.className="project-card__title",p.textContent=e.title;const g=document.createElement("p");g.className="project-card__summary",g.textContent=e.summary[this.locale],c.append(h,p,g),s.append(r,c),s.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),s.addEventListener("click",()=>{this.options.onActionSound?.(),this.options.onSelectProject?.(e,s)});const v=document.createElement("div");v.className="project-card__stack";for(const P of e.stack.slice(0,4)){const w=document.createElement("span");w.className="stack-chip",w.innerHTML=_a(P);const C=document.createElement("span");C.textContent=P,w.appendChild(C),v.appendChild(w)}const m=document.createElement("div");m.className="project-card__footer";const u=document.createElement("button");u.type="button",u.className="btn btn--secondary btn--sm",u.innerHTML=`<span>${t.inspectBtn}</span>${at("arrow-right")}`,u.addEventListener("mouseenter",()=>this.options.onHoverSound?.()),u.addEventListener("click",()=>{this.options.onActionSound?.(),this.options.onSelectProject?.(e,u)});const M=document.createElement("div");M.className="project-card__links";const S=document.createElement("a");S.className="project-card__ext-link",S.href=e.liveUrl,S.target="_blank",S.rel="noopener noreferrer",S.setAttribute("aria-label",`${e.title} ${t.liveLabel}`),S.innerHTML=`<span>${t.liveLabel}</span>${at("arrow-up-right")}`;const x=document.createElement("a");return x.className="project-card__ext-link",x.href=e.repoUrl,x.target="_blank",x.rel="noopener noreferrer",x.setAttribute("aria-label",`${e.title} ${t.repoLabel}`),x.innerHTML=`${at("github")}<span>${t.repoLabel}</span>`,M.append(S,x),m.append(u,M),n.append(s,v,m),n}dispose(){this.sectionEl.remove()}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xa="170",ic=0,za=1,sc=2,Zo=1,rc=2,dn=3,In=0,Dt=1,Qt=2,Pn=0,$n=1,wr=2,Ga=3,Ha=4,ac=5,Vn=100,oc=101,lc=102,cc=103,hc=104,dc=200,uc=201,fc=202,pc=203,Ar=204,Cr=205,mc=206,gc=207,vc=208,_c=209,xc=210,yc=211,Ec=212,Mc=213,Sc=214,Rr=0,Pr=1,Lr=2,_i=3,Ir=4,Dr=5,Nr=6,Ur=7,Qo=0,bc=1,Tc=2,Ln=0,wc=1,Ac=2,Cc=3,el=4,Rc=5,Pc=6,Lc=7,tl=300,xi=301,yi=302,Fr=303,kr=304,Fs=306,Or=1e3,Xn=1001,Br=1002,Jt=1003,Ic=1004,Qi=1005,en=1006,Ws=1007,qn=1008,gn=1009,nl=1010,il=1011,Xi=1012,ya=1013,jn=1014,fn=1015,qi=1016,Ea=1017,Ma=1018,Ei=1020,sl=35902,rl=1021,al=1022,jt=1023,ol=1024,ll=1025,gi=1026,Mi=1027,cl=1028,Sa=1029,hl=1030,ba=1031,Ta=1033,ws=33776,As=33777,Cs=33778,Rs=33779,zr=35840,Gr=35841,Hr=35842,Vr=35843,Wr=36196,Xr=37492,qr=37496,$r=37808,Yr=37809,jr=37810,Jr=37811,Kr=37812,Zr=37813,Qr=37814,ea=37815,ta=37816,na=37817,ia=37818,sa=37819,ra=37820,aa=37821,Ps=36492,oa=36494,la=36495,dl=36283,ca=36284,ha=36285,da=36286,Dc=3200,Nc=3201,ul=0,Uc=1,Cn="",It="srgb",bi="srgb-linear",ks="linear",Ze="srgb",ti=7680,Va=519,Fc=512,kc=513,Oc=514,fl=515,Bc=516,zc=517,Gc=518,Hc=519,Wa=35044,Xa="300 es",pn=2e3,Is=2001;class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xs=Math.PI/180,ua=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xt[i&255]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]+"-"+xt[e&255]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[t&63|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[n&255]+xt[n>>8&255]+xt[n>>16&255]+xt[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function Vc(i,e){return(i%e+e)%e}function qs(i,e,t){return(1-t)*i+t*e}function Ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,n,s,r,a,o,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],M=s[1],S=s[4],x=s[7],P=s[2],w=s[5],C=s[8];return r[0]=a*v+o*M+l*P,r[3]=a*m+o*S+l*w,r[6]=a*u+o*x+l*C,r[1]=c*v+h*M+d*P,r[4]=c*m+h*S+d*w,r[7]=c*u+h*x+d*C,r[2]=f*v+p*M+g*P,r[5]=f*m+p*S+g*w,r[8]=f*u+p*x+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($s.makeScale(e,t)),this}rotate(e){return this.premultiply($s.makeRotation(-e)),this}translate(e,t){return this.premultiply($s.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $s=new Fe;function pl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wc(){const i=Ds("canvas");return i.style.display="block",i}const qa={};function Gi(i){i in qa||(qa[i]=!0,console.warn(i))}function Xc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function qc(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $c(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const We={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ze&&(i.r=mn(i.r),i.g=mn(i.g),i.b=mn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ze&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cn?ks:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const $a=[.64,.33,.3,.6,.15,.06],Ya=[.2126,.7152,.0722],ja=[.3127,.329],Ja=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ka=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[bi]:{primaries:$a,whitePoint:ja,transfer:ks,toXYZ:Ja,fromXYZ:Ka,luminanceCoefficients:Ya,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:$a,whitePoint:ja,transfer:Ze,toXYZ:Ja,fromXYZ:Ka,luminanceCoefficients:Ya,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});let ni;class Yc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ni===void 0&&(ni=Ds("canvas")),ni.width=e.width,ni.height=e.height;const n=ni.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ni}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ds("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mn(t[n]/255)*255):t[n]=mn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jc=0;class ml{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ys(s[a].image)):r.push(Ys(s[a]))}else r=Ys(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ys(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jc=0;class At extends Ti{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,n=Xn,s=Xn,r=en,a=qn,o=jt,l=gn,c=At.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=$i(),this.name="",this.source=new ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Or:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Or:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=tl;At.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,t=0,n=0,s=1){Qe.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,x=(p+1)/2,P=(u+1)/2,w=(h+f)/4,C=(d+v)/4,A=(g+m)/4;return S>x&&S>P?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=C/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=A/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kc extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new At(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ml(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends Kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gl extends At{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zc extends At{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==p||h!==g){let m=1-o;const u=l*f+c*p+h*g+d*v,M=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){const P=Math.sqrt(S),w=Math.atan2(P,u*M);m=Math.sin(m*w)/P,o=Math.sin(o*w)/P}const x=o*M;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,d=d*m+v*x,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-o*p,e[t+2]=c*g+h*p+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Za.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Za.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return js.copy(this).projectOnVector(e),this.sub(js)}reflect(e){return this.sub(js.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const js=new L,Za=new Yi;class ji{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Vt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vt):Vt.fromBufferAttribute(r,a),Vt.applyMatrix4(e.matrixWorld),this.expandByPoint(Vt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),es.copy(n.boundingBox)),es.applyMatrix4(e.matrixWorld),this.union(es)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vt),Vt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fi),ts.subVectors(this.max,Fi),ii.subVectors(e.a,Fi),si.subVectors(e.b,Fi),ri.subVectors(e.c,Fi),yn.subVectors(si,ii),En.subVectors(ri,si),Un.subVectors(ii,ri);let t=[0,-yn.z,yn.y,0,-En.z,En.y,0,-Un.z,Un.y,yn.z,0,-yn.x,En.z,0,-En.x,Un.z,0,-Un.x,-yn.y,yn.x,0,-En.y,En.x,0,-Un.y,Un.x,0];return!Js(t,ii,si,ri,ts)||(t=[1,0,0,0,1,0,0,0,1],!Js(t,ii,si,ri,ts))?!1:(ns.crossVectors(yn,En),t=[ns.x,ns.y,ns.z],Js(t,ii,si,ri,ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(an),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const an=[new L,new L,new L,new L,new L,new L,new L,new L],Vt=new L,es=new ji,ii=new L,si=new L,ri=new L,yn=new L,En=new L,Un=new L,Fi=new L,ts=new L,ns=new L,Fn=new L;function Js(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fn.fromArray(i,r);const o=s.x*Math.abs(Fn.x)+s.y*Math.abs(Fn.y)+s.z*Math.abs(Fn.z),l=e.dot(Fn),c=t.dot(Fn),h=n.dot(Fn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Qc=new ji,ki=new L,Ks=new L;class Os{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qc.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ki.subVectors(e,this.center);const t=ki.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ki,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ks.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ki.copy(e.center).add(Ks)),this.expandByPoint(ki.copy(e.center).sub(Ks))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const on=new L,Zs=new L,is=new L,Mn=new L,Qs=new L,ss=new L,er=new L;class wa{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=on.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,t),on.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),Mn.copy(this.origin).sub(Zs);const r=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=Mn.dot(this.direction),l=-Mn.dot(is),c=Mn.lengthSq(),h=Math.abs(1-a*a);let d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){const v=1/h;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zs).addScaledVector(is,f),p}intersectSphere(e,t){on.subVectors(e.center,this.origin);const n=on.dot(this.direction),s=on.dot(on)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,t,n,s,r){Qs.subVectors(t,e),ss.subVectors(n,e),er.crossVectors(Qs,ss);let a=this.direction.dot(er),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,e);const l=o*this.direction.dot(ss.crossVectors(Mn,ss));if(l<0)return null;const c=o*this.direction.dot(Qs.cross(Mn));if(c<0||l+c>a)return null;const h=-o*Mn.dot(er);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ai.setFromMatrixColumn(e,0).length(),r=1/ai.setFromMatrixColumn(e,1).length(),a=1/ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eh,e,th)}lookAt(e,t,n){const s=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Sn.crossVectors(n,Ut),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Sn.crossVectors(n,Ut)),Sn.normalize(),rs.crossVectors(Ut,Sn),s[0]=Sn.x,s[4]=rs.x,s[8]=Ut.x,s[1]=Sn.y,s[5]=rs.y,s[9]=Ut.y,s[2]=Sn.z,s[6]=rs.z,s[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],M=n[3],S=n[7],x=n[11],P=n[15],w=s[0],C=s[4],A=s[8],E=s[12],_=s[1],R=s[5],k=s[9],F=s[13],B=s[2],V=s[6],W=s[10],K=s[14],H=s[3],re=s[7],pe=s[11],q=s[15];return r[0]=a*w+o*_+l*B+c*H,r[4]=a*C+o*R+l*V+c*re,r[8]=a*A+o*k+l*W+c*pe,r[12]=a*E+o*F+l*K+c*q,r[1]=h*w+d*_+f*B+p*H,r[5]=h*C+d*R+f*V+p*re,r[9]=h*A+d*k+f*W+p*pe,r[13]=h*E+d*F+f*K+p*q,r[2]=g*w+v*_+m*B+u*H,r[6]=g*C+v*R+m*V+u*re,r[10]=g*A+v*k+m*W+u*pe,r[14]=g*E+v*F+m*K+u*q,r[3]=M*w+S*_+x*B+P*H,r[7]=M*C+S*R+x*V+P*re,r[11]=M*A+S*k+x*W+P*pe,r[15]=M*E+S*F+x*K+P*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],u=e[15],M=d*m*c-v*f*c+v*l*p-o*m*p-d*l*u+o*f*u,S=g*f*c-h*m*c-g*l*p+a*m*p+h*l*u-a*f*u,x=h*v*c-g*d*c+g*o*p-a*v*p-h*o*u+a*d*u,P=g*d*l-h*v*l-g*o*f+a*v*f+h*o*m-a*d*m,w=t*M+n*S+s*x+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=M*C,e[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*u-n*f*u)*C,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*u+n*l*u)*C,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*C,e[4]=S*C,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*u+t*f*u)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*u-t*l*u)*C,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*C,e[8]=x*C,e[9]=(g*d*r-h*v*r-g*n*p+t*v*p+h*n*u-t*d*u)*C,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*u+t*o*u)*C,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*C,e[12]=P*C,e[13]=(h*v*s-g*d*s+g*n*f-t*v*f-h*n*m+t*d*m)*C,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*C,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,v=a*h,m=a*d,u=o*d,M=l*c,S=l*h,x=l*d,P=n.x,w=n.y,C=n.z;return s[0]=(1-(v+u))*P,s[1]=(p+x)*P,s[2]=(g-S)*P,s[3]=0,s[4]=(p-x)*w,s[5]=(1-(f+u))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+S)*C,s[9]=(m-M)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ai.set(s[0],s[1],s[2]).length();const a=ai.set(s[4],s[5],s[6]).length(),o=ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wt.copy(this);const c=1/r,h=1/a,d=1/o;return Wt.elements[0]*=c,Wt.elements[1]*=c,Wt.elements[2]*=c,Wt.elements[4]*=h,Wt.elements[5]*=h,Wt.elements[6]*=h,Wt.elements[8]*=d,Wt.elements[9]*=d,Wt.elements[10]*=d,t.setFromRotationMatrix(Wt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=pn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,g;if(o===pn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Is)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn){const l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*c,p=(n+s)*h;let g,v;if(o===pn)g=(a+r)*d,v=-2*d;else if(o===Is)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ai=new L,Wt=new nt,eh=new L(0,0,0),th=new L(1,1,1),Sn=new L,rs=new L,Ut=new L,Qa=new nt,eo=new Yi;class wt{constructor(e=0,t=0,n=0,s=wt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eo.setFromEuler(this),this.setFromQuaternion(eo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wt.DEFAULT_ORDER="XYZ";class Aa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nh=0;const to=new L,oi=new Yi,ln=new nt,as=new L,Oi=new L,ih=new L,sh=new Yi,no=new L(1,0,0),io=new L(0,1,0),so=new L(0,0,1),ro={type:"added"},rh={type:"removed"},li={type:"childadded",child:null},tr={type:"childremoved",child:null};class gt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new L,t=new wt,n=new Yi,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Fe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(no,e)}rotateY(e){return this.rotateOnAxis(io,e)}rotateZ(e){return this.rotateOnAxis(so,e)}translateOnAxis(e,t){return to.copy(e).applyQuaternion(this.quaternion),this.position.add(to.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(no,e)}translateY(e){return this.translateOnAxis(io,e)}translateZ(e){return this.translateOnAxis(so,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?as.copy(e):as.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Oi,as,this.up):ln.lookAt(as,Oi,this.up),this.quaternion.setFromRotationMatrix(ln),s&&(ln.extractRotation(s.matrixWorld),oi.setFromRotationMatrix(ln),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ro),li.child=e,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rh),tr.child=e,this.dispatchEvent(tr),tr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ro),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,e,ih),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,sh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gt.DEFAULT_UP=new L(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xt=new L,cn=new L,nr=new L,hn=new L,ci=new L,hi=new L,ao=new L,ir=new L,sr=new L,rr=new L,ar=new Qe,or=new Qe,lr=new Qe;class Yt{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xt.subVectors(e,t),s.cross(Xt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xt.subVectors(s,t),cn.subVectors(n,t),nr.subVectors(e,t);const a=Xt.dot(Xt),o=Xt.dot(cn),l=Xt.dot(nr),c=cn.dot(cn),h=cn.dot(nr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(a,hn.y),l.addScaledVector(o,hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ar.setScalar(0),or.setScalar(0),lr.setScalar(0),ar.fromBufferAttribute(e,t),or.fromBufferAttribute(e,n),lr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ar,r.x),a.addScaledVector(or,r.y),a.addScaledVector(lr,r.z),a}static isFrontFacing(e,t,n,s){return Xt.subVectors(n,t),cn.subVectors(e,t),Xt.cross(cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xt.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Xt.cross(cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Yt.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Yt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ci.subVectors(s,n),hi.subVectors(r,n),ir.subVectors(e,n);const l=ci.dot(ir),c=hi.dot(ir);if(l<=0&&c<=0)return t.copy(n);sr.subVectors(e,s);const h=ci.dot(sr),d=hi.dot(sr);if(h>=0&&d<=h)return t.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ci,a);rr.subVectors(e,r);const p=ci.dot(rr),g=hi.dot(rr);if(g>=0&&p<=g)return t.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(hi,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return ao.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(ao,o);const u=1/(m+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(ci,a).addScaledVector(hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},os={h:0,s:0,l:0};function cr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=Vc(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=cr(a,r,e+1/3),this.g=cr(a,r,e),this.b=cr(a,r,e-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=vl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return We.fromWorkingColorSpace(yt.copy(this),e),Math.round(vt(yt.r*255,0,255))*65536+Math.round(vt(yt.g*255,0,255))*256+Math.round(vt(yt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(yt.copy(this),t);const n=yt.r,s=yt.g,r=yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=It){We.fromWorkingColorSpace(yt.copy(this),e);const t=yt.r,n=yt.g,s=yt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(os);const n=qs(bn.h,os.h,t),s=qs(bn.s,os.s,t),r=qs(bn.l,os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yt=new ke;ke.NAMES=vl;let ah=0;class wi extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=$i(),this.name="",this.blending=$n,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ar,this.blendDst=Cr,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$n&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ar&&(n.blendSrc=this.blendSrc),this.blendDst!==Cr&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qt extends wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ct=new L,ls=new me;class Tt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wa,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXY(t,ls.x,ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wa&&(e.usage=this.usage),e}}class _l extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xl extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let oh=0;const zt=new nt,hr=new gt,di=new L,Ft=new ji,Bi=new ji,pt=new L;class Ct extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?xl:_l)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,n){return zt.makeTranslation(e,t,n),this.applyMatrix4(zt),this}scale(e,t,n){return zt.makeScale(e,t,n),this.applyMatrix4(zt),this}lookAt(e){return hr.lookAt(e),hr.updateMatrix(),this.applyMatrix4(hr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Ft.setFromBufferAttribute(r),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Bi.setFromBufferAttribute(o),this.morphTargetsRelative?(pt.addVectors(Ft.min,Bi.min),Ft.expandByPoint(pt),pt.addVectors(Ft.max,Bi.max),Ft.expandByPoint(pt)):(Ft.expandByPoint(Bi.min),Ft.expandByPoint(Bi.max))}Ft.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pt.fromBufferAttribute(o,c),l&&(di.fromBufferAttribute(e,c),pt.add(di)),s=Math.max(s,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new L,l[A]=new L;const c=new L,h=new L,d=new L,f=new me,p=new me,g=new me,v=new L,m=new L;function u(A,E,_){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,_),h.sub(c),d.sub(c),p.sub(f),g.sub(f);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[A].add(v),o[E].add(v),o[_].add(v),l[A].add(m),l[E].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,E=M.length;A<E;++A){const _=M[A],R=_.start,k=_.count;for(let F=R,B=R+k;F<B;F+=3)u(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new L,x=new L,P=new L,w=new L;function C(A){P.fromBufferAttribute(s,A),w.copy(P);const E=o[A];S.copy(E),S.sub(P.multiplyScalar(P.dot(E))).normalize(),x.crossVectors(w,E);const R=x.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,R)}for(let A=0,E=M.length;A<E;++A){const _=M[A],R=_.start,k=_.count;for(let F=R,B=R+k;F<B;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new Tt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oo=new nt,kn=new wa,cs=new Os,lo=new L,hs=new L,ds=new L,us=new L,dr=new L,fs=new L,co=new L,ps=new L;class Re extends gt{constructor(e=new Ct,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){fs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(dr.fromBufferAttribute(d,e),a?fs.addScaledVector(dr,h):fs.addScaledVector(dr.sub(t),h))}t.add(fs)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(r),kn.copy(e.ray).recast(e.near),!(cs.containsPoint(kn.origin)===!1&&(kn.intersectSphere(cs,lo)===null||kn.origin.distanceToSquared(lo)>(e.far-e.near)**2))&&(oo.copy(r).invert(),kn.copy(e.ray).applyMatrix4(oo),!(n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,kn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],u=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,P=S;x<P;x+=3){const w=o.getX(x),C=o.getX(x+1),A=o.getX(x+2);s=ms(this,u,e,n,c,h,d,w,C,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){const M=o.getX(m),S=o.getX(m+1),x=o.getX(m+2);s=ms(this,a,e,n,c,h,d,M,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],u=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,P=S;x<P;x+=3){const w=x,C=x+1,A=x+2;s=ms(this,u,e,n,c,h,d,w,C,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){const M=m,S=m+1,x=m+2;s=ms(this,a,e,n,c,h,d,M,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function lh(i,e,t,n,s,r,a,o){let l;if(e.side===Dt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===In,o),l===null)return null;ps.copy(o),ps.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ps);return c<t.near||c>t.far?null:{distance:c,point:ps.clone(),object:i}}function ms(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,hs),i.getVertexPosition(l,ds),i.getVertexPosition(c,us);const h=lh(i,e,t,n,hs,ds,us,co);if(h){const d=new L;Yt.getBarycoord(co,hs,ds,us,d),s&&(h.uv=Yt.getInterpolatedAttribute(s,o,l,c,d,new me)),r&&(h.uv1=Yt.getInterpolatedAttribute(r,o,l,c,d,new me)),a&&(h.normal=Yt.getInterpolatedAttribute(a,o,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};Yt.getNormal(hs,ds,us,f.normal),h.face=f,h.barycoord=d}return h}class bt extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function g(v,m,u,M,S,x,P,w,C,A,E){const _=x/C,R=P/A,k=x/2,F=P/2,B=w/2,V=C+1,W=A+1;let K=0,H=0;const re=new L;for(let pe=0;pe<W;pe++){const q=pe*R-F;for(let de=0;de<V;de++){const Se=de*_-k;re[v]=Se*M,re[m]=q*S,re[u]=B,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[u]=w>0?1:-1,h.push(re.x,re.y,re.z),d.push(de/C),d.push(1-pe/A),K+=1}}for(let pe=0;pe<A;pe++)for(let q=0;q<C;q++){const de=f+q+V*pe,Se=f+q+V*(pe+1),$=f+(q+1)+V*(pe+1),Q=f+(q+1)+V*pe;l.push(de,Se,Q),l.push(Se,$,Q),H+=6}o.addGroup(p,H,E),p+=H,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Si(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function St(i){const e={};for(let t=0;t<i.length;t++){const n=Si(i[t]);for(const s in n)e[s]=n[s]}return e}function ch(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}const hh={clone:Si,merge:St};var dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dh,this.fragmentShader=uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=ch(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class El extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tn=new L,ho=new me,uo=new me;class kt extends El{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z)}getViewSize(e,t){return this.getViewBounds(e,ho,uo),t.subVectors(uo,ho)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ui=-90,fi=1;class fh extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kt(ui,fi,e,t);s.layers=this.layers,this.add(s);const r=new kt(ui,fi,e,t);r.layers=this.layers,this.add(r);const a=new kt(ui,fi,e,t);a.layers=this.layers,this.add(a);const o=new kt(ui,fi,e,t);o.layers=this.layers,this.add(o);const l=new kt(ui,fi,e,t);l.layers=this.layers,this.add(l);const c=new kt(ui,fi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ml extends At{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:xi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ph extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ml(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Pn});r.uniforms.tEquirect.value=t;const a=new Re(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=en),new fh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const ur=new L,mh=new L,gh=new Fe;class Gn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ur.subVectors(n,t).cross(mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ur),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gh.getNormalMatrix(e),s=this.coplanarPoint(ur).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const On=new Os,gs=new L;class Ca{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],u=s[12],M=s[13],S=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-u).normalize(),n[1].setComponents(l+r,f+c,m+p,x+u).normalize(),n[2].setComponents(l+a,f+h,m+g,x+M).normalize(),n[3].setComponents(l-a,f-h,m-g,x-M).normalize(),n[4].setComponents(l-o,f-d,m-v,x-S).normalize(),t===pn)n[5].setComponents(l+o,f+d,m+v,x+S).normalize();else if(t===Is)n[5].setComponents(o,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(e){return On.center.set(0,0,0),On.radius=.7071067811865476,On.applyMatrix4(e.matrixWorld),this.intersectsSphere(On)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(gs.x=s.normal.x>0?e.max.x:e.min.x,gs.y=s.normal.y>0?e.max.y:e.min.y,gs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Sl(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vh(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ji extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){const M=u*f-a;for(let S=0;S<c;S++){const x=S*d-r;g.push(x,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<o;M++){const S=M+c*u,x=M+c*(u+1),P=M+1+c*(u+1),w=M+1+c*u;p.push(S,x,w),p.push(x,P,w)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.width,e.height,e.widthSegments,e.heightSegments)}}var _h=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xh=`#ifdef USE_ALPHAHASH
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
#endif`,yh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bh=`#ifdef USE_AOMAP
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
#endif`,Th=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wh=`#ifdef USE_BATCHING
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
#endif`,Ah=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ph=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lh=`#ifdef USE_IRIDESCENCE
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
#endif`,Ih=`#ifdef USE_BUMPMAP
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
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gh=`#define PI 3.141592653589793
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
} // validated`,Hh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vh=`vec3 transformedNormal = objectNormal;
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
#endif`,Wh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yh="gl_FragColor = linearToOutputTexel( gl_FragColor );",jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jh=`#ifdef USE_ENVMAP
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
#endif`,Kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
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
}`,ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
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
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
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
#endif`,gd=`struct PhysicalMaterial {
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
}`,vd=`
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ad=`#if defined( USE_POINTS_UV )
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
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ld=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Nd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zd=`#ifdef USE_NORMALMAP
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
#endif`,Gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nu=`float getShadowMask() {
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
}`,iu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,su=`#ifdef USE_SKINNING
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
#endif`,ru=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,au=`#ifdef USE_SKINNING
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
#endif`,ou=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,du=`#ifdef USE_TRANSMISSION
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
#endif`,uu=`#ifdef USE_TRANSMISSION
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
#endif`,fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_u=`uniform sampler2D t2D;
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
}`,xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Su=`#include <common>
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
}`,bu=`#if DEPTH_PACKING == 3200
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
}`,Tu=`#define DISTANCE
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
}`,wu=`#define DISTANCE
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
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`uniform float scale;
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
}`,Pu=`uniform vec3 diffuse;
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
}`,Lu=`#include <common>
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
}`,Iu=`uniform vec3 diffuse;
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
}`,Du=`#define LAMBERT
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
}`,Nu=`#define LAMBERT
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
}`,Uu=`#define MATCAP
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
}`,Fu=`#define MATCAP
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
}`,ku=`#define NORMAL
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
}`,Ou=`#define NORMAL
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
}`,Bu=`#define PHONG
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
}`,zu=`#define PHONG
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
}`,Gu=`#define STANDARD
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
}`,Hu=`#define STANDARD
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
}`,Vu=`#define TOON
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
}`,Wu=`#define TOON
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
}`,Xu=`uniform float size;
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
}`,qu=`uniform vec3 diffuse;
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
}`,$u=`#include <common>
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
}`,Yu=`uniform vec3 color;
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
}`,ju=`uniform float rotation;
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
}`,Ju=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:_h,alphahash_pars_fragment:xh,alphamap_fragment:yh,alphamap_pars_fragment:Eh,alphatest_fragment:Mh,alphatest_pars_fragment:Sh,aomap_fragment:bh,aomap_pars_fragment:Th,batching_pars_vertex:wh,batching_vertex:Ah,begin_vertex:Ch,beginnormal_vertex:Rh,bsdfs:Ph,iridescence_fragment:Lh,bumpmap_pars_fragment:Ih,clipping_planes_fragment:Dh,clipping_planes_pars_fragment:Nh,clipping_planes_pars_vertex:Uh,clipping_planes_vertex:Fh,color_fragment:kh,color_pars_fragment:Oh,color_pars_vertex:Bh,color_vertex:zh,common:Gh,cube_uv_reflection_fragment:Hh,defaultnormal_vertex:Vh,displacementmap_pars_vertex:Wh,displacementmap_vertex:Xh,emissivemap_fragment:qh,emissivemap_pars_fragment:$h,colorspace_fragment:Yh,colorspace_pars_fragment:jh,envmap_fragment:Jh,envmap_common_pars_fragment:Kh,envmap_pars_fragment:Zh,envmap_pars_vertex:Qh,envmap_physical_pars_fragment:hd,envmap_vertex:ed,fog_vertex:td,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:sd,gradientmap_pars_fragment:rd,lightmap_pars_fragment:ad,lights_lambert_fragment:od,lights_lambert_pars_fragment:ld,lights_pars_begin:cd,lights_toon_fragment:dd,lights_toon_pars_fragment:ud,lights_phong_fragment:fd,lights_phong_pars_fragment:pd,lights_physical_fragment:md,lights_physical_pars_fragment:gd,lights_fragment_begin:vd,lights_fragment_maps:_d,lights_fragment_end:xd,logdepthbuf_fragment:yd,logdepthbuf_pars_fragment:Ed,logdepthbuf_pars_vertex:Md,logdepthbuf_vertex:Sd,map_fragment:bd,map_pars_fragment:Td,map_particle_fragment:wd,map_particle_pars_fragment:Ad,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Rd,morphinstance_vertex:Pd,morphcolor_vertex:Ld,morphnormal_vertex:Id,morphtarget_pars_vertex:Dd,morphtarget_vertex:Nd,normal_fragment_begin:Ud,normal_fragment_maps:Fd,normal_pars_fragment:kd,normal_pars_vertex:Od,normal_vertex:Bd,normalmap_pars_fragment:zd,clearcoat_normal_fragment_begin:Gd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Vd,iridescence_pars_fragment:Wd,opaque_fragment:Xd,packing:qd,premultiplied_alpha_fragment:$d,project_vertex:Yd,dithering_fragment:jd,dithering_pars_fragment:Jd,roughnessmap_fragment:Kd,roughnessmap_pars_fragment:Zd,shadowmap_pars_fragment:Qd,shadowmap_pars_vertex:eu,shadowmap_vertex:tu,shadowmask_pars_fragment:nu,skinbase_vertex:iu,skinning_pars_vertex:su,skinning_vertex:ru,skinnormal_vertex:au,specularmap_fragment:ou,specularmap_pars_fragment:lu,tonemapping_fragment:cu,tonemapping_pars_fragment:hu,transmission_fragment:du,transmission_pars_fragment:uu,uv_pars_fragment:fu,uv_pars_vertex:pu,uv_vertex:mu,worldpos_vertex:gu,background_vert:vu,background_frag:_u,backgroundCube_vert:xu,backgroundCube_frag:yu,cube_vert:Eu,cube_frag:Mu,depth_vert:Su,depth_frag:bu,distanceRGBA_vert:Tu,distanceRGBA_frag:wu,equirect_vert:Au,equirect_frag:Cu,linedashed_vert:Ru,linedashed_frag:Pu,meshbasic_vert:Lu,meshbasic_frag:Iu,meshlambert_vert:Du,meshlambert_frag:Nu,meshmatcap_vert:Uu,meshmatcap_frag:Fu,meshnormal_vert:ku,meshnormal_frag:Ou,meshphong_vert:Bu,meshphong_frag:zu,meshphysical_vert:Gu,meshphysical_frag:Hu,meshtoon_vert:Vu,meshtoon_frag:Wu,points_vert:Xu,points_frag:qu,shadow_vert:$u,shadow_frag:Yu,sprite_vert:ju,sprite_frag:Ju},oe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Zt={basic:{uniforms:St([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:St([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:St([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:St([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:St([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:St([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:St([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:St([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:St([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:St([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:St([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:St([oe.common,oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:St([oe.lights,oe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Zt.physical={uniforms:St([Zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const vs={r:0,b:0,g:0},Bn=new wt,Ku=new nt;function Zu(i,e,t,n,s,r,a){const o=new ke(0);let l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function v(M){let S=!1;const x=g(M);x===null?u(o,l):x&&x.isColor&&(u(x,1),S=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){const x=g(S);x&&(x.isCubeTexture||x.mapping===Fs)?(h===void 0&&(h=new Re(new bt(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Si(Zt.backgroundCube.uniforms),vertexShader:Zt.backgroundCube.vertexShader,fragmentShader:Zt.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bn.copy(S.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ku.makeRotationFromEuler(Bn)),h.material.toneMapped=We.getTransfer(x.colorSpace)!==Ze,(d!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Re(new Ji(2,2),new tn({name:"BackgroundMaterial",uniforms:Si(Zt.background.uniforms),vertexShader:Zt.background.vertexShader,fragmentShader:Zt.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=We.getTransfer(x.colorSpace)!==Ze,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,S){M.getRGB(vs,yl(i)),n.buffers.color.setClear(vs.r,vs.g,vs.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:v,addToRenderList:m}}function Qu(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(_,R,k,F,B){let V=!1;const W=d(F,k,R);r!==W&&(r=W,c(r.object)),V=p(_,F,k,B),V&&g(_,F,k,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(_,R,k,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,R,k){const F=k.wireframe===!0;let B=n[_.id];B===void 0&&(B={},n[_.id]=B);let V=B[R.id];V===void 0&&(V={},B[R.id]=V);let W=V[F];return W===void 0&&(W=f(l()),V[F]=W),W}function f(_){const R=[],k=[],F=[];for(let B=0;B<t;B++)R[B]=0,k[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:F,object:_,attributes:{},index:null}}function p(_,R,k,F){const B=r.attributes,V=R.attributes;let W=0;const K=k.getAttributes();for(const H in K)if(K[H].location>=0){const pe=B[H];let q=V[H];if(q===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),pe===void 0||pe.attribute!==q||q&&pe.data!==q.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(_,R,k,F){const B={},V=R.attributes;let W=0;const K=k.getAttributes();for(const H in K)if(K[H].location>=0){let pe=V[H];pe===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor));const q={};q.attribute=pe,pe&&pe.data&&(q.data=pe.data),B[H]=q,W++}r.attributes=B,r.attributesNum=W,r.index=F}function v(){const _=r.newAttributes;for(let R=0,k=_.length;R<k;R++)_[R]=0}function m(_){u(_,0)}function u(_,R){const k=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;k[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),B[_]!==R&&(i.vertexAttribDivisor(_,R),B[_]=R)}function M(){const _=r.newAttributes,R=r.enabledAttributes;for(let k=0,F=R.length;k<F;k++)R[k]!==_[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function S(_,R,k,F,B,V,W){W===!0?i.vertexAttribIPointer(_,R,k,B,V):i.vertexAttribPointer(_,R,k,F,B,V)}function x(_,R,k,F){v();const B=F.attributes,V=k.getAttributes(),W=R.defaultAttributeValues;for(const K in V){const H=V[K];if(H.location>=0){let re=B[K];if(re===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),re!==void 0){const pe=re.normalized,q=re.itemSize,de=e.get(re);if(de===void 0)continue;const Se=de.buffer,$=de.type,Q=de.bytesPerElement,xe=$===i.INT||$===i.UNSIGNED_INT||re.gpuType===ya;if(re.isInterleavedBufferAttribute){const le=re.data,Ce=le.stride,Ie=re.offset;if(le.isInstancedInterleavedBuffer){for(let Ue=0;Ue<H.locationSize;Ue++)u(H.location+Ue,le.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ue=0;Ue<H.locationSize;Ue++)m(H.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let Ue=0;Ue<H.locationSize;Ue++)S(H.location+Ue,q/H.locationSize,$,pe,Ce*Q,(Ie+q/H.locationSize*Ue)*Q,xe)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)u(H.location+le,re.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let le=0;le<H.locationSize;le++)S(H.location+le,q/H.locationSize,$,pe,q*Q,q/H.locationSize*le*Q,xe)}}else if(W!==void 0){const pe=W[K];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(H.location,pe);break;case 3:i.vertexAttrib3fv(H.location,pe);break;case 4:i.vertexAttrib4fv(H.location,pe);break;default:i.vertexAttrib1fv(H.location,pe)}}}}M()}function P(){A();for(const _ in n){const R=n[_];for(const k in R){const F=R[k];for(const B in F)h(F[B].object),delete F[B];delete R[k]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const k in R){const F=R[k];for(const B in F)h(F[B].object),delete F[B];delete R[k]}delete n[_.id]}function C(_){for(const R in n){const k=n[R];if(k[_.id]===void 0)continue;const F=k[_.id];for(const B in F)h(F[B].object),delete F[B];delete k[_.id]}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function ef(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==jt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==fn&&!A)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:P,maxSamples:w}}function nf(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Gn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,S=M*4;let x=u.clippingState||null;l.value=x,x=h(g,f,S,p);for(let P=0;P!==S;++P)x[P]=t[P];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const u=p+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,x=p;S!==v;++S,x+=4)a.copy(d[S]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function sf(i){let e=new WeakMap;function t(a,o){return o===Fr?a.mapping=xi:o===kr&&(a.mapping=yi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fr||o===kr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ph(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class bl extends El{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const mi=4,fo=[.125,.215,.35,.446,.526,.582],Wn=20,fr=new bl,po=new ke;let pr=null,mr=0,gr=0,vr=!1;const Hn=(1+Math.sqrt(5))/2,pi=1/Hn,mo=[new L(-Hn,pi,0),new L(Hn,pi,0),new L(-pi,0,Hn),new L(pi,0,Hn),new L(0,Hn,-pi),new L(0,Hn,pi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class go{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){pr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_o(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pr,mr,gr),this._renderer.xr.enabled=vr,e.scissorTest=!1,_s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xi||e.mapping===yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:qi,format:jt,colorSpace:bi,depthBuffer:!1},s=vo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rf(r)),this._blurMaterial=af(r,e,t)}return s}_compileMaterial(e){const t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,fr)}_sceneToCubeUV(e,t,n,s){const o=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(po),h.toneMapping=Ln,h.autoClear=!1;const p=new qt({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new Re(new bt,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(po),v=!0);for(let u=0;u<6;u++){const M=u%3;M===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):M===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const S=this._cubeSize;_s(s,M*S,u>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===xi||e.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_o());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;_s(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,fr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mo[(s-r-1)%mo.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Re(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Wn-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Wn;m>Wn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wn}`);const u=[];let M=0;for(let C=0;C<Wn;++C){const A=C/v,E=Math.exp(-A*A/2);u.push(E),C===0?M+=E:C<m&&(M+=2*E)}for(let C=0;C<u.length;C++)u[C]=u[C]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const x=this._sizeLods[s],P=3*x*(s>S-mi?s-S+mi:0),w=4*(this._cubeSize-x);_s(t,P,w,3*x,2*x),l.setRenderTarget(t),l.render(d,fr)}}function rf(i){const e=[],t=[],n=[];let s=i;const r=i-mi+1+fo.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-mi?l=fo[a-i+mi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,u=1,M=new Float32Array(v*g*p),S=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let w=0;w<p;w++){const C=w%3*2/3-1,A=w>2?0:-1,E=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];M.set(E,v*g*w),S.set(f,m*g*w);const _=[w,w,w,w,w,w];x.set(_,u*g*w)}const P=new Ct;P.setAttribute("position",new Tt(M,v)),P.setAttribute("uv",new Tt(S,m)),P.setAttribute("faceIndex",new Tt(x,u)),e.push(P),s>mi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vo(i,e,t){const n=new Jn(i,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _s(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function af(i,e,t){const n=new Float32Array(Wn),s=new L(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Wn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function _o(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function xo(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Ra(){return`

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
	`}function of(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fr||l===kr,h=l===xi||l===yi;if(c||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new go(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new go(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function lf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Gi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cf(i,e,t,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,u=v.length;m<u;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const v=p[g];for(let m=0,u=v.length;m<u;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let S=0,x=M.length;S<x;S+=3){const P=M[S+0],w=M[S+1],C=M[S+2];f.push(P,w,w,C,C,P)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,x=M.length/3-1;S<x;S+=3){const P=S+0,w=S+1,C=S+2;f.push(P,w,w,C,C,P)}}else return;const m=new(pl(f)?xl:_l)(f,1);m.version=v;const u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function hf(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let M=0;M<g;M++)u+=p[M]*v[M];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function df(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uf(i,e,t){const n=new WeakMap,s=new Qe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let _=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var p=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let P=o.attributes.position.count*x,w=1;P>e.maxTextureSize&&(w=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const C=new Float32Array(P*w*4*d),A=new gl(C,P,w,d);A.type=fn,A.needsUpdate=!0;const E=x*4;for(let R=0;R<d;R++){const k=u[R],F=M[R],B=S[R],V=P*w*4*R;for(let W=0;W<k.count;W++){const K=W*E;g===!0&&(s.fromBufferAttribute(k,W),C[V+K+0]=s.x,C[V+K+1]=s.y,C[V+K+2]=s.z,C[V+K+3]=0),v===!0&&(s.fromBufferAttribute(F,W),C[V+K+4]=s.x,C[V+K+5]=s.y,C[V+K+6]=s.z,C[V+K+7]=0),m===!0&&(s.fromBufferAttribute(B,W),C[V+K+8]=s.x,C[V+K+9]=s.y,C[V+K+10]=s.z,C[V+K+11]=B.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new me(P,w)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ff(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Tl extends At{constructor(e,t,n,s,r,a,o,l,c,h=gi){if(h!==gi&&h!==Mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gi&&(n=jn),n===void 0&&h===Mi&&(n=Ei),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const wl=new At,yo=new Tl(1,1),Al=new gl,Cl=new Zc,Rl=new Ml,Eo=[],Mo=[],So=new Float32Array(16),bo=new Float32Array(9),To=new Float32Array(4);function Ai(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Eo[s];if(r===void 0&&(r=new Float32Array(s),Eo[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bs(i,e){let t=Mo[e];t===void 0&&(t=new Int32Array(e),Mo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2fv(this.addr,e),ft(t,e)}}function gf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;i.uniform3fv(this.addr,e),ft(t,e)}}function vf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4fv(this.addr,e),ft(t,e)}}function _f(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;To.set(n),i.uniformMatrix2fv(this.addr,!1,To),ft(t,n)}}function xf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;bo.set(n),i.uniformMatrix3fv(this.addr,!1,bo),ft(t,n)}}function yf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;So.set(n),i.uniformMatrix4fv(this.addr,!1,So),ft(t,n)}}function Ef(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2iv(this.addr,e),ft(t,e)}}function Sf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;i.uniform3iv(this.addr,e),ft(t,e)}}function bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4iv(this.addr,e),ft(t,e)}}function Tf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2uiv(this.addr,e),ft(t,e)}}function Af(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;i.uniform3uiv(this.addr,e),ft(t,e)}}function Cf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4uiv(this.addr,e),ft(t,e)}}function Rf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yo.compareFunction=fl,r=yo):r=wl,t.setTexture2D(e||r,s)}function Pf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cl,s)}function Lf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rl,s)}function If(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Al,s)}function Df(i){switch(i){case 5126:return pf;case 35664:return mf;case 35665:return gf;case 35666:return vf;case 35674:return _f;case 35675:return xf;case 35676:return yf;case 5124:case 35670:return Ef;case 35667:case 35671:return Mf;case 35668:case 35672:return Sf;case 35669:case 35673:return bf;case 5125:return Tf;case 36294:return wf;case 36295:return Af;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Pf;case 35680:case 36300:case 36308:case 36293:return Lf;case 36289:case 36303:case 36311:case 36292:return If}}function Nf(i,e){i.uniform1fv(this.addr,e)}function Uf(i,e){const t=Ai(e,this.size,2);i.uniform2fv(this.addr,t)}function Ff(i,e){const t=Ai(e,this.size,3);i.uniform3fv(this.addr,t)}function kf(i,e){const t=Ai(e,this.size,4);i.uniform4fv(this.addr,t)}function Of(i,e){const t=Ai(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bf(i,e){const t=Ai(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zf(i,e){const t=Ai(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gf(i,e){i.uniform1iv(this.addr,e)}function Hf(i,e){i.uniform2iv(this.addr,e)}function Vf(i,e){i.uniform3iv(this.addr,e)}function Wf(i,e){i.uniform4iv(this.addr,e)}function Xf(i,e){i.uniform1uiv(this.addr,e)}function qf(i,e){i.uniform2uiv(this.addr,e)}function $f(i,e){i.uniform3uiv(this.addr,e)}function Yf(i,e){i.uniform4uiv(this.addr,e)}function jf(i,e,t){const n=this.cache,s=e.length,r=Bs(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||wl,r[a])}function Jf(i,e,t){const n=this.cache,s=e.length,r=Bs(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cl,r[a])}function Kf(i,e,t){const n=this.cache,s=e.length,r=Bs(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rl,r[a])}function Zf(i,e,t){const n=this.cache,s=e.length,r=Bs(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Al,r[a])}function Qf(i){switch(i){case 5126:return Nf;case 35664:return Uf;case 35665:return Ff;case 35666:return kf;case 35674:return Of;case 35675:return Bf;case 35676:return zf;case 5124:case 35670:return Gf;case 35667:case 35671:return Hf;case 35668:case 35672:return Vf;case 35669:case 35673:return Wf;case 5125:return Xf;case 36294:return qf;case 36295:return $f;case 36296:return Yf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return Jf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return Zf}}class ep{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Df(t.type)}}class tp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qf(t.type)}}class np{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const _r=/(\w+)(\])?(\[|\.)?/g;function wo(i,e){i.seq.push(e),i.map[e.id]=e}function ip(i,e,t){const n=i.name,s=n.length;for(_r.lastIndex=0;;){const r=_r.exec(n),a=_r.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wo(t,c===void 0?new ep(o,i,e):new tp(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new np(o),wo(t,d)),t=d}}}class Ls{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ip(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Ao(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sp=37297;let rp=0;function ap(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Co=new Fe;function op(i){We._getMatrix(Co,We.workingColorSpace,i);const e=`mat3( ${Co.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case ks:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ro(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ap(i.getShaderSource(e),a)}else return s}function lp(i,e){const t=op(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cp(i,e){let t;switch(e){case wc:t="Linear";break;case Ac:t="Reinhard";break;case Cc:t="Cineon";break;case el:t="ACESFilmic";break;case Pc:t="AgX";break;case Lc:t="Neutral";break;case Rc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xs=new L;function hp(){We.getLuminanceCoefficients(xs);const i=xs.x.toFixed(4),e=xs.y.toFixed(4),t=xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hi).join(`
`)}function up(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hi(i){return i!==""}function Po(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lo(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pp=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(i){return i.replace(pp,gp)}const mp=new Map;function gp(i,e){let t=Oe[e];if(t===void 0){const n=mp.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fa(t)}const vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Io(i){return i.replace(vp,_p)}function _p(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Do(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function xp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===dn&&(e="SHADOWMAP_TYPE_VSM"),e}function yp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xi:case yi:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ep(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yi:e="ENVMAP_MODE_REFRACTION";break}return e}function Mp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qo:e="ENVMAP_BLENDING_MULTIPLY";break;case bc:e="ENVMAP_BLENDING_MIX";break;case Tc:e="ENVMAP_BLENDING_ADD";break}return e}function Sp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bp(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=xp(t),c=yp(t),h=Ep(t),d=Mp(t),f=Sp(t),p=dp(t),g=up(r),v=s.createProgram();let m,u,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hi).join(`
`),u.length>0&&(u+=`
`)):(m=[Do(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hi).join(`
`),u=[Do(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Ln?cp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,lp("linearToOutputTexel",t.outputColorSpace),hp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hi).join(`
`)),a=fa(a),a=Po(a,t),a=Lo(a,t),o=fa(o),o=Po(o,t),o=Lo(o,t),a=Io(a),o=Io(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const S=M+m+a,x=M+u+o,P=Ao(s,s.VERTEX_SHADER,S),w=Ao(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(R){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(w).trim();let V=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,w);else{const K=Ro(s,P,"vertex"),H=Ro(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+K+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||B==="")&&(W=!1);W&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:u}})}s.deleteShader(P),s.deleteShader(w),A=new Ls(s,v),E=fp(s,v)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,sp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=w,this}let Tp=0;class wp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ap(e),t.set(e,n)),n}}class Ap{constructor(e){this.id=Tp++,this.code=e,this.usedTimes=0}}function Cp(i,e,t,n,s,r,a){const o=new Aa,l=new wp,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,_,R,k,F){const B=k.fog,V=F.geometry,W=E.isMeshStandardMaterial?k.environment:null,K=(E.isMeshStandardMaterial?t:e).get(E.envMap||W),H=K&&K.mapping===Fs?K.image.height:null,re=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const pe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,q=pe!==void 0?pe.length:0;let de=0;V.morphAttributes.position!==void 0&&(de=1),V.morphAttributes.normal!==void 0&&(de=2),V.morphAttributes.color!==void 0&&(de=3);let Se,$,Q,xe;if(re){const Xe=Zt[re];Se=Xe.vertexShader,$=Xe.fragmentShader}else Se=E.vertexShader,$=E.fragmentShader,l.update(E),Q=l.getVertexShaderID(E),xe=l.getFragmentShaderID(E);const le=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,Ue=F.isBatchedMesh===!0,Je=!!E.map,He=!!E.matcap,rt=!!K,N=!!E.aoMap,lt=!!E.lightMap,Ge=!!E.bumpMap,Be=!!E.normalMap,we=!!E.displacementMap,Ke=!!E.emissiveMap,Te=!!E.metalnessMap,T=!!E.roughnessMap,y=E.anisotropy>0,O=E.clearcoat>0,j=E.dispersion>0,Z=E.iridescence>0,Y=E.sheen>0,Me=E.transmission>0,ie=y&&!!E.anisotropyMap,ge=O&&!!E.clearcoatMap,Ve=O&&!!E.clearcoatNormalMap,te=O&&!!E.clearcoatRoughnessMap,ve=Z&&!!E.iridescenceMap,Ae=Z&&!!E.iridescenceThicknessMap,Pe=Y&&!!E.sheenColorMap,_e=Y&&!!E.sheenRoughnessMap,ze=!!E.specularMap,Ne=!!E.specularColorMap,Ye=!!E.specularIntensityMap,I=Me&&!!E.transmissionMap,ae=Me&&!!E.thicknessMap,X=!!E.gradientMap,J=!!E.alphaMap,ue=E.alphaTest>0,ce=!!E.alphaHash,De=!!E.extensions;let tt=Ln;E.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(tt=i.toneMapping);const ht={shaderID:re,shaderType:E.type,shaderName:E.name,vertexShader:Se,fragmentShader:$,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:xe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Ue,batchingColor:Ue&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:bi,alphaToCoverage:!!E.alphaToCoverage,map:Je,matcap:He,envMap:rt,envMapMode:rt&&K.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:lt,bumpMap:Ge,normalMap:Be,displacementMap:f&&we,emissiveMap:Ke,normalMapObjectSpace:Be&&E.normalMapType===Uc,normalMapTangentSpace:Be&&E.normalMapType===ul,metalnessMap:Te,roughnessMap:T,anisotropy:y,anisotropyMap:ie,clearcoat:O,clearcoatMap:ge,clearcoatNormalMap:Ve,clearcoatRoughnessMap:te,dispersion:j,iridescence:Z,iridescenceMap:ve,iridescenceThicknessMap:Ae,sheen:Y,sheenColorMap:Pe,sheenRoughnessMap:_e,specularMap:ze,specularColorMap:Ne,specularIntensityMap:Ye,transmission:Me,transmissionMap:I,thicknessMap:ae,gradientMap:X,opaque:E.transparent===!1&&E.blending===$n&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:ue,alphaHash:ce,combine:E.combine,mapUv:Je&&v(E.map.channel),aoMapUv:N&&v(E.aoMap.channel),lightMapUv:lt&&v(E.lightMap.channel),bumpMapUv:Ge&&v(E.bumpMap.channel),normalMapUv:Be&&v(E.normalMap.channel),displacementMapUv:we&&v(E.displacementMap.channel),emissiveMapUv:Ke&&v(E.emissiveMap.channel),metalnessMapUv:Te&&v(E.metalnessMap.channel),roughnessMapUv:T&&v(E.roughnessMap.channel),anisotropyMapUv:ie&&v(E.anisotropyMap.channel),clearcoatMapUv:ge&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(E.sheenRoughnessMap.channel),specularMapUv:ze&&v(E.specularMap.channel),specularColorMapUv:Ne&&v(E.specularColorMap.channel),specularIntensityMapUv:Ye&&v(E.specularIntensityMap.channel),transmissionMapUv:I&&v(E.transmissionMap.channel),thicknessMapUv:ae&&v(E.thicknessMap.channel),alphaMapUv:J&&v(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Be||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Je||J),fog:!!B,useFog:E.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ce,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:de,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Je&&E.map.isVideoTexture===!0&&We.getTransfer(E.map.colorSpace)===Ze,decodeVideoTextureEmissive:Ke&&E.emissiveMap.isVideoTexture===!0&&We.getTransfer(E.emissiveMap.colorSpace)===Ze,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Qt,flipSided:E.side===Dt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:De&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&E.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function u(E){const _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)_.push(R),_.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(M(_,E),S(_,E),_.push(i.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function M(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function S(E,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const _=g[E.type];let R;if(_){const k=Zt[_];R=hh.clone(k.uniforms)}else R=E.uniforms;return R}function P(E,_){let R;for(let k=0,F=h.length;k<F;k++){const B=h[k];if(B.cacheKey===_){R=B,++R.usedTimes;break}}return R===void 0&&(R=new bp(i,_,E,r),h.push(R)),R}function w(E){if(--E.usedTimes===0){const _=h.indexOf(E);h[_]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:P,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:A}}function Rp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function No(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uo(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,p,g,v,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=m),e++,u}function o(d,f,p,g,v,m){const u=a(d,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(d,f,p,g,v,m){const u=a(d,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||Pp),n.length>1&&n.sort(f||No),s.length>1&&s.sort(f||No)}function h(){for(let d=e,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Lp(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Uo,i.set(n,[a])):s>=r.length?(a=new Uo,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ip(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ke};break;case"SpotLight":t={position:new L,direction:new L,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Dp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Np=0;function Up(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fp(i){const e=new Ip,t=Dp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new nt,a=new nt;function o(c){let h=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,M=0,S=0,x=0,P=0,w=0,C=0;c.sort(Up);for(let E=0,_=c.length;E<_;E++){const R=c[E],k=R.color,F=R.intensity,B=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*F,d+=k.g*F,f+=k.b*F;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],F);C++}else if(R.isDirectionalLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=W,p++}else if(R.isSpotLight){const W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(F),W.distance=B,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[v]=W;const K=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,K.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=K.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=V,x++}v++}else if(R.isRectAreaLight){const W=e.get(R);W.color.copy(k).multiplyScalar(F),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const K=R.shadow,H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=W,g++}else if(R.isHemisphereLight){const W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(F),W.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[u]=W,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==u||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==P||A.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=u,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=P,A.numLightProbes=C,n.version=Np++)}function l(c,h){let d=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let u=0,M=c.length;u<M;u++){const S=c[u];if(S.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(S.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Fo(i){const e=new Fp(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kp(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Fo(i),e.set(s,[o])):r>=a.length?(o=new Fo(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Op extends wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bp extends wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gp=`uniform sampler2D shadow_pass;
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
}`;function Hp(i,e,t){let n=new Ca;const s=new me,r=new me,a=new Qe,o=new Op({depthPacking:Nc}),l=new Bp,c={},h=t.maxTextureSize,d={[In]:Dt,[Dt]:In,[Qt]:Qt},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:zp,fragmentShader:Gp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let u=this.type;this.render=function(w,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const E=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Pn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=u!==dn&&this.type===dn,B=u===dn&&this.type!==dn;for(let V=0,W=w.length;V<W;V++){const K=w[V],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const re=H.getFrameExtents();if(s.multiply(re),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,H.mapSize.y=r.y)),H.map===null||F===!0||B===!0){const q=this.type!==dn?{minFilter:Jt,magFilter:Jt}:{};H.map!==null&&H.map.dispose(),H.map=new Jn(s.x,s.y,q),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const pe=H.getViewportCount();for(let q=0;q<pe;q++){const de=H.getViewport(q);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),k.viewport(a),H.updateMatrices(K,q),n=H.getFrustum(),x(C,A,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===dn&&M(H,A),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(E,_,R)};function M(w,C){const A=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Jn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,A,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,A,p,v,null)}function S(w,C,A,E){let _=null;const R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)_=R;else if(_=A.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=_.uuid,F=C.uuid;let B=c[k];B===void 0&&(B={},c[k]=B);let V=B[F];V===void 0&&(V=_.clone(),B[F]=V,C.addEventListener("dispose",P)),_=V}if(_.visible=C.visible,_.wireframe=C.wireframe,E===dn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:d[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const k=i.properties.get(_);k.light=A}return _}function x(w,C,A,E,_){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===dn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const F=e.update(w),B=w.material;if(Array.isArray(B)){const V=F.groups;for(let W=0,K=V.length;W<K;W++){const H=V[W],re=B[H.materialIndex];if(re&&re.visible){const pe=S(w,re,E,_);w.onBeforeShadow(i,w,C,A,F,pe,H),i.renderBufferDirect(A,null,F,pe,w,H),w.onAfterShadow(i,w,C,A,F,pe,H)}}}else if(B.visible){const V=S(w,B,E,_);w.onBeforeShadow(i,w,C,A,F,V,null),i.renderBufferDirect(A,null,F,V,w,null),w.onAfterShadow(i,w,C,A,F,V,null)}}const k=w.children;for(let F=0,B=k.length;F<B;F++)x(k[F],C,A,E,_)}function P(w){w.target.removeEventListener("dispose",P);for(const A in c){const E=c[A],_=w.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}const Vp={[Rr]:Pr,[Lr]:Nr,[Ir]:Ur,[_i]:Dr,[Pr]:Rr,[Nr]:Lr,[Ur]:Ir,[Dr]:_i};function Wp(i,e){function t(){let I=!1;const ae=new Qe;let X=null;const J=new Qe(0,0,0,0);return{setMask:function(ue){X!==ue&&!I&&(i.colorMask(ue,ue,ue,ue),X=ue)},setLocked:function(ue){I=ue},setClear:function(ue,ce,De,tt,ht){ht===!0&&(ue*=tt,ce*=tt,De*=tt),ae.set(ue,ce,De,tt),J.equals(ae)===!1&&(i.clearColor(ue,ce,De,tt),J.copy(ae))},reset:function(){I=!1,X=null,J.set(-1,0,0,0)}}}function n(){let I=!1,ae=!1,X=null,J=null,ue=null;return{setReversed:function(ce){if(ae!==ce){const De=e.get("EXT_clip_control");ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const tt=ue;ue=null,this.setClear(tt)}ae=ce},getReversed:function(){return ae},setTest:function(ce){ce?le(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(ce){X!==ce&&!I&&(i.depthMask(ce),X=ce)},setFunc:function(ce){if(ae&&(ce=Vp[ce]),J!==ce){switch(ce){case Rr:i.depthFunc(i.NEVER);break;case Pr:i.depthFunc(i.ALWAYS);break;case Lr:i.depthFunc(i.LESS);break;case _i:i.depthFunc(i.LEQUAL);break;case Ir:i.depthFunc(i.EQUAL);break;case Dr:i.depthFunc(i.GEQUAL);break;case Nr:i.depthFunc(i.GREATER);break;case Ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ce}},setLocked:function(ce){I=ce},setClear:function(ce){ue!==ce&&(ae&&(ce=1-ce),i.clearDepth(ce),ue=ce)},reset:function(){I=!1,X=null,J=null,ue=null,ae=!1}}}function s(){let I=!1,ae=null,X=null,J=null,ue=null,ce=null,De=null,tt=null,ht=null;return{setTest:function(Xe){I||(Xe?le(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Xe){ae!==Xe&&!I&&(i.stencilMask(Xe),ae=Xe)},setFunc:function(Xe,Rt,Ot){(X!==Xe||J!==Rt||ue!==Ot)&&(i.stencilFunc(Xe,Rt,Ot),X=Xe,J=Rt,ue=Ot)},setOp:function(Xe,Rt,Ot){(ce!==Xe||De!==Rt||tt!==Ot)&&(i.stencilOp(Xe,Rt,Ot),ce=Xe,De=Rt,tt=Ot)},setLocked:function(Xe){I=Xe},setClear:function(Xe){ht!==Xe&&(i.clearStencil(Xe),ht=Xe)},reset:function(){I=!1,ae=null,X=null,J=null,ue=null,ce=null,De=null,tt=null,ht=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,M=null,S=null,x=null,P=null,w=null,C=new ke(0,0,0),A=0,E=!1,_=null,R=null,k=null,F=null,B=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=K>=2);let re=null,pe={};const q=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Se=new Qe().fromArray(q),$=new Qe().fromArray(de);function Q(I,ae,X,J){const ue=new Uint8Array(4),ce=i.createTexture();i.bindTexture(I,ce),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<X;De++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(ae+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return ce}const xe={};xe[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(_i),Ge(!1),Be(za),le(i.CULL_FACE),N(Pn);function le(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ce(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ie(I,ae){return d[I]!==ae?(i.bindFramebuffer(I,ae),d[I]=ae,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ue(I,ae){let X=p,J=!1;if(I){X=f.get(ae),X===void 0&&(X=[],f.set(ae,X));const ue=I.textures;if(X.length!==ue.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,De=ue.length;ce<De;ce++)X[ce]=i.COLOR_ATTACHMENT0+ce;X.length=ue.length,J=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,J=!0);J&&i.drawBuffers(X)}function Je(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const He={[Vn]:i.FUNC_ADD,[oc]:i.FUNC_SUBTRACT,[lc]:i.FUNC_REVERSE_SUBTRACT};He[cc]=i.MIN,He[hc]=i.MAX;const rt={[dc]:i.ZERO,[uc]:i.ONE,[fc]:i.SRC_COLOR,[Ar]:i.SRC_ALPHA,[xc]:i.SRC_ALPHA_SATURATE,[vc]:i.DST_COLOR,[mc]:i.DST_ALPHA,[pc]:i.ONE_MINUS_SRC_COLOR,[Cr]:i.ONE_MINUS_SRC_ALPHA,[_c]:i.ONE_MINUS_DST_COLOR,[gc]:i.ONE_MINUS_DST_ALPHA,[yc]:i.CONSTANT_COLOR,[Ec]:i.ONE_MINUS_CONSTANT_COLOR,[Mc]:i.CONSTANT_ALPHA,[Sc]:i.ONE_MINUS_CONSTANT_ALPHA};function N(I,ae,X,J,ue,ce,De,tt,ht,Xe){if(I===Pn){v===!0&&(Ce(i.BLEND),v=!1);return}if(v===!1&&(le(i.BLEND),v=!0),I!==ac){if(I!==m||Xe!==E){if((u!==Vn||x!==Vn)&&(i.blendEquation(i.FUNC_ADD),u=Vn,x=Vn),Xe)switch(I){case $n:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wr:i.blendFunc(i.ONE,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ha:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ha:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,S=null,P=null,w=null,C.set(0,0,0),A=0,m=I,E=Xe}return}ue=ue||ae,ce=ce||X,De=De||J,(ae!==u||ue!==x)&&(i.blendEquationSeparate(He[ae],He[ue]),u=ae,x=ue),(X!==M||J!==S||ce!==P||De!==w)&&(i.blendFuncSeparate(rt[X],rt[J],rt[ce],rt[De]),M=X,S=J,P=ce,w=De),(tt.equals(C)===!1||ht!==A)&&(i.blendColor(tt.r,tt.g,tt.b,ht),C.copy(tt),A=ht),m=I,E=!1}function lt(I,ae){I.side===Qt?Ce(i.CULL_FACE):le(i.CULL_FACE);let X=I.side===Dt;ae&&(X=!X),Ge(X),I.blending===$n&&I.transparent===!1?N(Pn):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ke(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(I){_!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),_=I)}function Be(I){I!==ic?(le(i.CULL_FACE),I!==R&&(I===za?i.cullFace(i.BACK):I===sc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),R=I}function we(I){I!==k&&(W&&i.lineWidth(I),k=I)}function Ke(I,ae,X){I?(le(i.POLYGON_OFFSET_FILL),(F!==ae||B!==X)&&(i.polygonOffset(ae,X),F=ae,B=X)):Ce(i.POLYGON_OFFSET_FILL)}function Te(I){I?le(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function T(I){I===void 0&&(I=i.TEXTURE0+V-1),re!==I&&(i.activeTexture(I),re=I)}function y(I,ae,X){X===void 0&&(re===null?X=i.TEXTURE0+V-1:X=re);let J=pe[X];J===void 0&&(J={type:void 0,texture:void 0},pe[X]=J),(J.type!==I||J.texture!==ae)&&(re!==X&&(i.activeTexture(X),re=X),i.bindTexture(I,ae||xe[I]),J.type=I,J.texture=ae)}function O(){const I=pe[re];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(I){Se.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Se.copy(I))}function _e(I){$.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),$.copy(I))}function ze(I,ae){let X=c.get(ae);X===void 0&&(X=new WeakMap,c.set(ae,X));let J=X.get(I);J===void 0&&(J=i.getUniformBlockIndex(ae,I.name),X.set(I,J))}function Ne(I,ae){const J=c.get(ae).get(I);l.get(ae)!==J&&(i.uniformBlockBinding(ae,J,I.__bindingPointIndex),l.set(ae,J))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,pe={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,M=null,S=null,x=null,P=null,w=null,C=new ke(0,0,0),A=0,E=!1,_=null,R=null,k=null,F=null,B=null,Se.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ce,bindFramebuffer:Ie,drawBuffers:Ue,useProgram:Je,setBlending:N,setMaterial:lt,setFlipSided:Ge,setCullFace:Be,setLineWidth:we,setPolygonOffset:Ke,setScissorTest:Te,activeTexture:T,bindTexture:y,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:ve,texImage3D:Ae,updateUBOMapping:ze,uniformBlockBinding:Ne,texStorage2D:Ve,texStorage3D:te,texSubImage2D:Y,texSubImage3D:Me,compressedTexSubImage2D:ie,compressedTexSubImage3D:ge,scissor:Pe,viewport:_e,reset:Ye}}function ko(i,e,t,n){const s=Xp(n);switch(t){case rl:return i*e;case ol:return i*e;case ll:return i*e*2;case cl:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case hl:return i*e*2/s.components*s.byteLength;case ba:return i*e*2/s.components*s.byteLength;case al:return i*e*3/s.components*s.byteLength;case jt:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case ws:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cs:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gr:case Vr:return Math.max(i,16)*Math.max(e,8)/4;case zr:case Hr:return Math.max(i,8)*Math.max(e,8)/2;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ps:case oa:case la:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dl:case ca:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case da:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xp(i){switch(i){case gn:case nl:return{byteLength:1,components:1};case Xi:case il:case qi:return{byteLength:2,components:1};case Ea:case Ma:return{byteLength:2,components:4};case jn:case ya:case fn:return{byteLength:4,components:1};case sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qp(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return p?new OffscreenCanvas(T,y):Ds("canvas")}function v(T,y,O){let j=1;const Z=Te(T);if((Z.width>O||Z.height>O)&&(j=O/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(j*Z.width),Me=Math.floor(j*Z.height);d===void 0&&(d=g(Y,Me));const ie=y?g(Y,Me):d;return ie.width=Y,ie.height=Me,ie.getContext("2d").drawImage(T,0,0,Y,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+Me+")."),ie}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,y,O,j,Z=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=y;if(y===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),y===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),y===i.RGBA){const Me=Z?ks:We.getTransfer(j);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Me===Ze?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(T,y){let O;return T?y===null||y===jn||y===Ei?O=i.DEPTH24_STENCIL8:y===fn?O=i.DEPTH32F_STENCIL8:y===Xi&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===jn||y===Ei?O=i.DEPTH_COMPONENT24:y===fn?O=i.DEPTH_COMPONENT32F:y===Xi&&(O=i.DEPTH_COMPONENT16),O}function P(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Jt&&T.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function w(T){const y=T.target;y.removeEventListener("dispose",w),A(y),y.isVideoTexture&&h.delete(y)}function C(T){const y=T.target;y.removeEventListener("dispose",C),_(y)}function A(T){const y=n.get(T);if(y.__webglInit===void 0)return;const O=T.source,j=f.get(O);if(j){const Z=j[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(T),Object.keys(j).length===0&&f.delete(O)}n.remove(T)}function E(T){const y=n.get(T);i.deleteTexture(y.__webglTexture);const O=T.source,j=f.get(O);delete j[y.__cacheKey],a.memory.textures--}function _(T){const y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let Z=0;Z<y.__webglFramebuffer[j].length;Z++)i.deleteFramebuffer(y.__webglFramebuffer[j][Z]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=T.textures;for(let j=0,Z=O.length;j<Z;j++){const Y=n.get(O[j]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(T)}let R=0;function k(){R=0}function F(){const T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function B(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function V(T,y){const O=n.get(T);if(T.isVideoTexture&&we(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,T,y);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function W(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){$(O,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function K(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){$(O,T,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function H(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){Q(O,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}const re={[Or]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},pe={[Jt]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[Qi]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Ws]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},q={[Fc]:i.NEVER,[Hc]:i.ALWAYS,[kc]:i.LESS,[fl]:i.LEQUAL,[Oc]:i.EQUAL,[Gc]:i.GEQUAL,[Bc]:i.GREATER,[zc]:i.NOTEQUAL};function de(T,y){if(y.type===fn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===en||y.magFilter===Ws||y.magFilter===Qi||y.magFilter===qn||y.minFilter===en||y.minFilter===Ws||y.minFilter===Qi||y.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,re[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,re[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,re[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,pe[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,q[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jt||y.minFilter!==Qi&&y.minFilter!==qn||y.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Se(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",w));const j=y.source;let Z=f.get(j);Z===void 0&&(Z={},f.set(j,Z));const Y=B(y);if(Y!==T.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[Y].usedTimes++;const Me=Z[T.__cacheKey];Me!==void 0&&(Z[T.__cacheKey].usedTimes--,Me.usedTimes===0&&E(y)),T.__cacheKey=Y,T.__webglTexture=Z[Y].texture}return O}function $(T,y,O){let j=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=i.TEXTURE_3D);const Z=Se(T,y),Y=y.source;t.bindTexture(j,T.__webglTexture,i.TEXTURE0+O);const Me=n.get(Y);if(Y.version!==Me.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);const ie=We.getPrimaries(We.workingColorSpace),ge=y.colorSpace===Cn?null:We.getPrimaries(y.colorSpace),Ve=y.colorSpace===Cn||ie===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let te=v(y.image,!1,s.maxTextureSize);te=Ke(y,te);const ve=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type);let Pe=S(y.internalFormat,ve,Ae,y.colorSpace,y.isVideoTexture);de(j,y);let _e;const ze=y.mipmaps,Ne=y.isVideoTexture!==!0,Ye=Me.__version===void 0||Z===!0,I=Y.dataReady,ae=P(y,te);if(y.isDepthTexture)Pe=x(y.format===Mi,y.type),Ye&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,Pe,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Pe,te.width,te.height,0,ve,Ae,null));else if(y.isDataTexture)if(ze.length>0){Ne&&Ye&&t.texStorage2D(i.TEXTURE_2D,ae,Pe,ze[0].width,ze[0].height);for(let X=0,J=ze.length;X<J;X++)_e=ze[X],Ne?I&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,_e.width,_e.height,ve,Ae,_e.data):t.texImage2D(i.TEXTURE_2D,X,Pe,_e.width,_e.height,0,ve,Ae,_e.data);y.generateMipmaps=!1}else Ne?(Ye&&t.texStorage2D(i.TEXTURE_2D,ae,Pe,te.width,te.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,ve,Ae,te.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,te.width,te.height,0,ve,Ae,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ne&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Pe,ze[0].width,ze[0].height,te.depth);for(let X=0,J=ze.length;X<J;X++)if(_e=ze[X],y.format!==jt)if(ve!==null)if(Ne){if(I)if(y.layerUpdates.size>0){const ue=ko(_e.width,_e.height,y.format,y.type);for(const ce of y.layerUpdates){const De=_e.data.subarray(ce*ue/_e.data.BYTES_PER_ELEMENT,(ce+1)*ue/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ce,_e.width,_e.height,1,ve,De)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,_e.width,_e.height,te.depth,ve,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Pe,_e.width,_e.height,te.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,_e.width,_e.height,te.depth,ve,Ae,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Pe,_e.width,_e.height,te.depth,0,ve,Ae,_e.data)}else{Ne&&Ye&&t.texStorage2D(i.TEXTURE_2D,ae,Pe,ze[0].width,ze[0].height);for(let X=0,J=ze.length;X<J;X++)_e=ze[X],y.format!==jt?ve!==null?Ne?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Pe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?I&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,_e.width,_e.height,ve,Ae,_e.data):t.texImage2D(i.TEXTURE_2D,X,Pe,_e.width,_e.height,0,ve,Ae,_e.data)}else if(y.isDataArrayTexture)if(Ne){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Pe,te.width,te.height,te.depth),I)if(y.layerUpdates.size>0){const X=ko(te.width,te.height,y.format,y.type);for(const J of y.layerUpdates){const ue=te.data.subarray(J*X/te.data.BYTES_PER_ELEMENT,(J+1)*X/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,ve,Ae,ue)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,Ae,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,te.width,te.height,te.depth,0,ve,Ae,te.data);else if(y.isData3DTexture)Ne?(Ye&&t.texStorage3D(i.TEXTURE_3D,ae,Pe,te.width,te.height,te.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,Ae,te.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,te.width,te.height,te.depth,0,ve,Ae,te.data);else if(y.isFramebufferTexture){if(Ye)if(Ne)t.texStorage2D(i.TEXTURE_2D,ae,Pe,te.width,te.height);else{let X=te.width,J=te.height;for(let ue=0;ue<ae;ue++)t.texImage2D(i.TEXTURE_2D,ue,Pe,X,J,0,ve,Ae,null),X>>=1,J>>=1}}else if(ze.length>0){if(Ne&&Ye){const X=Te(ze[0]);t.texStorage2D(i.TEXTURE_2D,ae,Pe,X.width,X.height)}for(let X=0,J=ze.length;X<J;X++)_e=ze[X],Ne?I&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ve,Ae,_e):t.texImage2D(i.TEXTURE_2D,X,Pe,ve,Ae,_e);y.generateMipmaps=!1}else if(Ne){if(Ye){const X=Te(te);t.texStorage2D(i.TEXTURE_2D,ae,Pe,X.width,X.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ae,te)}else t.texImage2D(i.TEXTURE_2D,0,Pe,ve,Ae,te);m(y)&&u(j),Me.__version=Y.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Q(T,y,O){if(y.image.length!==6)return;const j=Se(T,y),Z=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const Y=n.get(Z);if(Z.version!==Y.__version||j===!0){t.activeTexture(i.TEXTURE0+O);const Me=We.getPrimaries(We.workingColorSpace),ie=y.colorSpace===Cn?null:We.getPrimaries(y.colorSpace),ge=y.colorSpace===Cn||Me===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Ve=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,ve=[];for(let J=0;J<6;J++)!Ve&&!te?ve[J]=v(y.image[J],!0,s.maxCubemapSize):ve[J]=te?y.image[J].image:y.image[J],ve[J]=Ke(y,ve[J]);const Ae=ve[0],Pe=r.convert(y.format,y.colorSpace),_e=r.convert(y.type),ze=S(y.internalFormat,Pe,_e,y.colorSpace),Ne=y.isVideoTexture!==!0,Ye=Y.__version===void 0||j===!0,I=Z.dataReady;let ae=P(y,Ae);de(i.TEXTURE_CUBE_MAP,y);let X;if(Ve){Ne&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,ze,Ae.width,Ae.height);for(let J=0;J<6;J++){X=ve[J].mipmaps;for(let ue=0;ue<X.length;ue++){const ce=X[ue];y.format!==jt?Pe!==null?Ne?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,ce.width,ce.height,Pe,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,ze,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,ce.width,ce.height,Pe,_e,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,ze,ce.width,ce.height,0,Pe,_e,ce.data)}}}else{if(X=y.mipmaps,Ne&&Ye){X.length>0&&ae++;const J=Te(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,ze,J.width,J.height)}for(let J=0;J<6;J++)if(te){Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve[J].width,ve[J].height,Pe,_e,ve[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ze,ve[J].width,ve[J].height,0,Pe,_e,ve[J].data);for(let ue=0;ue<X.length;ue++){const De=X[ue].image[J].image;Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,De.width,De.height,Pe,_e,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,ze,De.width,De.height,0,Pe,_e,De.data)}}else{Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pe,_e,ve[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ze,Pe,_e,ve[J]);for(let ue=0;ue<X.length;ue++){const ce=X[ue];Ne?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,Pe,_e,ce.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,ze,Pe,_e,ce.image[J])}}}m(y)&&u(i.TEXTURE_CUBE_MAP),Y.__version=Z.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function xe(T,y,O,j,Z,Y){const Me=r.convert(O.format,O.colorSpace),ie=r.convert(O.type),ge=S(O.internalFormat,Me,ie,O.colorSpace),Ve=n.get(y),te=n.get(O);if(te.__renderTarget=y,!Ve.__hasExternalTextures){const ve=Math.max(1,y.width>>Y),Ae=Math.max(1,y.height>>Y);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,Y,ge,ve,Ae,y.depth,0,Me,ie,null):t.texImage2D(Z,Y,ge,ve,Ae,0,Me,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Z,te.__webglTexture,0,Ge(y)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Z,te.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){const j=y.depthTexture,Z=j&&j.isDepthTexture?j.type:null,Y=x(y.stencilBuffer,Z),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=Ge(y);Be(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,Y,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,T)}else{const j=y.textures;for(let Z=0;Z<j.length;Z++){const Y=j[Z],Me=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),ge=S(Y.internalFormat,Me,ie,Y.colorSpace),Ve=Ge(y);O&&Be(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,ge,y.width,y.height):Be(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,ge,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ge,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),V(y.depthTexture,0);const Z=j.__webglTexture,Y=Ge(y);if(y.depthTexture.format===gi)Be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(y.depthTexture.format===Mi)Be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ie(T){const y=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=j}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=i.createRenderbuffer(),le(y.__webglDepthbuffer[j],T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),le(y.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(T,y,O){const j=n.get(T);y!==void 0&&xe(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ie(T)}function Je(T){const y=T.texture,O=n.get(T),j=n.get(y);T.addEventListener("dispose",C);const Z=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Me=Z.length>1;if(Me||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=y.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let ge=0;ge<y.mipmaps.length;ge++)O.__webglFramebuffer[ie][ge]=i.createFramebuffer()}else O.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<y.mipmaps.length;ie++)O.__webglFramebuffer[ie]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ie=0,ge=Z.length;ie<ge;ie++){const Ve=n.get(Z[ie]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Be(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<Z.length;ie++){const ge=Z[ie];O.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);const Ve=r.convert(ge.format,ge.colorSpace),te=r.convert(ge.type),ve=S(ge.internalFormat,Ve,te,ge.colorSpace,T.isXRRenderTarget===!0),Ae=Ge(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ve,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),le(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),de(i.TEXTURE_CUBE_MAP,y);for(let ie=0;ie<6;ie++)if(y.mipmaps&&y.mipmaps.length>0)for(let ge=0;ge<y.mipmaps.length;ge++)xe(O.__webglFramebuffer[ie][ge],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge);else xe(O.__webglFramebuffer[ie],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(y)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ie=0,ge=Z.length;ie<ge;ie++){const Ve=Z[ie],te=n.get(Ve);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),de(i.TEXTURE_2D,Ve),xe(O.__webglFramebuffer,T,Ve,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,0),m(Ve)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ie=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,j.__webglTexture),de(ie,y),y.mipmaps&&y.mipmaps.length>0)for(let ge=0;ge<y.mipmaps.length;ge++)xe(O.__webglFramebuffer[ge],T,y,i.COLOR_ATTACHMENT0,ie,ge);else xe(O.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,ie,0);m(y)&&u(ie),t.unbindTexture()}T.depthBuffer&&Ie(T)}function He(T){const y=T.textures;for(let O=0,j=y.length;O<j;O++){const Z=y[O];if(m(Z)){const Y=M(T),Me=n.get(Z).__webglTexture;t.bindTexture(Y,Me),u(Y),t.unbindTexture()}}}const rt=[],N=[];function lt(T){if(T.samples>0){if(Be(T)===!1){const y=T.textures,O=T.width,j=T.height;let Z=i.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(T),ie=y.length>1;if(ie)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const Ve=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,Z,i.NEAREST),l===!0&&(rt.length=0,N.length=0,rt.push(i.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.resolveDepthBuffer===!1&&(rt.push(Y),N.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const Ve=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ge(T){return Math.min(s.maxSamples,T.samples)}function Be(T){const y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(T){const y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Ke(T,y){const O=T.colorSpace,j=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==bi&&O!==Cn&&(We.getTransfer(O)===Ze?(j!==jt||Z!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Te(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Ue,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Be}function $p(i,e){function t(n,s=Cn){let r;const a=We.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.BYTE;if(n===il)return i.SHORT;if(n===Xi)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===rl)return i.ALPHA;if(n===al)return i.RGB;if(n===jt)return i.RGBA;if(n===ol)return i.LUMINANCE;if(n===ll)return i.LUMINANCE_ALPHA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===hl)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===ws||n===As||n===Cs||n===Rs)if(a===Ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zr||n===Gr||n===Hr||n===Vr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wr||n===Xr||n===qr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wr||n===Xr)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qr)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$r||n===Yr||n===jr||n===Jr||n===Kr||n===Zr||n===Qr||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$r)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yr)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jr)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jr)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kr)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zr)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qr)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ta)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ps||n===oa||n===la)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ps)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===ca||n===ha||n===da)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ps)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Yp extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Lt extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jp={type:"move"};class xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kp=`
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

}`;class Zp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new At,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new tn({vertexShader:Jp,fragmentShader:Kp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qp extends Ti{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null;const v=new Zp,m=t.getContextAttributes();let u=null,M=null;const S=[],x=[],P=new me;let w=null;const C=new kt;C.viewport=new Qe;const A=new kt;A.viewport=new Qe;const E=[C,A],_=new Yp;let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=S[$];return Q===void 0&&(Q=new xr,S[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=S[$];return Q===void 0&&(Q=new xr,S[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=S[$];return Q===void 0&&(Q=new xr,S[$]=Q),Q.getHandSpace()};function F($){const Q=x.indexOf($.inputSource);if(Q===-1)return;const xe=S[Q];xe!==void 0&&(xe.update($.inputSource,$.frame,c||a),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",V);for(let $=0;$<S.length;$++){const Q=x[$];Q!==null&&(x[$]=null,S[$].disconnect(Q))}R=null,k=null,v.reset(),e.setRenderTarget(u),p=null,f=null,d=null,s=null,M=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Jn(p.framebufferWidth,p.framebufferHeight,{format:jt,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,xe=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?Mi:gi,xe=m.stencil?Ei:jn);const Ce={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Jn(f.textureWidth,f.textureHeight,{format:jt,type:gn,depthTexture:new Tl(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V($){for(let Q=0;Q<$.removed.length;Q++){const xe=$.removed[Q],le=x.indexOf(xe);le>=0&&(x[le]=null,S[le].disconnect(xe))}for(let Q=0;Q<$.added.length;Q++){const xe=$.added[Q];let le=x.indexOf(xe);if(le===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=x.length){x.push(xe),le=Ie;break}else if(x[Ie]===null){x[Ie]=xe,le=Ie;break}if(le===-1)break}const Ce=S[le];Ce&&Ce.connect(xe)}}const W=new L,K=new L;function H($,Q,xe){W.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(xe.matrixWorld);const le=W.distanceTo(K),Ce=Q.projectionMatrix.elements,Ie=xe.projectionMatrix.elements,Ue=Ce[14]/(Ce[10]-1),Je=Ce[14]/(Ce[10]+1),He=(Ce[9]+1)/Ce[5],rt=(Ce[9]-1)/Ce[5],N=(Ce[8]-1)/Ce[0],lt=(Ie[8]+1)/Ie[0],Ge=Ue*N,Be=Ue*lt,we=le/(-N+lt),Ke=we*-N;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ke),$.translateZ(we),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ce[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Te=Ue+we,T=Je+we,y=Ge-Ke,O=Be+(le-Ke),j=He*Je/T*Te,Z=rt*Je/T*Te;$.projectionMatrix.makePerspective(y,O,j,Z,Te,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function re($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Q=$.near,xe=$.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(xe=v.depthFar)),_.near=A.near=C.near=Q,_.far=A.far=C.far=xe,(R!==_.near||k!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,k=_.far),C.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,_.layers.mask=C.layers.mask|A.layers.mask;const le=$.parent,Ce=_.cameras;re(_,le);for(let Ie=0;Ie<Ce.length;Ie++)re(Ce[Ie],le);Ce.length===2?H(_,C,A):_.projectionMatrix.copy(C.projectionMatrix),pe($,_,le)};function pe($,Q,xe){xe===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ua*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let q=null;function de($,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let le=!1;xe.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let Ie=0;Ie<xe.length;Ie++){const Ue=xe[Ie];let Je=null;if(p!==null)Je=p.getViewport(Ue);else{const rt=d.getViewSubImage(f,Ue);Je=rt.viewport,Ie===0&&(e.setRenderTargetTextures(M,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),e.setRenderTarget(M))}let He=E[Ie];He===void 0&&(He=new kt,He.layers.enable(Ie),He.viewport=new Qe,E[Ie]=He),He.matrix.fromArray(Ue.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Ue.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Je.x,Je.y,Je.width,Je.height),Ie===0&&(_.matrix.copy(He.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(He)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=d.getDepthInformation(xe[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let xe=0;xe<S.length;xe++){const le=x[xe],Ce=S[xe];le!==null&&Ce!==void 0&&Ce.update(le,Q,c||a)}q&&q($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Se=new Sl;Se.setAnimationLoop(de),this.setAnimationLoop=function($){q=$},this.dispose=function(){}}}const zn=new wt,em=new nt;function tm(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,yl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,M,S,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,M,S):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Dt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Dt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const M=e.get(u),S=M.envMap,x=M.envMapRotation;S&&(m.envMap.value=S,zn.copy(x),zn.x*=-1,zn.y*=-1,zn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),m.envMapRotation.value.setFromMatrix4(em.makeRotationFromEuler(zn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,M,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*M,m.scale.value=S*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,M){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){const M=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nm(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const x=S.program;n.uniformBlockBinding(M,x)}function c(M,S){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const P=S.program;n.updateUBOMapping(M,P);const w=e.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){const S=d();M.__bindingPointIndex=S;const x=i.createBuffer(),P=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=s[M.id],x=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,C=x.length;w<C;w++){const A=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,_=A.length;E<_;E++){const R=A[E];if(p(R,w,E,P)===!0){const k=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let V=0;V<F.length;V++){const W=F[V],K=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,k+B,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,x,P){const w=M.value,C=S+"_"+x;if(P[C]===void 0)return typeof w=="number"||typeof w=="boolean"?P[C]=w:P[C]=w.clone(),!0;{const A=P[C];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return P[C]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(M){const S=M.uniforms;let x=0;const P=16;for(let C=0,A=S.length;C<A;C++){const E=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,R=E.length;_<R;_++){const k=E[_],F=Array.isArray(k.value)?k.value:[k.value];for(let B=0,V=F.length;B<V;B++){const W=F[B],K=v(W),H=x%P,re=H%K.boundary,pe=H+re;x+=re,pe!==0&&P-pe<K.storage&&(x+=P-pe),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=K.storage}}}const w=x%P;return w>0&&(x+=P-w),M.__size=x,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class im{constructor(e={}){const{canvas:t=Wc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,u=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=Ln,this.toneMappingExposure=1;const x=this;let P=!1,w=0,C=0,A=null,E=-1,_=null;const R=new Qe,k=new Qe;let F=null;const B=new ke(0);let V=0,W=t.width,K=t.height,H=1,re=null,pe=null;const q=new Qe(0,0,W,K),de=new Qe(0,0,W,K);let Se=!1;const $=new Ca;let Q=!1,xe=!1;const le=new nt,Ce=new nt,Ie=new L,Ue=new Qe,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function rt(){return A===null?H:1}let N=n;function lt(b,D){return t.getContext(b,D)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xa}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",ce,!1),N===null){const D="webgl2";if(N=lt(D,b),N===null)throw lt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ge,Be,we,Ke,Te,T,y,O,j,Z,Y,Me,ie,ge,Ve,te,ve,Ae,Pe,_e,ze,Ne,Ye,I;function ae(){Ge=new lf(N),Ge.init(),Ne=new $p(N,Ge),Be=new tf(N,Ge,e,Ne),we=new Wp(N,Ge),Be.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Ke=new df(N),Te=new Rp,T=new qp(N,Ge,we,Te,Be,Ne,Ke),y=new sf(x),O=new of(x),j=new vh(N),Ye=new Qu(N,j),Z=new cf(N,j,Ke,Ye),Y=new ff(N,Z,j,Ke),Pe=new uf(N,Be,T),te=new nf(Te),Me=new Cp(x,y,O,Ge,Be,Ye,te),ie=new tm(x,Te),ge=new Lp,Ve=new kp(Ge),Ae=new Zu(x,y,O,we,Y,p,l),ve=new Hp(x,Y,Be),I=new nm(N,Ke,Be,we),_e=new ef(N,Ge,Ke),ze=new hf(N,Ge,Ke),Ke.programs=Me.programs,x.capabilities=Be,x.extensions=Ge,x.properties=Te,x.renderLists=ge,x.shadowMap=ve,x.state=we,x.info=Ke}ae();const X=new Qp(x,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=Ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(W,K,!1))},this.getSize=function(b){return b.set(W,K)},this.setSize=function(b,D,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,K=D,t.width=Math.floor(b*H),t.height=Math.floor(D*H),G===!0&&(t.style.width=b+"px",t.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(W*H,K*H).floor()},this.setDrawingBufferSize=function(b,D,G){W=b,K=D,H=G,t.width=Math.floor(b*G),t.height=Math.floor(D*G),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(q)},this.setViewport=function(b,D,G,z){b.isVector4?q.set(b.x,b.y,b.z,b.w):q.set(b,D,G,z),we.viewport(R.copy(q).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(de)},this.setScissor=function(b,D,G,z){b.isVector4?de.set(b.x,b.y,b.z,b.w):de.set(b,D,G,z),we.scissor(k.copy(de).multiplyScalar(H).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(b){we.setScissorTest(Se=b)},this.setOpaqueSort=function(b){re=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(b=!0,D=!0,G=!0){let z=0;if(b){let U=!1;if(A!==null){const ne=A.texture.format;U=ne===Ta||ne===ba||ne===Sa}if(U){const ne=A.texture.type,he=ne===gn||ne===jn||ne===Xi||ne===Ei||ne===Ea||ne===Ma,ye=Ae.getClearColor(),Ee=Ae.getClearAlpha(),ee=ye.r,fe=ye.g,se=ye.b;he?(g[0]=ee,g[1]=fe,g[2]=se,g[3]=Ee,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=ee,v[1]=fe,v[2]=se,v[3]=Ee,N.clearBufferiv(N.COLOR,0,v))}else z|=N.COLOR_BUFFER_BIT}D&&(z|=N.DEPTH_BUFFER_BIT),G&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),ge.dispose(),Ve.dispose(),Te.dispose(),y.dispose(),O.dispose(),Y.dispose(),Ye.dispose(),I.dispose(),Me.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ci),X.removeEventListener("sessionend",Kn),Gt.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=Ke.autoReset,D=ve.enabled,G=ve.autoUpdate,z=ve.needsUpdate,U=ve.type;ae(),Ke.autoReset=b,ve.enabled=D,ve.autoUpdate=G,ve.needsUpdate=z,ve.type=U}function ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function De(b){const D=b.target;D.removeEventListener("dispose",De),tt(D)}function tt(b){ht(b),Te.remove(b)}function ht(b){const D=Te.get(b).programs;D!==void 0&&(D.forEach(function(G){Me.releaseProgram(G)}),b.isShaderMaterial&&Me.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,G,z,U,ne){D===null&&(D=Je);const he=U.isMesh&&U.matrixWorld.determinant()<0,ye=Ki(b,D,G,z,U);we.setMaterial(z,he);let Ee=G.index,ee=1;if(z.wireframe===!0){if(Ee=Z.getWireframeAttribute(G),Ee===void 0)return;ee=2}const fe=G.drawRange,se=G.attributes.position;let Le=fe.start*ee,$e=(fe.start+fe.count)*ee;ne!==null&&(Le=Math.max(Le,ne.start*ee),$e=Math.min($e,(ne.start+ne.count)*ee)),Ee!==null?(Le=Math.max(Le,0),$e=Math.min($e,Ee.count)):se!=null&&(Le=Math.max(Le,0),$e=Math.min($e,se.count));const et=$e-Le;if(et<0||et===1/0)return;Ye.setup(U,z,ye,G,Ee);let _t,qe=_e;if(Ee!==null&&(_t=j.get(Ee),qe=ze,qe.setIndex(_t)),U.isMesh)z.wireframe===!0?(we.setLineWidth(z.wireframeLinewidth*rt()),qe.setMode(N.LINES)):qe.setMode(N.TRIANGLES);else if(U.isLine){let be=z.linewidth;be===void 0&&(be=1),we.setLineWidth(be*rt()),U.isLineSegments?qe.setMode(N.LINES):U.isLineLoop?qe.setMode(N.LINE_LOOP):qe.setMode(N.LINE_STRIP)}else U.isPoints?qe.setMode(N.POINTS):U.isSprite&&qe.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)qe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))qe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const be=U._multiDrawStarts,sn=U._multiDrawCounts,je=U._multiDrawCount,Ht=Ee?j.get(Ee).bytesPerElement:1,Qn=Te.get(z).currentProgram.getUniforms();for(let Nt=0;Nt<je;Nt++)Qn.setValue(N,"_gl_DrawID",Nt),qe.render(be[Nt]/Ht,sn[Nt])}else if(U.isInstancedMesh)qe.renderInstances(Le,et,U.count);else if(G.isInstancedBufferGeometry){const be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,sn=Math.min(G.instanceCount,be);qe.renderInstances(Le,et,sn)}else qe.render(Le,et)};function Xe(b,D,G){b.transparent===!0&&b.side===Qt&&b.forceSinglePass===!1?(b.side=Dt,b.needsUpdate=!0,Nn(b,D,G),b.side=In,b.needsUpdate=!0,Nn(b,D,G),b.side=Qt):Nn(b,D,G)}this.compile=function(b,D,G=null){G===null&&(G=b),u=Ve.get(G),u.init(D),S.push(u),G.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),b!==G&&b.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();const z=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ne=U.material;if(ne)if(Array.isArray(ne))for(let he=0;he<ne.length;he++){const ye=ne[he];Xe(ye,G,U),z.add(ye)}else Xe(ne,G,U),z.add(ne)}),S.pop(),u=null,z},this.compileAsync=function(b,D,G=null){const z=this.compile(b,D,G);return new Promise(U=>{function ne(){if(z.forEach(function(he){Te.get(he).currentProgram.isReady()&&z.delete(he)}),z.size===0){U(b);return}setTimeout(ne,10)}Ge.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Rt=null;function Ot(b){Rt&&Rt(b)}function Ci(){Gt.stop()}function Kn(){Gt.start()}const Gt=new Sl;Gt.setAnimationLoop(Ot),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(b){Rt=b,X.setAnimationLoop(b),b===null?Gt.stop():Gt.start()},X.addEventListener("sessionstart",Ci),X.addEventListener("sessionend",Kn),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(D),D=X.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,D,A),u=Ve.get(b,S.length),u.init(D),S.push(u),Ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),$.setFromProjectionMatrix(Ce),xe=this.localClippingEnabled,Q=te.init(this.clippingPlanes,xe),m=ge.get(b,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){const ne=x.xr.getDepthSensingMesh();ne!==null&&Dn(ne,D,-1/0,x.sortObjects)}Dn(b,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(re,pe),He=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,He&&Ae.addToRenderList(m,b),this.info.render.frame++,Q===!0&&te.beginShadows();const G=u.state.shadowsArray;ve.render(G,b,D),Q===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,U=m.transmissive;if(u.setupLights(),D.isArrayCamera){const ne=D.cameras;if(U.length>0)for(let he=0,ye=ne.length;he<ye;he++){const Ee=ne[he];Zn(z,U,b,Ee)}He&&Ae.render(b);for(let he=0,ye=ne.length;he<ye;he++){const Ee=ne[he];Ri(m,b,Ee,Ee.viewport)}}else U.length>0&&Zn(z,U,b,D),He&&Ae.render(b),Ri(m,b,D);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(x,b,D),Ye.resetDefaultState(),E=-1,_=null,S.pop(),S.length>0?(u=S[S.length-1],Q===!0&&te.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Dn(b,D,G,z){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){z&&Ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ce);const he=Y.update(b),ye=b.material;ye.visible&&m.push(b,he,ye,G,Ue.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){const he=Y.update(b),ye=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ue.copy(b.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ue.copy(he.boundingSphere.center)),Ue.applyMatrix4(b.matrixWorld).applyMatrix4(Ce)),Array.isArray(ye)){const Ee=he.groups;for(let ee=0,fe=Ee.length;ee<fe;ee++){const se=Ee[ee],Le=ye[se.materialIndex];Le&&Le.visible&&m.push(b,he,Le,G,Ue.z,se)}}else ye.visible&&m.push(b,he,ye,G,Ue.z,null)}}const ne=b.children;for(let he=0,ye=ne.length;he<ye;he++)Dn(ne[he],D,G,z)}function Ri(b,D,G,z){const U=b.opaque,ne=b.transmissive,he=b.transparent;u.setupLightsView(G),Q===!0&&te.setGlobalState(x.clippingPlanes,G),z&&we.viewport(R.copy(z)),U.length>0&&vn(U,D,G),ne.length>0&&vn(ne,D,G),he.length>0&&vn(he,D,G),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Zn(b,D,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[z.id]===void 0&&(u.state.transmissionRenderTarget[z.id]=new Jn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?qi:gn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));const ne=u.state.transmissionRenderTarget[z.id],he=z.viewport||R;ne.setSize(he.z,he.w);const ye=x.getRenderTarget();x.setRenderTarget(ne),x.getClearColor(B),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),He&&Ae.render(G);const Ee=x.toneMapping;x.toneMapping=Ln;const ee=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),u.setupLightsView(z),Q===!0&&te.setGlobalState(x.clippingPlanes,z),vn(b,G,z),T.updateMultisampleRenderTarget(ne),T.updateRenderTargetMipmap(ne),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let se=0,Le=D.length;se<Le;se++){const $e=D[se],et=$e.object,_t=$e.geometry,qe=$e.material,be=$e.group;if(qe.side===Qt&&et.layers.test(z.layers)){const sn=qe.side;qe.side=Dt,qe.needsUpdate=!0,Pi(et,G,z,_t,qe,be),qe.side=sn,qe.needsUpdate=!0,fe=!0}}fe===!0&&(T.updateMultisampleRenderTarget(ne),T.updateRenderTargetMipmap(ne))}x.setRenderTarget(ye),x.setClearColor(B,V),ee!==void 0&&(z.viewport=ee),x.toneMapping=Ee}function vn(b,D,G){const z=D.isScene===!0?D.overrideMaterial:null;for(let U=0,ne=b.length;U<ne;U++){const he=b[U],ye=he.object,Ee=he.geometry,ee=z===null?he.material:z,fe=he.group;ye.layers.test(G.layers)&&Pi(ye,D,G,Ee,ee,fe)}}function Pi(b,D,G,z,U,ne){b.onBeforeRender(x,D,G,z,U,ne),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(x,D,G,z,b,ne),U.transparent===!0&&U.side===Qt&&U.forceSinglePass===!1?(U.side=Dt,U.needsUpdate=!0,x.renderBufferDirect(G,D,z,U,b,ne),U.side=In,U.needsUpdate=!0,x.renderBufferDirect(G,D,z,U,b,ne),U.side=Qt):x.renderBufferDirect(G,D,z,U,b,ne),b.onAfterRender(x,D,G,z,U,ne)}function Nn(b,D,G){D.isScene!==!0&&(D=Je);const z=Te.get(b),U=u.state.lights,ne=u.state.shadowsArray,he=U.state.version,ye=Me.getParameters(b,U.state,ne,D,G),Ee=Me.getProgramCacheKey(ye);let ee=z.programs;z.environment=b.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(b.isMeshStandardMaterial?O:y).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,ee===void 0&&(b.addEventListener("dispose",De),ee=new Map,z.programs=ee);let fe=ee.get(Ee);if(fe!==void 0){if(z.currentProgram===fe&&z.lightsStateVersion===he)return Ii(b,ye),fe}else ye.uniforms=Me.getUniforms(b),b.onBeforeCompile(ye,x),fe=Me.acquireProgram(ye,Ee),ee.set(Ee,fe),z.uniforms=ye.uniforms;const se=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(se.clippingPlanes=te.uniform),Ii(b,ye),z.needsLights=Hs(b),z.lightsStateVersion=he,z.needsLights&&(se.ambientLightColor.value=U.state.ambient,se.lightProbe.value=U.state.probe,se.directionalLights.value=U.state.directional,se.directionalLightShadows.value=U.state.directionalShadow,se.spotLights.value=U.state.spot,se.spotLightShadows.value=U.state.spotShadow,se.rectAreaLights.value=U.state.rectArea,se.ltc_1.value=U.state.rectAreaLTC1,se.ltc_2.value=U.state.rectAreaLTC2,se.pointLights.value=U.state.point,se.pointLightShadows.value=U.state.pointShadow,se.hemisphereLights.value=U.state.hemi,se.directionalShadowMap.value=U.state.directionalShadowMap,se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,se.spotShadowMap.value=U.state.spotShadowMap,se.spotLightMatrix.value=U.state.spotLightMatrix,se.spotLightMap.value=U.state.spotLightMap,se.pointShadowMap.value=U.state.pointShadowMap,se.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=fe,z.uniformsList=null,fe}function Li(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=Ls.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Ii(b,D){const G=Te.get(b);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Ki(b,D,G,z,U){D.isScene!==!0&&(D=Je),T.resetTextureUnits();const ne=D.fog,he=z.isMeshStandardMaterial?D.environment:null,ye=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bi,Ee=(z.isMeshStandardMaterial?O:y).get(z.envMap||he),ee=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,fe=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),se=!!G.morphAttributes.position,Le=!!G.morphAttributes.normal,$e=!!G.morphAttributes.color;let et=Ln;z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(et=x.toneMapping);const _t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,qe=_t!==void 0?_t.length:0,be=Te.get(z),sn=u.state.lights;if(Q===!0&&(xe===!0||b!==_)){const Bt=b===_&&z.id===E;te.setState(z,b,Bt)}let je=!1;z.version===be.__version?(be.needsLights&&be.lightsStateVersion!==sn.state.version||be.outputColorSpace!==ye||U.isBatchedMesh&&be.batching===!1||!U.isBatchedMesh&&be.batching===!0||U.isBatchedMesh&&be.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&be.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&be.instancing===!1||!U.isInstancedMesh&&be.instancing===!0||U.isSkinnedMesh&&be.skinning===!1||!U.isSkinnedMesh&&be.skinning===!0||U.isInstancedMesh&&be.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&be.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&be.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&be.instancingMorph===!1&&U.morphTexture!==null||be.envMap!==Ee||z.fog===!0&&be.fog!==ne||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==te.numPlanes||be.numIntersection!==te.numIntersection)||be.vertexAlphas!==ee||be.vertexTangents!==fe||be.morphTargets!==se||be.morphNormals!==Le||be.morphColors!==$e||be.toneMapping!==et||be.morphTargetsCount!==qe)&&(je=!0):(je=!0,be.__version=z.version);let Ht=be.currentProgram;je===!0&&(Ht=Nn(z,D,U));let Qn=!1,Nt=!1,Di=!1;const it=Ht.getUniforms(),Kt=be.uniforms;if(we.useProgram(Ht.program)&&(Qn=!0,Nt=!0,Di=!0),z.id!==E&&(E=z.id,Nt=!0),Qn||_!==b){we.buffers.depth.getReversed()?(le.copy(b.projectionMatrix),qc(le),$c(le),it.setValue(N,"projectionMatrix",le)):it.setValue(N,"projectionMatrix",b.projectionMatrix),it.setValue(N,"viewMatrix",b.matrixWorldInverse);const _n=it.map.cameraPosition;_n!==void 0&&_n.setValue(N,Ie.setFromMatrixPosition(b.matrixWorld)),Be.logarithmicDepthBuffer&&it.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&it.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,Nt=!0,Di=!0)}if(U.isSkinnedMesh){it.setOptional(N,U,"bindMatrix"),it.setOptional(N,U,"bindMatrixInverse");const Bt=U.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),it.setValue(N,"boneTexture",Bt.boneTexture,T))}U.isBatchedMesh&&(it.setOptional(N,U,"batchingTexture"),it.setValue(N,"batchingTexture",U._matricesTexture,T),it.setOptional(N,U,"batchingIdTexture"),it.setValue(N,"batchingIdTexture",U._indirectTexture,T),it.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&it.setValue(N,"batchingColorTexture",U._colorsTexture,T));const Ni=G.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&Pe.update(U,G,Ht),(Nt||be.receiveShadow!==U.receiveShadow)&&(be.receiveShadow=U.receiveShadow,it.setValue(N,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Kt.envMap.value=Ee,Kt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Kt.envMapIntensity.value=D.environmentIntensity),Nt&&(it.setValue(N,"toneMappingExposure",x.toneMappingExposure),be.needsLights&&Gs(Kt,Di),ne&&z.fog===!0&&ie.refreshFogUniforms(Kt,ne),ie.refreshMaterialUniforms(Kt,z,H,K,u.state.transmissionRenderTarget[b.id]),Ls.upload(N,Li(be),Kt,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ls.upload(N,Li(be),Kt,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&it.setValue(N,"center",U.center),it.setValue(N,"modelViewMatrix",U.modelViewMatrix),it.setValue(N,"normalMatrix",U.normalMatrix),it.setValue(N,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Bt=z.uniformsGroups;for(let _n=0,xn=Bt.length;_n<xn;_n++){const ka=Bt[_n];I.update(ka,Ht),I.bind(ka,Ht)}}return Ht}function Gs(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Hs(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,D,G){Te.get(b.texture).__webglTexture=D,Te.get(b.depthTexture).__webglTexture=G;const z=Te.get(b);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=G===void 0,z.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){const G=Te.get(b);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,G=0){A=b,w=D,C=G;let z=!0,U=null,ne=!1,he=!1;if(b){const Ee=Te.get(b);if(Ee.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(Ee.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Ee.__hasExternalTextures)T.rebindTextures(b,Te.get(b.texture).__webglTexture,Te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const se=b.depthTexture;if(Ee.__boundDepthTexture!==se){if(se!==null&&Te.has(se)&&(b.width!==se.image.width||b.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const ee=b.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(he=!0);const fe=Te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(fe[D])?U=fe[D][G]:U=fe[D],ne=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?U=Te.get(b).__webglMultisampledFramebuffer:Array.isArray(fe)?U=fe[G]:U=fe,R.copy(b.viewport),k.copy(b.scissor),F=b.scissorTest}else R.copy(q).multiplyScalar(H).floor(),k.copy(de).multiplyScalar(H).floor(),F=Se;if(we.bindFramebuffer(N.FRAMEBUFFER,U)&&z&&we.drawBuffers(b,U),we.viewport(R),we.scissor(k),we.setScissorTest(F),ne){const Ee=Te.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ee.__webglTexture,G)}else if(he){const Ee=Te.get(b.texture),ee=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.__webglTexture,G||0,ee)}E=-1},this.readRenderTargetPixels=function(b,D,G,z,U,ne,he){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye){we.bindFramebuffer(N.FRAMEBUFFER,ye);try{const Ee=b.texture,ee=Ee.format,fe=Ee.type;if(!Be.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-z&&G>=0&&G<=b.height-U&&N.readPixels(D,G,z,U,Ne.convert(ee),Ne.convert(fe),ne)}finally{const Ee=A!==null?Te.get(A).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,D,G,z,U,ne,he){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye){const Ee=b.texture,ee=Ee.format,fe=Ee.type;if(!Be.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-z&&G>=0&&G<=b.height-U){we.bindFramebuffer(N.FRAMEBUFFER,ye);const se=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,se),N.bufferData(N.PIXEL_PACK_BUFFER,ne.byteLength,N.STREAM_READ),N.readPixels(D,G,z,U,Ne.convert(ee),Ne.convert(fe),0);const Le=A!==null?Te.get(A).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,Le);const $e=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xc(N,$e,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,se),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ne),N.deleteBuffer(se),N.deleteSync($e),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,G=0){b.isTexture!==!0&&(Gi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);const z=Math.pow(2,-G),U=Math.floor(b.image.width*z),ne=Math.floor(b.image.height*z),he=D!==null?D.x:0,ye=D!==null?D.y:0;T.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,he,ye,U,ne),we.unbindTexture()},this.copyTextureToTexture=function(b,D,G=null,z=null,U=0){b.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1],D=arguments[2],U=arguments[3]||0,G=null);let ne,he,ye,Ee,ee,fe,se,Le,$e;const et=b.isCompressedTexture?b.mipmaps[U]:b.image;G!==null?(ne=G.max.x-G.min.x,he=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,Ee=G.min.x,ee=G.min.y,fe=G.isBox3?G.min.z:0):(ne=et.width,he=et.height,ye=et.depth||1,Ee=0,ee=0,fe=0),z!==null?(se=z.x,Le=z.y,$e=z.z):(se=0,Le=0,$e=0);const _t=Ne.convert(D.format),qe=Ne.convert(D.type);let be;D.isData3DTexture?(T.setTexture3D(D,0),be=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),be=N.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),be=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);const sn=N.getParameter(N.UNPACK_ROW_LENGTH),je=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ht=N.getParameter(N.UNPACK_SKIP_PIXELS),Qn=N.getParameter(N.UNPACK_SKIP_ROWS),Nt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,et.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ee),N.pixelStorei(N.UNPACK_SKIP_ROWS,ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,fe);const Di=b.isDataArrayTexture||b.isData3DTexture,it=D.isDataArrayTexture||D.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Kt=Te.get(b),Ni=Te.get(D),Bt=Te.get(Kt.__renderTarget),_n=Te.get(Ni.__renderTarget);we.bindFramebuffer(N.READ_FRAMEBUFFER,Bt.__webglFramebuffer),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let xn=0;xn<ye;xn++)Di&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(b).__webglTexture,U,fe+xn),b.isDepthTexture?(it&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(D).__webglTexture,U,$e+xn),N.blitFramebuffer(Ee,ee,ne,he,se,Le,ne,he,N.DEPTH_BUFFER_BIT,N.NEAREST)):it?N.copyTexSubImage3D(be,U,se,Le,$e+xn,Ee,ee,ne,he):N.copyTexSubImage2D(be,U,se,Le,$e+xn,Ee,ee,ne,he);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else it?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(be,U,se,Le,$e,ne,he,ye,_t,qe,et.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(be,U,se,Le,$e,ne,he,ye,_t,et.data):N.texSubImage3D(be,U,se,Le,$e,ne,he,ye,_t,qe,et):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,se,Le,ne,he,_t,qe,et.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,se,Le,et.width,et.height,_t,et.data):N.texSubImage2D(N.TEXTURE_2D,U,se,Le,ne,he,_t,qe,et);N.pixelStorei(N.UNPACK_ROW_LENGTH,sn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,je),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ht),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt),U===0&&D.generateMipmaps&&N.generateMipmap(be),we.unbindTexture()},this.copyTextureToTexture3D=function(b,D,G=null,z=null,U=0){return b.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,z=arguments[1]||null,b=arguments[2],D=arguments[3],U=arguments[4]||0),Gi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,G,z,U)},this.initRenderTarget=function(b){Te.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),we.unbindTexture()},this.resetState=function(){w=0,C=0,A=null,we.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}class sm extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rm extends wi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Oo=new nt,pa=new wa,ys=new Os,Es=new L;class am extends gt{constructor(e=new Ct,t=new rm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(s),ys.radius+=r,e.ray.intersectsSphere(ys)===!1)return;Oo.copy(s).invert(),pa.copy(e.ray).applyMatrix4(Oo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,v=p;g<v;g++){const m=c.getX(g);Es.fromBufferAttribute(d,m),Bo(Es,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,v=p;g<v;g++)Es.fromBufferAttribute(d,g),Bo(Es,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bo(i,e,t,n,s,r,a){const o=pa.distanceSqToPoint(i);if(o<t){const l=new L;pa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class om extends At{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,s=[],r=[],a=[],o=new L,l=new nt;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(vt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(vt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Pa extends nn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lm extends Pa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function La(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Ms=new L,yr=new La,Er=new La,Mr=new La;class cm extends nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ms.subVectors(s[0],s[1]).add(s[0]),c=Ms);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ms.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ms),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),yr.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,m),Er.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,m),Mr.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(yr.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Er.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Mr.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(yr.calc(l),Er.calc(l),Mr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function zo(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function hm(i,e){const t=1-i;return t*t*e}function dm(i,e){return 2*(1-i)*i*e}function um(i,e){return i*i*e}function Vi(i,e,t,n){return hm(i,e)+dm(i,t)+um(i,n)}function fm(i,e){const t=1-i;return t*t*t*e}function pm(i,e){const t=1-i;return 3*t*t*i*e}function mm(i,e){return 3*(1-i)*i*i*e}function gm(i,e){return i*i*i*e}function Wi(i,e,t,n,s){return fm(i,e)+pm(i,t)+mm(i,n)+gm(i,s)}class Pl extends nn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wi(e,s.x,r.x,a.x,o.x),Wi(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vm extends nn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wi(e,s.x,r.x,a.x,o.x),Wi(e,s.y,r.y,a.y,o.y),Wi(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ll extends nn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _m extends nn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Il extends nn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vi(e,s.x,r.x,a.x),Vi(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xm extends nn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vi(e,s.x,r.x,a.x),Vi(e,s.y,r.y,a.y),Vi(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dl extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(zo(o,l.x,c.x,h.x,d.x),zo(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var Go=Object.freeze({__proto__:null,ArcCurve:lm,CatmullRomCurve3:cm,CubicBezierCurve:Pl,CubicBezierCurve3:vm,EllipseCurve:Pa,LineCurve:Ll,LineCurve3:_m,QuadraticBezierCurve:Il,QuadraticBezierCurve3:xm,SplineCurve:Dl});class ym extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Go[s.type]().fromJSON(s))}return this}}class Em extends ym{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ll(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Il(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Pl(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Dl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Pa(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ia extends Ct{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,d=new L,f=new me,p=new L,g=new L,v=new L;let m=0,u=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,u=e[M+1].y-e[M].y,p.x=u*1,p.y=-m,p.z=u*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,u=e[M+1].y-e[M].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let M=0;M<=t;M++){const S=n+M*h*s,x=Math.sin(S),P=Math.cos(S);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*x,d.y=e[w].y,d.z=e[w].x*P,a.push(d.x,d.y,d.z),f.x=M/t,f.y=w/(e.length-1),o.push(f.x,f.y);const C=l[3*w+0]*x,A=l[3*w+1],E=l[3*w+0]*P;c.push(C,A,E)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){const x=S+M*e.length,P=x,w=x+e.length,C=x+e.length+1,A=x+1;r.push(P,w,A),r.push(C,A,w)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.points,e.segments,e.phiStart,e.phiLength)}}class Ns extends Ia{constructor(e=1,t=1,n=4,s=8){const r=new Em;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Ns(e.radius,e.length,e.capSegments,e.radialSegments)}}class Us extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Rn extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],p=[];let g=0;const v=[],m=n/2;let u=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function M(){const x=new L,P=new L;let w=0;const C=(t-e)/n;for(let A=0;A<=r;A++){const E=[],_=A/r,R=_*(t-e)+e;for(let k=0;k<=s;k++){const F=k/s,B=F*l+o,V=Math.sin(B),W=Math.cos(B);P.x=R*V,P.y=-_*n+m,P.z=R*W,d.push(P.x,P.y,P.z),x.set(V,C,W).normalize(),f.push(x.x,x.y,x.z),p.push(F,1-_),E.push(g++)}v.push(E)}for(let A=0;A<s;A++)for(let E=0;E<r;E++){const _=v[E][A],R=v[E+1][A],k=v[E+1][A+1],F=v[E][A+1];(e>0||E!==0)&&(h.push(_,R,F),w+=3),(t>0||E!==r-1)&&(h.push(R,k,F),w+=3)}c.addGroup(u,w,0),u+=w}function S(x){const P=g,w=new me,C=new L;let A=0;const E=x===!0?e:t,_=x===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*_,0),f.push(0,_,0),p.push(.5,.5),g++;const R=g;for(let k=0;k<=s;k++){const B=k/s*l+o,V=Math.cos(B),W=Math.sin(B);C.x=E*W,C.y=m*_,C.z=E*V,d.push(C.x,C.y,C.z),f.push(0,_,0),w.x=V*.5+.5,w.y=W*.5*_+.5,p.push(w.x,w.y),g++}for(let k=0;k<s;k++){const F=P+k,B=R+k;x===!0?h.push(B,B+1,F):h.push(B+1,B,F),A+=3}c.addGroup(u,A,x===!0?1:2),u+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Da extends Rn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Da(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zs extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new L,x=new L,P=new L;for(let w=0;w<t.length;w+=3)p(t[w+0],S),p(t[w+1],x),p(t[w+2],P),l(S,x,P,M)}function l(M,S,x,P){const w=P+1,C=[];for(let A=0;A<=w;A++){C[A]=[];const E=M.clone().lerp(x,A/w),_=S.clone().lerp(x,A/w),R=w-A;for(let k=0;k<=R;k++)k===0&&A===w?C[A][k]=E:C[A][k]=E.clone().lerp(_,k/R)}for(let A=0;A<w;A++)for(let E=0;E<2*(w-A)-1;E++){const _=Math.floor(E/2);E%2===0?(f(C[A][_+1]),f(C[A+1][_]),f(C[A][_])):(f(C[A][_+1]),f(C[A+1][_+1]),f(C[A+1][_]))}}function c(M){const S=new L;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(M),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){const M=new L;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const x=m(M)/2/Math.PI+.5,P=u(M)/Math.PI+.5;a.push(x,1-P)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){const S=a[M+0],x=a[M+2],P=a[M+4],w=Math.max(S,x,P),C=Math.min(S,x,P);w>.9&&C<.1&&(S<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),P<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,S){const x=M*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){const M=new L,S=new L,x=new L,P=new L,w=new me,C=new me,A=new me;for(let E=0,_=0;E<r.length;E+=9,_+=6){M.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),w.set(a[_+0],a[_+1]),C.set(a[_+2],a[_+3]),A.set(a[_+4],a[_+5]),P.copy(M).add(S).add(x).divideScalar(3);const R=m(P);v(w,_+0,M,R),v(C,_+2,S,R),v(A,_+4,x,R)}}function v(M,S,x,P){P<0&&M.x===1&&(a[S]=M.x-1),x.x===0&&x.z===0&&(a[S]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function u(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.vertices,e.indices,e.radius,e.details)}}class Na extends zs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Na(e.radius,e.detail)}}class Ua extends zs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ua(e.radius,e.detail)}}class $t extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new L,f=new L,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){const M=[],S=u/n;let x=0;u===0&&a===0?x=.5/t:u===n&&l===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){const w=P/t;d.x=-e*Math.cos(s+w*r)*Math.sin(a+S*o),d.y=e*Math.cos(a+S*o),d.z=e*Math.sin(s+w*r)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(w+x,1-S),M.push(c++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<t;M++){const S=h[u][M+1],x=h[u][M],P=h[u+1][M],w=h[u+1][M+1];(u!==0||a>0)&&p.push(S,x,w),(u!==n-1||l<Math.PI)&&p.push(x,P,w)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class un extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,d=new L,f=new L;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,M=(s+1)*p+g;a.push(v,m,M),a.push(m,u,M)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ot extends wi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fa extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Mm extends Fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Sr=new nt,Ho=new L,Vo=new L;class Nl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ho.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ho),Vo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vo),t.updateMatrixWorld(),Sr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wo=new nt,zi=new L,br=new L;class Sm extends Nl{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zi.setFromMatrixPosition(e.matrixWorld),n.position.copy(zi),br.copy(n.position),br.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(br),n.updateMatrixWorld(),s.makeTranslation(-zi.x,-zi.y,-zi.z),Wo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo)}}class Ss extends Fa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class bm extends Nl{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tm extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new bm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Xo=new nt;class wm{constructor(e,t,n=0,s=1/0){this.ray=new wa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xo),this}intersectObject(e,t=!0,n=[]){return ma(e,this,n,t),n.sort(qo),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ma(e[s],this,n,t);return n.sort(qo),n}}function qo(i,e){return i.distance-e.distance}function ma(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ma(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);const wn={accentCyan:"#0086BB",accentSky:"#34BFFF",accentBlue:"#176CFE",accentGreen:"#22904B",accentOrange:"#FF8400",accentGold:"#FEC600",accentCoral:"#FF5350"},Am=`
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
`,Cm=`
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
`,Rm=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Pm=`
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
`,$o={vertexShader:Am,fragmentShader:Cm},Yo={vertexShader:Rm,fragmentShader:Pm},jo={hero:{rigOffset:new L(1.52,-.14,.15),rigRotation:new wt(.06,-.26,0),rigScale:1.08,cameraOffset:new L(0,.72,5.75),lookAtOffset:new L(.55,.22,0),ringSpread:1,accentBias:0},about:{rigOffset:new L(-1.15,-.1,.15),rigRotation:new wt(.1,.34,-.02),rigScale:1.02,cameraOffset:new L(-.3,.85,5.95),lookAtOffset:new L(-.35,.18,0),ringSpread:1.12,accentBias:.35},projects:{rigOffset:new L(1.1,-.05,-.15),rigRotation:new wt(.04,-.42,.02),rigScale:.94,cameraOffset:new L(.35,.95,6.4),lookAtOffset:new L(.25,.15,0),ringSpread:1.2,accentBias:.65},contact:{rigOffset:new L(0,-.18,.15),rigRotation:new wt(.06,.1,0),rigScale:1.02,cameraOffset:new L(0,.82,6),lookAtOffset:new L(0,.2,0),ringSpread:.96,accentBias:.9}};function An(i,e,t){return Math.min(t,Math.max(e,i))}function dt(i,e,t){return i+(e-i)*t}class Lm{hostElement;canvas;ownsCanvas;options;renderer=null;scene=null;camera=null;rigGroup=null;torsoGroup=null;headGroup=null;leftPupil=null;rightPupil=null;leftArmGroup=null;rightArmGroup=null;steamPuffs=[];orbitalRings=[];satellites=[];hitProxy=null;pointerLight=null;hemiLight=null;keyLight=null;leftScreenCtx=null;leftScreenTex=null;rightScreenCtx=null;rightScreenTex=null;lastScreenDraw=0;discMaterial=null;particleMaterial=null;disposables=[];webglSupported=!1;disposed=!1;paused=!1;reducedMotion=!1;activeSection;scrollProgress=0;smoothedScroll=0;targetPointer=new me(0,0);currentPointer=new me(0,0);raycaster=new wm;pointerNdc=new me(99,99);hovered=!1;hoverBlend=0;pulseIntensity=0;sectionAccentBlend=0;currentRigPos=new L;currentRigRot=new wt;currentRigScale=1;currentCamPos=new L(0,.85,6.25);currentLookAt=new L(.45,.12,0);rafId=null;lastFrameTime=0;elapsedTime=0;fpsFrames=0;fpsLastSample=0;currentFps=0;resizeObserver=null;motionMediaQuery=null;handleResizeBound=()=>this.resize();handlePointerMoveBound=e=>this.onPointerMove(e);handlePointerLeaveBound=()=>this.onPointerLeave();handleClickBound=e=>this.onCanvasClick(e);handleMotionChangeBound=e=>{this.reducedMotion=e.matches};handleContextLostBound=e=>{e.preventDefault(),this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)};handleContextRestoredBound=()=>{!this.paused&&!this.disposed&&this.webglSupported&&(this.lastFrameTime=performance.now(),this.startLoop())};constructor(e,t={}){this.options={maxPixelRatio:Math.min(t.maxPixelRatio??2,2),particleCount:t.particleCount??680,initialSection:t.initialSection??"hero",interactiveClick:t.interactiveClick??!0,onFallback:t.onFallback,onInteract:t.onInteract},this.activeSection=this.options.initialSection,e instanceof HTMLCanvasElement?(this.canvas=e,this.hostElement=e.parentElement??e,this.ownsCanvas=!1):(this.hostElement=e,this.canvas=document.createElement("canvas"),this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.setAttribute("aria-hidden","true"),this.hostElement.appendChild(this.canvas),this.ownsCanvas=!0),this.detectReducedMotion(),this.initRendererAndScene()}detectReducedMotion(){if(typeof window>"u"||typeof window.matchMedia!="function"){this.reducedMotion=!1;return}this.motionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)"),this.reducedMotion=this.motionMediaQuery.matches,typeof this.motionMediaQuery.addEventListener=="function"&&this.motionMediaQuery.addEventListener("change",this.handleMotionChangeBound)}initRendererAndScene(){try{const s=new im({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s.getContext()){s.dispose(),this.activateFallback("WebGL context returned null.");return}const a=Math.min(window.devicePixelRatio||1,this.options.maxPixelRatio);s.setPixelRatio(a),s.setClearColor(0,0),s.outputColorSpace=It,s.toneMapping=el,s.toneMappingExposure=1.15,this.renderer=s,this.webglSupported=!0}catch(s){const r=s instanceof Error?s.message:"WebGL initialization failed.";this.activateFallback(r);return}this.scene=new sm;const{width:e,height:t}=this.measureHost();this.camera=new kt(40,e/Math.max(t,1),.1,100);const n=jo[this.activeSection];this.currentRigPos.copy(n.rigOffset),this.currentRigRot.copy(n.rigRotation),this.currentRigScale=n.rigScale,this.currentCamPos.copy(n.cameraOffset),this.currentLookAt.copy(n.lookAtOffset),this.sectionAccentBlend=n.accentBias,this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt),this.setupLighting(),this.buildStudioAndPersonRig(),this.buildAmbientParticles(),this.resize(e,t),this.bindEvents(),this.lastFrameTime=performance.now(),this.fpsLastSample=this.lastFrameTime,this.startLoop()}activateFallback(e){this.webglSupported=!1,this.hostElement.setAttribute("data-webgl-fallback","true"),this.ownsCanvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas),this.options.onFallback?.(e)}measureHost(){const e=this.ownsCanvas?this.hostElement:this.canvas,t=e.getBoundingClientRect(),n=this.hostElement.getBoundingClientRect(),s=Math.max(1,Math.round(t.width||n.width||e.clientWidth||window.innerWidth)),r=Math.max(1,Math.round(t.height||n.height||e.clientHeight||window.innerHeight));return{width:s,height:r}}setupLighting(){if(!this.scene)return;const e=new Mm(16117734,2506370,1.45);this.hemiLight=e,this.scene.add(e);const t=new Tm(16773596,2.25);t.position.set(3.5,5.5,5.5),this.keyLight=t,this.scene.add(t);const n=new Ss(16745472,3.2,14,1.6);n.position.set(-3.2,2,3.2),this.scene.add(n);const s=new Ss(3457023,3.4,14,1.6);s.position.set(3.4,1.2,-2.5),this.scene.add(s);const r=new Ss(2265163,1.6,10,1.8);r.position.set(-1.5,-1.5,2),this.scene.add(r);const a=new Ss(16696832,2.2,8.5,1.7);a.position.set(.8,1.6,3),this.pointerLight=a,this.scene.add(a)}createMonitorTexture(e){const t=document.createElement("canvas");t.width=512,t.height=320;const n=t.getContext("2d"),s=new om(t);return s.colorSpace=It,this.disposables.push(s),this.drawMonitorScreen(n,s,e,0),{ctx:n,texture:s}}drawMonitorScreen(e,t,n,s){if(e.fillStyle="#16295e",e.fillRect(0,0,512,320),["#ff5350","#fec600","#22904b"].forEach((l,c)=>{e.fillStyle=l,e.beginPath(),e.arc(28+c*22,26,7,0,Math.PI*2),e.fill()}),n==="metrics"){e.fillStyle="#e9edf6",e.font="bold 20px monospace",e.fillText("ELASTICSEARCH // SHARD PRUNING",28,66),e.fillStyle="#22904b",e.font="bold 34px sans-serif",e.fillText("-60% COST   83 ms",28,112);const l=["#34bfff","#176cfe","#22904b","#fec600","#ff8400","#ff5350"];for(let c=0;c<12;c++){const d=26+(Math.sin(s*2.2+c*.65)*.28+.65)*95;e.fillStyle=l[c%l.length],e.fillRect(32+c*38,275-d,24,d)}}else e.fillStyle="#34bfff",e.font="bold 20px monospace",e.fillText("AI-SRE // AUTO-RCA AGENT",28,66),[{color:"#fec600",text:"> Sev-3 RCA: shard pruning 368 -> 4"},{color:"#22904b",text:"> DynamoDB Stream: -40% S3 requests"},{color:"#ff8400",text:"> gp3 migration: 12 nodes · -89% cost"},{color:"#34bfff",text:"> Locust: 1.8M req/mo · 0 diff"},{color:"#ff5350",text:"> TLS + CI/CD: 0 downtime deploy"}].forEach((c,h)=>{const d=114+h*38;e.fillStyle=c.color,e.font="18px monospace",e.fillText(c.text,28,d)}),Math.floor(s*2)%2===0&&(e.fillStyle="#fec600",e.fillRect(28,286,16,10));t.needsUpdate=!0}buildStudioAndPersonRig(){if(!this.scene)return;const e=new Lt;e.position.copy(this.currentRigPos),e.rotation.copy(this.currentRigRot),e.scale.setScalar(this.currentRigScale),this.rigGroup=e,this.scene.add(e);const t=new Lt;e.add(t);const n=new bt(3.2,.14,1.85),s=new ot({color:15853013,roughness:.48,metalness:.08}),r=new bt(3,.16,1.65),a=new ot({color:2506370,roughness:.52,metalness:.18});this.disposables.push(n,s,r,a);const o=new Re(n,s);o.position.set(0,-.42,.24),t.add(o);const l=new Re(r,a);l.position.set(0,-.56,.24),t.add(l);const c=new bt(1.45,.02,.62),h=new ot({color:3559036,roughness:.75});this.disposables.push(c,h);const d=new Re(c,h);d.position.set(0,-.34,.34),t.add(d);const f=new bt(.84,.04,.28),p=new ot({color:2959908,roughness:.4});this.disposables.push(f,p);const g=new Re(f,p);g.position.set(0,-.31,.28),t.add(g);const v=[16745472,16696832,3457023,2265163,16733008],m=new bt(.11,.025,.09);this.disposables.push(m);for(let ee=0;ee<5;ee++){const fe=new ot({color:v[ee],emissive:v[ee],emissiveIntensity:.42});this.disposables.push(fe);const se=new Re(m,fe);se.position.set(-.28+ee*.14,-.28,.28),t.add(se)}const u=new bt(1.06,.68,.06),M=new ot({color:2959908,roughness:.35,metalness:.3}),S=new Rn(.045,.065,.3,16),x=new ot({color:14668479,roughness:.4,metalness:.25}),P=new Ji(.96,.58);this.disposables.push(u,M,S,x,P);const w=this.createMonitorTexture("metrics");this.leftScreenCtx=w.ctx,this.leftScreenTex=w.texture;const C=new qt({map:w.texture}),A=this.createMonitorTexture("terminal");this.rightScreenCtx=A.ctx,this.rightScreenTex=A.texture;const E=new qt({map:A.texture});this.disposables.push(C,E);const _=new Lt;_.position.set(-1.18,.1,.08),_.rotation.y=.52;const R=new Re(u,M),k=new Re(P,C);k.position.z=.032;const F=new Re(S,x);F.position.set(0,-.4,-.02),_.add(R,k,F),t.add(_);const B=new Lt;B.position.set(1.18,.1,.08),B.rotation.y=-.52;const V=new Re(u,M),W=new Re(P,E);W.position.z=.032;const K=new Re(S,x);K.position.set(0,-.4,-.02),B.add(V,W,K),t.add(B);const H=new Rn(.09,.08,.16,20),re=new ot({color:16745472,roughness:.3}),pe=new Us(.078,16),q=new ot({color:2959908,roughness:.2});this.disposables.push(H,re,pe,q);const de=new Re(H,re);de.position.set(.95,-.26,.78);const Se=new Re(pe,q);Se.rotation.x=-Math.PI/2,Se.position.set(.95,-.178,.78),t.add(de,Se);const $=new $t(.03,10,10),Q=new qt({color:16117734,transparent:!0,opacity:.65});this.disposables.push($,Q);for(let ee=0;ee<3;ee++){const fe=new Re($,Q);fe.position.set(.95,-.08+ee*.08,.78),t.add(fe),this.steamPuffs.push(fe)}const xe=new Rn(.12,.09,.17,18),le=new ot({color:16733008,roughness:.45}),Ce=new Da(.06,.2,8),Ie=new ot({color:2265163,roughness:.4});this.disposables.push(xe,le,Ce,Ie);const Ue=new Lt;Ue.position.set(-.98,-.26,.78),Ue.add(new Re(xe,le));for(let ee=0;ee<6;ee++){const fe=new Re(Ce,Ie),se=ee/6*Math.PI*2;fe.position.set(Math.cos(se)*.05,.13,Math.sin(se)*.05),fe.rotation.z=-Math.cos(se)*.45,fe.rotation.x=Math.sin(se)*.45,Ue.add(fe)}t.add(Ue);const Je=new Lt;Je.position.set(0,.02,-.34),t.add(Je);const He=new bt(.76,.82,.09),rt=new ot({color:2834793,roughness:.55});this.disposables.push(He,rt);const N=new Re(He,rt);N.position.set(0,.18,-.34),N.rotation.x=.08,Je.add(N);const lt=new Lt;this.torsoGroup=lt,Je.add(lt);const Ge=new Ns(.32,.36,12,24),Be=new ot({color:1535230,roughness:.5}),we=new un(.23,.065,12,24),Ke=new ot({color:16745472,roughness:.42}),Te=new bt(.42,.16,.14),T=new ot({color:16696832,roughness:.42});this.disposables.push(Ge,Be,we,Ke,Te,T);const y=new Re(Ge,Be);y.position.set(0,.14,0),y.scale.set(1.14,1,.8),lt.add(y);const O=new Re(Te,T);O.position.set(0,.05,.2),lt.add(O);const j=new Re(we,Ke);j.rotation.x=Math.PI/2+.12,j.position.set(0,.43,-.02),lt.add(j);const Z=new Rn(.11,.12,.16,16),Y=new ot({color:15976106,roughness:.45});this.disposables.push(Z,Y);const Me=new Re(Z,Y);Me.position.set(0,.5,0),lt.add(Me);const ie=new Lt;ie.position.set(0,.77,0),this.headGroup=ie,lt.add(ie);const ge=new $t(.31,28,24);this.disposables.push(ge);const Ve=new Re(ge,Y);Ve.scale.set(.96,1.04,.96),ie.add(Ve);const te=new ot({color:2959908,roughness:.55}),ve=new $t(.325,24,18,0,Math.PI*2,0,Math.PI*.56),Ae=new $t(.14,18,16),Pe=new un(.115,.024,10,20),_e=new ot({color:16733008,emissive:16733008,emissiveIntensity:.25});this.disposables.push(te,ve,Ae,Pe,_e);const ze=new Re(ve,te);ze.rotation.x=-.28,ze.position.set(0,.04,-.02),ie.add(ze);const Ne=new Re(Ae,te);Ne.position.set(0,.35,-.14),ie.add(Ne);const Ye=new Re(Pe,_e);Ye.position.set(0,.28,-.11),Ye.rotation.x=Math.PI/2+.35,ie.add(Ye);const I=new $t(.056,16,14),ae=new qt({color:16777215}),X=new $t(.03,14,12),J=new qt({color:1316372}),ue=new un(.074,.011,10,24),ce=new ot({color:16696832,metalness:.45,roughness:.25}),De=new $t(.038,12,10),tt=new qt({color:16747130,transparent:!0,opacity:.5}),ht=new un(.055,.011,10,20,Math.PI*.78),Xe=new qt({color:8142379});this.disposables.push(I,ae,X,J,ue,ce,De,tt,ht,Xe);const Rt=ee=>{const fe=new Lt;fe.position.set(ee,.02,.27);const se=new Re(I,ae);se.scale.set(1,1.05,.65);const Le=new Re(X,J);Le.position.set(0,0,.026);const $e=new Re(ue,ce);return $e.position.set(0,0,.036),fe.add(se,Le,$e),ie.add(fe),Le};this.leftPupil=Rt(-.105),this.rightPupil=Rt(.105);const Ot=new bt(.08,.014,.014);this.disposables.push(Ot);const Ci=new Re(Ot,ce);Ci.position.set(0,.025,.305),ie.add(Ci);const Kn=new Re(De,tt);Kn.scale.set(1.2,.7,.5),Kn.position.set(-.16,-.06,.25);const Gt=new Re(De,tt);Gt.scale.set(1.2,.7,.5),Gt.position.set(.16,-.06,.25);const Dn=new Re(ht,Xe);Dn.rotation.z=Math.PI+Math.PI*.11,Dn.position.set(0,-.095,.285),ie.add(Kn,Gt,Dn);const Ri=new un(.325,.028,12,32,Math.PI),Zn=new ot({color:2959908,roughness:.35,metalness:.3}),vn=new Rn(.095,.095,.06,20),Pi=new ot({color:3457023,emissive:3457023,emissiveIntensity:.6,roughness:.25});this.disposables.push(Ri,Zn,vn,Pi);const Nn=new Re(Ri,Zn);Nn.position.set(0,.04,0),ie.add(Nn),[-1,1].forEach(ee=>{const fe=new Re(vn,Zn);fe.rotation.z=Math.PI/2,fe.position.set(ee*.315,.02,0);const se=new Re(vn,Pi);se.rotation.z=Math.PI/2,se.scale.set(.75,1.15,.75),se.position.set(ee*.32,.02,0),ie.add(fe,se)});const Li=new Ns(.085,.3,8,16),Ii=new $t(.075,14,12);this.disposables.push(Li,Ii);const Ki=ee=>{const fe=new Lt;fe.position.set(ee*.35,.22,.05);const se=new Re(Li,Be);se.rotation.x=Math.PI/2-.38,se.rotation.z=-ee*.2,se.position.set(-ee*.05,-.08,.18);const Le=new Re(Ii,Y);return Le.position.set(-ee*.11,-.18,.38),fe.add(se,Le),lt.add(fe),fe};this.leftArmGroup=Ki(-1),this.rightArmGroup=Ki(1);const Gs=new ke(wn.accentBlue),Hs=new ke(wn.accentCyan),b=new Us(2.05,64);this.disposables.push(b),this.discMaterial=new tn({vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,uniforms:{uTime:{value:0},uPulse:{value:0},uReducedMotion:{value:this.reducedMotion?1:0},uColorInner:{value:Gs},uColorOuter:{value:Hs}},transparent:!0,depthWrite:!1,blending:wr,side:Qt}),this.disposables.push(this.discMaterial);const D=new Re(b,this.discMaterial);D.rotation.x=-Math.PI/2,D.position.y=-.62,e.add(D);const G=[{radius:2.18,tube:.018,color:16745472,opacity:.68,tiltX:1.48,tiltY:.12,tiltZ:.08},{radius:2.42,tube:.014,color:3457023,opacity:.56,tiltX:-1.42,tiltY:-.18,tiltZ:.16},{radius:2.66,tube:.012,color:2265163,opacity:.44,tiltX:1.54,tiltY:.24,tiltZ:-.1}];for(const ee of G){const fe=new un(ee.radius,ee.tube,12,96),se=new qt({color:ee.color,transparent:!0,opacity:ee.opacity,depthWrite:!1});this.disposables.push(fe,se);const Le=new Re(fe,se);Le.position.y=-.56,Le.rotation.set(ee.tiltX,ee.tiltY,ee.tiltZ),this.orbitalRings.push(Le),e.add(Le)}const z=[new Ua(.11,0),new bt(.14,.14,.14),new Na(.1,0),new un(.09,.032,10,20)],ne=[16745472,16696832,16733008,2265163,3457023,1535230].map(ee=>new ot({color:ee,emissive:ee,emissiveIntensity:.35,metalness:.25,roughness:.28}));this.disposables.push(...z,...ne);const he=12;for(let ee=0;ee<he;ee++){const fe=new Re(z[ee%z.length],ne[ee%ne.length]),se=2+ee%4*.28,Le=(ee%2===0?1:-1)*(.24+ee%4*.07),$e=ee/he*Math.PI*2,et=(ee%3-1)*.32,_t=ee*.55,qe=.22+ee%3*.12;e.add(fe),this.satellites.push({mesh:fe,radius:se,speed:Le,phase:$e,inclination:et,azimuthOffset:_t,verticalAmp:qe,spinSpeed:new L(.7+ee%3*.3,1+ee%2*.4,.5)})}const ye=new $t(2.15,16,12),Ee=new qt({visible:!1});this.disposables.push(ye,Ee),this.hitProxy=new Re(ye,Ee),this.hitProxy.position.set(0,.15,.2),e.add(this.hitProxy)}buildAmbientParticles(){if(!this.scene)return;const e=this.reducedMotion?Math.min(this.options.particleCount,280):this.options.particleCount,t=new Float32Array(e*3),n=new Float32Array(e),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e*3),o=[new ke(wn.accentOrange),new ke(wn.accentGold),new ke(wn.accentCoral),new ke(wn.accentGreen),new ke(wn.accentSky),new ke(wn.accentBlue)];for(let d=0;d<e;d++){const f=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1),g=3.6+Math.random()*11;t[d*3]=g*Math.sin(p)*Math.cos(f)*1.35,t[d*3+1]=(Math.random()-.45)*10,t[d*3+2]=g*Math.cos(p)-2.6,n[d]=.75+Math.random()*1.9,s[d]=Math.random(),r[d]=Math.random();const v=o[d%o.length];a[d*3]=v.r,a[d*3+1]=v.g,a[d*3+2]=v.b}const l=new Ct;l.setAttribute("position",new Tt(t,3)),l.setAttribute("aScale",new Tt(n,1)),l.setAttribute("aSeed",new Tt(s,1)),l.setAttribute("aShape",new Tt(r,1)),l.setAttribute("aColor",new Tt(a,3)),this.disposables.push(l);const c=this.renderer?.getPixelRatio()??1;this.particleMaterial=new tn({vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader,uniforms:{uTime:{value:0},uPixelRatio:{value:c},uPulse:{value:0},uReducedMotion:{value:this.reducedMotion?1:0},uPointer:{value:new me(0,0)}},transparent:!0,depthWrite:!1,blending:$n}),this.disposables.push(this.particleMaterial);const h=new am(l,this.particleMaterial);h.frustumCulled=!1,this.scene.add(h)}bindEvents(){window.addEventListener("resize",this.handleResizeBound,{passive:!0}),window.addEventListener("pointermove",this.handlePointerMoveBound,{passive:!0}),window.addEventListener("pointerleave",this.handlePointerLeaveBound,{passive:!0}),this.canvas.addEventListener("webglcontextlost",this.handleContextLostBound),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestoredBound),this.options.interactiveClick&&this.canvas.addEventListener("click",this.handleClickBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.hostElement))}onPointerMove(e){const t=Math.max(window.innerWidth,1),n=Math.max(window.innerHeight,1),s=e.clientX/t*2-1,r=-(e.clientY/n)*2+1;this.targetPointer.set(An(s,-1,1),An(r,-1,1));const a=this.canvas.getBoundingClientRect();if(a.width>0&&a.height>0){const o=(e.clientX-a.left)/a.width*2-1,l=-((e.clientY-a.top)/a.height)*2+1;this.pointerNdc.set(o,l),this.updateHoverRaycast()}}onPointerLeave(){this.targetPointer.set(0,0),this.pointerNdc.set(99,99),this.setHovered(!1)}onCanvasClick(e){if(!this.webglSupported||this.disposed)return;const t=this.canvas.getBoundingClientRect();t.width>0&&t.height>0&&(this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.updateHoverRaycast()),this.triggerPulse(this.hovered?1.35:.95),this.options.onInteract?.("click")}updateHoverRaycast(){if(!this.camera||!this.hitProxy)return;if(Math.abs(this.pointerNdc.x)>1||Math.abs(this.pointerNdc.y)>1){this.setHovered(!1);return}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObject(this.hitProxy,!1).length>0;t&&!this.hovered&&this.options.onInteract?.("hover"),this.setHovered(t)}setTheme(e){this.hemiLight&&(this.hemiLight.intensity=e==="dark"?1.15:1.45),this.keyLight&&(this.keyLight.intensity=e==="dark"?1.75:2.25),this.pointerLight&&(this.pointerLight.intensity=e==="dark"?3.2:2.2)}setPointer(e,t){this.targetPointer.set(An(e,-1,1),An(t,-1,1))}setScrollProgress(e){this.scrollProgress=An(e,0,1)}setActiveSection(e){this.activeSection=e}setHovered(e){this.hovered=e,this.canvas.style.cursor=e?"pointer":""}triggerPulse(e=1){if(!this.webglSupported||this.disposed)return;const t=this.reducedMotion?.35:1;this.pulseIntensity=An(Math.max(this.pulseIntensity,e*t),0,2)}setPaused(e){this.paused!==e&&(this.paused=e,e?this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null):this.webglSupported&&!this.disposed&&(this.lastFrameTime=performance.now(),this.fpsLastSample=this.lastFrameTime,this.fpsFrames=0,this.startLoop()))}resize(e,t){if(!this.renderer||!this.camera||this.disposed)return;const n=this.measureHost(),s=Math.max(1,e??n.width),r=Math.max(1,t??n.height),a=Math.min(window.devicePixelRatio||1,this.options.maxPixelRatio);this.renderer.setPixelRatio(a),this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix(),this.particleMaterial&&(this.particleMaterial.uniforms.uPixelRatio.value=a)}isWebGLAvailable(){return this.webglSupported}getStats(){const e=this.renderer?.info.render,t=this.renderer?.info.memory;return{fps:this.paused?0:this.currentFps,drawCalls:e?.calls??0,triangles:e?.triangles??0,geometries:t?.geometries??0,textures:t?.textures??0,webglAvailable:this.webglSupported,paused:this.paused,activeSection:this.activeSection}}startLoop(){if(this.rafId!==null||this.paused||this.disposed)return;const e=t=>{if(this.paused||this.disposed){this.rafId=null;return}this.update(t),this.render(),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}update(e){const t=(e-this.lastFrameTime)/1e3,n=An(t,1e-4,.1);this.lastFrameTime=e,this.fpsFrames++;const s=e-this.fpsLastSample;s>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/s),this.fpsFrames=0,this.fpsLastSample=e);const r=this.reducedMotion?.16:1;this.elapsedTime+=n*r;const a=1-Math.exp(-n*8);this.currentPointer.lerp(this.targetPointer,a),this.smoothedScroll=dt(this.smoothedScroll,this.scrollProgress,a),this.hoverBlend=dt(this.hoverBlend,this.hovered?1:0,a),this.pulseIntensity=Math.max(0,this.pulseIntensity-n*1.45);const o=jo[this.activeSection];this.sectionAccentBlend=dt(this.sectionAccentBlend,o.accentBias,1-Math.exp(-n*3.5)),!this.reducedMotion&&e-this.lastScreenDraw>160&&(this.lastScreenDraw=e,this.leftScreenCtx&&this.leftScreenTex&&this.drawMonitorScreen(this.leftScreenCtx,this.leftScreenTex,"metrics",this.elapsedTime),this.rightScreenCtx&&this.rightScreenTex&&this.drawMonitorScreen(this.rightScreenCtx,this.rightScreenTex,"terminal",this.elapsedTime));const l=this.smoothedScroll*Math.PI*.85,c=Math.sin(this.smoothedScroll*Math.PI)*.22,h=this.reducedMotion?.08:.42,d=o.rigOffset.x+this.currentPointer.x*h*.55,f=o.rigOffset.y+c+this.currentPointer.y*h*.32+Math.sin(this.elapsedTime*1.4)*(this.reducedMotion?.01:.045),p=o.rigOffset.z,g=1-Math.exp(-n*5);this.currentRigPos.x=dt(this.currentRigPos.x,d,g),this.currentRigPos.y=dt(this.currentRigPos.y,f,g),this.currentRigPos.z=dt(this.currentRigPos.z,p,g);const v=o.rigRotation.x-this.currentPointer.y*h*.28,m=o.rigRotation.y+l*.35+this.currentPointer.x*h*.55,u=o.rigRotation.z-this.currentPointer.x*h*.08;this.currentRigRot.x=dt(this.currentRigRot.x,v,g),this.currentRigRot.y=dt(this.currentRigRot.y,m,g),this.currentRigRot.z=dt(this.currentRigRot.z,u,g);const M=o.rigScale*(1+this.hoverBlend*.03+this.pulseIntensity*.04);if(this.currentRigScale=dt(this.currentRigScale,M,g),this.rigGroup&&(this.rigGroup.position.copy(this.currentRigPos),this.rigGroup.rotation.copy(this.currentRigRot),this.rigGroup.scale.setScalar(this.currentRigScale)),this.headGroup){const A=this.currentPointer.x*(this.reducedMotion?.12:.55),E=-this.currentPointer.y*(this.reducedMotion?.08:.32),_=-this.currentPointer.x*.09;this.headGroup.rotation.y=dt(this.headGroup.rotation.y,A,a),this.headGroup.rotation.x=dt(this.headGroup.rotation.x,E,a),this.headGroup.rotation.z=dt(this.headGroup.rotation.z,_,a)}if(this.leftPupil&&this.rightPupil){const A=this.currentPointer.x*.014,E=this.currentPointer.y*.012;this.leftPupil.position.x=A,this.leftPupil.position.y=E,this.rightPupil.position.x=A,this.rightPupil.position.y=E}if(this.torsoGroup){const A=Math.sin(this.elapsedTime*2.1)*(this.reducedMotion?.005:.02);this.torsoGroup.position.y=A,this.torsoGroup.rotation.y=dt(this.torsoGroup.rotation.y,this.currentPointer.x*.14,a)}const S=6.5+this.hoverBlend*3+this.pulseIntensity*5;if(this.leftArmGroup&&this.rightArmGroup){const A=Math.sin(this.elapsedTime*S)*(this.reducedMotion?.01:.045),E=Math.cos(this.elapsedTime*S+1.1)*(this.reducedMotion?.01:.045);this.leftArmGroup.rotation.x=A,this.rightArmGroup.rotation.x=E}for(let A=0;A<this.steamPuffs.length;A++){const E=this.steamPuffs[A],_=(this.elapsedTime*.55+A*.33)%1;E.position.y=-.08+_*.28,E.position.x=.95+Math.sin(_*Math.PI*2+A)*.02,E.scale.setScalar(.6+Math.sin(_*Math.PI)*.6)}this.pointerLight&&(this.pointerLight.position.x=dt(this.pointerLight.position.x,this.currentPointer.x*3.2,a),this.pointerLight.position.y=dt(this.pointerLight.position.y,1.4+this.currentPointer.y*1.8,a));const x=1+this.hoverBlend*.6+this.pulseIntensity*1.6;for(let A=0;A<this.orbitalRings.length;A++){const E=this.orbitalRings[A],_=A%2===0?1:-1,R=.2+A*.08;E.rotation.z+=n*R*_*x*r;const k=o.ringSpread+this.pulseIntensity*.05*(A+1)*.35;E.scale.setScalar(k)}const P=1+this.hoverBlend*.08+this.pulseIntensity*.22;for(let A=0;A<this.satellites.length;A++){const E=this.satellites[A],_=this.elapsedTime*E.speed+E.phase+this.smoothedScroll*1.1,R=E.radius*P,k=Math.cos(_)*R,F=Math.sin(_)*R,B=.25+Math.sin(_*1.5+E.azimuthOffset)*E.verticalAmp+Math.sin(_)*E.inclination;E.mesh.position.set(k,B,F),E.mesh.rotation.x+=n*E.spinSpeed.x*r,E.mesh.rotation.y+=n*E.spinSpeed.y*r,E.mesh.rotation.z+=n*E.spinSpeed.z*r}if(this.camera){const A=o.cameraOffset.x-this.currentPointer.x*(this.reducedMotion?.08:.45),E=o.cameraOffset.y-this.currentPointer.y*(this.reducedMotion?.06:.26)+this.smoothedScroll*.18,_=o.cameraOffset.z;this.currentCamPos.x=dt(this.currentCamPos.x,A,g),this.currentCamPos.y=dt(this.currentCamPos.y,E,g),this.currentCamPos.z=dt(this.currentCamPos.z,_,g),this.currentLookAt.lerp(o.lookAtOffset,g),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt)}const w=An(this.pulseIntensity+this.hoverBlend*.28,0,2),C=this.reducedMotion?1:0;this.discMaterial&&(this.discMaterial.uniforms.uTime.value=this.elapsedTime,this.discMaterial.uniforms.uPulse.value=w,this.discMaterial.uniforms.uReducedMotion.value=C),this.particleMaterial&&(this.particleMaterial.uniforms.uTime.value=this.elapsedTime,this.particleMaterial.uniforms.uPulse.value=w,this.particleMaterial.uniforms.uReducedMotion.value=C,this.particleMaterial.uniforms.uPointer.value.copy(this.currentPointer))}render(){!this.renderer||!this.scene||!this.camera||this.renderer.render(this.scene,this.camera)}dispose(){if(!this.disposed){this.disposed=!0,this.paused=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResizeBound),window.removeEventListener("pointermove",this.handlePointerMoveBound),window.removeEventListener("pointerleave",this.handlePointerLeaveBound),this.canvas.removeEventListener("webglcontextlost",this.handleContextLostBound),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestoredBound),this.options.interactiveClick&&this.canvas.removeEventListener("click",this.handleClickBound),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.motionMediaQuery&&typeof this.motionMediaQuery.removeEventListener=="function"&&this.motionMediaQuery.removeEventListener("change",this.handleMotionChangeBound);for(const e of this.disposables)e.dispose();this.disposables.length=0,this.scene?.clear(),this.renderer&&(this.renderer.dispose(),this.renderer=null),this.ownsCanvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas),this.scene=null,this.camera=null,this.rigGroup=null,this.torsoGroup=null,this.headGroup=null,this.leftPupil=null,this.rightPupil=null,this.leftArmGroup=null,this.rightArmGroup=null,this.steamPuffs.length=0,this.orbitalRings.length=0,this.satellites.length=0,this.hitProxy=null,this.pointerLight=null}}}const Ul="dh-portfolio-locale",Fl="dh-portfolio-theme",Im={home:"hero",about:"about",projects:"projects",contact:"contact"},Dm={home:"home",about:"about",projects:"projects",contact:"contact"},Nm=[".hero__content",".hero__aside",".section-header",".about__bio-card",".about__emblem-card",".experience-panel",".skill-tabs",".projects__toolbar",".project-card",".contact__form-card",".contact__info-card"].join(", ");function Um(){try{const i=window.localStorage.getItem(Ul);if(i==="en"||i==="hi")return i}catch{}return"en"}function Fm(i){try{window.localStorage.setItem(Ul,i)}catch{}}function km(){try{const i=window.localStorage.getItem(Fl);if(i==="light"||i==="dark")return i}catch{}return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function Om(i){try{window.localStorage.setItem(Fl,i)}catch{}}function bs(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Bm(){const i=document.getElementById("app");if(!i)throw new Error('Portfolio mount element "#app" was not found.');let e=Um(),t=km(),n=!1,s=!0;document.documentElement.lang=e,document.documentElement.dataset.theme=t,document.title=mt.title;const r=new kl,a=document.createElement("div");a.className="app-shell",new ql(a);const o=document.createElement("a");o.className="skip-link",o.href="#main-content";const l=q=>{o.textContent=q==="hi"?"मुख्य सामग्री पर जाएँ":"Skip to main content"};l(e),a.appendChild(o);const c=q=>{const de=q.startsWith("#")?q.slice(1):q,Se=document.getElementById(de)??(de==="lab"?document.getElementById("projects"):null);Se&&(Se.scrollIntoView({behavior:bs()?"auto":"smooth",block:"start"}),de==="lab"&&P.triggerPulse(1.1),window.location.hash!==`#${de}`&&window.history.replaceState(null,"",`#${de}`))};let h=()=>{},d=()=>{};const f=new Jl(a,{locale:e,theme:t,soundEnabled:!r.isMuted(),activeSection:"home",onLocaleChange:q=>h(q),onToggleTheme:()=>{const q=t==="dark"?"light":"dark";return d(q),r.playClick(),q},onToggleSound:()=>{const q=r.toggle();return q&&r.playClick(),q},onHoverSound:()=>r.playHover(),onNavigate:(q,de)=>{r.playClick(),c(de)}}),p=document.createElement("main");p.id="main-content",p.className="app-main",p.tabIndex=-1,a.appendChild(p);const g=new Kl(p,{locale:e,onNavigate:q=>c(q),onHoverSound:()=>r.playHover(),onActionSound:()=>r.playClick()}),v=new Wl(p,{locale:e,onHoverSound:()=>r.playHover(),onSelectTabSound:()=>r.playClick()}),m=new ec(a,{locale:e,onActionSound:()=>r.playClick()}),u=new nc(p,{locale:e,onSelectProject:(q,de)=>m.open(q,de),onHoverSound:()=>r.playHover(),onActionSound:()=>r.playClick()}),M=new Xl(p,{locale:e,onHoverSound:()=>r.playHover(),onActionSound:()=>r.playClick(),onSuccessSound:()=>r.playSuccess()}),S=()=>{if(!s){g.setTelemetry(e==="hi"?"WebGL-फ़ॉलबैक · 2D मोड":"WebGL fallback · 2D mode");return}if(n){g.setTelemetry(e==="hi"?"WebGL रुका हुआ · Three.js · GLSL":"WebGL paused · Three.js · GLSL");return}g.setTelemetry(Et.telemetryReadout)},x=new $l(a,{locale:e,webglPaused:n,onToggleWebGL:()=>s?(n=!n,P.setPaused(n),S(),n):!0,onNavigate:(q,de)=>{r.playClick(),c(de)},onBackToTop:()=>{window.scrollTo({top:0,behavior:bs()?"auto":"smooth"}),f.setActiveSection("home"),P.setActiveSection("hero")},onHoverSound:()=>r.playHover(),onActionSound:()=>r.playClick()}),P=new Lm(g.getCanvasHost(),{initialSection:"hero",maxPixelRatio:2,onInteract:q=>{q==="hover"&&r.playHover(),q==="click"&&r.playClick()},onFallback:()=>{s=!1,n=!0,x.setWebGLPaused(!0),S()}});P.setTheme(t),d=q=>{t=q,Om(q),document.documentElement.dataset.theme=q,f.setTheme(q),P.setTheme(q)};const w=q=>{const de=Math.max(window.innerWidth,1),Se=Math.max(window.innerHeight,1),$=q.clientX/de*2-1,Q=-(q.clientY/Se)*2+1;P.setPointer($,Q)},C=()=>{P.setPointer(0,0)};window.addEventListener("pointermove",w,{passive:!0}),window.addEventListener("pointerleave",C,{passive:!0});let A=!1;const E=()=>{A=!1;const q=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),de=Math.min(1,Math.max(0,window.scrollY/q));P.setScrollProgress(de)},_=()=>{A||(A=!0,requestAnimationFrame(E))};window.addEventListener("scroll",_,{passive:!0}),E();const R=()=>{!s||n||P.setPaused(document.hidden)};document.addEventListener("visibilitychange",R);const k=["home","about","projects","contact"].map(q=>document.getElementById(q)).filter(q=>q!==null);let F=null;if(typeof IntersectionObserver<"u"&&k.length>0){const q=new Map;F=new IntersectionObserver(de=>{for(const Q of de)q.set(Q.target.id,Q.isIntersecting?Q.intersectionRect.height:0);let Se=null,$=0;if(q.forEach((Q,xe)=>{Q>$&&($=Q,Se=xe)}),Se){const Q=Im[Se],xe=Dm[Se];Q&&P.setActiveSection(Q),xe&&f.setActiveSection(xe)}},{threshold:[.05,.2,.4,.65]});for(const de of k)F.observe(de)}let B=null;const V=q=>{q.setAttribute("data-reveal","visible"),B?.unobserve(q)},W=()=>{const q=p.querySelectorAll(Nm),de=bs();q.forEach(Se=>{if(Se.hasAttribute("data-reveal"))return;if(Se.classList.contains("project-card")){const Q=Array.from(Se.parentElement?.children??[]).indexOf(Se);Se.style.setProperty("--reveal-delay",`${Math.max(0,Q)*55}ms`)}if(de||!B){Se.setAttribute("data-reveal","visible");return}Se.setAttribute("data-reveal","");const $=Se.getBoundingClientRect();$.top<window.innerHeight*.92&&$.bottom>0?V(Se):B.observe(Se)})};typeof IntersectionObserver<"u"&&!bs()&&(B=new IntersectionObserver(q=>{for(const de of q)(de.isIntersecting||de.boundingClientRect.top<window.innerHeight)&&V(de.target)},{threshold:.08,rootMargin:"0px 0px -40px 0px"}));const K=new MutationObserver(()=>{W()});K.observe(p,{childList:!0,subtree:!0});let H=0;const re=()=>{const q=performance.now();q-H<40||(H=q,r.playClick())};a.addEventListener("mouseover",q=>{const de=q.target;if(!(de instanceof Element))return;const Se=de.closest("button, .btn, .icon-btn, .filter-pill, .lang-switch__btn, .skill-tabs__tab, .project-modal__thumb-btn");Se&&(q.relatedTarget instanceof Node&&Se.contains(q.relatedTarget)||r.playHover())}),a.addEventListener("click",q=>{const de=q.target;if(!(de instanceof Element))return;de.closest(".lang-switch__btn, .mobile-menu-btn, .mobile-drawer__top .icon-btn, .mobile-drawer__link, .brand-link, .footer__link, .project-card__ext-link, .contact__social-link, .form-status .btn")&&re()});const pe=new Zl(a,{locale:e,onComplete:()=>{W(),P.triggerPulse(.9)}});h=q=>{e=q,Fm(q),document.documentElement.lang=q,l(q),pe.setLocale(q),f.setLocale(q),g.setLocale(q),v.setLocale(q),u.setLocale(q),m.setLocale(q),M.setLocale(q),x.setLocale(q),S(),W()},i.replaceChildren(a),W(),pe.runAutoSequence(750),window.addEventListener("pagehide",()=>{window.removeEventListener("pointermove",w),window.removeEventListener("pointerleave",C),window.removeEventListener("scroll",_),document.removeEventListener("visibilitychange",R),F?.disconnect(),B?.disconnect(),K.disconnect(),pe.dispose(),f.dispose(),g.dispose(),v.dispose(),u.dispose(),m.dispose(),M.dispose(),x.dispose(),P.dispose(),r.dispose()})}typeof document<"u"&&document.getElementById("app")&&Bm();
