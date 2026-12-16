import { IBuyer, TPayment } from "../../types";

export class Buyer {
    protected _paymentMethod: TPayment = "";
    protected _email: string = "";
    protected _phone: string = "";
    protected _address: string = "";

    constructor(user: Partial<IBuyer> = {}) {
        this.setUserInfo(user);
    }

    setUserInfo(info: Partial<IBuyer>) {
        if (info.payment !== undefined) this._paymentMethod = info.payment;
        if (info.email !== undefined) this._email = info.email;
        if (info.phone !== undefined) this._phone = info.phone;
        if (info.address !== undefined) this._address = info.address;
    }

    getUserInfo(): IBuyer {
        return {
            payment: this._paymentMethod,
            email: this._email,
            phone: this._phone,
            address: this._address
        }
    }

    clearUserInfo(): void {
        this._paymentMethod = "";
        this._email = "";
        this._phone = "";
        this._address = "";
    }

    validate() {
        const errors = [];
        
        if (!this._paymentMethod.trim()) {
            errors.push(["payment", "Не выбран вид оплаты"]);
        }
        if (!this._email.trim()) {
            errors.push(["email", "Необходимо указать адрес электронной почты"]);
        }
        if (!this._phone.trim()) {
            errors.push(["phone", "Необходимо указать номер телефона"]);
        }
        if (!this._address.trim()) {
            errors.push(["address", "Необходимо указать адрес доставки"]);
        }

        return Object.fromEntries(errors);
    }
}