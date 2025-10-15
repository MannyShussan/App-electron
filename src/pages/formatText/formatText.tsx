import "./formatText.scss";
import { useState } from "react";
import { copyToClipboard } from "../utils/copyToClipboard";
import { pasteFromClipboard } from "../utils/pasteFromClipboard";

interface State {
  input: string;
  output: string;
}

const initialState: State = {
  input: "",
  output: "",
};

export function FormatText() {
  const [state, setState] = useState<State>({ ...initialState });

  const setProps = (value: string) => {
    const output = value
      .replace(/^(?!\+)(.+?)(?:\s*[-\n]\s*|\s+)?(\d+)\s*[+\n]{1,}$/gm, "$2x $1")
      .split(/\n/)
      .filter((s) => s !== "" && !s.startsWith("Remover"))
      .join("\n");

    setState((state) => {
      return { ...state, input: value, output };
    });
  };

  const handleInputEvent = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = event.target.value;

    setProps(value);
  };

  const clearText = () => {
    setProps("");
  };

  return (
    <section className="format-text">
      <h2>Conversor de texto</h2>

      <div className="format-text__form">
        <div className="format-text__area">
          <label className="format-text__label" htmlFor="text_area_input">
            Copiado do PacMe
          </label>
          <div className="format-text__group">
            <textarea
              rows={10}
              className="format-text__input"
              name="text_area_input"
              id="text_area_input"
              onChange={handleInputEvent}
              value={state.input}
            ></textarea>
            <button
              className="format-text__button btn"
              onClick={() => {
                setProps(pasteFromClipboard());
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-clipboard"
                viewBox="0 0 16 16"
              >
                <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z" />
                <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z" />
              </svg>
            </button>
          </div>
        </div>

        <button
          className="format-text__button--clear"
          onClick={clearText}
          disabled={state.input.length === 0}
        >
          Limpar{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-trash3"
            viewBox="0 0 16 16"
          >
            <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
          </svg>
        </button>

        <div className="format-text__area">
          <label className="format-text__label" htmlFor="text_area_input">
            Saída para o Zendesk
          </label>
          <div className="format-text__group">
            <textarea
              rows={10}
              className="format-text__input"
              name="text_area_input"
              id="text_area_input"
              value={state.output}
              readOnly
            ></textarea>
            <button
              className="format-text__button btn"
              onClick={() => {
                copyToClipboard(state.output);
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
                <path
                  //   fill-rule="evenodd"
                  d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
