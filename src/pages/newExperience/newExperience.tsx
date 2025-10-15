import { useState } from "react";
import "./newExperience.scss";
import Select from "react-dropdown-select";
import { copyToClipboard } from "../utils/copyToClipboard";

interface Selected {
  mod: number;
  type: number;
  hub: number;
  address: number;
}

interface OutputType {
  whats: string;
  note: string;
  address: string;
  lala: string;
}

interface State {
  selected: Selected;
  pedido: string;
  output: OutputType;
  customerName: string;
}

const optionsMod = [
  {
    value: 1,
    label: "Complemento ifood",
  },
  {
    value: 2,
    label: "Envio Lalamove",
  },
];

const optionsType = [
  { value: 1, label: "SOS" },
  { value: 2, label: "Nova Experiência" },
  { value: 3, label: "Brinde" },
];

const optionsHub = [
  { value: 1, label: "Patties" },
  { value: 2, label: "Sushi Garden" },
  { value: 3, label: "Poke Garden" },
];

const optionAddress = [
  { value: 1, label: "Rebouças", address: "Av. Rebouças, 2807 - Pinheiros" },
  {
    value: 2,
    label: "Brooklin",
    address: "Av. Nova Independência, 935 - Brooklin",
  },
  {
    value: 3,
    label: "Bandeirantes",
    address: "Av. Bandeirantes, 781 - Vila Olímpia",
  },
  { value: 4, label: "Melo Alves", address: "Avenida rebouças 339" },
  {
    value: 5,
    label: "Tatuapé",
    address: "R. Itapura, 1546 - Vila Gomes Cardim",
  },
  {
    value: 6,
    label: "Vila mariana",
    address: "Rua Paulo Figueiredo, 111 - Chácara Klabin",
  },
  {
    value: 7,
    label: "Tamboré",
    address: "Av. Piracema, 669 - Tamboré, Barueri - SP, 06460-030",
  },
  {
    value: 8,
    label: "Santana",
    address: "R. Leão XIII, 690 - Jardim São Bento",
  },
  {
    value: 9,
    label: "Santo André",
    address: "Rua Marina, 1178 - Campestre",
  },
  {
    value: 10,
    label: "Campinas",
    address: "Rua Primeiro de Março, 280 - Jardim Nossa Senhora Auxiliadora",
  },
];

const initialState: State = {
  selected: {
    mod: 1,
    type: 1,
    hub: 1,
    address: 1,
  },
  pedido: "",
  output: {
    whats: "",
    note: "",
    address: "",
    lala: "",
  },
  customerName: "",
};

export function NewExpericente() {
  const [state, setState] = useState<State>(initialState);

  const createOutput = () => {
    if (state.pedido === "" || state.pedido.length !== 4) {
      return;
    }

    const t = optionsType[state.selected.type - 1].label;
    const output: OutputType = {
      whats: `⚠🚨 ${t} 🚨⚠
Marca: ${optionsHub[state.selected.hub - 1].label} 
Pedido CX: ${state.pedido}

*Obs* ${
        t === "Brinde"
          ? `Enviar junto ao pedido ${state.pedido}`
          : "Atenção nas quantidades dos itens e na temperatura"
      }, por favor`,
      note: `Pedido CX - ${state.pedido}`,
      address: optionAddress[state.selected.address - 1].address,
      lala: `RETIRAR O PEDIDO ${
        state.pedido
      } - CLIENTE ${state.customerName.toUpperCase()} ${optionsType[
        state.selected.type - 1
      ].label.toUpperCase()}`,
    };

    setState((currentState) => {
      return { ...currentState, output };
    });
  };

  return (
    <section className="new-experience">
      <Select
        values={[optionsMod[state.selected.mod - 1]]}
        options={optionsMod}
        onChange={(options) => {
          const [option] = options;

          setState((currentState) => {
            return {
              ...currentState,
              selected: { ...currentState.selected, mod: option.value },
            };
          });
        }}
      />

      <div className="new-experience__container">
        <div className="area-1 area">
          Tipo
          <Select
            values={[optionsType[state.selected.type - 1]]}
            options={optionsType}
            onChange={(options) => {
              const [option] = options;

              setState((currentState) => {
                return {
                  ...currentState,
                  selected: { ...currentState.selected, type: option.value },
                };
              });
            }}
          />
        </div>

        <div className="area-2 area">
          Unidade
          <Select
            values={[optionsHub[state.selected.hub - 1]]}
            options={optionsHub}
            onChange={(options) => {
              const [option] = options;

              setState((currentState) => {
                return {
                  ...currentState,
                  selected: { ...currentState.selected, hub: option.value },
                };
              });
            }}
          />
        </div>

        <div className="area-3 area">
          Número do pedido
          <input
            type="text"
            name="pedido"
            id="pedido"
            value={state.pedido}
            onInput={(event: React.ChangeEvent<HTMLInputElement>) => {
              const value = event.target.value.replace(/\D/g, "").slice(0, 4);

              setState((currentState) => {
                return { ...currentState, pedido: value };
              });
            }}
          />
        </div>

        {optionsMod[state.selected.mod - 1].label === "Envio Lalamove" && (
          <>
            <div className="area-4 area">
              Nome do Cliente
              <input
                type="text"
                name="customer_name"
                id="customer_name"
                value={state.customerName}
                onInput={(event: React.ChangeEvent<HTMLInputElement>) => {
                  const value = event.target.value;

                  setState((currentState) => {
                    return { ...currentState, customerName: value };
                  });
                }}
              />
            </div>

            <div className="area-5 area">
              Hub
              <Select
                values={[optionAddress[state.selected.address - 1]]}
                options={optionAddress}
                onChange={(options) => {
                  const [option] = options;

                  setState((currentState) => {
                    return {
                      ...currentState,
                      selected: {
                        ...currentState.selected,
                        address: option.value,
                      },
                    };
                  });
                }}
              />
            </div>
          </>
        )}

        <button className="btn area-button" onClick={() => createOutput()}>
          Gerar
        </button>

        <button
          className="btn area-button-clear"
          onClick={() => setState(initialState)}
        >
          limpar
        </button>

        <div className="output-group">
          <div className="area-output">
            <textarea
              name="output_whats"
              id="output_whats"
              readOnly
              rows={8}
              value={state.output.whats}
            />
            <button
              className="btn"
              onClick={() => {
                copyToClipboard(state.output.whats);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-copy"
                viewBox="0 0 16 16"
              >
                <path d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z" />
              </svg>
            </button>
          </div>

          {optionsMod[state.selected.mod - 1].label === "Envio Lalamove" && (
            <>
              <div className="area-output">
                <textarea
                  name="output_address"
                  id="output_address"
                  readOnly
                  rows={2}
                  value={state.output.address}
                />
                <button
                  className="btn"
                  onClick={() => {
                    copyToClipboard(state.output.address);
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-copy"
                    viewBox="0 0 16 16"
                  >
                    <path d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z" />
                  </svg>
                </button>
              </div>

              <div className="area-output">
                <textarea
                  name="output_note"
                  id="output_note"
                  readOnly
                  rows={2}
                  value={state.output.note}
                />
                <button
                  className="btn"
                  onClick={() => {
                    copyToClipboard(state.output.note);
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-copy"
                    viewBox="0 0 16 16"
                  >
                    <path d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z" />
                  </svg>
                </button>
              </div>

              <div className="area-output">
                <textarea
                  name="output_lala"
                  id="output_lala"
                  readOnly
                  rows={2}
                  value={state.output.lala}
                />
                <button
                  className="btn"
                  onClick={() => {
                    copyToClipboard(state.output.lala);
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-copy"
                    viewBox="0 0 16 16"
                  >
                    <path d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
