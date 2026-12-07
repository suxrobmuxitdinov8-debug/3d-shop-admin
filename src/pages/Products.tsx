import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Products({ S }: any) {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ title: "", description: "", price: "", currency: "UZS", image_url: "", creality_url: "", is_active: true, stock: 0 });
  const load = () => adminApi.products().then(setList);
  useEffect(() => { load(); }, []);
  const create = async () => {
    await adminApi.createProduct({ ...form, price: Number(form.price), stock: Number(form.stock), image_url: form.image_url||null, creality_url: form.creality_url||null });
    setForm({ title: "", description: "", price: "", currency: "UZS", image_url: "", creality_url: "", is_active: true, stock: 0 });
    load();
  };
  const del = async (id: number) => { if(confirm("Удалить?")){ await adminApi.deleteProduct(id); load(); } };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Товары</h1>
      <div style={S.card}>
        <h3>Добавить товар</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <input placeholder="Название" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} style={S.input} />
          <input placeholder="Цена" type="number" value={form.price} onChange={e=>setForm({...form, price: e.target.value})} style={S.input} />
          <input placeholder="Кол-во (шт)" type="number" value={form.stock} onChange={e=>setForm({...form, stock: e.target.value})} style={S.input} />
          <input placeholder="URL картинки" value={form.image_url} onChange={e=>setForm({...form, image_url: e.target.value})} style={S.input} />
        </div>
        <textarea placeholder="Описание" value={form.description} onChange={e=>setForm({...form, description: e.target.value})} style={{...S.input, height: 60}} />
        <button onClick={create} style={S.btn}>Добавить</button>
      </div>
      <div style={S.card}>
        <table style={S.table}>
          <thead><tr><th style={S.th}>Фото</th><th style={S.th}>Название</th><th style={S.th}>Цена</th><th style={S.th}>Остаток</th><th style={S.th}></th></tr></thead>
          <tbody>
            {list.map(p => (
              <tr key={p.id}>
                <td style={S.td}><img src={p.image_url} style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 4 }} /></td>
                <td style={S.td}>{p.title}</td>
                <td style={S.td}>{p.price} {p.currency}</td>
                <td style={S.td}>{p.stock}</td>
                <td style={S.td}><button onClick={() => del(p.id)} style={S.btnDanger}>Удалить</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
