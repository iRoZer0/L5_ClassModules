class Student {
    _name;
    _age;
    _grade;

    constructor(name = "", age = 0, grade = 0) {
        this._name = name;
        this._age = age;
        this._grade = grade;
    }

    get name() {
        return this._name;
    }

    get age() {
        return this._age;
    }

    get grade() {
        return this._grade;
    }

    set name(value) {
        if (typeof value === 'string') {
            this._name = value;
        } else {
            console.error("Имя должно быть строкой");
        }
    }

    set age(value) {
        if (typeof value === 'number' && value >= 0) {
            this._age = value;
        } else {
            console.error("Возраст должен быть положительным числом");
        }
    }

    set grade(value) {
        if (typeof value === 'number' && value >= 0 && value <= 100) {
            this._grade = value;
        } else {
            console.error("Оценка должна быть числом от 0 до 100");
        }
    }

    show() {
        console.log("Информация о студенте:");
        console.log(`Имя: ${this._name}`);
        console.log(`Возраст: ${this._age}`);
        console.log(`Оценка: ${this._grade}`);
        console.log(`Средний балл: ${this._calculateGPA()}`);
    }

    delete() {
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        console.log("Студент удален");
    }

    copy() {
        return this;
    }

    _calculateGPA() {
        return (this._grade / 100) * 4.0;
    }

    static clone(student) {
        return new Student(student._name, student._age, student._grade);
    }
}