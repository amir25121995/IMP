import React, {useState, useEffect} from 'react';
import api from '../api/api';

export default function ProductModal({product, onClose}){
  const [name,setName] = useState(product?.name || '');
  const [stock,setStock] = useState(product?.stock_quantity || 0);
  const [status,setStatus] = useState(product?.status || 'active');
  const [variants,setVariants] = useState(product?.variants || [{variant_name:'',variant_price:''}]);

  useEffect(()=> {
    if(product){
      setName(product.name);
      setStock(product.stock_quantity);
      setStatus(product.status);
      setVariants(product.variants.length ? product.variants : [{variant_name:'',variant_price:''}]);
    }
  }, [product]);

  const addVariant = ()=> setVariants([...variants, {variant_name:'', variant_price:''}]);
  const removeVariant = i => setVariants(variants.filter((_,idx)=>idx!==i));
  const updateVariant = (i, field, val) => {
    const copy = [...variants]; copy[i][field] = val; setVariants(copy);
  }

  const submit = async e=>{
    e.preventDefault();
    const payload = { name, stock_quantity: parseInt(stock), status, variants };
    if(product && product.id) await api.put(`/products/${product.id}`, payload);
    else await api.post('/products', payload);
    onClose();
  }

  return (
    <div className="modal">
      <form onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Product name"/>
        <input type="number" value={stock} onChange={e=>setStock(e.target.value)} placeholder="Stock quantity"/>
        {variants.map((v,i)=>(
          <div key={i}>
            <input value={v.variant_name} onChange={e=>updateVariant(i,'variant_name',e.target.value)} placeholder="Variant name"/>
            <input value={v.variant_price} onChange={e=>updateVariant(i,'variant_price',e.target.value)} placeholder="Variant price"/>
            <button type="button" onClick={()=>removeVariant(i)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={addVariant}>Add Variant</button>
        <select value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button type="submit">Save</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
}
