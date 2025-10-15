import "./menu.scss";

interface Props {
  onClose: (page: number) => void;
}

export function MenuPage({ onClose }: Props) {
  return (
    <section className="menu">
      <div className="menu__container">
        <button className="menu__button btn" onClick={() => onClose(1)}>
          Conversor de texto
        </button>
        <button className="menu__button btn" onClick={() => onClose(2)}>
          Envio de item
        </button>
        {/* <button className="menu__button btn" onClick={() => onClose(3)}>
          teste 3
        </button>
        <button className="menu__button btn" onClick={() => onClose(4)}>
          teste 4
        </button> */}
      </div>
    </section>
  );
}
