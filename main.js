class CoffeeHub {
    constructor() {
        if (CoffeeHub.instance) return CoffeeHub.instance;
        this.orders = [];
        CoffeeHub.instance = this;
    }

    add(order) {
        this.orders.push(order);
    }

    list() {
        return this.orders;
    }

    clear() {
        this.orders = [];
    }
}

const coffeeHub = new CoffeeHub();

function logger(fn) {
    return function(...args) {
        console.log(`>> Executing ${fn.name} with:`, args);
        const result = fn.apply(this, args);
        console.log(`<< Result:`, result);
        return result;
    };
}

coffeeHub.add = logger(coffeeHub.add);

class LegacyPrinter {
    oldPrint(text) {
        console.log('LEGACY:', text);
    }
}

class Printer {
    constructor(oldPrinter) {
        this.oldPrinter = oldPrinter;
    }

    print(msg) {
        this.oldPrinter.oldPrint(msg);
    }
}

const printer = new Printer(new LegacyPrinter());

class BeverageFactory {
    static create(type, size) {
        const beverage = { type, size };
        coffeeHub.add(beverage);
        return beverage;
    }
}

const espresso = BeverageFactory.create('espresso', 'small');
const latte = BeverageFactory.create('latte', 'large');
const cappuccino = BeverageFactory.create('cappuccino', 'medium');

console.log('Current orders:', coffeeHub.list());

coffeeHub.list().forEach(item => {
    printer.print(`Drink: ${item.type}, Size: ${item.size}`);
});

function addTopping(topping) {
    return function(drink) {
        return { ...drink, topping };
    };
}

function addCinnamon(drink) {
    return { ...drink, topping: 'cinnamon' };
}

let specialLatte = BeverageFactory.create('latte', 'large');
specialLatte = addTopping('caramel')(specialLatte);
specialLatte = addCinnamon(specialLatte);

coffeeHub.add(specialLatte);

console.log('All orders with extras:', coffeeHub.list());
coffeeHub.list().forEach(item => {
    printer.print(`Drink: ${item.type}, Size: ${item.size}, Topping: ${item.topping || 'none'}`);
});
