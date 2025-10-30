import { useState } from "react";

export default function ProductForm({ closeForm, editData, refresh }) {
  const token = localStorage.getItem('token');
  const [name, setName] = useState(editData?.name || '');
  const [stock, setStock] = useState(editData?.stock_quantity || 0);
  const [status, setStatus] = useState(editData?.status || 'active');
  const [variants, setVariants] = useState(editData?.variants?.map(v=>({ variant_name:v.variant_name, variant_price:v.variant_price })) || [{variant_name:'',variant_price:''}]);
  const [loading, setLoading] = useState(false);

  const addVariant = ()=> setVariants([...variants, {variant_name:'', variant_price:''}]);
  const updateVariant = (i, key, val) => { const copy=[...variants]; copy[i][key]=val; setVariants(copy); };
  const removeVariant = (i)=> setVariants(variants.filter((_,idx)=>idx!==i));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = { name, stock_quantity: parseInt(stock||0), status, variants };
    const url = editData ? `http://127.0.0.1:8000/api/products/${editData.id}` : `http://127.0.0.1:8000/api/products`;
    const method = editData ? 'PUT' : 'POST';
    try {
      await fetch(url, {
        method,
        headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      if(typeof refresh === 'function') refresh();
      closeForm();
    } catch(err){
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{editData ? 'Edit Product' : 'Add Product'}</h3>
        <form onSubmit={submit} className="form">
          <input className="input" placeholder="Product Name" value={name} onChange={e=>setName(e.target.value)} required />
          <input className="input" type="number" placeholder="Stock Quantity" value={stock} onChange={e=>setStock(e.target.value)} required />
          <div>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
              <strong>Variants</strong>
              <button type="button" className="btn btn-ghost btn-small" onClick={addVariant}>+ Add</button>
            </div>
            {variants.map((v,i)=>(
              <div key={i} className="variant-row">
                <input className="input" placeholder="Variant name" value={v.variant_name} onChange={e=>updateVariant(i,'variant_name',e.target.value)} required />
                <input className="input" placeholder="Variant price" value={v.variant_price} onChange={e=>updateVariant(i,'variant_price',e.target.value)} required />
                <button type="button" className="btn btn-ghost" onClick={()=>removeVariant(i)}>Remove</button>
              </div>
            ))}
          </div>
          <select className="select" value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <div style={{display:'flex', gap:10, marginTop:12}}>
            <button className="btn btn-primary" type="submit">{loading ? 'Saving...' : (editData ? 'Update' : 'Create')}</button>
            <button type="button" className="btn btn-ghost" onClick={closeForm}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
