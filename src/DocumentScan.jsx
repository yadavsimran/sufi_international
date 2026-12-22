import React, {useRef} from 'react';
import {createPortal} from 'react-dom';
import {X} from 'lucide-react';
import './document-scan.css';

export default function DocumentScan({title, file, alt, width, height, showTitle = false}){
  const dialog = useRef(null);
  const src = `/assets/${file}`;

  function open(event){
    event.preventDefault();
    const viewer = dialog.current;
    viewer.showModal();
    viewer.scrollTop = 0;
  }

  return <>
    <a href={src} onClick={open} aria-haspopup="dialog" aria-label={`View ${title}`}>
      {showTitle && <span>{title}</span>}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
    </a>
    {createPortal(
      <dialog
        ref={dialog}
        className="document-scan-dialog"
        aria-label={title}
        onClick={event=>{if(event.target===event.currentTarget) event.currentTarget.close()}}
      >
        <div className="document-scan-toolbar">
          <strong>{title}</strong>
          <button type="button" autoFocus aria-label="Close document" onClick={()=>dialog.current.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </dialog>,
      document.body
    )}
  </>;
}
