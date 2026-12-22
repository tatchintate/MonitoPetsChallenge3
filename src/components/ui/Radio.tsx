import Checkbox, { type CheckboxProps } from "./Checkbox";

/** Bouton radio : même rendu que Checkbox. Grouper avec un `name` commun. */
export default function Radio(props: Omit<CheckboxProps, "type">) {
  return <Checkbox {...props} type="radio" />;
}
