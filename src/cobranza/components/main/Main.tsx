import "./Main.css";

export const Main = () => {
  return (
    <>
      <main className="bg-white w-[95%] m-auto rounded-t-[20px] mt-5">
        <div className="grid grid-flow-col grid-rows-8 gap-y-4 pt-8 pb-8">
          <button className="menu-option ">Ruta Cobro</button>
          <button className="menu-option">Administrar Cliente</button>
          <button className="menu-option">Gastos dia</button>
          <button className="menu-option">Resumen dia</button>
          <button className="menu-option">Re Enrutar Clientes</button>
          <button className="menu-option">Unificar Creditos</button>
          <button className="menu-option">Modificar Credito</button>
          <button className="menu-option ">Cierres Rutas</button>
        </div>
      </main>
    </>
  );
};
// xl:grid-cols-4 xl:grid-rows-2 md:grid-cols-4 md:grid-rows-2
