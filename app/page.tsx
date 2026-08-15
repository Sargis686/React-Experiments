"use client";


// import { ParentCompnent } from "@/components/experimants/first/passFromCHild";
import { CHildComponent } from "@/components/experimants/firstReverse/passFromParents";
import Modal from "@/components/experimants/second/second";
import { useState } from "react";

export default function Home() {
    const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
       <main style={{ padding: '40px', fontFamily: 'system-ui, sans-serif' }}>
      <h1>My Next.js Application</h1>
      <button 
        onClick={() => setModalOpen(true)}
        style={{ padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', background: '#000', color: '#fff', border: 'none' }}
      >
        Open Next.js Portal
      </button>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>


    <h1>Hi there</h1>
    {/* <ParentCompnent/> */}
    <CHildComponent/>
    </div>
  );
}
