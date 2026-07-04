




export interface ComboboxState {
  
  open: boolean;
  
  query: string;
  
  active: number;
}

export type ComboboxAction =
  | { type: "open" }
  | { type: "close" }
  | { type: "toggle" }
  | { type: "setQuery"; query: string }
  | { type: "move"; delta: number; count: number }
  | { type: "first"; count: number }
  | { type: "last"; count: number }
  | { type: "setActive"; index: number };

export const initialComboboxState: ComboboxState = { open: false, query: "", active: -1 };


function wrap(index: number, count: number): number {
  if (count <= 0) return -1;
  return ((index % count) + count) % count;
}

export function comboboxReducer(state: ComboboxState, action: ComboboxAction): ComboboxState {
  switch (action.type) {
    case "open":
      return state.open ? state : { ...state, open: true };
    case "close":
      
      return { ...state, open: false, active: -1 };
    case "toggle":
      return state.open ? { ...state, open: false, active: -1 } : { ...state, open: true };
    case "setQuery":
      
      
      return { ...state, query: action.query, open: true, active: -1 };
    case "move":
      if (!state.open) return { ...state, open: true, active: action.count > 0 ? 0 : -1 };
      return { ...state, active: wrap((state.active < 0 ? (action.delta > 0 ? -1 : 0) : state.active) + action.delta, action.count) };
    case "first":
      return { ...state, open: true, active: action.count > 0 ? 0 : -1 };
    case "last":
      return { ...state, open: true, active: action.count > 0 ? action.count - 1 : -1 };
    case "setActive":
      return { ...state, active: action.index };
    default:
      return state;
  }
}
