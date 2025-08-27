import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from "../../assets/mern.png"
import react from "../../assets/react.png"
import java from "../../assets/java.png"

function About() {
  return (
    <div id="ABOUT">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>

        <div className="aboutdeatils">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li>
                <span>Name</span> : Lucky Shekhawat
              </li>
               <li>
                <span>Age</span> : 19 YEARS
              </li>
               <li>
                <span>Gender</span> : MALE
              </li>
    
            </ul>
          </div>
           <div className="education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>DEGREE</span> : BCA
              </li>
               <li>
                <span>CGPA</span> : 7
                </li>
       
    
            </ul>
          </div>
          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>
                MERN STACK WEB DEVELOPER
              </li>
               <li>
                JAVA
                </li>
                <li>
                  REACT
                </li>
       
    
            </ul>
          </div>

        </div>

      </div>


      <div className="rightabout">
        <Card  title= "MERN STACK WEB DEVELOPER" image={mern} />
          <Card  title="REACT"  image={react} />
            <Card  title="JAVA"  image={java}/>

      </div>

    </div>
  )
}

export default About