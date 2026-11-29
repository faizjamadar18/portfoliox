import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState, useCallback } from "react";
import { songs } from "@/lib/data";

const equalizerDelays = [0, 0.25, 0.5, 0.15];

export function NowPlaying() {
  const [index, setIndex] = useState(0);

  const advance = useCallback(() => {
    setIndex((prev) => (prev + 1) % songs.length);
  }, []);

  useEffect(() => {
    const id = setInterval(advance, 8000);
    return () => clearInterval(id);
  }, [advance]);

  const song = songs[index];

  return (
    <div className="mt-4">
      <a
        href={song.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-x-2.5 h-5 hover:opacity-80 transition-opacity"
      >
        {/* Equalizer animation */}
        <div className="flex items-end gap-[2px] h-full">
          {equalizerDelays.map((delay, i) => (
            <motion.div
              key={i}
              animate={{ height: ["3px", "12px", "4px", "15px", "3px", "8px", "3px"] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay }}
              className="w-[2.5px] rounded-full transition-colors duration-500"
              style={{ backgroundColor: song.color }}
            />
          ))}
        </div>

        {/* Cover + text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={song.url}
            initial={{ opacity: 0, y: 4, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -4, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex items-center gap-2 h-full"
          >
            <div className="size-5 rounded-[4px] overflow-hidden relative shrink-0">
              <img src={song.cover} alt={song.title} className="object-cover size-full" />
            </div>
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              <span className="text-foreground">{song.title}</span>
              <span className="mx-1.5 text-muted-foreground">•</span>
              {song.artist}
            </span>
          </motion.div>
        </AnimatePresence>
      </a>
    </div>
  );
}
