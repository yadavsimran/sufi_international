import {useEffect, useState} from 'react';
export default function useContactRoute(){
 const [contact,setContact]=useState(window.location.hash==='#contact');
 useEffect(()=>{const update=()=>{setContact(window.location.hash==='#contact');if(['#contact','#home'].includes(window.location.hash))window.scrollTo(0,0)};window.addEventListener('hashchange',update);return ()=>window.removeEventListener('hashchange',update)},[]);
 useEffect(()=>{document.title=contact?'Get in Touch | Sufi International Services':'Sufi International Services | Empowering Quality Workforce'},[contact]);
 return contact;
}
