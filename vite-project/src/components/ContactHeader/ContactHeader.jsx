import React from 'react'
import style from "./ContactHeader.module.css"
const ContactHeader = () => {
  return (
    <div
     className={`${style.contact_section}
    `}
    >
      <h1>CONTACT US</h1>
      <p>LET'S CONNECT: WE'ER HERE TO HELP,AND 
        WE'D LOVE TO HEAR FROM YOU!
        WHENEVER YOU HAVE A QUESTION, COMMENT, OR 
        JUST WANT TO CHAT, YOU CAN 
        REACH OUT TO US THROGH THE CONTACT FORM 
        OF THIS PAGE, OR BY PHONE,
        EMAIL, OR SOCIAL MEDIA.{ " "}
      </p>
    </div>
  )
}

export default ContactHeader
