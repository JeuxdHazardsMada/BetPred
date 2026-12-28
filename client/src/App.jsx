import { useEffect, useState } from 'react';
import {
  Activity, BarChart3, Bell, ChevronRight, CircleHelp, Database, Gauge,
  Globe2, LayoutDashboard, LockKeyhole, Menu, Plane, Radio, Settings,
  ShieldCheck, Signal, TimerReset, X
} from 'lucide-react';

const dict = {
  fr: {
    nav: ['Tableau de bord','Prédictions','Historique','Live monitor','Centre API','Administration'],
    overline:'CENTRE DE CONTRÔLE', title:'Tableau de bord', hello:'Bienvenue sur votre espace d’analyse.',
    api:'ÉTAT DES CONNEXIONS', waiting:'En attente', connected:'Connecté', noData:'Aucune donnée reçue',
    noDataText:'Connectez une source autorisée pour afficher les rounds réels et lancer les analyses statistiques.',
    games:'MOTEURS DE JEU', books:'PLATEFORMES', quick:'ACCÈS RAPIDE',
    prediction:'Prédictions', predictionText:'Consultez les estimations statistiques lorsqu’une source de résultats authentiques sera connectée.',
    history:'Historique', historyText:'Les rounds vérifiés apparaîtront ici après connexion.',
    live:'Live monitor', liveText:'Le suivi en temps réel est indisponible tant que le flux officiel n’est pas configuré.',
    apiTitle:'Centre API', apiText:'État des connecteurs et préparation des intégrations.',
    admin:'Administration', adminText:'Espace réservé aux administrateurs. L’authentification et les rôles seront activés dans une étape dédiée.',
    disclaimer:'Aucune estimation ne garantit le prochain multiplicateur. Les historiques ne permettent pas de connaître avec certitude le résultat futur.',
    empty:'En attente de données authentiques', configure:'Configuration requise', source:'Source', type:'Type', state:'État',
    engine:'Moteur de jeu', bookmaker:'Bookmaker', pending:'En attente d’API', notConnected:'Non connecté',
    noSignals:'Aucun signal disponible', noSignalsText:'Les signaux ne seront calculés qu’à partir de résultats authentiques, horodatés et validés.',
    rounds:'Rounds enregistrés', accuracy:'Précision mesurée', last:'Dernier round', unavailable:'Non disponible',
    adminGate:'Accès administrateur', adminGateText:'La connexion administrateur n’est pas encore configurée. Aucun contrôle sensible n’est exposé dans cette version.',
    menu:'Menu', online:'Interface prête', version:'VERSION 0.2.0', search:'Rechercher',
  },
  mg: {
    nav: ['Dashboard','Predictions','Historique','Live monitor','Foibe API','Administration'],
    overline:'FOIBE FITANTANANA', title:'Dashboard', hello:'Tongasoa eto amin’ny sehatra fandinihana.',
    api:'SATA CONNEXIONS', waiting:'Miandry', connected:'Mifandray', noData:'Tsy mbola misy données',
    noDataText:'Ampifandraiso ny source nahazoana alalana mba hanehoana rounds tena izy sy hanaovana analyse statistique.',
    games:'MOTEURS DE JEU', books:'PLATEFORMES', quick:'FANDEHANA HAINGANA',
    prediction:'Predictions', predictionText:'Hiseho eto ny estimation statistique rehefa mifandray ny source de résultats tena izy.',
    history:'Historique', historyText:'Hiseho eto ny rounds voamarina rehefa vita ny connexion.',
    live:'Live monitor', liveText:'Tsy mbola mandeha ny suivi en temps réel raha tsy voarindra ny flux officiel.',
    apiTitle:'Foibe API', apiText:'Satan’ny connecteurs sy fanomanana intégrations.',
    admin:'Administration', adminText:'Ho an’ny administrateur ihany. Hapetraka amin’ny dingana manokana ny authentification sy rôles.',
    disclaimer:'Tsy misy estimation afaka miantoka ny multiplicateur manaraka. Tsy ahafantarana mialoha amin’ny antoka ny vokatra ho avy ny historique.',
    empty:'Miandry données tena izy', configure:'Mbola mila configuration', source:'Source', type:'Karazana', state:'Sata',
    engine:'Moteur de jeu', bookmaker:'Bookmaker', pending:'Miandry API', notConnected:'Tsy mifandray',
    noSignals:'Tsy mbola misy signal', noSignalsText:'Ny signal dia kajiana avy amin’ny résultats tena izy, misy ora ary voamarina ihany.',
    rounds:'Rounds voatahiry', accuracy:'Précision voarefy', last:'Round farany', unavailable:'Tsy misy',
    adminGate:'Fidirana administrateur', adminGateText:'Tsy mbola voarindra ny connexion administrateur. Tsy misy contrôle sensible aseho amin’ity version ity.',
    menu:'Menu', online:'Vonona ny interface', version:'VERSION 0.2.0', search:'Hikaroka',
  }
};

const sources = [
  {id:'spribe',name:'SPRIBE',kind:'engine'},
  {id:'studio',name:'STUDIO',kind:'engine'},
  {id:'bet261',name:'BET261',kind:'bookmaker'},
  {id:'1xbet',name:'1XBET',kind:'bookmaker'},
  {id:'flashbet',name:'FLASHBET',kind:'bookmaker'}
];
const icons = [LayoutDashboard, Gauge, TimerReset, Radio, Database, ShieldCheck];

export default function App() {
  const [lang,setLang] = useState('fr');
  const [page,setPage] = useState(0);
  const [mobile,setMobile] = useState(false);
  const [health,setHealth] = useState('checking');
  const [connectorData,setConnectorData] = useState([]);
  const t = dict[lang];

  useEffect(() => {
    let active = true;
    fetch('http://localhost:4000/api/health')
      .then(r => { if(!r.ok) throw new Error('offline'); return r.json(); })
      .then(() => { if(active) setHealth('ready'); })
      .catch(() => { if(active) setHealth('unavailable'); });
    fetch('http://localhost:4000/api/connectors')
      .then(r => r.ok ? r.json() : [])
      .then(data => { if(active && Array.isArray(data)) setConnectorData(data); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const nav = (index) => { setPage(index); setMobile(false); };
  const title = t.nav[page];
  const Status = ({children}) => <span className="pill pending"><i/>{children}</span>;

  return <div className="appFrame">
    <aside className={`sidebar ${mobile?'show':''}`}>
      <div className="sideBrand"><span className="brandMark"><Plane size={19}/></span><span>AVIATOR <b>PRO</b></span><button className="closeMenu" onClick={()=>setMobile(false)}><X size={18}/></button></div>
      <div className="sideLabel">{t.menu}</div>
      <nav>{t.nav.map((item,i)=>{const Icon=icons[i];return <button key={item} className={`navItem ${page===i?'active':''}`} onClick={()=>nav(i)}><Icon size={17}/><span>{item}</span>{page===i&&<ChevronRight size={15}/>}</button>})}</nav>
      <div className="sideBottom"><div className="sideSecure"><ShieldCheck size={17}/><span>Secure workspace<small>API-first architecture</small></span></div><small className="version">{t.version}</small></div>
    </aside>
    {mobile&&<button className="scrim" onClick={()=>setMobile(false)} aria-label="Close menu"/>}
    <main className="mainArea">
      <header className="mainTop"><button className="hamb" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">AVIATOR PRO <span>/</span> {title.toUpperCase()}</div><div className="topActions"><span className="topStatus"><i/>{t.online}</span><button className="langSwitch" onClick={()=>setLang(lang==='fr'?'mg':'fr')}><Globe2 size={15}/>{lang.toUpperCase()}</button><div className="avatar">AP</div></div></header>
      <div className="content">
        <div className="pageHead"><div><div className="overline">{t.overline}</div><h1>{page===0?t.title:title}</h1><p>{page===0?t.hello:sectionDescription(page,t)}</p></div><div className="headDate"><span>ENVIRONMENT</span><b>API READY · PENDING DATA</b></div></div>
        {page===0 ? <Dashboard t={t} nav={nav} connectorData={connectorData} health={health}/> :
          page===1 ? <Predictions t={t}/> :
          page===2 ? <History t={t}/> :
          page===3 ? <Live t={t}/> :
          page===4 ? <ApiCenter t={t} connectorData={connectorData} health={health}/> :
          <Admin t={t}/>}
        <div className="disclaimer"><CircleHelp size={16}/><span>{t.disclaimer}</span></div>
        <footer className="mainFooter">AVIATOR PREDICTOR PRO <span>•</span> {t.version} <span>•</span> DATA INTEGRITY FIRST</footer>
      </div>
    </main>
  </div>;
}

function sectionDescription(i,t){return [t.hello,t.predictionText,t.historyText,t.liveText,t.apiText,t.adminText][i];}
function Dashboard({t,nav,connectorData,health}) {
  const engines = sources.filter(s=>s.kind==='engine');
  const books = sources.filter(s=>s.kind==='bookmaker');
  const sourceStatus = (id) => connectorData.find(x=>x.id===id)?.status || 'pending';
  return <>
    <div className="heroPanel"><div className="heroOrb"><Plane size={34}/></div><div className="heroCopy"><div className="overline gold">AVIATOR DATA INTELLIGENCE</div><h2>{t.noData}</h2><p>{t.noDataText}</p><div className="heroTags"><span><i/> {health==='ready'?'BACKEND ONLINE':'BACKEND À VÉRIFIER'}</span><span><LockKeyhole size={12}/> SECURE CONNECTORS</span></div></div><div className="heroNumber">01<span>/05 SOURCES</span></div></div>
    <div className="metricGrid"><Metric icon={Activity} label={t.rounds} value="—" note={t.unavailable}/><Metric icon={BarChart3} label={t.accuracy} value="—" note={t.unavailable}/><Metric icon={TimerReset} label={t.last} value="—" note={t.unavailable}/></div>
    <div className="twoCols"><section className="panel"><PanelTitle title={t.games} action="2 MODULES"/>{engines.map(s=><SourceRow key={s.id} name={s.name} kind={t.engine} state={sourceStatus(s.id)} t={t}/>)}</section><section className="panel"><PanelTitle title={t.books} action="3 SOURCES"/>{books.map(s=><SourceRow key={s.id} name={s.name} kind={t.bookmaker} state={sourceStatus(s.id)} t={t}/>)}</section></div>
    <section className="panel quickPanel"><PanelTitle title={t.quick} action="NAVIGATION"/><div className="quickLinks"><Quick icon={Gauge} title={t.prediction} onClick={()=>nav(1)}/><Quick icon={TimerReset} title={t.history} onClick={()=>nav(2)}/><Quick icon={Radio} title={t.live} onClick={()=>nav(3)}/><Quick icon={Database} title={t.api} onClick={()=>nav(4)}/></div></section>
  </>;
}
function Metric({icon:Icon,label,value,note}){return <div className="metric"><div className="metricTop"><span>{label}</span><Icon size={17}/></div><strong>{value}</strong><small>{note}</small></div>}
function PanelTitle({title,action}){return <div className="panelTitle"><h3>{title}</h3><span>{action}</span></div>}
function SourceRow({name,kind,t,state}){return <div className="sourceRow"><div className="sourceLogo">{name.slice(0,2)}</div><div className="sourceName"><b>{name}</b><small>{kind}</small></div><Status>{state==='connected'?t.connected:t.pending}</Status></div>}
function Quick({icon:Icon,title,onClick}){return <button className="quickLink" onClick={onClick}><span><Icon size={18}/></span><b>{title}</b><ChevronRight size={15}/></button>}
function EmptyState({icon:Icon,title,text}){return <div className="emptyState"><div className="emptyIcon"><Icon size={25}/></div><h3>{title}</h3><p>{text}</p><span><i/> SOURCE API NON CONNECTÉE</span></div>}
function Predictions({t}){return <><div className="metricGrid"><Metric icon={Gauge} label="SPRIBE" value="—" note={t.pending}/><Metric icon={Plane} label="STUDIO" value="—" note={t.pending}/><Metric icon={Activity} label={t.state} value="WAIT" note={t.noData}/></div><section className="panel largePanel"><PanelTitle title={t.prediction} action="LIVE SIGNALS"/><EmptyState icon={Gauge} title={t.noSignals} text={t.noSignalsText}/></section></>}
function History({t}){return <section className="panel largePanel"><PanelTitle title={t.history} action="0 ROUNDS"/><div className="tableHead"><span>ROUND ID</span><span>ENGINE</span><span>MULTIPLIER</span><span>DATE / TIME</span><span>VALIDATION</span></div><EmptyState icon={TimerReset} title={t.empty} text={t.historyText}/></section>}
function Live({t}){return <section className="panel largePanel"><PanelTitle title={t.live} action="WEBSOCKET · PENDING"/><div className="liveStage"><div className="radar"><div/><div/><Plane size={28}/></div><h2>LIVE MONITOR</h2><p>{t.liveText}</p><Status>{t.notConnected}</Status></div></section>}
function ApiCenter({t,connectorData,health}){return <section className="panel largePanel"><PanelTitle title={t.apiTitle} action="5 CONNECTORS"/><div className="apiSummary"><div><span>BACKEND</span><b>{health==='ready'?'ONLINE':'À VÉRIFIER'}</b></div><div><span>CONNECTEURS ACTIFS</span><b>{connectorData.filter(x=>x.status==='connected').length} / 5</b></div><div><span>CLÉS API</span><b>NON CONFIGURÉES</b></div></div><div className="tableHead apiTable"><span>{t.source}</span><span>{t.type}</span><span>{t.state}</span><span>CONFIGURATION</span></div>{sources.map(s=><div className="apiRow" key={s.id}><b>{s.name}</b><span>{s.kind==='engine'?t.engine:t.bookmaker}</span><Status>{t.pending}</Status><span className="muted">{t.configure}</span></div>)}</section>}
function Admin({t}){return <section className="panel largePanel"><PanelTitle title={t.admin} action="ROLE PROTECTED"/><EmptyState icon={ShieldCheck} title={t.adminGate} text={t.adminGateText}/></section>}
