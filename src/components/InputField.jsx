function InputField({ label, id, name, type = 'text', placeholder, value, onChange, erro, children }) {
  return (
    <div className="input-field">
      <label htmlFor={id}>
        {label}
        {children}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={erro ? 'input-com-erro' : ''}
      />
      {erro && <span className="input-erro-msg">{erro}</span>}
    </div>
  );
}

export default InputField;
