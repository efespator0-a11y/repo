const NativeWS = globalThis.WebSocket;
const WS_URL = 'wss://pixelplanet.fun/ws';
const FISH_APPEARS_OP = 0x50;
const FISH_CATCHED_OP = 0x51;

if (!globalThis.__ZPhiHooked) {
  globalThis.__ZPhiHooked = true;
  globalThis.WebSocket = class HookedWS extends NativeWS {
    constructor(...args) {
      const url = args[0];
      if (typeof url === 'string' && url.startsWith('wss://pixelplanet.fun/ws')) {
        super(...args);
        this.addEventListener('message', (ev) => {
          if (!(ev.data instanceof ArrayBuffer) || ev.data.byteLength < 4) return;
          const data = new DataView(ev.data);
          if (data.getUint8(0) !== FISH_APPEARS_OP) return;
          if (this.readyState !== NativeWS.OPEN) return;
          this.send(new Uint8Array([FISH_CATCHED_OP]).buffer);
        });
      } else {
        super(...args);
      }
    }
  };
}