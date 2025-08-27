import React from 'react'
import "./Home.css"
import man from "../../assets/man.png"
import TypingEffect from "react-typing-effect"
 import {useGSAP}from"@gsap/react"
 import gsap from 'gsap'
function Home() {

  useGSAP(()=>{
  let tl = gsap.timeline()
tl.from(".line1",{
  y:80,
  duration:1,
  opacity:0,
})
tl.from(".line2",{
    y:80,
  duration:0.5,
  opacity:0,
  stagger:1
})
tl.from(".line3",{
    y:80,
  duration:0.5,
  opacity:0,
  stagger:1
})
tl.from(".righthome img",{
    x:200,
  duration:0.5,
  opacity:0,
  stagger:1
})
})
  return (
    <div id="HOME">
      <div className="lefthome">
      <div className="homedetails">
        <div className="line1">I'M</div>
         <div className="line2">LUCKY SHEKHAWAT</div>
          <div className="line3">
            <TypingEffect text={["WEB DEVELOPER","SOFTWARE DEVELOPER","EDITOR"]}
            speed={500}
            eraseSpeed={50}
            eraseDelay={500}
            cursor='|'/>
          </div>
          <button> HIRE me</button>
      </div>

      </div>

      <div className="righthome">
        <img src={man} alt="" />

      </div>

    </div>
  )
}

export default Home