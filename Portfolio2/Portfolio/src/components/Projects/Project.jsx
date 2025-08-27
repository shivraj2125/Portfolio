import React from 'react'
import Card from '../Card/Card'
import "./Project.css"
import va from "../../assets/va.png"
import fw from "../../assets/fw.png"
import cb from "../../assets/cb.png"

function Project() {
  return (
    <div id='PROJECT'>
        <h1 id="para">1 YEARS EXPERINCED IN PROJECTS</h1>
        <div className="slider">
            <Card title="VIRTUAL ASSISTANT" image={va}/>
            <Card title="AI POWERED FITNESS WEBSITE" image={fw}/>
            <Card title="AI CHATBOT" image={cb}/>
            <Card title="AI POWERED FITNESS WEBSITE" image={fw}/>
            <Card title="AI POWERED FITNESS WEBSITE" image={fw}/>
        </div>



       </div>
  )
}

export default Project