export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <img src="/logo2.jpg" alt="Símbolo Public" className="footer-logo" />
          <div>
            <strong>Public Assessoria em Gestão</strong>
            <span>Consultoria e assessoria para gestão pública</span>
          </div>
        </div>

        <div className="footer-info">
          <span>CNPJ 40.364.161/0001-89</span>
          <span>gerencia@publicgestao.com.br</span>
          <span>(31) 3669-3248 | (31) 9.9125-0268</span>
        </div>
      </div>
    </footer>
  );
}