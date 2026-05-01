import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private subjects = new Map<string, BehaviorSubject<any[]>>();

  constructor() {}

  private getSubject(key: string): BehaviorSubject<any[]> {
    if (!this.subjects.has(key)) {
      const initialData = this.getInitialData(key);
      this.subjects.set(key, new BehaviorSubject<any[]>(initialData));
    }
    return this.subjects.get(key)!;
  }

  private getInitialData(key: string): any[] {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error(`Error leyendo del localStorage la key: ${key}`, e);
      return [];
    }
  }

  watchList(key: string): Observable<any[]> {
    return this.getSubject(key).asObservable();
  }

  getList(key: string): any[] {
    return this.getSubject(key).getValue();
  }

  addItem(key: string, item: any): void {
    const currentList = this.getList(key);
    const updatedList = [...currentList, item];

    localStorage.setItem(key, JSON.stringify(updatedList));
    this.getSubject(key).next(updatedList);
  }

  removeItemByIndex(key: string, index: number): void {
    const currentList = this.getList(key);

    if (index >= 0 && index < currentList.length) {
      const updatedList = [...currentList];
      updatedList.splice(index, 1);

      localStorage.setItem(key, JSON.stringify(updatedList));
      this.getSubject(key).next(updatedList);
    } else {
      console.warn('El índice proporcionado para eliminar no existe en la lista');
    }
  }

  updateItemByIndex(key: string, index: number, updatedItem: any): void {
    const currentList = this.getList(key);

    if (index >= 0 && index < currentList.length) {
      const updatedList = currentList.map((item, i) => {
        if (i === index) {
          return updatedItem;
        }
        return item;
      });

      localStorage.setItem(key, JSON.stringify(updatedList));
      this.getSubject(key).next(updatedList);
    } else {
      console.warn('El índice proporcionado para actualizar no existe en la lista');
    }
  }
}
