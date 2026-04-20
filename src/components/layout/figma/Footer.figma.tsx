import figma from "@figma/code-connect";
import { Footer } from "../Footer";

figma.connect(
  Footer,
  "https://www.figma.com/design/hHUGWFkfHbwrNYPD4N2EZk/Claude-Code-Test",
  {
    props: {
      variant: figma.enum("Theme", { Default: "default", Inverted: "inverted" }),
    },
    example: ({ variant }) => <Footer variant={variant} />,
  }
);
