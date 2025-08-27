import React from 'react'
import contact from "../../assets/contact.png"
import "./Context.css"

function Context() {
  return (
    <div id='CONTEXT'>
    <div className="leftcontext">
        <img src={contact} alt="" />

    </div>

    <div className="rightcontext">
      <form action="#">
<input name='Username'type='text'placeholder='Name'/>
<input name='Email' type='email'placeholder='email' />
<textarea name='message' id='textarea' placeholder='message me'rows='10'></textarea>
<input type='submit' id='btn' value="submit"/>

      </form>

    </div>


    </div>
  )
}

export default Context