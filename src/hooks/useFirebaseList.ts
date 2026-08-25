"use client";

import { useEffect, useState } from "react";
import { limitToLast, onValue, push, query, ref } from "firebase/database";
import { db } from "@/lib/firebase";

/** A list stored at a Firebase Realtime Database path, synced live across every visitor. */
export function useFirebaseList<T>(path: string, limit = 200) {
  const [items, setItems] = useState<T[]>([]);

  useEffect(() => {
    const listQuery = query(ref(db, path), limitToLast(limit));
    const unsubscribe = onValue(listQuery, (snapshot) => {
      const value = snapshot.val() as Record<string, T> | null;
      setItems(value ? Object.values(value) : []);
    });
    return () => unsubscribe();
  }, [path, limit]);

  const add = (item: T) => {
    push(ref(db, path), item);
  };

  return { items, add };
}
