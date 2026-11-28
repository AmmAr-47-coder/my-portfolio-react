import { useEffect, useState } from "react";

// Types and deletes the given words in a loop. Cleans up its timer on unmount.
function Typewriter({ words, period = 2000 }) {
  const [text, setText] = useState("");

  useEffect(() => {
    let wordIndex = 0;
    let deleting = false;
    let current = "";
    let timer;

    const tick = () => {
      const full = words[wordIndex % words.length];
      current = deleting
        ? full.substring(0, current.length - 1)
        : full.substring(0, current.length + 1);
      setText(current);

      let delay = 200 - Math.random() * 100;
      if (deleting) delay /= 2;

      if (!deleting && current === full) {
        delay = period;
        deleting = true;
      } else if (deleting && current === "") {
        deleting = false;
        wordIndex++;
        delay = 500;
      }
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timer);
  }, [words, period]);

  return <span className="wrap">{text}</span>;
}

export default Typewriter;
