"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
// import './Modal.css';


type processMOdal={
  isOpen:boolean;
  onClose:()=>void
}
export default function Modal({ isOpen, onClose }:processMOdal) {
  const [mounted, setMounted] = useState(false);

  // Wait until component mounts on the browser client
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!isOpen || !mounted) return null;

  // Now document.body safely exists on the client side!
  // return createPortal(
  //   <div className="modal-overlay" onClick={onClose}>
  //     <div className="modal-content" onClick={(e) => e.stopPropagation()}>
  //       <h2>⚡ Next.js Portal Magic!</h2>
  //       <p>
  //         Server-Side Rendering (SSR) safe! 
  //         I bypassed the server restrictions and teleported directly into the browser client's HTML body element.
  //       </p>
  //       <button className="close-btn" onClick={onClose}>
  //         Awesome!
  //       </button>
  //     </div>
  //   </div>,
  //   document.body
  // );


  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>⚡ Next.js Standard Render!</h2>
        <p>
          I am rendering inside my original parent container now.
        </p>
        <button className="close-btn" onClick={onClose}>
          Awesome!
        </button>
      </div>
    </div>,
    document.body
  );
}
