import React, { useState } from 'react'
import './Explorer.css'

export default function FileChild({ explorer ,addNode }) {

    const [open, setOpen] = useState(false)
    const [name, setName] = useState("")

    const [showInput, setShowInput] = useState({
        visible: false,
        isFolder: null,
    });

    const handelNode=()=>{
        addNode(explorer.id , name , showInput.isFolder);
        setShowInput({visible :false ,isFolder :null});
        setName("");
        setOpen(true);
    }

    return (
        <div key={explorer.id} className='file-container'>
            <h6 onClick={() => setOpen(!open)}
                style={{ cursor: explorer.isFolder ? 
                 "pointer" : "default" }}>
                {explorer.isFolder ? "📁" : "📄"}{explorer.name}
            </h6>
            
            {explorer.isFolder && (
                    <>
                        <button onClick={(e) => {
                            e.stopPropagation(); setShowInput({ visible: true, isFolder: true });
                        }}>
                            Folder
                        </button>
                        <button onClick={(e) => {
                            e.stopPropagation();
                            setShowInput({ visible: true, isFolder: false });
                        }}

                        >File</button>
                    </>
                )
            }

            {
                showInput.visible && (
                    <div>
                        <input type="text" autoFocus value={name} onChange={(e) => setName(e.target.value)}
                            placeholder={showInput.isFolder ? "Folder name" : "File Name"} />
                        <button onClick={handelNode} >Add</button>
                        <button onClick={() => setShowInput({ visible: false })}>Cancel</button>
                    </div>
                )
            }



            <div className='exp-children'>
                {
                    open &&
                    explorer.items.map((exp) => (
                        <File1 key={exp.id} explorer={exp} addNode={addNode} />
                    ))

                }
            </div>


        </div>
    )
}
