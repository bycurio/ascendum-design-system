import figma from "@figma/code-connect";
import { Spacer } from "../Spacer";
import { Header } from "../Header";
import { Columns } from "../Column";
import { Quote } from "../Quote";
import { FullWidth } from "../FullWidth";
import { TextOnMedia } from "../TextOnMedia";
import { Video } from "../Video";
import { LetsConnect } from "../LetsConnect";
import { Showcase } from "../Showcase";
import { PeopleGrid } from "../PeopleGrid";
import { Map } from "../Map";

const FILE = "https://www.figma.com/design/hHUGWFkfHbwrNYPD4N2EZk/Claude-Code-Test";

figma.connect(Spacer, FILE, {
  props: {
    size:    figma.enum("Size",  { Small: "small", Normal: "normal", Large: "large" }),
    variant: figma.enum("Theme", { Default: "default", Inverted: "inverted" }),
  },
  example: ({ size, variant }) => <Spacer size={size} variant={variant} />,
});

figma.connect(Header, FILE, {
  props: {
    level:   figma.enum("Level",  { H1: "h1", H2: "h2", H3: "h3" }),
    variant: figma.enum("Theme",  { Default: "default", Inverted: "inverted" }),
    heading: figma.string("Heading"),
  },
  example: ({ level, variant, heading }) => (
    <Header level={level} variant={variant} heading={heading} />
  ),
});

figma.connect(Columns, FILE, {
  props: {
    columns: figma.enum("Columns", { "1": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6 }),
    variant: figma.enum("Theme",   { Default: "default", Inverted: "inverted" }),
  },
  example: ({ columns, variant }) => (
    <Columns columns={columns} variant={variant} items={[]} />
  ),
});

figma.connect(Quote, FILE, {
  props: {
    size:    figma.enum("Size",  { H1: "h1", H2: "h2" }),
    variant: figma.enum("Theme", { Default: "default", Inverted: "inverted" }),
    quote:   figma.string("Quote"),
  },
  example: ({ size, variant, quote }) => (
    <Quote size={size} variant={variant} quote={quote} />
  ),
});

figma.connect(FullWidth, FILE, {
  props: {
    variant: figma.enum("Theme",  { Default: "default", Inverted: "inverted" }),
    layout:  figma.enum("Layout", {
      "Text Left":  "text-left",
      "Text Right": "text-right",
      "Text Only":  "text-only",
      "Media Only": "media-only",
    }),
    heading: figma.string("Heading"),
  },
  example: ({ variant, layout, heading }) => (
    <FullWidth variant={variant} layout={layout} heading={heading} />
  ),
});

figma.connect(TextOnMedia, FILE, {
  props: {
    variant: figma.enum("Theme", { Default: "default", Inverted: "inverted" }),
    body:    figma.string("Body"),
  },
  example: ({ variant, body }) => <TextOnMedia variant={variant} body={body} />,
});

figma.connect(Video, FILE, {
  props: {
    showPlayIcon: figma.enum("Play Icon", { True: true, False: false }),
  },
  example: ({ showPlayIcon }) => <Video showPlayIcon={showPlayIcon} />,
});

figma.connect(LetsConnect, FILE, {
  props: {
    variant: figma.enum("Theme", { Default: "default", Inverted: "inverted" }),
    heading: figma.string("Heading"),
  },
  example: ({ variant, heading }) => <LetsConnect variant={variant} heading={heading} />,
});

figma.connect(Showcase, FILE, {
  props: {
    variant:   figma.enum("Theme",          { Default: "default", Inverted: "inverted" }),
    mediaLeft: figma.enum("Media Position", { Left: true, Right: false }),
    heading:   figma.string("Heading"),
  },
  example: ({ variant, mediaLeft, heading }) => (
    <Showcase variant={variant} mediaLeft={mediaLeft} heading={heading} />
  ),
});

figma.connect(PeopleGrid, FILE, {
  props: {
    variant: figma.enum("Theme", { Default: "default", Inverted: "inverted" }),
  },
  example: ({ variant }) => <PeopleGrid variant={variant} people={[]} />,
});

figma.connect(Map, FILE, {
  props: {
    variant: figma.enum("Theme", { Default: "default", Inverted: "inverted" }),
  },
  example: ({ variant }) => <Map variant={variant} />,
});
