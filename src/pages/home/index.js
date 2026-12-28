import React from "react";
import dynamic from "next/dynamic";
import Head from "../../corelayout/Head/index";
import ScrollStory from "../../components/scrollStory";

// Contact form (id="contact") stays below the story; the CTA buttons scroll to it.
const RequestQueryForm = dynamic(() => import("../../components/RequestQueryForm"));

function HomePage() {
  return (
    <>
      <Head
        title="Custom Software Development Company | ERS TECH"
        description="ERS TECH builds payment platforms, web and mobile apps, and AI automations. Explore our work and discuss your project with our development team."
        canonicalUrl="https://erstech.org/"
      />
      <ScrollStory />
      <div className="w-full max-w-[1920px] mx-auto pt-16">
        <RequestQueryForm />
      </div>
    </>
  );
}

export default HomePage;
