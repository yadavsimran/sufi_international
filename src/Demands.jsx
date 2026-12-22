import React,{useEffect,useState} from 'react';
import {HardHat,Settings,ConciergeBell,Sprout,Truck,Brush,UsersRound,Globe2,Fuel,Map} from 'lucide-react';
import './demands.css';
const categories=[['Construction',HardHat],['Manufacturing',Settings],['Hospitality',ConciergeBell],['Agriculture',Sprout],['Logistics',Truck],['Housekeeping',Brush],['Others',UsersRound]];
const regions=[
 {name:'Europe',Icon:Globe2,countries:[['Germany','de'],['Italy','it'],['Poland','pl'],['Romania','ro'],['Croatia','hr']]},
 {name:'Gulf Countries',Icon:Fuel,countries:[['UAE','ae'],['Saudi Arabia','sa'],['Qatar','qa'],['Kuwait','kw'],['Oman','om']]},
 {name:'Asia',Icon:Map,countries:[['Malaysia','my'],['Singapore','sg'],['Japan','jp'],['South Korea','kr'],['Taiwan','tw']]},
];
export function useDemandsPage(){const [active,setActive]=useState(location.hash==='#demands');useEffect(()=>{const update=()=>setActive(location.hash==='#demands');window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);useEffect(()=>{if(active){document.title='Manpower Demands | Sufi International Services';window.scrollTo(0,0)}},[active]);return active}
export default function Demands(){return <main className="demands-main"><section className="demands-banner"><img className="demands-banner-photo" src="/assets/demands-abu-dhabi.jpg" alt="Abu Dhabi skyline across the waterfront on a clear day" width="1500" height="1000"/><div className="demands-banner-copy"><h1>Manpower <em>Demands</em></h1><nav aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><strong>Demands</strong></nav></div></section><div className="wrap demands-content"><section><h2>Global Manpower Demand</h2><p className="demands-intro">Explore current demand for Nepali workforce across various regions and countries. We are recruiting for a wide range of skilled, semi-skilled and unskilled positions in collaboration with reputed international employers.</p></section><section className="demand-section"><h2>Types of Manpower</h2><ul className="manpower-grid">{categories.map(([name,Icon])=><li key={name}><span><Icon aria-hidden="true" size={32} strokeWidth={1.7}/></span><h3>{name}</h3></li>)}</ul></section><section className="demand-section"><h2>Demand by Region</h2><div className="region-list">{regions.map(({name,Icon,countries})=><article className="region-card" key={name}><div className="region-heading"><Icon aria-hidden="true" size={48} strokeWidth={1.5}/><h3>{name}</h3></div><ul className="country-list">{countries.map(([country,code])=><li key={code}><img src={`/assets/flags/${code}.png`} alt="" width="32" height="32" loading="lazy"/><span>{country}</span></li>)}</ul></article>)}</div></section>
  <section className="demand-section" aria-labelledby="past-projects-title">
    <h2 id="past-projects-title">Past Recruitment Projects</h2>
    <article className="past-demand">
      <div>
        <h3>Larsen &amp; Toubro, Qatar (2015)</h3>
        <p>This demand letter requested 430 workers across seven trades and labour roles, including carpenters, masons, electricians, and drivers.</p>
        <p>The accompanying guarantee letter states that workers recruited through Sufi would work only for Larsen &amp; Toubro in Doha during their contracts.</p>
        <p><strong>Historical recruitment request.</strong> These documents are provided for reference only.</p>
      </div>
      <div className="past-demand-documents">
        {[
          ['Demand Letter', 'larsen-toubro-demand-letter-2015.jpg', 2224, 2947],
          ['Guarantee Letter', 'larsen-toubro-guarantee-letter-2015.jpg', 2294, 2977],
          ['Power of Attorney (2015)', 'larsen-toubro-power-of-attorney-2015.jpg', 2550, 3508],
        ].map(([title, file, width, height]) => (
          <a key={file} href={`/assets/${file}`} target="_blank" rel="noopener noreferrer" aria-label={`Open the full-size ${title} in a new tab`}>
            <span>{title}</span>
            <img src={`/assets/${file}`} alt={`${title} from Larsen & Toubro Limited, dated 9 September 2015`} width={width} height={height} loading="lazy" />
          </a>
        ))}
      </div>
    </article>
  </section>
</div></main>}
