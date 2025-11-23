"use client";
import { useEffect, useRef, useState } from "react";
import pako from "pako";
import { TrendingItem } from "../types/TrendingItem";

function decompress(compressedString: string) {
  const byteArray = new Uint8Array(compressedString.length);
  for (let i = 0; i < compressedString.length; i++) {
    byteArray[i] = compressedString.charCodeAt(i) & 0xff;
  }

  const decompressed = pako.inflate(byteArray);
  return new TextDecoder("utf-8").decode(decompressed);
}

export function useTrendingWS() {
  const [data, setData] = useState<TrendingItem[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimer = useRef<NodeJS.Timeout | null>(null);

  const connect = () => {
    const ws = new WebSocket("wss://web-t.pinkpunk.io/ws");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("[WS] Connected");

      ws.send(
        JSON.stringify({
          topic: "trending",
          event: "sub",
          interval: "",
          pair: "",
          chainId: "56",
          compression: 0,
        })
      );
    };

    ws.onmessage = (event) => {
      let raw = event.data;

      try {
        const pingMsg = JSON.parse(raw);
        if (pingMsg.topic === "ping") {
          // 回 pong
          ws.send(
            JSON.stringify({
              topic: "pong",
              event: "sub",
              pong: Date.now().toString(),
              interval: "",
              pair: "",
              chainId: "",
              compression: 1,
            })
          );
          return;
        }
      } catch {}

      if (typeof raw === "string" && raw.startsWith("{") === false) {
        try {
          raw = decompress(raw);
        } catch (e) {
          console.warn("[WS] Decode Failed:", e);
          return;
        }
      }

      let json;
      try {
        json = JSON.parse(raw);
      } catch (e) {
        console.warn("[WS] JSON Parse failed:", e);
        return;
      }

      if (json.topic === "trending" && json.data) {
        setData(json.data);
      }
    };

    ws.onerror = (err) => {
      console.error("[WS] Error:", err);
    };

    ws.onclose = () => {
      console.log("[WS] Disconnected, reconnecting in 2s");

      reconnectTimer.current = setTimeout(() => {
        connect();
      }, 2000);
    };
  };

  useEffect(() => {
    connect();
    return () => {
      if (wsRef.current) wsRef.current.close();
      if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
    };
  }, []);

  return { data };
}
