import figma from "@figma/code-connect";
import { Field } from "../Field";

figma.connect(
  Field,
  "https://www.figma.com/design/hHUGWFkfHbwrNYPD4N2EZk/Claude-Code-Test",
  {
    props: {
      type:        figma.enum("Type", { Text: "text", Email: "email", Textarea: "textarea" }),
      label:       figma.string("Label"),
      placeholder: figma.string("Placeholder"),
    },
    example: ({ type, label, placeholder }) => (
      <Field type={type} label={label} placeholder={placeholder} />
    ),
  }
);
