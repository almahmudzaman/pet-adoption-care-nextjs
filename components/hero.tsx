import Link from "next/link";

export default function Hero() {
    return (
        <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
            <h1>Find Your Forever Friend</h1>
            <p>
                Register • Search Pets • Apply • Book Consultation — All in one platform
            </p>
            <div>
            <Link href="/register">Register as Adopter</Link>
            <Link href="/pets">Browse Pets</Link>
            </div>
        </div>
    );
}