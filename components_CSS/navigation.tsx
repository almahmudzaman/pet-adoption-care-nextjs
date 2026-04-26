import Link from "next/link";

export default function Navigation() {
  return (
    <nav style={{ backgroundColor: "#f1f5f9", padding: "10px 20px" , display: "flex", justifyContent: "center" ,fontSize: "18px", fontWeight: "bold"}}>
      <ul style={{ listStyle: "none", display: "flex", gap: "20px", margin: 0, padding: 0 }}>
        <li><Link href="/" style={{ textDecoration: "none", color: "#1e40af" }}>Home</Link></li>
        <li><Link href="/pets" style={{ textDecoration: "none", color: "#1e40af" }}>Find Pets</Link></li>
        <li><Link href="/applications" style={{ textDecoration: "none", color: "#1e40af" }}>Applications</Link></li>
        <li><Link href="/favorites" style={{ textDecoration: "none", color: "#1e40af" }}>Favorites</Link></li>
        <li><Link href="/register" style={{ textDecoration: "none", color: "#1e40af" }}>Register</Link></li>
        <li><Link href="/login" style={{ textDecoration: "none", color: "#1e40af" }}>Login</Link></li>
      </ul>
    </nav>
  );
}
