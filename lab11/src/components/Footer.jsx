const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer
      style={{
        textAlign: 'center',
        padding: '1.5rem',
        color: '#64748b',
        fontSize: '0.9rem',
        borderTop: '1px solid #e2e8f0',
        marginTop: '1rem',
      }}
    >
      &copy; {currentYear} CS-301L Developer Profiles. All rights reserved.
    </footer>
  );
}

export default Footer;