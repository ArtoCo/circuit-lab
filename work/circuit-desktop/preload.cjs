'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('CircuitLabDesktop', {
  arduino: (action, payload) => ipcRenderer.invoke('circuit-lab:arduino', action, payload)
});
