import figma from "@figma/code-connect";
import { NavigationBar } from "../NavigationBar";

figma.connect(
  NavigationBar,
  "https://www.figma.com/design/hHUGWFkfHbwrNYPD4N2EZk/Claude-Code-Test",
  {
    props: {
      variant: figma.enum("Theme", { Default: "default", Inverted: "inverted" }),
    },
    example: ({ variant }) => <NavigationBar variant={variant} />,
  }
);
