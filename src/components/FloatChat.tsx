"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/content/site";
import { WhatsAppIcon } from "./ui";

/** A WhatsApp shortcut that appears once the hero is behind you and hides again at the docket form. */
export function FloatChat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const start = document.getElementById("start");
    let raf = 0;
    const update = () => {
      raf = 0;
      const past = window.scrollY > window.innerHeight * 0.9;
      const atForm = start ? start.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setShow(past && !atForm);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <a
      className={`float-chat ${show ? "is-on" : ""}`}
      href={waLink("Hi iCreate, I have a question about producing my clothing brand.")}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <WhatsAppIcon />
      <span>Chat with us</span>
    </a>
  );
}
