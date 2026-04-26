import Link from "next/link";

export default function Hero() {
    return (
         <section style={{
        backgroundColor: '#cbd6f3',
        color: 'black',
        textAlign: 'center',
        padding: '30px 20px'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '28px',fontWeight:'bold', marginBottom: '20px', lineHeight: '1.1' }}>
            Find Your Forever Friend
          </h1>
          <p style={{ fontSize: '20px', marginBottom: '35px', opacity: '0.95' }}>
            Register • Search Pets • Apply • Book Consultation — All in one platform
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link 
              href="/register"
              style={{
                backgroundColor: '#3b82f6',
                color: 'black',
                padding: '16px 36px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: 'bold'
              }}
            >
              Register as Adopter
            </Link>
            <Link 
              href="/pets"
              style={{
                backgroundColor: 'transparent',
                color: 'black',
                padding: '16px 36px',
                border: '2px solid black',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: 'bold'
              }}
            >
              Browse Pets
            </Link>
          </div>
        </div>
      </section>
    );
}