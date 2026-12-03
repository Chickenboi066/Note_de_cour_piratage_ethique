const DOCS = [
 {id:"reseaux",file:"Semaine_02_Reseaux_et_pentest.md",title:"Réseaux et pentest",label:"Semaine 02",group:"Fondamentaux",desc:"TCP/IP, adressage, ports, protocoles et phases d'un test d'intrusion.",icon:"L2"},
 {id:"osint",file:"Semaine_03_Reconnaissance_OSINT.md",title:"Reconnaissance et OSINT",label:"Semaine 03",group:"Reconnaissance",desc:"Collecte passive et active, sources ouvertes et préparation du périmètre.",icon:"OS"},
 {id:"nmap",file:"Semaine_04_Scanning_Nmap.md",title:"Scanning et Nmap",label:"Semaine 04",group:"Reconnaissance",desc:"Découverte d'hôtes, ports, états et types de scan.",icon:"NM"},
 {id:"enumeration",file:"Semaine_05_Enumeration.md",title:"Énumération",label:"Semaine 05",group:"Reconnaissance",desc:"Approfondir les services : FTP, SMB, HTTP, DNS, SNMP et bannières.",icon:"EN"},
 {id:"vulns",file:"Semaine_06_Vulnerabilites.md",title:"Analyse des vulnérabilités",label:"Semaine 06",group:"Analyse",desc:"CVE, CWE, CVSS, Searchsploit, scanners et validation.",icon:"CV"},
 {id:"exploitation",file:"Semaine_07_Exploitation.md",title:"Exploitation contrôlée",label:"Semaine 07",group:"Analyse",desc:"Exploit, payload, Metasploit, sessions et preuve minimale.",icon:"MS"},
 {id:"passwords",file:"Semaine_09_Mots_de_passe.md",title:"Attaques par mots de passe",label:"Semaine 09",group:"Authentification",desc:"Attaques en ligne/hors ligne, dictionnaire, force brute et hachage.",icon:"PW"},
 {id:"web",file:"Attaques_Web.md",title:"Attaques Web",label:"Application Web",group:"Sécurité Web",desc:"HTTP, SQLi, XSS, CSRF, IDOR et observation avec Burp Suite.",icon:"WB"},
 {id:"wireshark",file:"Filtres_Wireshark.md",title:"Filtres Wireshark",label:"Aide-mémoire",group:"Outils",desc:"Filtres d'affichage pour protocoles, adresses et flux TCP.",icon:"WS"},
 {id:"lab",file:"Laboratoire_01_Solution.md",title:"Laboratoire 1 — Solution",label:"Laboratoire",group:"Pratique",desc:"Kali, Metasploitable, Nmap, NSE, DVWA et interprétation.",icon:"L1"}
];
const state={docs:{},view:"home",activeDoc:null,search:"",commandFilter:"Tous"};
const $=s=>document.querySelector(s);
const content=$("#content");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slug=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function inline(s){return esc(s).replace(/\x60([^\x60]+)\x60/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noreferrer">$1</a>');}
function renderMarkdown(md){
 const lines=md.replace(/\r/g,"").split("\n");let out="",i=0,inCode=false,code="",lang="",list=null,table=[];
 const closeList=()=>{if(list){out+=`</${list}>`;list=null;}};
 const flushTable=()=>{if(!table.length)return;const rows=table.filter(x=>!/^\|?\s*:?-{3,}/.test(x));if(rows.length){out+="<table>";rows.forEach((r,n)=>{const cells=r.trim().replace(/^\||\|$/g,"").split("|").map(x=>x.trim());out+=n===0?"<thead><tr>":"<tr>";cells.forEach(c=>out+=n===0?`<th>${inline(c)}</th>`:`<td>${inline(c)}</td>`);out+=n===0?"</tr></thead><tbody>":"</tr>";});out+="</tbody></table>";}table=[];};
 while(i<lines.length){let line=lines[i];
  if(line.trim().startsWith("```")){flushTable();closeList();if(!inCode){inCode=true;lang=line.trim().slice(3);code="";}else{out+=`<pre><code class="language-${esc(lang)}">${esc(code.replace(/\n$/,""))}</code></pre>`;inCode=false;}i++;continue;}
  if(inCode){code+=line+"\n";i++;continue;}
  if(line.trim().startsWith("|")&&line.includes("|")){closeList();table.push(line);i++;continue;}else flushTable();
  if(!line.trim()){closeList();i++;continue;}
  let h=line.match(/^(#{1,4})\s+(.+)$/);if(h){closeList();let level=h[1].length;out+=`<h${level} id="${slug(h[2])}">${inline(h[2])}</h${level}>`;i++;continue;}
  if(/^---+$/.test(line.trim())){closeList();out+="<hr>";i++;continue;}
  if(/^>\s?/.test(line)){closeList();out+=`<blockquote>${inline(line.replace(/^>\s?/,""))}</blockquote>`;i++;continue;}
  let ul=line.match(/^\s*[-*]\s+(.+)$/),ol=line.match(/^\s*\d+[.)]\s+(.+)$/);
  if(ul||ol){let next=ul?"ul":"ol";if(list!==next){closeList();list=next;out+=`<${list}>`;}out+=`<li>${inline((ul||ol)[1])}</li>`;i++;continue;}
  closeList();
  if(line.trim().startsWith("**Source :**")){out+=`<p class="source-line">${inline(line)}</p>`;i++;continue;}
  out+=`<p>${inline(line)}</p>`;i++;
 }
 flushTable();closeList();if(inCode)out+=`<pre><code>${esc(code)}</code></pre>`;return out;
}
async function loadDocs(){
 await Promise.all(DOCS.map(async d=>{try{const r=await fetch("./Fiches/"+encodeURIComponent(d.file));if(!r.ok)throw Error("HTTP "+r.status);d.raw=await r.text();d.html=renderMarkdown(d.raw);d.words=d.raw.toLowerCase();state.docs[d.id]=d;}catch(e){d.error=true;d.raw="";d.html=`<div class="empty-state">Impossible de charger cette fiche. Vérifie que le fichier ${esc(d.file)} est présent dans le dépôt.</div>`;state.docs[d.id]=d;}}));
 $("#doc-count").textContent=DOCS.length;buildNav();renderRoute();
}
function buildNav(){let html="",groups=[...new Set(DOCS.map(d=>d.group))];groups.forEach(g=>{html+=`<div class="side-label group-label">${esc(g.toUpperCase())}</div>`;DOCS.filter(d=>d.group===g).forEach(d=>html+=`<a class="doc-link" href="#/doc/${d.id}" data-doc="${d.id}"><span class="doc-index">${d.icon}</span>${esc(d.title)}</a>`);});$("#doc-nav").innerHTML=html;}
function setActiveNav(){document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.view===state.view));document.querySelectorAll(".doc-link").forEach(a=>a.classList.toggle("active",a.dataset.doc===state.activeDoc));}
function setTitle(t){$("#breadcrumb-current").textContent=t;}
function docCard(d){return `<a class="doc-card" href="#/doc/${d.id}"><span class="doc-icon">${d.icon}</span><span><h3>${esc(d.title)}</h3><p>${esc(d.desc)}</p></span><span class="arrow">↗</span></a>`;}
const ROADMAPS=[
 {id:"pentest",n:"01",tag:"DÉMARCHE GLOBALE",title:"Conduire une analyse de pentest",desc:"Du cadrage réseau à la conclusion documentée, en distinguant chaque étape.",time:"6 étapes",steps:[
  ["Définir le périmètre","Identifier la cible, le réseau autorisé et les limites du mandat. Ne pas lancer de test avant d'avoir confirmé le périmètre.","reseaux"],
  ["Comprendre le réseau","Repérer IP, masque, ports, protocoles et rôle des couches TCP/IP.","reseaux"],
  ["Reconnaître et découvrir","Collecter les informations utiles, puis identifier les hôtes et services accessibles.","osint"],
  ["Énumérer les services","Approfondir les services détectés et interpréter les informations recueillies.","enumeration"],
  ["Analyser et valider","Associer les observations à des hypothèses, vérifier les conditions et distinguer détection et validation.","vulns"],
  ["Démontrer et documenter","Si le mandat le prévoit, obtenir une preuve minimale, vérifier l'identité et rédiger une conclusion limitée aux faits.","exploitation"]
 ]},
 {id:"web",n:"02",tag:"APPLICATION WEB",title:"Analyser une application Web",desc:"Observer une requête, formuler une hypothèse et distinguer les grandes familles de failles.",time:"5 étapes",steps:[
  ["Comprendre la requête","Repérer méthode, route, paramètres, en-têtes et cookies; distinguer authentification et autorisation.","web"],
  ["Établir une référence","Observer une requête normale avec Proxy et noter le résultat attendu.","web"],
  ["Tester une hypothèse ciblée","Dans l'application autorisée, modifier une seule valeur avec Repeater et comparer la réponse.","web"],
  ["Identifier la famille de faille","Comparer le mécanisme observé à SQLi, XSS, CSRF ou IDOR; ne pas conclure sur un simple changement de paramètre.","web"],
  ["Documenter et corriger","Noter preuve, impact, limites et protection centrale adaptée à la cause.","web"]
 ]},
 {id:"vuln",n:"03",tag:"ANALYSE TECHNIQUE",title:"Passer d'un service à une vulnérabilité",desc:"Éviter de confondre version détectée, vulnérabilité applicable et exploit disponible.",time:"5 étapes",steps:[
  ["Identifier le service","Noter hôte, port, produit et version probable à partir des résultats de scan.","nmap"],
  ["Rechercher une vulnérabilité candidate","Consulter CVE, NVD et les avis de l'éditeur; comprendre CVE, CWE et CVSS.","vulns"],
  ["Vérifier l'applicabilité","Confirmer version, plateforme, correctifs rétroportés, configuration et prérequis.","vulns"],
  ["Évaluer la preuve","Considérer faux positifs/négatifs et ne pas prendre la présence d'un PoC pour une preuve.","vulns"],
  ["Conclure avec prudence","Indiquer ce qui est confirmé, probable ou non vérifié, ainsi que l'impact et les limites.","vulns"]
 ]},
 {id:"password",n:"04",tag:"AUTHENTIFICATION",title:"Analyser un test de mots de passe",desc:"Choisir le bon cadre d'analyse et interpréter correctement un résultat Hydra ou John.",time:"4 étapes",steps:[
  ["Identifier le contexte","Distinguer un test en ligne sur un service d'une recherche hors ligne sur des empreintes fournies.","passwords"],
  ["Comprendre la méthode","Comparer dictionnaire, force brute, hybride, spraying et credential stuffing.","passwords"],
  ["Associer l'outil","Hydra est présenté pour les tests en ligne; John the Ripper pour les recherches hors ligne.","passwords"],
  ["Interpréter sans surconclure","Une correspondance sur une empreinte ne prouve pas une connexion au service; un échec de dictionnaire ne prouve pas un secret fort.","passwords"]
 ]},
 {id:"traffic",n:"05",tag:"ANALYSE RÉSEAU",title:"Retrouver une communication dans Wireshark",desc:"Filtrer une capture selon le protocole, l'adresse IP, les drapeaux TCP ou le flux.",time:"4 étapes",steps:[
  ["Choisir le protocole","Commencer par tcp, udp, icmp, dns ou http selon la question.","wireshark"],
  ["Isoler une machine","Utiliser ip.addr pour source ou destination, ou ip.dst pour la destination uniquement.","wireshark"],
  ["Examiner TCP","Filtrer SYN initial, SYN/ACK ou RST pour comprendre l'établissement ou la fermeture.","wireshark"],
  ["Suivre un échange","Utiliser tcp.stream eq N pour isoler une conversation TCP précise.","wireshark"]
 ]}
];
function home(){setTitle("Vue d'ensemble");let groups=[...new Set(DOCS.map(d=>d.group))];content.innerHTML=`
 <section class="hero"><div class="eyebrow">CENTRE DE RÉFÉRENCE / SÉCURITÉ INFORMATIQUE</div><h1>Comprendre. Analyser.<br><span>Documenter.</span></h1><p>Une documentation technique organisée pour retrouver rapidement les notions du cours, comprendre une démarche et interpréter les résultats avec méthode.</p><div class="hero-meta"><span><strong>10</strong> DOCUMENTS</span><span><strong>5</strong> PARCOURS GUIDÉS</span><span><strong>FR</strong> LANGUE</span></div></section>
 <div class="stats-grid"><div class="stat-card"><small>FICHES DISPONIBLES</small><strong>10</strong><span>Documents de cours indexés</span></div><div class="stat-card"><small>PARCOURS</small><strong>05</strong><span>Démarches structurées</span></div><div class="stat-card"><small>DOMAINES</small><strong>07</strong><span>Réseau, Web, analyse, outils…</span></div><div class="stat-card"><small>RECHERCHE</small><strong>⌕</strong><span>Texte intégral des fiches</span></div></div>
 <div class="section-heading"><div><h2>Accès rapide</h2><p>Choisir une démarche selon le problème à résoudre.</p></div><span class="section-kicker">GUIDES / 01—05</span></div>
 <div class="feature-grid">
  <a class="feature-card" href="#/roadmaps"><div class="feature-icon">⌁</div><h3>Parcours guidés</h3><p>Une suite d'étapes pour structurer l'analyse sans sauter de vérification.</p><span class="card-arrow">Explorer les parcours →</span></a>
  <a class="feature-card" href="#/commands"><div class="feature-icon">&gt;_</div><h3>Commandes rapides</h3><p>Retrouver les commandes et filtres présents dans les documents du cours.</p><span class="card-arrow">Ouvrir la bibliothèque →</span></a>
  <a class="feature-card" href="#/doc/web"><div class="feature-icon">HTTP</div><h3>Attaques Web</h3><p>Comparer SQLi, XSS, CSRF et IDOR, avec leurs mécanismes et protections.</p><span class="card-arrow">Consulter la fiche →</span></a>
 </div>
 <div class="section-heading"><div><h2>Parcours recommandés</h2><p>Des procédures de raisonnement fondées sur les fiches disponibles.</p></div><a class="section-kicker" href="#/roadmaps">TOUS LES PARCOURS ↗</a></div>
 <div class="roadmap-grid">${ROADMAPS.slice(0,4).map(roadCard).join("")}</div>
 <div class="section-heading"><div><h2>Bibliothèque de cours</h2><p>Accès direct aux documents de référence.</p></div><span class="section-kicker">10 FICHES</span></div>
 <div class="doc-grid">${DOCS.map(docCard).join("")}</div>
 <div class="callout"><strong>À garder en tête.</strong> Un port ouvert, une bannière, une version ou un outil de détection ne constitue pas à lui seul une preuve de vulnérabilité. Vérifie les conditions et formule une conclusion appuyée par les observations.</div>`;}
function roadCard(r){return `<a class="roadmap-card" href="#/roadmaps/${r.id}"><div class="roadmap-top"><span class="roadmap-number">PARCOURS ${r.n}</span><span class="tag">${r.tag}</span></div><h3>${r.title}</h3><p>${r.desc}</p><div class="roadmap-foot">${r.time} <span style="float:right;color:var(--blue)">Consulter →</span></div></a>`;}
function roadmaps(){setTitle("Parcours guidés");content.innerHTML=`<div class="hero"><div class="eyebrow">MÉTHODOLOGIE / WORKFLOWS</div><h1>Parcours <span>guidés</span></h1><p>Choisis le type de tâche. Chaque parcours indique les étapes, les vérifications à faire et les fiches du cours à consulter. Il s'agit d'un fil conducteur, pas d'une consigne d'examen présumée.</p></div><div class="roadmap-grid">${ROADMAPS.map(roadCard).join("")}</div><div class="callout"><strong>Cadre d'utilisation :</strong> les tests actifs et l'exploitation sont réservés aux environnements de laboratoire ou aux cibles explicitement autorisées. Respecte le périmètre indiqué dans l'énoncé.</div>`;}
function roadmapDetail(id){const r=ROADMAPS.find(x=>x.id===id);if(!r)return home();setTitle(r.title);content.innerHTML=`<div class="roadmap-detail"><a class="section-kicker" href="#/roadmaps">← TOUS LES PARCOURS</a><div class="hero" style="padding-top:18px"><div class="eyebrow">PARCOURS ${r.n} / ${r.tag}</div><h1>${r.title}</h1><p class="roadmap-intro">${r.desc}</p></div><div class="steps">${r.steps.map((s,i)=>`<div class="step"><small>ÉTAPE 0${i+1}</small><h3>${s[0]}</h3><p>${s[1]}</p><a href="#/doc/${s[2]}">Ouvrir la fiche associée ↗</a></div>`).join("")}</div><div class="callout"><strong>Règle de méthode :</strong> consigne et périmètre d'abord, observation ensuite, hypothèse puis vérification. Sépare toujours les faits observés de ton interprétation.</div><a class="small-button" href="#/roadmaps">← Retour aux parcours</a></div>`;}
function buildToc(html){let matches=[...html.matchAll(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h[23]>/g)];return matches.map(m=>({id:m[2],title:m[3].replace(/<[^>]+>/g,""),level:m[1]}));}
function showDoc(id){const d=state.docs[id];if(!d)return home();state.activeDoc=id;state.view="doc";setTitle(d.title);let toc=buildToc(d.html);content.innerHTML=`<div class="doc-header"><div class="eyebrow">${esc(d.group)} / ${esc(d.label)}</div><h1>${esc(d.title)}</h1><p>${esc(d.desc)}</p><div class="doc-meta"><span>${esc(d.label.toUpperCase())}</span><span>FICHE DE COURS</span><span>${d.raw?d.raw.split(/\s+/).length.toLocaleString("fr-CA")+" MOTS":"SOURCE INDISPONIBLE"}</span></div><div class="article-actions"><button class="small-button" id="copy-link">Copier le lien de la fiche</button><a class="small-button" href="https://github.com/Chickenboi066/Note_de_cour_piratage_ethique/blob/main/Fiches/${encodeURIComponent(d.file)}" target="_blank" rel="noreferrer">Voir la source ↗</a></div></div><div class="doc-layout"><article class="article">${d.html}</article><aside class="article-toc"><strong>DANS CETTE FICHE</strong>${toc.map(t=>`<a href="#${t.id}" style="padding-left:${t.level==="3"?"9px":"0"}">${t.title}</a>`).join("")}</aside></div>`;$("#copy-link").addEventListener("click",()=>{navigator.clipboard?.writeText(location.href);$("#copy-link").textContent="Lien copié";});}
const COMMANDS=[
 ["Réseau","ip addr","Afficher les interfaces réseau et leurs adresses.","reseaux"],
 ["Réseau","ip route","Afficher la table de routage.","reseaux"],
 ["Découverte","nmap -sn 192.168.56.0/24","Découverte d'hôtes sans scan de ports classique. Adresse d'exemple du laboratoire.","lab"],
 ["Scan TCP","nmap 192.168.56.101","Scan initial des ports TCP courants sur la cible de laboratoire.","lab"],
 ["Scan TCP","nmap -sT 192.168.56.101","Scan TCP Connect.","lab"],
 ["Scan TCP","sudo nmap -sS 192.168.56.101","SYN scan. Utiliser uniquement sur la cible autorisée.","lab"],
 ["Ports","sudo nmap -sS -p- 192.168.56.101","Examiner tous les ports TCP.","lab"],
 ["Versions","nmap -sV 192.168.56.101","Détecter les versions probables des services.","lab"],
 ["Système","sudo nmap -O 192.168.56.101","Estimer le système d'exploitation par fingerprinting.","lab"],
 ["NSE / HTTP","nmap --script=http-title -p 80 192.168.56.101","Récupérer le titre HTML du service Web.","lab"],
 ["NSE / HTTP","nmap --script=http-headers -p 80 192.168.56.101","Afficher les en-têtes HTTP renvoyés.","lab"],
 ["UDP","sudo nmap -sU -p 53,69,111,137,161 192.168.56.101","Examiner certains ports UDP dans le laboratoire.","lab"],
 ["Vulnérabilités","searchsploit vsftpd 2.3.4","Rechercher des entrées Exploit Database selon le produit et la version.","vulns"],
 ["Vulnérabilités","searchsploit --cve 2011-2523","Rechercher une entrée par identifiant CVE.","vulns"],
 ["Metasploit","msfconsole","Lancer la console Metasploit Framework.","exploitation"],
 ["John the Ripper","john --wordlist=mots_td5.txt --format=sha512crypt empreintes_td5.txt","Démonstration du cours sur des empreintes fournies pour le TD.","passwords"],
 ["John the Ripper","john --show --format=sha512crypt empreintes_td5.txt","Afficher les candidats retrouvés pour les empreintes du TD.","passwords"],
 ["Wireshark","tcp","Filtrer tous les paquets TCP.","wireshark"],
 ["Wireshark","udp","Filtrer tous les paquets UDP.","wireshark"],
 ["Wireshark","icmp","Filtrer les paquets ICMP.","wireshark"],
 ["Wireshark","ip.addr == 192.168.56.102","Filtrer les paquets dont cette IP est source ou destination.","wireshark"],
 ["Wireshark","ip.dst == 192.168.56.102","Filtrer les paquets vers cette adresse IP.","wireshark"],
 ["Wireshark","tcp.flags.syn == 1 and tcp.flags.ack == 0","Filtrer les SYN initiaux, sans ACK.","wireshark"],
 ["Wireshark","tcp.flags.syn == 1 and tcp.flags.ack == 1","Filtrer les paquets SYN/ACK.","wireshark"],
 ["Wireshark","tcp.flags.reset == 1","Filtrer les paquets TCP RST.","wireshark"],
 ["Wireshark","tcp.stream eq N","Isoler un flux TCP; remplacer N par son numéro.","wireshark"]
];
function commands(){setTitle("Commandes rapides");const cats=["Tous",...new Set(COMMANDS.map(c=>c[0]))];content.innerHTML=`<div class="hero"><div class="eyebrow">RÉFÉRENCE / CLI & FILTRES</div><h1>Commandes <span>rapides</span></h1><p>Commandes et filtres relevés dans les fiches et le laboratoire. Les adresses IP sont des exemples du document : adapte-les uniquement à ton environnement autorisé.</p></div><div class="filter-row">${cats.map(c=>`<button class="filter-chip ${c==="Tous"?"active":""}" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}</div><div class="command-list" id="command-list"></div>`;document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{state.commandFilter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));renderCommands();}));renderCommands();}
function renderCommands(){const list=$("#command-list");if(!list)return;const filtered=COMMANDS.filter(c=>state.commandFilter==="Tous"||c[0]===state.commandFilter);list.innerHTML=filtered.map((c,i)=>`<div class="command-item"><div class="command-head"><strong>${esc(c[0])}</strong><button class="copy-button" data-copy="${i}">Copier</button></div><code>${esc(c[1])}</code><p>${esc(c[2])} · <a href="#/doc/${c[3]}" style="color:var(--blue)">Fiche source ↗</a></p></div>`).join("");list.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>{const c=filtered[Number(b.dataset.copy)];navigator.clipboard?.writeText(c[1]);b.textContent="Copié";setTimeout(()=>b.textContent="Copier",1100);}));}
function route(){const p=decodeURI(location.hash.replace(/^#\/?/,"")).split("/");$("#sidebar").classList.remove("open");$("#mobile-backdrop").classList.remove("show");if(p[0]==="doc"&&p[1]){showDoc(p[1]);}else if(p[0]==="roadmaps"&&p[1])roadmapDetail(p[1]);else if(p[0]==="roadmaps")roadmaps();else if(p[0]==="commands")commands();else home();setActiveNav();}
function renderRoute(){route();}
function search(q){const box=$("#search-results");if(!q.trim()){box.hidden=true;return;}let terms=q.toLowerCase().trim().split(/\s+/);let results=DOCS.map(d=>{let text=d.words||"";let score=terms.reduce((s,t)=>s+(text.includes(t)?1:0),0);return{d,score};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,8);box.innerHTML=results.length?results.map(({d})=>{let idx=d.raw.toLowerCase().indexOf(terms[0]);let excerpt=idx>=0?d.raw.slice(Math.max(0,idx-55),idx+105).replace(/\n/g," "):d.desc;return `<a class="search-result" href="#/doc/${d.id}"><strong>${esc(d.title)}</strong><small>${esc(d.label)} · ${esc(excerpt)}…</small></a>`;}).join(""):`<div class="no-results">Aucun résultat dans les fiches indexées.</div>`;box.hidden=false;}
$("#global-search").addEventListener("input",e=>search(e.target.value));
$("#global-search").addEventListener("keydown",e=>{if(e.key==="Escape"){$("#search-results").hidden=true;e.target.blur();}if(e.key==="Enter"){let first=$("#search-results a");if(first)location.href=first.getAttribute("href");}});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#global-search").focus();$("#global-search").select();}});
document.addEventListener("click",e=>{if(!e.target.closest(".search-wrap"))$("#search-results").hidden=true;});
$("#mobile-menu").addEventListener("click",()=>{$("#sidebar").classList.add("open");$("#mobile-backdrop").classList.add("show");});
$("#mobile-backdrop").addEventListener("click",()=>{$("#sidebar").classList.remove("open");$("#mobile-backdrop").classList.remove("show");});
$("#theme-toggle").addEventListener("click",()=>document.documentElement.classList.toggle("light-mode"));
window.addEventListener("hashchange",route);
loadDocs();