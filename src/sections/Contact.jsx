import React,{useRef,useState} from 'react'
import {profile as p} from '../data/profile'

const {VITE_EMAILJS_SERVICE_ID:service_id, VITE_EMAILJS_TEMPLATE_ID:template_id, VITE_EMAILJS_PUBLIC_KEY:user_id} = import.meta.env

export function Contact() {
  const lock = useRef(false)
  const [state,setState] = useState('idle')
  async function submit(event) {
    event.preventDefault()
    if(lock.current) return
    const form = event.currentTarget
    for(const field of form.querySelectorAll('input,textarea')) {
      field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.')
    }
    if(!form.reportValidity()) return
    if(![service_id, template_id, user_id].every(value => value?.trim())) { setState('unconfigured'); return }
    lock.current = true
    setState('sending')
    try {
      const fields = Object.fromEntries(new FormData(form))
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send',{
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({service_id,template_id,user_id,template_params:{
          from_name:fields.name.trim(),from_email:fields.email.trim(),message:fields.message.trim(),
        }})
      })
      if(!response.ok) throw new Error('Delivery failed')
      form.reset()
      setState('sent')
    } catch { setState('error') }
    finally { lock.current = false }
  }
  return <section id="contact" className="section contact-grid"><div><h2>Get in touch</h2>
    <p><a href={'mailto:'+p.email}>{p.email}</a><br/><a href={'tel:'+p.phone}>{p.phone}</a></p>
    {p.location&&<p>{p.location}</p>}
    <div className="contacts">{[['LinkedIn',p.linkedin],['GitHub',p.github],['Résumé',p.resume]].map(([name,url])=>
      <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}</div></div>
    <form onSubmit={submit} onInput={e=>{e.target.setCustomValidity('');if(state!=='sending')setState('idle')}}>
      <fieldset disabled={state==='sending'}><label>Name<input autoComplete="name" name="name" required/></label>
      <label>Email<input type="email" autoComplete="email" name="email" required/></label>
      <label>Message<textarea rows="5" name="message" required/></label>
      <button className="button" type="submit">{state==='sending'?'Sending…':'Send Message'}</button></fieldset>
      <div role="status">{state==='sent'?'Message sent. Thank you for getting in touch.':state==='error'?'Your message could not be sent. Try again or use the email link.':state==='unconfigured'?'Form delivery is awaiting setup. Please use the email link to get in touch.':''}</div>
    </form></section>
}
