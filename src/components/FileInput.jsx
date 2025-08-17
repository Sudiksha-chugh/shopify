import { useRef, useState, useEffect } from "react";

export default function FileInput({ onFile, label="Upload Image" }){
  const ref = useRef(null);
  const [preview, setPreview] = useState("");

  useEffect(()=>()=>{ if(preview) URL.revokeObjectURL(preview); }, [preview]);

  const handle = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setPreview(url);
    onFile?.(f, url);
  };

  return (
    <div>
      <button type="button" className="btn ghost" onClick={()=>ref.current?.click()}>{label}</button>
      <input ref={ref} type="file" accept="image/*" onChange={handle} style={{display:"none"}} />
      {preview ? <img src={preview} alt="preview" style={{marginTop:".7rem", borderRadius:"12px"}}/> : null}
    </div>
  );
}
