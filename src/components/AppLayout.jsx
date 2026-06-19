import Sidebar from './Sidebar';

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-conteudo">{children}</main>
    </div>
  );
}

export default AppLayout;
