/* eslint-disable @typescript-eslint/no-explicit-any */
import { BehaviorSubject } from 'rxjs';

const dataGlobalStore = new BehaviorSubject<any>(null);

function setStore(newValue: any) {
  dataGlobalStore.next(newValue);
}

function getStore() {
  return dataGlobalStore;
}

export const currentNewsStore = { setStore, getStore };
