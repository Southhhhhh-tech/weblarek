import { IProduct } from "../../types";

export class Products {
    protected _items: IProduct[] = [];
    protected _previewItem: IProduct | null = null;
    
    getItems(): IProduct[] {
        return this._items;
    }

    setItems(items: IProduct[]): void {
        this._items = items;
    }

    getItemById(id: string): IProduct | undefined {
        return this._items.find((item) => item.id === id);
    }

    setPreview(item: IProduct): void {
        this._previewItem = item;
    }

    getPreview(): IProduct | null {
        return this._previewItem;
    }
}