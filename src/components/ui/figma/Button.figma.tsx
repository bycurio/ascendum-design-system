import figma from "@figma/code-connect";
import { Button } from "../Button";

figma.connect(
  Button,
  "https://www.figma.com/design/hHUGWFkfHbwrNYPD4N2EZk/Claude-Code-Test",
  {
    props: {
      variant: figma.enum("Style", { Primary: "primary", Inverted: "inverted" }),
      disabled: figma.enum("State", { Default: false, Hover: false, Focus: false, Disabled: true }),
      label: figma.string("Label"),
    },
    example: ({ variant, disabled, label }) => (
      <Button variant={variant} disabled={disabled} label={label} />
    ),
  }
);
