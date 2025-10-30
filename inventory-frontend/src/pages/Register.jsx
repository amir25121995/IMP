import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Registering...');
    try {
      const res = await fetch("http://127.0.0.1:8000/api/register", {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if(res.ok){
        setMessage('Registration successful! Redirecting to login...');
        setTimeout(()=> navigate('/login'), 1200);
      } else {
        // show Laravel validation error nicely
        const msg = data?.message || (data?.errors ? Object.values(data.errors).flat().join(', ') : 'Registration failed');
        setMessage(msg);
      }
    } catch(err){
      setMessage('Error: ' + err.message);
    }
  };

  return (
    <div className="app-wrap">
      <div className="card" style={{maxWidth:520}}>
        <h2 className="page-title">Register</h2>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" placeholder="Full Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
          <div style={{display:'flex', gap:10, marginTop:8}}>
            <button className="btn btn-primary" type="submit">Register</button>
            <button type="button" className="btn btn-ghost" onClick={()=>navigate('/login')}>Have an account?</button>
          </div>
          <p className="text-muted" style={{marginTop:8}}>{message}</p>
        </form>
      </div>
    </div>
  );
}
