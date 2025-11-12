import { Student } from './student.js';

class GraduateStudent extends Student {
    _thesisTopic;
    _isGraduated;

    constructor(name = "", age = 0, grade = 0, thesisTopic = "", isGraduated = false) {
        super(name, age, grade);
        this._thesisTopic = thesisTopic;
        this._isGraduated = isGraduated;
    }

    get thesisTopic() {
        return this._thesisTopic;
    }

    get isGraduated() {
        return this._isGraduated;
    }

    set thesisTopic(value) {
        if (typeof value === 'string') {
            this._thesisTopic = value;
        } else {
            console.error("Тема диплома должна быть строкой");
        }
    }

    set isGraduated(value) {
        if (typeof value === 'boolean') {
            this._isGraduated = value;
        } else {
            console.error("Статус выпускника должен быть boolean");
        }
    }

    show() {
        console.log("Информация о выпускнике:");
        console.log(`Имя: ${this._name}`);
        console.log(`Возраст: ${this._age}`);
        console.log(`Оценка: ${this._grade}`);
        console.log(`Тема диплома: ${this._thesisTopic}`);
        console.log(`Выпустился: ${this._isGraduated ? 'Да' : 'Нет'}`);
        console.log(`Статус: ${this._getStudentStatus()}`);
    }

    delete() {
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        console.log("Выпускник удален");
    }

    _getStudentStatus() {
        return this._isGraduated ? "Выпускник" : "Студент магистратуры";
    }

    static clone(graduateStudent) {
        return new GraduateStudent(
            graduateStudent._name,
            graduateStudent._age,
            graduateStudent._grade,
            graduateStudent._thesisTopic,
            graduateStudent._isGraduated
        );
    }
}

const graduateStudents = [
    new GraduateStudent("Иван Петров", 24, 92, "Машинное обучение в медицине", true),
    new GraduateStudent("Мария Сидорова", 23, 78, "Экологически чистые технологии", false)
];

graduateStudents[0].show();
graduateStudents[1].show();

export { GraduateStudent };