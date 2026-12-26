"use client";

import { useEffect, useState } from "react";
import { festivalCalendar, festivalConfig } from "@/config/festivalConfig";

const STORAGE_KEY = "batchcode-festival-preview";
const FESTIVAL_WINDOW_DAYS = 2;

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function detectFestival(date = new Date()) {
  const today = localDateString(date);
  for (const festival of festivalCalendar) {
    const start = new Date(`${festival.start}T00:00:00`);
    const windowEnd = new Date(start);
    windowEnd.setDate(windowEnd.getDate() + FESTIVAL_WINDOW_DAYS - 1);
    const end = localDateString(windowEnd);

    if (today >= festival.start && today <= end) {
      return festival.id;
    }
  }

  return "default";
}

export default function useFestival() {
  const [festivalId, setFestivalId] = useState("default");
  const [enabled, setEnabled] = useState(true);
  const [intensity, setIntensity] = useState("medium");
  const [mode, setMode] = useState("automatic");

  useEffect(() => {
    let saved;
    try {
      saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      saved = null;
    }

    if (saved?.mode === "preview") {
      setMode("preview");
      setFestivalId(saved.festivalId || "default");
      setEnabled(saved.enabled !== false);
      setIntensity(saved.intensity || "medium");
    } else {
      setMode("automatic");
      setFestivalId(detectFestival());
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (mode !== "automatic") return undefined;

    let midnightTimer;
    const updateFestival = () => {
      setFestivalId(detectFestival());
      setEnabled(true);
    };
    const scheduleMidnightUpdate = () => {
      window.clearTimeout(midnightTimer);
      const now = new Date();
      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0,
        0,
        1
      );
      midnightTimer = window.setTimeout(() => {
        updateFestival();
        scheduleMidnightUpdate();
      }, nextMidnight.getTime() - now.getTime());
    };
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        updateFestival();
        scheduleMidnightUpdate();
      }
    };

    updateFestival();
    scheduleMidnightUpdate();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearTimeout(midnightTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [mode]);

  const save = (next) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Preferences remain in memory when storage is unavailable.
    }
  };

  const setPreviewFestival = (id) => {
    setMode("preview");
    setFestivalId(id);
    save({ mode: "preview", festivalId: id, enabled, intensity });
  };

  const setPreviewEnabled = (value) => {
    setEnabled(value);
    save({ mode, festivalId, enabled: value, intensity });
  };

  const setPreviewIntensity = (value) => {
    setIntensity(value);
    save({ mode, festivalId, enabled, intensity: value });
  };

  const resetAutomatic = () => {
    setMode("automatic");
    setFestivalId(detectFestival());
    setEnabled(true);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Automatic mode does not require storage.
    }
  };

  return {
    festivalId,
    enabled,
    intensity,
    mode,
    festival: festivalConfig[festivalId] || festivalConfig.default,
    setPreviewFestival,
    setPreviewEnabled,
    setPreviewIntensity,
    resetAutomatic,
  };
}
