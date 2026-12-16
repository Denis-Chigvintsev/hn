import { BehaviorSubject } from 'rxjs';

const counterGlobalStore = new BehaviorSubject(0);

function setStore(newValue: number) {
  counterGlobalStore.next(newValue);
}

function getStore() {
  return counterGlobalStore;
}

export const currentSlideStore = { setStore, getStore };
