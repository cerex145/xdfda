const Footer = () => {
    return (
        <footer className="bg-light text-center py-4 mt-auto border-top">
            <div className="container">
                <p className="mb-0 text-muted">
                    © {new Date().getFullYear()} Examen SPA - React + Vite + Zustand
                </p>
            </div>
        </footer>
    );
};


export default Footer;
