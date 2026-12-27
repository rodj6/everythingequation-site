/** What each part of the bench asks, in the words of the redesign brief. */
import type { AtlasStage } from "./schema";

export const opening = {
  line: "We live inside the readout.",
  lead: "In Shadow Theory, the physical world is a readout of deeper source structure. We live inside that readout, along with our instruments and everything we remember.",
  question: "How far did the dial turn?",
  short: "What made this mark?",
};

export const stageCopy: Record<Exclude<AtlasStage, "overview">, { question: string; text: string; aside?: { title: string; text: string; entry: string; action: string } }> = {
  source: {
    question: "Where the description begins.",
    text: "Here we first say what kinds of things can enter the description, how they can be related and what must stay the same as we build. Space and time have yet to enter the picture.",
    aside: { title: "The whole", text: "Jeremy Rodgers begins with unconditioned ground. Even giving it a shape would already draw a distinction. “The unsplit” names the whole before we distinguish what supports a world from the forms in which it appears.", entry: "frame-unsplit", action: "Read about the unsplit" },
  },
  law: {
    question: "What do the starting rules admit?",
    text: "Begin with the permitted pieces. Keep everything the rules let us form from them. This fixes the scope of the law. More than one arrangement can belong to it.",
    aside: { title: "Prepare a case", text: "Choose an admitted arrangement and keep track of where it came from. We need that link if we later ask whether two readings belong to the very same case.", entry: "realization-seed", action: "See how a case is prepared" },
  },
  aperture: {
    question: "What can this case support?",
    text: "Some differences come from the way we describe a thing. Others change what it can do. The aperture sorts out which differences to set aside, which relations to keep and which route is available.",
  },
  field: {
    question: "One carrier, two linked responses.",
    text: "Choose one mode of the field. Watch how its direction turns and how its strength fades. Both readings use the same mode. You can change the rule for turning without changing the rate of fading.",
  },
  readout: {
    question: "The world we inhabit.",
    text: "Matter, fields, geometry, physical histories and observers belong here. Their descriptions have to fit together wherever they meet. A measuring instrument keeps a small part of that world as a record.",
  },
};
