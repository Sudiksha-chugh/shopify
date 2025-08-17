import { useAuth } from "../context/AuthContext";

export default function Profile(){
  const { user } = useAuth();
  return (
    <main className="page container" style={{padding:"1rem 0"}}>
      <div className="card">
        <div className="content">
          <h2>Profile</h2>
          {user ? (
            <ul style={{marginTop:".8rem", color:"var(--muted)"}}>
              <li><b>ID:</b> {user.$id || "mock"}</li>
              <li><b>Name:</b> {user.name || "—"}</li>
              <li><b>Email:</b> {user.email || "—"}</li>
            </ul>
          ) : (
            <p>Not logged in</p>
          )}
        </div>
      </div>
    </main>
  );
}
