function AuthLayout({ children }) {
  return (
    <div className="auth-container">
      <div className="auth-hero">
        <p>
          "Educação não é o aprendizado de fatos, mas treinamento da mente
          para pensar."
          <span>Albert Einstein</span>
        </p>
      </div>

      <div className="auth-formulario">
        <div>{children}</div>
      </div>
    </div>
  );
}

export default AuthLayout;
