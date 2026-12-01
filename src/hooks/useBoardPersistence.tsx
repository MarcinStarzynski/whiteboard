import { useEffect, useRef, useState } from "react";
import type { Stroke } from "../types/Stroke";
import { loadBoard, saveBoard } from "../api/boards";

type Status = 'loading' |'saving'|'saved'|'error';

export const useBoardPersistence = (
  strokes: Stroke[], 
  setStrokes: (strokes: Stroke[]) => void,
  historyRef: React.MutableRefObject<Stroke[][]>,
  historyIndex: number
): Status => {
  const loaded = useRef(false);
  const saveTimerRef = useRef<number | null>(null);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    loadBoard()
      .then((data) => {
        setStrokes(data.strokes);
        historyRef.current = data.history;
        loaded.current = true;
        setStatus('saved');
      })
      .catch((err) => {
        console.error('Failed to load board:', err);
        setStatus('error')
      })
  }, [setStrokes, historyRef]);

  useEffect(() => {
    if(!loaded.current) return;
    setStatus('saving');

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current)
    }

    saveTimerRef.current = window.setTimeout(() => {
      saveBoard(strokes, historyRef.current, historyIndex)
      .then(() => {
        setStatus('saved');
      })
      .catch((err) => {
        console.error('Failed to save board:', err);
        setStatus('error');
      });
    }, 1000)
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, [strokes, historyIndex, historyRef])

  return status;
}