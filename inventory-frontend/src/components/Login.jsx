import React, {useState} from 'react';
import api from '../api/api';

export default function Login({onSuccess}) {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');

  const submit = async e => {
    e.preventDefault();
    const res = await api.post('/login',{ email, password });
    localStorage.setItem('token', res.data.token);
    onSuccess(res.data.user);
  };

  return (
    <form onSubmit={submit}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password"/>
      <button type="submit">Login</button>
    </form>
  );
}
