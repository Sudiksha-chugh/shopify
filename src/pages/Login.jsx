import { useFormReducer } from "../hooks/useFormReducer";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function Login(){
  const [form, onChange] = useFormReducer({ email:"", password:"" });
  const { login, status, error } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || "/";

  const submit = async (e) => {
    e.preventDefault();
    await login(form.email, form.password);
    nav(from, { replace:true });
  };

  return (
    <main className="page container" style={{padding:"1rem 0"}}>
      <div className="card" style={{maxWidth:480, margin:"0 auto"}}>
        <div className="content">
          <h2>Login</h2>
          <form className="form" onSubmit={submit}>
            <label>
              <div>Email</div>
              <input className="input" type="email" name="email" value={form.email} onChange={onChange} required />
            </label>
            <label>
              <div>Password</div>
              <input className="input" type="password" name="password" value={form.password} onChange={onChange} required />
            </label>
            <button className="btn">{status==="loading" ? "Logging in…" : "Login"}</button>
            {error ? <div style={{color:"var(--err)"}}>{String(error)}</div> : null}
          </form>
          <p style={{marginTop:".8rem", color:"var(--muted)"}}>
            No account? <Link to="/signup" className="btn text">Create one</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
