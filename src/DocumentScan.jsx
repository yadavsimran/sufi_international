import React, {useRef, useState, useEffect} from 'react';
import {createPortal} from 'react-dom';
import {X, Download} from 'lucide-react';
import './document-scan.css';

export default function DocumentScan({title, file, alt, width, height, showTitle = false, pages, downloadFile}){
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);
  const src = `/assets/${file}`;
  useEffect(() => {
    if (!opened) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {document.body.style.overflow = previous};
  }, [opened]);

  function open(event){
    event.preventDefault();
    const viewer = dialog.current;
    viewer.showModal();
    setOpened(true);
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
        onClose={()=>setOpened(false)}
        onClick={event=>{if(event.target===event.currentTarget) event.currentTarget.close()}}
      >
        <div className="document-scan-toolbar">
          <strong>{title}</strong>
          {downloadFile && <a className="document-scan-download" href={`/assets/${downloadFile}`} download>
            <Download size={18} aria-hidden="true"/><span>Download PDF</span>
          </a>}
          <button type="button" autoFocus aria-label="Close document" onClick={()=>dialog.current.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        {pages ? opened && <div className="document-scan-pages">
          {pages.map((page, index)=><figure key={page.file}>
            <figcaption>Page {index + 1} of {pages.length} · {page.label}</figcaption>
            <img src={`/assets/${page.file}`} alt={page.label} loading={index === 0 ? 'eager' : 'lazy'}/>
          </figure>)}
        </div> : <img src={src} alt={alt} width={width} height={height} loading="lazy" />}
      </dialog>,
      document.body
    )}
  </>;
}
