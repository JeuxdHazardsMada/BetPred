import { useState } from 'react';
import { Plane, Activity, ShieldCheck, Database, Languages, Radio, ChartNoAxesCombined } from 'lucide-react';

const copy = {
  fr: {
    eyebrow: 'ANALYSE • DONNÉES • TRANSPARENCE',
    title: 'Aviator Predictor Pro',
    subtitle: 'Votre centre d’analyse Aviator, prêt pour les sources de données autorisées.',
    status: 'API en attente',
    statusText: 'Les connecteurs sont préparés. Aucun résultat de jeu n’est simulé ou présenté comme réel.',
    providers: 'Plateformes',
    engines: 'Moteurs de jeu',
    analytics: 'Analyse & statistiques',
    analyticsText: 'Historique, fréquences et distributions seront disponibles après connexion de données authentiques.',
    api: 'Centre API',
    apiText: 'Connecteurs indépendants, clés conservées côté serveur et validation du format des données.',
    admin: 'Espace administrateur',
    adminText: 'Gestion des comptes, des rôles et de la configuration — activation après mise en place de l’authentification.',
    next: 'Étape 1 : architecture initiale',
    footer: 'Les analyses statistiques ne prédisent pas avec certitude le prochain crash.'
  },
  mg: {
    eyebrow: 'FANDINIHANA • DONNÉES • FAHITANA',
    title: 'Aviator Predictor Pro',
    subtitle: 'Foibe fandinihana Aviator, vonona handray loharanom-baovao nahazoana alalana.',
    status: 'Miandry API',
    statusText: 'Efa voaomana ny connecteurs. Tsy misy résultat foronina aseho ho tena izy.',
    providers: 'Plateformes',
    engines: 'Moteurs de jeu',
    analytics: 'Analyse sy statistiques',
    analyticsText: 'Ho hita ny historique, fréquence ary distribution rehefa mifandray ny données tena izy.',
    api: 'Foibe API',
    apiText: 'Connecteurs misaraka, tehirizina ao amin’ny serveur ny clés ary hamarinina ny format des données.',
    admin: 'Espace administrateur',
    adminText: 'Fitantanana kaonty, rôles ary configuration — aorian’ny fametrahana authentification.',
    next: 'Dingana 1 : architecture fototra',
    footer: 'Tsy afaka miantoka mialoha ny crash manaraka ny analyse statistique.'
  }
};

const sources = ['BET261', '1XBET', 'FLASHBET'];
const engines = ['SPRIBE AVIATOR', 'STUDIO AVIATOR'];

export default function App() {
  const [lang, setLang] = useState('fr');
  const t = copy[lang];
  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brandIcon"><Plane size={21}/></span><span>AVIATOR <b>PRO</b></span></a>
      <button className="lang" onClick={() => setLang(lang === 'fr' ? 'mg' : 'fr')}><Languages size={16}/>{lang === 'fr' ? 'FR' : 'MG'}</button>
    </header>
    <section className="hero">
      <div className="eyebrow"><span className="pulse"/> {t.eyebrow}</div>
      <h1>{t.title}</h1>
      <p>{t.subtitle}</p>
      <div className="status"><span className="statusDot"/><b>{t.status}</b><span>•</span><span>v0.1.0</span></div>
      <div className="notice"><Radio size={18}/><span>{t.statusText}</span></div>
    </section>
    <section className="section">
      <div className="sectionTitle"><span>{t.providers}</span><small>BOOKMAKERS</small></div>
      <div className="chips">{sources.map(x => <div className="chip" key={x}><span className="chipMark"/>{x}<small>À connecter</small></div>)}</div>
    </section>
    <section className="section">
      <div className="sectionTitle"><span>{t.engines}</span><small>GAME DATA</small></div>
      <div className="engineGrid">{engines.map((x,i) => <article className="engine" key={x}><div className="engineIcon"><Plane size={20}/></div><div><b>{x}</b><small>{i===0?'SPRIBE':'STUDIO'} · API en attente</small></div><span className="lock">LOCKED</span></article>)}</div>
    </section>
    <section className="cards">
      <article><div className="cardIcon"><ChartNoAxesCombined/></div><h3>{t.analytics}</h3><p>{t.analyticsText}</p></article>
      <article><div className="cardIcon"><Database/></div><h3>{t.api}</h3><p>{t.apiText}</p></article>
      <article><div className="cardIcon"><ShieldCheck/></div><h3>{t.admin}</h3><p>{t.adminText}</p></article>
    </section>
    <div className="next"><Activity size={18}/><span>{t.next}</span><b>01 / 09</b></div>
    <footer>{t.footer}<br/><span>AVIATOR PREDICTOR PRO © 2026</span></footer>
  </main>;
}