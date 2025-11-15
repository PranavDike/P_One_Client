const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="text-center">
      <p>Copyright &copy; {year} Family Book</p>
    </footer>
  );
};

export default Footer;
