import React, { useState } from 'react'
import Button from "../Button/Button";
import { MdChat } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import style from './Contact.module.css'
const ContactForm = () => {

  const [name, setName] = useState("Saksham");


  let email = "saksham.sharma9672@gmail.com";
  let text = "subscrbe to the chanel";

  const onSubmit = (event) => {
    //  

    name = event.target[0].value;
    email = event.target[1].value;
    text = event.target[2].value;


    console.log({
      name,
      email,
      text,
    })
  }

  return (
    <section className={style.container}>
        <div className={style.contact_form}>
          <div className={style.top_btn}>
            <Button  text="VIA SUPPORT CHAT" icon = {<MdChat fontSize="24px"/> }/>
           
            <Button 
            text="VIA CALL" icon = {<FaPhone  fontSize="24px"/> }/>
          </div>
            <Button isOutline={true} text="VIA EMAIL FORM" icon = {<IoMdMail  fontSize="24px"/> }/>

            <form
            onSubmit={onSubmit}
            >
              <div className={style.form_control}>
                <label htmlFor="name">Name</label>
              <input type="text" name="name"  />
              </div>
              <div className={style.form_control}>
                <label htmlFor="email">Email</label>
              <input type="email" name="email" />
              </div>
              <div className={style.form_control}>
                <label htmlFor="text">Text</label>
              <textarea name="text" rows={10} />
              </div>
             <div style={{
              display : "flex",
              justifyContent : "end",
             }}>
              <Button text="SUBMIT BUTTON" 
             />
             </div>
            <div>
              {name + "" + email + "" + text}
            </div>
            </form>
        </div>
        <div className={style.Contact_image} >
          <img src="/images/Service.png" alt="service img " />
        </div>
    </section>
  )
}

export default ContactForm; 
