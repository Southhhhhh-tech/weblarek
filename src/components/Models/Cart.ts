import { IProduct } from "../../types";

export class Cart {
    protected _items: IProduct[] = [];

    getItems(): IProduct[] {
        return this._items;
    }

    addItem(item: IProduct): void {
        this._items.push(item);
    }

    removeItem(item: IProduct): void {
        const itemIdx = this._items.findIndex((i) => i.id === item.id);
        if (itemIdx == -1) return;
        this._items.splice(itemIdx, 1);
    }

    clearItems(): void {
        this._items = [];
    }

    getTotalCost(): number {
        return this._items.reduce((acc, curr) => acc + (curr.price ?? 0), 0);
    }

    getCount(): number {
        return this._items.length;
    }

    hasItemById(id: string): boolean {
        return this._items.some(i => i.id === id);
    } 
}