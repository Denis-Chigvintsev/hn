/* eslint-disable @typescript-eslint/no-explicit-any */
import { BehaviorSubject } from 'rxjs';

const counterGlobalStore = new BehaviorSubject(null);

function setStore(newValue: any) {
  counterGlobalStore.next(newValue);
}

function getStore() {
  return counterGlobalStore;
}

export const commentsStore = { setStore, getStore };
