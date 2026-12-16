import './scss/styles.scss';
import { Products } from './components/Models/Products';
import { Cart } from './components/Models/Cart';
import { Buyer } from './components/Models/Buyer';
import { apiProducts } from './utils/data';
import { Api } from './components/base/Api';
import { ShopApi } from './components/Models/shopApi';
import { API_URL } from './utils/constants';

const productsServerModel = new Products();
const baseApi = new Api(API_URL);
const larekApi = new ShopApi(baseApi);

larekApi.getProducts().then((data) => {
    productsServerModel.setItems(data.items);
    console.log("Получили товары с сервера", productsServerModel.getItems());
}).catch((err) => {
    console.log("Ошибка при получении товаров: ", err);
});


// ТЕСТ - class Products

const productsModel = new Products();
const cartModel = new Cart();
const buyerModel = new Buyer();

productsModel.setItems(apiProducts.items); // Установка продуктов в класс-модель

console.log(`Массив товаров из каталога: `, productsModel.getItems()) // Массив товаров из каталога:  (4) [{…}, {…}, {…}, {…}]

productsModel.setPreview(productsModel.getItems()[0]);

console.log(`Товар из каталога: `, productsModel.getPreview()); // {id: '854cef69-976d-4c2a-a18c-2aa45046c390'....

// ТЕСТ - class Cart

cartModel.addItem(apiProducts.items[0]); // Добавить товары в корзину
cartModel.addItem(apiProducts.items[1]);

console.log(`Количество товаров в корзинe:`, cartModel.getCount()); // Количество товаров в корзинe: 2

console.log(`Массив товаров из корзины:`, cartModel.getItems()); // Массив товаров из корзины: (2) [{…}, {…}]

console.log(`Суммарная цена товаров из корзины:`, cartModel.getTotalCost()); // Суммарная цена товаров из корзины: 2200

console.log(`Есть ли товар в корзине с ID("854cef69-976d-4c2a-a18c-2aa45046c390")? :`, cartModel.hasItemById("854cef69-976d-4c2a-a18c-2aa45046c390")); // true

cartModel.removeItem(apiProducts.items[0]);

console.log(`Есть ли товар в корзине с ID("854cef69-976d-4c2a-a18c-2aa45046c390"), после того как мы его удалили через cartModel.removeItem? :`, cartModel.hasItemById("854cef69-976d-4c2a-a18c-2aa45046c390")); // false

cartModel.clearItems();

console.log("Очистили корзину, проверяем сколько товаров в корзине теперь: ", cartModel.getCount()) // 0

// ТЕСТ - class Buyer

console.log(`Получим пустые данные о покупателе: `, buyerModel.getUserInfo()); // {payment: '', email: '', phone: '', address: ''}

console.log(`Проведем валидацию данных покупателя: `, buyerModel.validate()); // {payment: 'Не выбран вид оплаты', email: 'Необходимо указать адрес электронной почты', phone: 'Необходимо указать номер телефона', address: 'Необходимо указать адрес доставки'}

buyerModel.setUserInfo({
    payment: "card",
    email: "test@test.com",
    phone: "+7900000000",
    address: "Test, 1"
}) // Заполним данные

console.log(`Возьмем заполненные данные о покупателе: `, buyerModel.getUserInfo()); // {payment: 'card', email: 'test@test.com', phone: '+7900000000', address: 'Test, 1'}

buyerModel.clearUserInfo();

console.log(`Очистили данные о покупателе, получим данные снова: `, buyerModel.getUserInfo()); // {payment: '', email: '', phone: '', address: ''}
