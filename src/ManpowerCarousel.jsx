import React,{useState} from 'react';
import {Pause,Play} from 'lucide-react';
import './manpower-carousel.css';
export default function ManpowerCarousel({categories}){
 const [paused,setPaused]=useState(false);
 return <div className={`manpower-carousel${paused?' is-paused':''}`}><div className="manpower-controls"><button type="button" onClick={()=>setPaused(!paused)} aria-label={paused?'Resume category movement':'Pause category movement'}>{paused?<Play size={16}/>:<Pause size={16}/>} {paused?'Resume':'Pause'}</button></div><div className="manpower-window" tabIndex={0} aria-label="Manpower categories. Movement pauses while focused."><div className="manpower-track">{[0,1].map(copy=><ul className="manpower-grid" key={copy} aria-hidden={copy===1?true:undefined}>{categories.map(([name,Icon])=><li key={name}><span><Icon aria-hidden="true" size={32} strokeWidth={1.7}/></span><h3>{name}</h3></li>)}</ul>)}</div></div></div>;
}
