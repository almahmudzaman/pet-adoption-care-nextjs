export default function Footer() {  
  return (  
        <footer>
            <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
                <h2> Pet Adoption Care</h2>
                <p>
                    A complete pet adoption platform with registration, pet search, applications, consultations, and favorites.
                </p>
                <p>
                    © {new Date().getFullYear()} Pet Adoption Care — Group Project for Advance Programming in Web Technology
                </p>
            </div>
        </footer>
    );
}
