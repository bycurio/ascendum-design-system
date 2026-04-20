import figma from "@figma/code-connect";
import { Logo } from "../Logo";

figma.connect(
  Logo,
  "https://www.figma.com/design/hHUGWFkfHbwrNYPD4N2EZk/Claude-Code-Test",
  {
    props: {
      size: figma.enum("Size", { Full: "full", Compact: "compact" }),
    },
    example: ({ size }) => <Logo size={size} />,
  }
);
