"use client";

import { useEffect, useRef, useState } from "react";
import { motion, animate } from "framer-motion";

const GLYPHS = [
  "░", "▒", "▓", "█", "▄", "▌", "▐", "▀",
  "▁", "▂", "▃", "▄", "▅", "▆", "▇", "█",
  "▉", "▊", "▋", "▌", "▍", "▎", "▏",
  "▔", "▕", "▖", "▗", "▘", "▙", "▚", "▛", "▜", "▝", "▞", "▟",
  "◆", "◇", "◈", "◉", "◊", "○", "●", "◐", "◑", "◒", "◓",
  "□", "■", "▢", "▣", "▤", "▥", "▦", "▧", "▨", "▩",
  "▪", "▫", "▬", "▭", "▮", "▯", "▰", "▱",
  "▲", "△", "▴", "▵", "▶", "▷", "▸", "▹",
  "►", "▻", "▼", "▽", "▾", "▿", "◀", "◁", "◂", "◃",
  "◄", "◅", "◆", "◇", "◈", "◉", "◊",
  "○", "●", "◐", "◑", "◒", "◓", "◔", "◕",
  "◖", "◗", "◘", "◙", "◚", "◛", "◜", "◝", "◞", "◟",
  "◠", "◡", "◢", "◣", "◤", "◥", "◦", "◧", "◨", "◩",
  "◪", "◫", "◬", "◭", "◮", "◯", "◰", "◱", "◲", "◳",
  "◴", "◵", "◶", "◷", "◸", "◹", "◺", "◻", "◼", "◽", "◾", "◿"
];

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

export default function DecoderText({
  text,
  start = true,
  delay = 0,
  className = "",
  as: Component = "span",
  ...props
}) {
  const [chars, setChars] = useState(() => 
    text.split("").map(() => ({
      type: "glyph",
      value: randomGlyph()
    }))
  );
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef(null);
  const glyphIntervalRef = useRef(null);

  useEffect(() => {
    if (!start) return;

    const timer = setTimeout(() => {
      setIsAnimating(true);
      
      // Animate using framer-motion's animate function
      animationRef.current = animate(
        0,
        text.length,
        {
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (progress) => {
            const currentLength = Math.round(progress);
            
            setChars(prev => {
              const next = prev.map((char, i) => {
                if (i < currentLength) {
                  return { type: "value", value: text[i] };
                }
                if (i === currentLength && progress % 1 < 0.5) {
                  return { 
                    type: "glyph", 
                    value: randomGlyph() 
                  };
                }
                return char;
              });
              return next;
            });
          },
          onComplete: () => {
            setChars(text.split("").map((char, i) => ({ 
              type: "value", 
              value: char 
            })));
          }
        }
      );
    }, delay);

    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        animationRef.current.stop();
      }
    };
  }, [start, delay, text]);

  useEffect(() => {
    if (!isAnimating) return;
    
    glyphIntervalRef.current = setInterval(() => {
      setChars(prev => prev.map((char, i) => {
        if (char.type === "glyph" && i < text.length) {
          return { 
            type: "glyph", 
            value: randomGlyph() 
          };
        }
        return char;
      }));
    }, 50);

    return () => {
      if (glyphIntervalRef.current) {
        clearInterval(glyphIntervalRef.current);
      }
    };
  }, [isAnimating, text.length]);

  return (
    <Component
      className={`decoder-text ${className}`}
      aria-label={text}
      {...props}
    >
      <span className="decoder-text__visually-hidden">{text}</span>
      <span 
        aria-hidden="true" 
        className="decoder-text__content"
        style={{ display: "inline-flex" }}
      >
        {chars.map((char, i) => (
          <motion.span
            key={i}
            className={`decoder-text__char decoder-text__char--${char.type}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.02 }}
          >
            {char.value}
          </motion.span>
        ))}
      </span>
    </Component>
  );
}