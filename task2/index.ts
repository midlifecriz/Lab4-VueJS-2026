interface IUser {
    name: string;
    age: number;

    hello(): void;
}

class User implements IUser {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    hello(): void {
        console.log(
            "Hi! My name is " +
            this.name +
            ". And I am " +
            this.age +
            " years old."
        );
    }
}

let user1: IUser = new User("Alex", 25);

user1.hello();

type UserType = {
    name: string;
    age: number;
    hello(): void;
};

class User2 implements UserType {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    hello(): void {
        console.log(
            "Hi! My name is " +
            this.name +
            ". And I am " +
            this.age +
            " years old."
        );
    }
}

let user2: UserType = new User2("John", 30);

user2.hello();

type Point = {
    x: number;
    y: number;
};

function distance(
    x1: number,
    y1: number,
    x2: number,
    y2: number
): number;

function distance(
    p1: Point,
    p2: Point
): number;

function distance(
    a: number | Point,
    b: number | Point,
    c?: number,
    d?: number
): number {

    if (
        typeof a === "number" &&
        typeof b === "number" &&
        typeof c === "number" &&
        typeof d === "number"
    ) {
        return Math.sqrt(
            (c - a) * (c - a) +
            (d - b) * (d - b)
        );
    }

    if (
        typeof a === "object" &&
        typeof b === "object"
    ) {
        return Math.sqrt(
            (b.x - a.x) * (b.x - a.x) +
            (b.y - a.y) * (b.y - a.y)
        );
    }

    return 0;
}

console.log(distance(0, 0, 3, 4));

console.log(
    distance(
        { x: 1, y: 1 },
        { x: 4, y: 5 }
    )
);

class TreeNode {
    value: number;
    left: TreeNode | null;
    right: TreeNode | null;

    constructor(value: number) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
    root: TreeNode | null;

    constructor() {
        this.root = null;
    }

    insert(value: number): void {
        const node = new TreeNode(value);

        if (this.root === null) {
            this.root = node;
            return;
        }

        let current: TreeNode | null = this.root;

        while (current !== null) {

            if (value < current.value) {

                if (current.left === null) {
                    current.left = node;
                    return;
                }

                current = current.left;
            }
            else {

                if (current.right === null) {
                    current.right = node;
                    return;
                }

                current = current.right;
            }
        }
    }

    search(value: number): boolean {
        let current: TreeNode | null = this.root;

        while (current !== null) {

            if (current.value === value) {
                return true;
            }

            if (value < current.value) {
                current = current.left;
            }
            else {
                current = current.right;
            }
        }

        return false;
    }

    change(oldValue: number, newValue: number): void {
        this.delete(oldValue);
        this.insert(newValue);
    }

    height(node: TreeNode | null = this.root): number {

        if (node === null) {
            return 0;
        }

        const leftHeight = this.height(node.left);
        const rightHeight = this.height(node.right);

        if (leftHeight > rightHeight) {
            return leftHeight + 1;
        }

        return rightHeight + 1;
    }

    delete(value: number): void {
        this.root = this.deleteNode(this.root, value);
    }

    deleteNode(
        node: TreeNode | null,
        value: number
    ): TreeNode | null {

        if (node === null) {
            return null;
        }

        if (value < node.value) {
            node.left = this.deleteNode(node.left, value);
            return node;
        }

        if (value > node.value) {
            node.right = this.deleteNode(node.right, value);
            return node;
        }

        if (node.left === null && node.right === null) {
            return null;
        }

        if (node.left === null) {
            return node.right;
        }

        if (node.right === null) {
            return node.left;
        }

        let min = node.right;

        while (min.left !== null) {
            min = min.left;
        }

        node.value = min.value;

        node.right = this.deleteNode(node.right, min.value);

        return node;
    }
}

const tree = new BinaryTree();

tree.insert(10);
tree.insert(5);
tree.insert(20);
tree.insert(15);

console.log(tree.search(20));

tree.change(20, 30);

console.log(tree.search(30));

tree.delete(10);

console.log(tree.height());

interface RoundPeg {
    getRadius(): number;
}

class RoundHole {
    radius: number;

    constructor(radius: number) {
        this.radius = radius;
    }

    fits(peg: RoundPeg): boolean {
        return peg.getRadius() <= this.radius;
    }
}

class RoundStick implements RoundPeg {
    radius: number;

    constructor(radius: number) {
        this.radius = radius;
    }

    getRadius(): number {
        return this.radius;
    }
}

class SquareStick {
    width: number;

    constructor(width: number) {
        this.width = width;
    }

    getWidth(): number {
        return this.width;
    }
}

class Adapter implements RoundPeg {
    square: SquareStick;

    constructor(square: SquareStick) {
        this.square = square;
    }

    getRadius(): number {
        return this.square.getWidth() * Math.sqrt(2) / 2;
    }
}

const hole = new RoundHole(10);

const round = new RoundStick(5);

const square = new SquareStick(10);

const adapter = new Adapter(square);

console.log(hole.fits(round));

console.log(hole.fits(adapter));

interface Strategy {
    execute(a: number, b: number): number;
}

class AddStrategy implements Strategy {

    execute(a: number, b: number): number {
        return a + b;
    }
}

class MultiplyStrategy implements Strategy {

    execute(a: number, b: number): number {
        return a * b;
    }
}

class Context {
    strategy: Strategy;

    constructor(strategy: Strategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: Strategy): void {
        this.strategy = strategy;
    }

    run(a: number, b: number): number {
        return this.strategy.execute(a, b);
    }
}

const context = new Context(new AddStrategy());

console.log(context.run(2, 3));

context.setStrategy(new MultiplyStrategy());

console.log(context.run(2, 3));

interface Observer {
    update(message: string): void;
}

class UserObserver implements Observer {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    update(message: string): void {
        console.log(this.name + ": " + message);
    }
}

class Subject {
    observers: Observer[];

    constructor() {
        this.observers = [];
    }

    subscribe(observer: Observer): void {
        this.observers.push(observer);
    }

    notify(message: string): void {

        for (const observer of this.observers) {
            observer.update(message);
        }
    }
}

const subject = new Subject();

const obs1 = new UserObserver("Alex");
const obs2 = new UserObserver("John");

subject.subscribe(obs1);
subject.subscribe(obs2);

subject.notify("New message");
