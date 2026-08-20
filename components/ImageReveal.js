"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

export default function ImageReveal({
  src,
  alt = "",
  placeholder,
  className = "",
  reveal = true,
  delay = 0,
  raised = false,
  aspectRatio = "4/5",
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(true);
  const wrapperRef = useRef(null);
  const imgRef = useRef(null);

  const inView = useInView(wrapperRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (inView && !isInView) {
      setIsInView(true);
    }
  }, [inView, isInView]);

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => setShowPlaceholder(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const placeholderStyle = {
    filter: "blur(20px)",
    transform: "scale(1.1)",
    opacity: showPlaceholder ? 1 : 0,
    transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
    transitionDelay: `${delay}ms`,
  };

  const imageStyle = {
    opacity: isLoaded && !showPlaceholder ? 1 : 0,
    transform: isLoaded && !showPlaceholder ? "scale(1)" : "scale(1.05)",
    filter: isLoaded && !showPlaceholder ? "blur(0px)" : "blur(10px)",
    transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
    transitionDelay: `${delay + 100}ms`,
  };

  const wrapperStyle = {
    "--delay": `${delay}ms`,
  };

  return (
    <motion.div
      ref={wrapperRef}
      className={`image-reveal ${className} ${raised ? "image-reveal--raised" : ""}`}
      style={wrapperStyle}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { 
          opacity: 1, 
          y: 0, 
          transition: { 
            duration: 0.8, 
            delay: delay / 1000, 
            ease: [0.16, 1, 0.3, 1] 
          } 
        },
      }}
      {...props}
    >
      <div 
        className="image-reveal__wrapper"
        style={{ 
          position: "relative", 
          aspectRatio,
          borderRadius: "1rem",
          overflow: "hidden",
          background: "var(--surface, #14161A)",
        }}
      >
        {placeholder && (
          <motion.img
            ref={imgRef}
            className="image-reveal__placeholder"
            src={placeholder}
            alt=""
            aria-hidden="true"
            style={{
              ...placeholderStyle,
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              pointerEvents: "none",
              zIndex: 1,
            }}
            decoding="async"
            loading="lazy"
          />
        )}

        <motion.img
          className="image-reveal__image"
          src={src}
          alt={alt}
          style={{
            ...imageStyle,
            position: "relative",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 2,
          }}
          onLoad={handleLoad}
          decoding="async"
          loading="lazy"
        />

        {!isLoaded && !placeholder && (
          <div className="image-reveal__loading" style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--surface, #14161A)",
            zIndex: 0,
          }}>
            <div className="image-reveal__loader" style={{
              width: "32px",
              height: "4px",
              background: "var(--accent, #5EEAD4)",
              borderRadius: "2px",
              overflow: "hidden",
            }}>
              <motion.div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "var(--fg, #fff)",
                  borderRadius: "2px",
                }}
                animate={{ x: ["-100%", "100%"] }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              />
            </div>
          </div>
        )}
      </div>

      <motion.svg
        className="image-reveal__katakana"
        viewBox="0 0 136 766"
        style={{
          position: "absolute",
          right: "-160px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "120px",
          height: "auto",
          opacity: 0.15,
          pointerEvents: "none",
        }}
        initial={{ opacity: 0, x: 20 }}
        animate={isInView ? { opacity: 0.15, x: 0 } : { opacity: 0, x: 20 }}
        transition={{ duration: 1.2, delay: (delay + 500) / 1000, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        <text 
          x="50%" 
          y="50%" 
          dominantBaseline="middle" 
          textAnchor="middle"
          fontFamily="monospace"
          fontSize="12"
          fill="currentColor"
          letterSpacing="2"
          writingMode="tb"
          style={{ textOrientation: "upright" }}
        >
          PROJECT
        </text>
      </motion.svg>
    </motion.div>
  );
}