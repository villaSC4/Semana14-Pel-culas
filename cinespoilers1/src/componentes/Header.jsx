const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <img src="https://www.cinecalidad.am/wp-content/themes/Cinecalidad/assets/img/logo.svg?v=1aaaaaa.0" alt="Cinecalidad" />
      </div>
      <div className="search-container">
        <input type="text" placeholder="Buscar Película..." disabled />
        <button type="button">Buscar</button>
      </div>
    </header>
  );
};

export default Header;