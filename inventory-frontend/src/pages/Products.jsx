import { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";

export default function Products(){
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const token = localStorage.getItem('token');

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/api/products', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setProducts(data.data || []);
    } catch(err) {
      console.error(err);
    }
  };

  useEffect(()=>{ if(token) fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if(!confirm('Delete product?')) return;
    await fetch(`http://127.0.0.1:8000/api/products/${id}`, {
      method:'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchProducts();
  };

  return (
    <div className="app-wrap">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h2 className="page-title">Product List</h2>
        <div>
          <button className="btn btn-primary btn-small" onClick={()=>{ setEditing(null); setShowForm(true); }}>+ Add Product</button>
        </div>
      </div>

      <div style={{overflowX:'auto'}}>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th style={{width:120}}>Stock</th>
              <th>Variants</th>
              <th style={{width:120}}>Status</th>
              <th style={{width:160}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr><td colSpan="5" style={{padding:20}}>No products found</td></tr>
            ) : products.map(p=>(
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>
                  <div style={{display:'flex', flexDirection:'column'}}>
                    <span style={{fontWeight:700}}>{p.stock_quantity}</span>
                    <span className={`badge ${p.stock_status === 'In Stock' ? 'in':'out'}`}>{p.stock_status}</span>
                  </div>
                </td>
                <td>
                  <div className="variants-list">
                    {p.variants?.map(v=>(
                      <div key={v.id}>{v.variant_name} - ₹{v.variant_price}</div>
                    ))}
                  </div>
                </td>
                <td>{p.status}</td>
                <td>
                  <button className="btn btn-ghost btn-small" onClick={()=>{ setEditing(p); setShowForm(true); }}>Edit</button>
                  <button className="btn btn-danger btn-small" onClick={()=>handleDelete(p.id)} style={{marginLeft:8}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <ProductForm
          editData={editing}
          closeForm={()=>{ setShowForm(false); setEditing(null); fetchProducts(); }}
        />
      )}
    </div>
  );
}
