import React, {useRef, useState, useEffect} from 'react';
import {createPortal} from 'react-dom';
import {X} from 'lucide-react';
import './document-scan.css';

export default function DocumentScan({title, file, alt, width, height, showTitle = false, pages, spreadPages}){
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
    <button type="button" className="document-scan-trigger" onClick={open} onContextMenu={event=>event.preventDefault()} onDragStart={event=>event.preventDefault()} aria-haspopup="dialog" aria-label={`View ${title}`}>
      {showTitle && <span>{title}</span>}
      {spreadPages ? <span className="credential-spread">{spreadPages.map(page => <img key={page.file} src={`/assets/${page.file}`} alt={page.label} loading="lazy"/>)}</span> : <img src={src} alt={alt} width={width} height={height} loading="lazy" />}
    </button>
    {createPortal(
      <dialog
        ref={dialog}
        className={`document-scan-dialog${spreadPages ? ' document-spread-dialog' : ''}`}
        aria-label={title}
        onContextMenu={event=>event.preventDefault()}
        onDragStart={event=>event.preventDefault()}
        onClose={()=>setOpened(false)}
        onClick={event=>{if(event.target===event.currentTarget) event.currentTarget.close()}}
      >
        <div className="document-scan-toolbar">
          <strong>{title}</strong>
          <button type="button" autoFocus aria-label="Close document" onClick={()=>dialog.current.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        {spreadPages ? opened && <div className="credential-spread document-spread-pages">{spreadPages.map(page => <img key={page.file} src={`/assets/${page.file}`} alt={page.label}/>)}</div> : pages ? opened && <div className="document-scan-pages">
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
