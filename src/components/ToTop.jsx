export function ToTop() {
  const handleClick = (event) => {
    event.preventDefault();
    const main = document.getElementById('main');
    if (main) {
      main.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <a className="to-top" href="#main" aria-label="Наверх" onClick={handleClick}>
      ↑
    </a>
  );
}
