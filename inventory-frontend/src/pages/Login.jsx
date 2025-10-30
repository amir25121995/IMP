import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', password:'' });
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('Logging in...');
    try {
      const res = await fetch('http://127.0.0.1:8000/api/login', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if(res.ok && data.token){
        localStorage.setItem('token', data.token);

        window.dispatchEvent(new Event('authChanged'));
        
        setMessage('Login successful. Redirecting...');
        setTimeout(()=> navigate('/products'), 800);
      } else {
        setMessage(data.message || 'Invalid credentials');
      }
    } catch(err){
      setMessage('Error: ' + err.message);
    }
  };

  return (
    <div className="app-wrap">
      <div className="card" style={{maxWidth:420}}>
        <h2 className="page-title">Login</h2>
        <form className="form" onSubmit={handleLogin}>
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
          <div style={{display:'flex', gap:10}}>
            <button className="btn btn-primary" type="submit">Login</button>
            <button type="button" className="btn btn-ghost" onClick={()=>navigate('/register')}>Register</button>
          </div>
          <p className="text-muted" style={{marginTop:8}}>{message}</p>
        </form>
      </div>
    </div>
  );
}
