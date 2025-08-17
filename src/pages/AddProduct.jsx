import { useState } from "react";
import { useFormReducer } from "../hooks/useFormReducer";
import FileInput from "../components/FileInput";
import { appwrite } from "../services/appwrite";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { addOne } from "../state/store";

export default function AddProduct(){
  const qc = useQueryClient();
  const rdx = useDispatch();
  const [file, setFile] = useState(null);
  const [form, onChange, reset] = useFormReducer({ name:"", price:"", description:"" });

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      const doc = await appwrite.createProduct({
        name: form.name,
        price: form.price,
        imageFile: file,
        description: form.description
      });
      return doc;
    },
    onSuccess: (doc) => {
      // optimistic: push to Redux, then refetch query list
      rdx(addOne(doc));
      qc.invalidateQueries({ queryKey: ["products"] });
      reset();
      setFile(null);
      alert("Product added!");
    }
  });

  return (
    <main className="page container" style={{padding:"1rem 0"}}>
      <div className="card">
        <div className="content">
          <h2>Add Product</h2>
          <p style={{color:"var(--muted)"}}>{appwrite.configured ? "Uploads to Appwrite Storage" : "Mock add (local preview only)"}</p>
          <form className="form" onSubmit={(e)=>{e.preventDefault(); mutate();}}>
            <label>
              <div>Name</div>
              <input className="input" name="name" value={form.name} onChange={onChange} required />
            </label>
            <label>
              <div>Price (USD)</div>
              <input className="input" name="price" type="number" min="0" step="0.01" value={form.price} onChange={onChange} required />
            </label>
            <label>
              <div>Description</div>
              <textarea className="textarea" rows={4} name="description" value={form.description} onChange={onChange} />
            </label>
            <FileInput onFile={(f)=>setFile(f)} />
            <div className="stack" style={{justifyContent:"flex-end"}}>
              <button className="btn ghost" type="button" onClick={()=>{reset();setFile(null);}}>Reset</button>
              <button className="btn" disabled={isPending}>{isPending ? "Saving…" : "Save"}</button>
            </div>
            {error ? <div style={{color:"var(--err)"}}>{String(error.message || error)}</div> : null}
          </form>
        </div>
      </div>
    </main>
  );
}
