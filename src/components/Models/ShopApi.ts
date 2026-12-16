import { IApi } from "../../types";
import { IProductsListGet } from "../../types";
import { IOrderResult, IOrder } from "../../types";

export class ShopApi {
    protected _api: IApi;

    constructor(api: IApi) {
        this._api = api;
    }

    getProducts(): Promise<IProductsListGet> {
        return this._api.get('/product/');
    }

    createOrder(orderData: IOrder): Promise<IOrderResult> {
        return this._api.post("/order/", orderData);
    }
}