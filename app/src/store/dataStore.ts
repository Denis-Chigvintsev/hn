/* eslint-disable @typescript-eslint/no-explicit-any */
import { BehaviorSubject } from 'rxjs';
import { loadingStore } from './loadingStore';

const dataGlobalStore = new BehaviorSubject<any>([]);

fetch('/api/recent-news')
  .then((res) => res.json())
  .then((data) => {
    dataGlobalStore.next(data);
  })
  .catch((err) => {
    return err;
  })
  .finally(() => loadingStore.setStore(false));

function setStore(newValue: any) {
  dataGlobalStore.next(newValue);
}

function getStore() {
  return dataGlobalStore;
}

export const dataStore = { setStore, getStore };
