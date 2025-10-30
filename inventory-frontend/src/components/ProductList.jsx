import React, {useEffect,useState} from 'react';
import api from '../api/api';
import ProductModal from './ProductModal';

export default function ProductList(){
  const [products,setProducts] = useState([]);
  const [meta,setMeta] = useState({});
  const [page,setPage] = useState(1);
  const [showModal,setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  async function fetchProducts(p=1){
    const res = await api.get(`/products?page=${p}&per_page=10`);
    setProducts(res.data.data);
    setMeta({ current_page: res.data.current_page, last_page: res.data.last_page });
    setPage(res.data.current_page);
  }

  useEffect(()=>{ fetchProducts(); },[]);

  const onDelete = async (id) => {
    if(!confirm('Delete?')) return;
    await api.delete(`/products/${id}`);
    fetchProducts(page);
  }

  console.log("Products state:", products);

  return (
    <div>
      <button onClick={()=>{ setEditing(null); setShowModal(true); }}>Create</button>
      <table border="1" cellPadding="8" style={{ marginTop: 20, width: "100%" }}>
  <thead>
    <tr>
      <th>Name</th>
      <th>Stock</th>
      <th>Variants</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {products.length === 0 ? (
      <tr><td colSpan="5">No products found</td></tr>
    ) : (
      products.map((p) => (
        <tr key={p.id}>
          <td>{p.name}</td>
          {console.log("Rendering Product:", p)}

          <td>{p.stock_quantity} — {p.stock_status}</td>
          <td>
            {p.variants?.map((v) => (
              <div key={v.id}>
                {v.variant_name} - ₹{v.variant_price}
              </div>
            ))}
          </td>
          <td>{p.status}</td>
          <td>
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </td>
        </tr>
      ))
    )}
  </tbody>
</table>

      <div>
        <button disabled={page<=1} onClick={()=>fetchProducts(page-1)}>Prev</button>
        <span>{page} / {meta.last_page}</span>
        <button disabled={page>=meta.last_page} onClick={()=>fetchProducts(page+1)}>Next</button>
      </div>

      {showModal && <ProductModal product={editing} onClose={()=>{ setShowModal(false); fetchProducts(page); }} />}
    </div>
  );
}
