import React, { useState } from 'react'
import emailjs from "@emailjs/browser"
import { Particles } from '../components/Particles';

const Contacts = () => {

  const [formdata, setFormdata] = useState({name:"", email:"", message:""})

  const [isLoading, setisLoading] = useState(false);

  const handleChange = (e) => {
    setFormdata({...formdata, [e.target.name] : e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setisLoading(true);
    
    try {
      await emailjs.send("service_wqhv6re", "template_3qdm0ne", {
        from_name: formdata.name,
        to_name: "nick",
        from_email: formdata.email,
        to_email: "nikunjraghav14@gmail.com",
        message: formdata.message,
    }, "TpNZXl_Jvs_csfSLw");
    setisLoading(false);
    alert("success");
    } catch (error) {
      setisLoading(false);
      console.log(error);
      alert("failed");
    }
    //service_wqhv6re
    //template_3qdm0ne
    //TpNZXl_Jvs_csfSLw
  }


  return (
    <section className='relative flex items-center c-space section-spacing'>
      <Particles className="absolute inset-0 z-50" quantity={100} ease={80} color={"#ffffff"} refresh/>
      <div className='flex flex-col items-center justify-center max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-primary'>
        <div className='flex flex-col items-start w-full gap-5 mg-10'>
          <h2 className='text-heading'>Let's Talk</h2>
          <p className='font-normal text-neutral-400 '>Whether you are looking to build a new website, improve your existing platform, or bring a unique project to life, I'm here to help</p>
        </div>
        <form className='w-full' onSubmit={handleSubmit}>
          <div className='mb-5'>
            <label htmlFor='name' className='field-label'>Full Name</label>
            <input id='name' name='name' type='text' className='field-input field-input-focus' required autoComplete='name' value={formdata.name} onChange={handleChange}></input>
          </div>

          <div className='mb-5'>
            <label htmlFor='email' className='field-label'>Email</label>
            <input id='email' name='email' type='text' className='field-input field-input-focus' required autoComplete='email' value={formdata.email} onChange={handleChange}></input>
          </div>

          <div className='mb-5'>
            <label htmlFor='message' className='field-label'>Message</label>
            <textarea id='message' name='message' type='text' className='field-input field-input-focus' required autoComplete='message' placeholder='Share your thoughts...' rows={4} value={formdata.message} onChange={handleChange}></textarea>
          </div>

          <button type='submit' className='w-full px-1 py-3 text-lg text-center rounded-md cursor-pointer bg-radial from-lavender to-royal hover-animation'>{!isLoading ? "send" : "sending..."}</button>
        </form>
      </div>
    </section>
  )
}

export default Contacts