export interface SelectOptions {
  value: number;
  label: string;
  address?: string;
}

export interface Config {
  data: {
    modalidade: SelectOptions[];
    hub: SelectOptions[];
    tipo: SelectOptions[];
  };
}

export interface ConfigContextType {
  loading: boolean;
}
