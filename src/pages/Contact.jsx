export default function Contact(){
  return (
    <div style={{maxWidth:600, margin:'40px auto', padding:'0 20px'}}>
      <div style={{background:'white', padding:30, borderRadius:16}}>
        <h1>Contact Us 📞</h1>
        <input placeholder="Your Name" style={{width:'100%', padding:12, margin:'10px 0', borderRadius:8, border:'1px solid #ddd'}}/>
        <input placeholder="Your Email" style={{width:'100%', padding:12, margin:'10px 0', borderRadius:8, border:'1px solid #ddd'}}/>
        <textarea placeholder="Message" rows="4" style={{width:'100%', padding:12, margin:'10px 0', borderRadius:8, border:'1px solid #ddd'}}></textarea>
        <button onClick={()=>alert('Message Sent!')} style={{background:'#2563eb', color:'white', border:'none', padding:'12px 20px', borderRadius:8, width:'100%', fontWeight:700}}>Send Message</button>
      </div>
    </div>
  )
}