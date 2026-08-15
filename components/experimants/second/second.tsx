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




  // return createPortal(
  //   <div className="modal-overlay" onClick={onClose}>
  //     <div className="modal-content" onClick={(e) => e.stopPropagation()}>
  //       <h2>⚡ Next.js Standard Render!</h2>
  //       <p>
  //         I am rendering inside my original parent container now.
  //       </p>
  //       <button className="close-btn" onClick={onClose}>
  //         Awesome!
  //       </button>
  //     </div>
  //   </div>,
  //   document.body
  // );





return createPortal(
    <div 
      className="modal-overlay" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>⚡ Consistency {'>'} Perfection 🚀</h2>
        <p>
          Whether you are building your first website or learning React/Next.js, 
          the secret isn't genius—it's showing up every single day at your desk. 
          What are you building this week? Drop it in the comments! 👇
        </p>
        <button className="close-btn" onClick={onClose}>
          Awesome!
        </button>
      </div>
    </div>,
    document.body
  );
  
}
