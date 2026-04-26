export default function Footer() {  
  return (  
<footer style={{
        backgroundColor: '#1e2937',
        color: '#cbd5e1',
        padding: '60px 20px 40px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '26px', 
                        fontWeight: 'bold', 
                        color: 'white', 
                        marginBottom: '15px' 
                    }}>
            Pet Adoption Care
          </div>
          <p style={{ maxWidth: '600px', margin: '0 auto 30px' }}>
            A complete pet adoption platform with registration, pet search, applications, consultations, and favorites.
          </p>
          <div style={{ fontSize: '14px', opacity: '0.8' }}>
            © {new Date().getFullYear()} Pet Adoption Care — Group Project for Advance Programming in Web Technology
          </div>
        </div>
      </footer>
    );
}

