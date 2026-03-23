import React, { useState } from 'react'
import explorerData from './Exp_data'
import FileChild from './FileChild'
import './Explorer.css'

export default function FileMain() {

  const [explorer , setExplorer] = useState(explorerData)

  const newNode = (name,isFolder) => {
        return {
            id: new Date().getTime(),
            name: name,                           // we can also writ name only instead of writing it two times
            isFolder,                             // just like this
            items: [],
        }};
  
  const addNode =(parentId , name ,  isFolder)=>{
    const updateTree =(tree)=>{
      return tree.map((node)=>{
        if(node.id === parentId && node.isFolder){
           return {
              ...node ,
              items:[newNode(name,isFolder) , ...node.items],
           };
        }
        return {
              ...node,
              items: updateTree(node.items),
        }
      })
    }
    setExplorer(updateTree(explorer))
  }


  return (
    <div className='ml-10'>
      <h1>File Explorer System</h1>
      <div className='exp-parent'>
        {
          explorer.map((exp)=>(
            <FileChild key={exp.id} explorer={exp}  addNode={addNode}/>
          ))
        }
      </div>

    </div>
  )
}
