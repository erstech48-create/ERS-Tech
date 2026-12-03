import React from "react";
import PageHero from "@/components/ui/PageHero";

const HIGHLIGHT_PHRASES = [
  "Software Development",
  "Innovative Team?",
  "Your Way",
  "Innovative Solutions",
  "Our Blog",
];

function inferHighlight(heading = "") {
  return HIGHLIGHT_PHRASES.find((phrase) =>
    String(heading).toLowerCase().includes(phrase.toLowerCase())
  );
}

function Careerhero({
  btnText,
  Mainheading,
  subHeading,
  img,
  top, // preserved in props API for callers
  subHeading2,
  width,
  highlight,
}) {
  void top;
  return (
    <PageHero
      btnText={btnText}
      Mainheading={Mainheading}
      highlight={highlight || inferHighlight(Mainheading)}
      subHeading={subHeading}
      subHeading2={subHeading2}
      img={img}
      width={width}
    />
  );
}

export default Careerhero;
