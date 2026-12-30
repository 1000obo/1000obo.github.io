/* =========================================================
   CV CONTENT — edit this file to change what the site says.
   ---------------------------------------------------------
   projects : the cartridges in the arcade (and under each diploma).
              d = 'personal' | 'bsc' | 'msc' | 'phd', c = colour of the card stripe,
              l = optional link, ph:1 = placeholder card.
   S        : the window for each object in the room.
              t = window title, b = function returning the HTML inside.
   order    : which windows count towards "explored" .
   names    : the label shown when hovering each object.
   tips     : the hint bar messages.
   short    : names on the section buttons under the room (phones).
   ========================================================= */
const L=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t||'Read'} ↗</a>`;
// asset(): resolves a file path (also works in the single-file build, where files are embedded)
const asset=p=>(window.ASSETS&&window.ASSETS[p])||p;
const GH='https://github.com/1000obo';
const SCHOLAR='https://scholar.google.com/citations?user=xX9_WBkAAAAJ&hl=en';
/* project fields:
   t title · d degree · y year · c stripe colour · p description · f main finding (optional)
   tags · links: [label, url] pairs · m media: image paths, or {v:'clip.mp4', poster:'img.jpg'} for videos */
const projects=[
 // ---------- Personal ----------
 {t:'Draw to Fight',d:'personal',y:'2026',c:'#9b3d5e',
  p:'A two-player drawing duel for phones. One player draws an attack, the other draws something to stop it, and an AI judge (Google Gemini, image input with JSON output) decides who wins and writes a short fight script. The game then animates the players\' own drawings, stored as pen strokes, so any doodle can bend, squash and shatter without prepared artwork. AI answers are checked as untrusted input, and players can always decide a fight themselves without AI.',
  tags:['Godot 4','GDScript','Gemini API','LLMs','Procedural animation'],
  m:[{v:'assets/projects/personal_draw_to_fight.mp4',poster:'assets/projects/personal_draw_to_fight_poster.jpg'},'assets/projects/personal_draw_to_fight_screens.jpg'],
  links:[['Code',GH+'/draw-to-fight']]},
 {t:'WordCount',d:'personal',y:'2026',c:'#9b3d5e',
  p:'A word puzzle for phones: start with a long word and work down to three letters, each new word one letter shorter and close in meaning to the one above. Guesses are checked on the phone with word embeddings (ConceptNet Numberbatch, cosine similarity), with no server. 100 levels in five chapters, with stars, hints and Python tools that check every level can be solved.',
  f:'Logging refused guesses during playtests showed that requiring each word to start with the last letter of the one before left about one valid answer per word. Making that a bonus ("gold links") raised it to about 14.',
  tags:['Godot 4','GDScript','Python','Word embeddings','Playtesting'],
  m:['assets/projects/personal_wordcount.jpg'],
  links:[['Code',GH+'/wordcount']]},
 // ---------- Ph.D. & research ----------
 {t:'Designing Context-Aware Social Behavior in Agents',d:'phd',y:'2021 – in progress',c:'#4f9cb0',
  p:'Ph.D. thesis (in progress - delivered, waiting to present). How to give agents social behaviour that fits the social context, in three parts: formalising social context in agents (social practices, frames, social identities, LLM self-reflection), studying how people perceive and behave toward agents in different contexts, and authoring that behaviour.',
  f:'Context-aware social agents need the social context to be explicit in their deliberation, must account for how people interpret it, and must balance authoring effort against designer control for each use case.',
  tags:['Social agents','LLM agents','Social simulation','Authoring']},
 {t:'When should I lead or follow? Human-AI collaboration in Geometry Friends',d:'phd',y:'2022 – 2026',c:'#4f9cb0',
  p:'A study with the 2D co-op game Geometry Friends, where people played with AI partners that led, followed, or shifted between the two. HumanE AI micro-project.',
  f:'In the study (N = 60), the preferred AI partner depended on personal preferences and how the task was framed. The work produced a framework of user interaction strategies (intention, perception, communication, coordination) and design considerations for agent initiative.',
  tags:['User studies','Game AI','DIS 2024','IVA 2026'],m:['assets/projects/phd_geometry_friends.jpg'],
  links:[['DIS paper','https://doi.org/10.1145/3643834.3661583'],['IVA paper','https://doi.org/10.1145/3806774.3827969'],['Code',GH+'/geometry-friends-study']]},
 {t:'Socially Aware Interactions',d:'phd',y:'2021 – 2022',c:'#4f9cb0',
  p:'A context-aware dialogue system based on social practices, cognitive social frames and a five-dimensional definition of social context, shown in a medical diagnosis scenario, with an authoring tool built on small dialogue trees in Twine. HumanE AI micro-project; Best Paper nominee at CONVERSATIONS 2021.',
  f:'The agent updates the frame that guides the conversation as the social context changes, which makes the dialogue less rigid while staying easy to author.',
  tags:['Dialogue systems','Python','Twine'],m:['assets/projects/phd_dialogue_system.jpg'],
  links:[['Paper','https://doi.org/10.1007/978-3-030-94890-0_8'],['Code','https://github.com/GAIPS/socially-aware-interactions']]},
 {t:'When "I" Becomes "We": dynamic identity in agents',d:'phd',y:'2023',c:'#4f9cb0',
  p:'The Dynamic Identity Model for Agents (DIMA), a formalisation of social and personal identity grounded in the Social Identity Approach, published in the Journal of Artificial Societies and Social Simulation.',
  f:'Two simulations (a Dictator Game and trash collection on a beach) show agents\' salient identity changing with the social context and shaping their behaviour, reproducing in-group favouritism.',
  tags:['Agent-based modelling','Python','JASSS'],m:['assets/projects/phd_identity_model.jpg'],
  links:[['Paper','http://jasss.soc.surrey.ac.uk/26/3/9.html'],['Code','https://github.com/GAIPS/dynamic-identity-model-for-agents']]},
 {t:'Norm analysis with Dictator Game data',d:'phd',y:'2022',c:'#4f9cb0',p:'Analysing Dictator Game datasets to find patterns of norm-adhering behaviour across different game contexts. HumanE AI micro-project.',tags:['Data analysis','Norms']},
 {t:'Geometry Friends Game AI Competition',d:'phd',y:'2022',c:'#4f9cb0',p:'Organised the competition (also at IJCAI-ECAI 2022): designed the levels, launched it online, built a Python bridge so agents no longer had to be written in C#, and made the promotional content.',tags:['Python','C#','Level design']},
 {t:'LLMs + human-in-the-loop for knowledge graph completion',d:'phd',y:'2024',c:'#4f9cb0',p:'Six-month research internship at the National Institute of Informatics in Tokyo.',tags:['LLMs','Knowledge graphs']},
 {t:'Context matters: value-based deliberation',d:'phd',y:'2024',c:'#4f9cb0',p:'An agent-based model that includes values and preferences between values, showing how the context changes these preferences in water consumption scenarios.',tags:['Values','Agents'],links:[['Paper','https://doi.org/10.1007/978-3-031-85463-7_13']]},
 {t:'FinTechGaming',d:'phd',y:'2026',c:'#4f9cb0',p:'With Paynest: a systematic review of 69 studies on serious games and gamification for financial literacy, and an LLM-based RAG framework that generates Portuguese financial-literacy quizzes, evaluated against human experts.',tags:['RAG','LLMs','Serious games','Lit review'],links:[['Code',GH+'/financial-quiz-LLMs']]},
 // ---------- M.Sc. ----------
 {t:'Studying Responses to Norm Violations Using Computer Games',d:'msc',y:'2019 – 2021',c:'#ec7a27',
  p:'M.Sc. thesis (Games and Intelligent Systems). Bar Invasion, an online multiplayer game made to study how people respond when norms are broken.',
  tags:['Unity','Photon PUN','User study'],
  links:[['Thesis','https://fenix.tecnico.ulisboa.pt/cursos/meic-t/dissertacao/846778572212667'],['Game website','https://web.tecnico.ulisboa.pt/~ist424817/BarInvasionTheGame/']]},
 {t:'Exit Box → Space Party',d:'msc',y:'Game Design · Game Dev. Methodology',c:'#ec7a27',
  p:'A 2D pixel-art platformer about Kira, a space traveller who takes jobs on other planets (obstacles, puzzles, enemies and a final boss) to get a gift for her sister. First made in GameMaker for Game Design, with design and technical documents and playtesting reports. Then rebuilt in Unity as Space Party with local two-player co-op (some planets can only be finished together), made with artists and playtested at MOJO.',
  tags:['GameMaker','Unity','Game design','Co-op','Playtesting'],
  m:[{v:'assets/projects/msc_space_party.mp4',poster:'assets/projects/msc_space_party_poster.jpg'},{v:'assets/projects/msc_exit_box.mp4',poster:'assets/projects/msc_exit_box_poster.jpg'}]},
 {t:'Winter scene',d:'msc',y:'Computer Graphics for Games',c:'#ec7a27',
  p:'A stylised yet photo-realistic winter scene with a tree and falling snow. The tree moves through a scene graph, and the snowflakes come from a particle system built with Transform Feedback.',
  tags:['Real-time graphics','Particle systems','Scene graph'],m:['assets/projects/msc_cg_winter_scene.jpg']},
 {t:'Multimedia content production',d:'msc',y:'Multimedia Content Production',c:'#ec7a27',
  p:'Course work across many media: posters, logos and branding, pixel art, photo compositing in Photoshop, a podcast, directing a short film, and animation.',
  tags:['Graphic design','Branding','Photoshop','Pixel art'],m:['assets/projects/msc_multimedia_poster.jpg','assets/projects/msc_multimedia_branding.jpg','assets/projects/msc_multimedia_photomontage.jpg']},
 {t:'Storytelling robot and empathy',d:'msc',y:'Social Robots & HRI',c:'#ec7a27',
  p:'A human-robot interaction study on whether the positivity or negativity of a storytelling robot\'s story affects people, and whether they feel more empathy for a robot that tells a negative story. The EMYS robot was controlled through the Thalamus framework, with text-to-speech, Skene and Nutty Tracks modules.',
  tags:['HRI','EMYS','Thalamus','User study'],m:['assets/projects/msc_social_robots.jpg']},
 // ---------- B.Sc. ----------
 {t:'COMISTO: digital table for restaurants',d:'bsc',y:'Human-Computer Interaction',c:'#e0b04a',
  p:'A touch interface for a restaurant table where customers order and pay, play games, keep their food warm and ask for drink refills.',
  tags:['HTML5','Interaction design'],m:['assets/projects/bsc_restaurant_table.jpg']},
 {t:'Micro Machines-style racing game',d:'bsc',y:'Computer Graphics',c:'#e0b04a',
  p:'A racing game on a breakfast table, exploring different cameras (overhead, perspective and a chase camera), collisions, textures and lighting, including candles, a day/night mode and car headlights.',
  tags:['three.js','WebGL','3D graphics'],m:['assets/projects/bsc_micromachines.jpg']},
];
const degName={personal:'Personal',bsc:'B.Sc.',msc:'M.Sc.',phd:'Ph.D. & research'};
const media=m=>!m||!m.length?'':`<div class="media${m.length>1?' multi':''}">${m.map(x=>typeof x==='string'
  ?`<button class="shot" data-full="${x}" aria-label="Enlarge image"><img src="${asset(x)}" alt="" loading="lazy"></button>`
  :`<video src="${asset(x.v)}" poster="${asset(x.poster)}" muted loop autoplay playsinline></video>`).join('')}</div>${m.length>1?`<div class="mnav"><button data-m="-1" aria-label="Previous">‹</button><span>${m.length} items</span><button data-m="1" aria-label="Next">›</button></div>`:''}`;
const cart=p=>`<article class="cart${p.ph?' ph':''}${p.m?' has-m':''}" style="--c:${p.c}">${media(p.m)}<div class="cb"><span class="deg">${degName[p.d]} · ${p.y}</span><h4>${p.t}</h4><p>${p.p}</p>${p.f?`<p class="find"><b>Finding</b> ${p.f}</p>`:''}<div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>${p.links?`<p class="links">${p.links.map(([n,u])=>L(u,n)).join('')}</p>`:''}</div></article>`;
const courses=xs=>`<div class="tags">${xs.map(c=>`<span class="tag">${c}</span>`).join('')}</div>`;
const degreeBody=(d)=>{
 const info={
  bsc:`<h3>B.Sc. in Information Systems and Computer Engineering</h3><p class="meta">Instituto Superior Técnico, Lisbon · Sep 2015 – Jun 2018</p><p>Relevant coursework:</p>${courses(['Human-Computer Interaction','Computer Graphics','Artificial Intelligence','Object-Oriented Programming','Databases','Software Engineering'])}`,
  msc:`<h3>M.Sc. in Information Systems and Computer Engineering</h3><p class="meta">Instituto Superior Técnico, Lisbon · Sep 2018 – Jan 2021</p><p>Specialised in Games and Intelligent Systems. Supervisor: Prof. Dr. Rui Prada.</p><p>Thesis: <i>Studying Responses to Norm Violations Using Computer Games</i>.</p><p>Relevant coursework:</p>${courses(['Autonomous Agents and Multi-Agent Systems','Planning, Learning and Intelligent Decision-Making','Machine Learning','Natural Language','Game Design','Game Development Methodology','Computer Graphics for Games','Multimedia Content Production','Social Robots and Human-Robot Interaction'])}`,
  phd:`<h3>Ph.D. in Information Systems and Computer Engineering</h3><p class="meta">Instituto Superior Técnico, Lisbon · Sep 2021 – now · FCT research grant 2021.04796.BD</p><p>Supervisor: Prof. Dr. Rui Prada. Thesis: <i>Designing Context-Aware Social Behavior in Agents</i>.</p><p>Formalisation of social context in agents, from socio-cognitive models (social practices and frames, social identities) to a social-context self-reflection approach for LLM agents. User studies with games on agent initiative in human-AI collaboration and on prosocial norm violations. Comparison of authoring approaches (manual, model-based, automated), focusing on the trade-off between authoring effort and designer control.</p>`
 }[d];
 return info+`<h3>Projects from this degree</h3><div class="carts">${projects.filter(p=>p.d===d).map(cart).join('')}</div>`;
};
const S={
 about:{t:'About me',b:()=>`<p>I'm a Ph.D. student in the AI for People and Society research group (GAIPS) at INESC-ID, Instituto Superior Técnico, Lisbon. I hold an M.Sc. in Information Systems and Computer Engineering, specialised in Games and Intelligent Systems.</p><p>My research sits between socially intelligent agents, human-agent interaction, video games and the social sciences. I design agents with context-aware social behaviour, bringing social context, identities and practices into virtual agents, agent-based social simulations and agents built on Large Language Models.</p><p>I also use video games as a tool to study how people perceive and behave toward agents in different social contexts, including human-AI collaboration and norm violations, and how designers can author agent behaviour while keeping control over it.</p>`},
 bsc:{t:'Diploma · B.Sc.',b:()=>degreeBody('bsc')},
 msc:{t:'Diploma · M.Sc.',b:()=>degreeBody('msc')},
 phd:{t:'Diploma · Ph.D.',b:()=>degreeBody('phd')},
 projects:{t:'Arcade · Projects',b:()=>`<div class="filters" role="group" aria-label="Filter projects">${[['all','All'],['personal','Personal'],['phd','Ph.D. & research'],['msc','M.Sc.'],['bsc','B.Sc.']].map(([k,n],i)=>`<button data-f="${k}" aria-pressed="${i===0}">${n}</button>`).join('')}</div><div class="carts" id="carts">${projects.map(cart).join('')}</div>`},
 research:{t:'Globe · Research experience',b:()=>`<div class="pins">${[
   ['Lisbon, Portugal','INESC-ID · Junior Researcher','Feb 2021 – now','HumanE AI Network project and the Geometry Friends Game AI Competition.'],
   ['Tokyo, Japan','National Institute of Informatics (NII) · Research Intern','Jan – Jul 2024','Using Large Language Models and the human-in-the-loop for knowledge graph completion.'],
   ['Paris, France','Inria Saclay-Île-de-France · Visiting Researcher','Jul 2023','HumanE AI Network: European Network of Human-Centered AI.'],
   ['Örebro, Sweden','AASS, Center for Applied Autonomous Sensor Systems · Visiting Researcher','Apr 2023','HumanE AI Network: European Network of Human-Centered AI.'],
   ['Kanagawa, Japan','NII Shonan Meeting · Participant','May 2024','Intelligent Interaction with Autonomous Assistants in the Wild.']
  ].map(([c,o,d,x])=>`<div class="pin"><span class="dot"></span><div><b style="color:var(--acc2)">${c}</b><div>${o}</div><div class="meta">${d}</div><p style="margin:4px 0 0">${x}</p></div></div>`).join('')}</div>
  <h3 style="margin-top:20px">Funded projects</h3>
  <div class="item"><b>HumanE AI Network</b> <span class="meta">· H2020-ICT-2019-3 · 952026 · Feb 2021 – Aug 2024</span><p>EU project on robust, trustworthy AI that understands humans and interacts appropriately in complex social settings. Contributed to three micro-projects: Socially Aware Interactions, Norm Analysis with Dictator Game data, and a Human-AI Collaboration study with Geometry Friends.</p></div>
  <div class="item"><b>FinTechGaming</b> <span class="meta">· Paynest &amp; INESC-ID · Portugal 2030 · ANI · Jun – Nov 2026</span><p>A financial-literacy game people enjoy and learn from. Contributed a systematic literature review and LLM-based quiz generation.</p></div>`},
 pubs:{t:'Bookshelf · Publications',b:()=>{
   const grp=[
    ['Journal articles',[['When "I" Becomes "We": Modelling Dynamic Identity on Autonomous Agents','Lobo, Dimas, Mascarenhas, Rato, Prada · JASSS 26.3, 2023','http://jasss.soc.surrey.ac.uk/26/3/9.html']]],
    ['Conference & workshop proceedings',[
     ['Identifying Interaction Dimensions and their Relation to Agent Behavior in Human-AI Teams','Lobo, Koch, Renoux, Prada · IVA 2026, ACM','https://doi.org/10.1145/3806774.3827969'],
     ['When Should I Lead or Follow: Understanding Initiative Levels in Human-AI Collaborative Gameplay','Lobo, Koch, Renoux, Batina, Prada · ACM DIS 2024','https://doi.org/10.1145/3643834.3661583'],
     ['Socially Aware Interactions: From Dialogue Trees to Natural Language Dialogue Systems','Lobo, Rato, Prada, Dignum · CONVERSATIONS 2021, Springer · Best Paper nominee','https://doi.org/10.1007/978-3-030-94890-0_8'],
     ['Context matters: contextual value-based deliberation in water consumption scenarios','Oliva-Felipe, Lobo, McKinlay, Dignum, De Vos, Cortés, Cortés · VALE 2024','https://doi.org/10.1007/978-3-031-85463-7_13']]],
    ['Under review',[
     ['"Are you sure about that?": Social Context Reflection in LLM Agents for Multiparty Dialogues','Lobo, Prada · submitted to AAMAS 2027'],
     ]],
    ['Thesis',[['Studying Responses to Norm Violations Using Computer Games','Lobo · M.Sc. thesis, Instituto Superior Técnico, 2021','https://fenix.tecnico.ulisboa.pt/cursos/meic-t/dissertacao/846778572212667']]],
    ['Reports',[['Social interaction scale','Scassellati et al. (incl. Lobo, Prada, Paiva) · Introducing the OECD AI Capability Indicators, OECD Publishing, 2025','https://doi.org/10.1787/be745f04-en']]],
    ['Extended abstracts & posters · HumanE AI conference, Stockholm 2022',[
     ['A Human-AI Collaboration Study using the Geometry Friends Game','Oral presentation'],
     ['Using Dictator Game Data to Identify Patterns of Behaviour and Beliefs on Norms','Poster presentation'],
     ['Socially Aware Interactions: From Dialogue Trees to Natural Language Dialogue Systems','Oral presentation']]]
   ];
   return grp.map(([h,xs])=>`<h3>${h}</h3>`+xs.map(([t,m,u])=>`<div class="item"><b>${t}</b><div class="meta">${m}</div>${u?L(u,'Link'):''}</div>`).join('')).join('')+`<p style="margin-top:18px">Full list on ${L(SCHOLAR,'Google Scholar')}.</p>`}},
 teach:{t:'Whiteboard · Teaching',b:()=>`<div class="item"><b>CMU Portugal Academy</b> <span class="meta">· Teaching Assistant · Feb/Mar 2025, 2026</span><p>User Experience and Service Design Advanced Training Program: Human-AI Interaction.</p></div><div class="item"><b>Instituto Superior Técnico</b> <span class="meta">· Teaching Assistant · Sep 2022 – 2025</span><ul><li>M.Sc. course: Game Development Methodology (2023, 2025)</li><li>M.Sc. course: Autonomous Agents and Multi-Agent Systems (2022)</li></ul></div>`},
 awards:{t:'Trophies · Honors & awards',b:()=>`<div class="bars">${[
   ['Dec 2021','Ph.D. Research Grant','Foundation for Science and Technology (FCT), 2021.04796.BD'],
   ['Nov 2021','Best Paper Nominee','CONVERSATIONS workshop'],
   ['Feb 2021','Research Grant','Instituto Superior Técnico, HumanE AI Network project (Socially Aware Interactions)']
  ].map(([d,t,x])=>`<div class="bar"><span class="meta">${d}</span><div><b>${t}</b><div>${x}</div></div></div>`).join('')}</div>`},
 board:{t:'Corkboard · Outreach & service',b:()=>{
   const sec=(h,xs)=>`<h3>${h}</h3><div class="bars">${xs.map(([d,t])=>`<div class="bar"><span class="meta">${d}</span><div>${t}</div></div>`).join('')}</div>`;
   return sec('Science outreach',[
     ['Apr 2025, 2026','Instituto Superior Técnico (Alameda) Open Day, for INESC-ID'],
     ['Oct 2025','APVP Game Break at the Portuguese Parliament'],
     ['Sep 2024','European Researchers’ Night, for INESC-ID'],
     ['2022 – 2024','GAIPS social media team: social platforms and internal and public events'],
     ['Apr 2022, 2023','International Girls in ICT Day, for INESC-ID'],
     ['Nov 2021, 2022','Games Lab Open Day, Instituto Superior Técnico (Taguspark)']])
   +sec('Professional service',[
     ['Aug 2025','Student volunteer, IEEE Conference on Games (CoG), Lisbon'],
     ['2023 – 2024','Reviewer: HAI, ECAI, ICSR, VideoJogos'],
     ['Aug 2022','Student volunteer, EPIA Conference on AI, Lisbon'],
     ['Jul 2022','Competition organiser, Geometry Friends at IJCAI-ECAI, Vienna']])
   +sec('Professional development',[
     ['Jan 2022','Author workshop, Social Identity in Agent-Based Models (SIAM) special issue'],
     ['Oct 2021','ACAI summer school on Human-Centered AI, Berlin'],
     ['Jul 2021','International Summer School on AI and Games']])}},
 skills:{t:'Computer · Work & skills',b:()=>`<h3>Work experience</h3><div class="item"><b>t_insight</b> <span class="meta">· Digital Marketing Engineer · Lisbon · Sep 2019 – Dec 2020</span><p>Built responsive websites and e-mail marketing campaigns with the design and account teams.</p></div>
  <h3 style="margin-top:22px">Skills</h3><div class="bars">${[
   ['Programming','C#, C++, C, Python, Java, JavaScript, PHP, SQL, HTML5, CSS'],
   ['AI','LLMs, prompt engineering, RAG, LangChain'],
   ['Game engines','Unity, Godot, GameMaker Studio'],
   ['Research methods','User studies, thematic analysis, agent-based modelling'],
   ['Statistics','Python (pandas, SciPy, statsmodels), JASP, SPSS, Excel'],
   ['Study tools','StudyCrafter, Jotform'],
   ['Environments','Visual Studio, Eclipse, Jupyter'],
   ['Other','Git, LaTeX, Canva, WordPress, Twine, Trello, Notion'],
   ['Languages','Portuguese (native), English (proficient)']
  ].map(([k,v])=>`<div class="bar"><b>${k}</b><div class="chips">${v.split(/,\s*(?![^()]*\))/).map(x=>`<span class="tag">${x}</span>`).join('')}</div></div>`).join('')}</div>`},
 contact:{t:'Door · Contact',b:()=>`<p>The best way to reach me is by e-mail.</p><p style="font-size:20px"><b>ines.lobo@tecnico.ulisboa.pt</b></p><p><button class="btn" id="copyMail">Copy e-mail</button></p><p>Code and projects: ${L(GH,'github.com/1000obo')}</p><p>Publications: ${L(SCHOLAR,'Google Scholar')}</p><p>Full CV: ${L('assets/cv/Ines_Lobo_CV.pdf','CV (PDF)')}</p><p class="meta">GAIPS · INESC-ID, Lisbon, Portugal.</p>`},
};
const order=['about','bsc','msc','phd','research','projects','pubs','teach','awards','board','skills','contact'];

const names={contact:'Door · Contact',pubs:'Bookshelf · Publications',bsc:'B.Sc. diploma',msc:'M.Sc. diploma',phd:'Ph.D. diploma',skills:'Computer · Work & skills',teach:'Whiteboard · Teaching',research:'Globe · Research abroad',board:'Corkboard · Outreach',awards:'Trophies · Awards',projects:'Arcade · Projects'};
const tips={about:'Inês: about me.',bsc:'Left diploma: B.Sc.',msc:'Middle diploma: M.Sc.',phd:'Right diploma: Ph.D.',research:'Globe: research stays abroad.',projects:'Arcade: all projects.',pubs:'Bookshelf: publications.',teach:'Chart on the wall: teaching.',awards:'Trophies: awards.',board:'Corkboard: outreach and service.',skills:'Computer: work and skills.',contact:'Door: contact.'};
// short names for the section buttons shown under the room on phones
const short={about:'About',bsc:'B.Sc.',msc:'M.Sc.',phd:'Ph.D.',research:'Research',projects:'Projects',pubs:'Publications',teach:'Teaching',awards:'Awards',board:'Outreach',skills:'Work & skills',contact:'Contact'};
