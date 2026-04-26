import Link from "next/link";

export default function Navigation() {
  return (
    <nav style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/pets">Find Pets</Link></li>
        <li><Link href="/applications">My Applications</Link></li>
        <li><Link href="/favorites">Favorites</Link></li>
        <li><Link href="/register">Register</Link></li>
        <li><Link href="/login">Login</Link></li>
      </ul>
    </nav>
  );
}
