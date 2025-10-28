"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export function useRecorder() {
  const [isSupported, setIsSupported] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [blob, setBlob] = useState<Blob | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  useEffect(() => {
    setIsSupported(typeof window !== "undefined" && !!navigator.mediaDevices);
  }, []);

  const start = useCallback(async () => {
    if (!isSupported || isRecording) return;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    chunksRef.current = [];
    rec.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    rec.onstop = () => {
      const b = new Blob(chunksRef.current, { type: "audio/webm" });
      setBlob(b);
      stream.getTracks().forEach((t) => t.stop());
    };
    mediaRecorderRef.current = rec;
    rec.start();
    setIsRecording(true);
  }, [isRecording, isSupported]);

  const stop = useCallback(() => {
    const rec = mediaRecorderRef.current;
    if (!rec) return;
    rec.stop();
    setIsRecording(false);
  }, []);

  const reset = useCallback(() => {
    setBlob(null);
    chunksRef.current = [];
  }, []);

  return { isSupported, isRecording, blob, start, stop, reset } as const;
}
