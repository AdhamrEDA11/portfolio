"use client";

import { Fragment, useEffect, useRef, useState } from "react";

type Segment = { text: string; className?: string };
type CharItem = { ch: string; line: number; className?: string };

function flatten(lines: Segment[][]): CharItem[] {
  const items: CharItem[] = [];
  lines.forEach((line, li) => {
    line.forEach((seg) => {
      for (const ch of seg.text) {
        items.push({ ch, line: li, className: seg.className });
      }
    });
  });
  return items;
}

export default function HeroTypewriter({
  lines,
  speed = 45,
  startDelay = 250,
  onComplete
}: {
  lines: Segment[][];
  speed?: number;
  startDelay?: number;
  onComplete?: () => void;
}) {
  const items = flatten(lines);
  const total = items.length;

  const containerRef = useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = useState(total);
  const [typing, setTyping] = useState(false);
  const hasPlayedRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const play = () => {
    clearInterval(intervalRef.current);
    setTyping(true);
    setRevealed(0);
    let i = 0;
    intervalRef.current = setInterval(() => {
      i += 1;
      setRevealed(i);
      if (i >= total) {
        clearInterval(intervalRef.current);
        setTyping(false);
        onComplete?.();
      }
    }, speed);
  };

  useEffect(() => {
    // Crawlers and link previews get the finished headline from the HTML; the typing
    // effect only starts once we know we are in a browser that can run it.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRevealed(0);
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || hasPlayedRef.current) return;
        hasPlayedRef.current = true;
        timeoutRef.current = setTimeout(play, startDelay);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      clearInterval(intervalRef.current);
      clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleReplay = () => {
    if (typing) return;
    play();
  };

  // Every character is in the markup so the headline is never empty in the HTML;
  // the ones the typewriter has not reached yet are only hidden.
  const nodes: React.ReactNode[] = [];
  let currentLine = -1;
  items.forEach((item, i) => {
    if (item.line !== currentLine) {
      if (currentLine !== -1) nodes.push(<br key={`br-${i}`} />);
      currentLine = item.line;
    }
    nodes.push(
      <span
        key={i}
        className={item.className}
        style={i < revealed ? undefined : { visibility: "hidden" }}
      >
        {item.ch}
      </span>
    );
  });

  return (
    <span ref={containerRef} onMouseEnter={handleReplay} className="cursor-default">
      {nodes}
      {typing && (
        <span
          className="ml-1 inline-block w-[3px] -translate-y-[3px] animate-pulse bg-current align-middle"
          style={{ height: "0.8em" }}
        />
      )}
    </span>
  );
}
