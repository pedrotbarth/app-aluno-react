function Botao({ children, variante = 'primario', type = 'button', onClick, disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`botao botao--${variante}`}
    >
      {children}
    </button>
  );
}

export default Botao;
