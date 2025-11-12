import { Student } from './index_p.js';
import { GraduateStudent } from './index_np.js';

console.log("=== РОДИТЕЛЬСКИЙ КЛАСС Student ===");
const student1 = new Student("Алексей", 20, 85);
const student2 = new Student("Екатерина", 21, 90);

student1.show();
student2.show();

console.log("\n=== ДОЧЕРНИЙ КЛАСС GraduateStudent ===");
const graduateStudents = [
    new GraduateStudent("Иван Петров", 24, 92, "Машинное обучение в медицине", true),
    new GraduateStudent("Мария Сидорова", 23, 78, "Экологически чистые технологии", false)
];

graduateStudents[0].show();
graduateStudents[1].show();

export { Student, GraduateStudent };