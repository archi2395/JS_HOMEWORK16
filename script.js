function Student(firstName, lastName, birthYear, grades) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.birthYear = birthYear;
    this.grades = grades;
    this.attendance = new Array(25);
    this.attendanceIndex = 0;
    this.getAge = function () {
        const currentYear = new Date().getFullYear();
        return currentYear - this.birthYear;
    };
    this.getAverageGrade = function () {
        const sum = this.grades.reduce(function (acc, grade) {
            return acc + grade;
        }, 0);
        return sum / this.grades.length;
    };
    this.present = function () {
        if (this.attendanceIndex < this.attendance.length) {
            this.attendance[this.attendanceIndex] = true;
            this.attendanceIndex++;
        } else {
            console.log("Масив відвідуваності заповнений");
        }
    };
    this.absent = function () {
        if (this.attendanceIndex < this.attendance.length) {
            this.attendance[this.attendanceIndex] = false;
            this.attendanceIndex++;
        } else {
            console.log("Масив відвідуваності заповнений");
        }
    };
    this.getAverageAttendance = function () {
        const visited = this.attendance
            .slice(0, this.attendanceIndex)
            .filter(function (item) {
                return item === true;
            }).length;
        return visited / this.attendanceIndex;
    };
    this.summary = function () {
        const avgGrade = this.getAverageGrade();
        const avgAttendance = this.getAverageAttendance();
        if (avgGrade > 90 && avgAttendance > 0.9) {
            return "Молодець!";
        } else if (avgGrade > 90 || avgAttendance > 0.9) {
            return "Добре, але можна краще";
        } else {
            return "Редиска!";
        }
    };
}
const student1 = new Student(
    "Іван",
    "Іванов",
    2003,
    [95, 92, 98, 91]
);
const student2 = new Student(
    "Петро",
    "Петренко",
    2002,
    [75, 80, 78, 82]
);
const student3 = new Student(
    "Максим",
    "Максименко",
    2004,
    [91, 89, 93, 88]
);
student1.present();
student1.present();
student1.present();

student2.present();
student2.absent();
student2.absent();

student3.present();
student3.present();
student3.absent();

console.log(student1.getAge());
console.log(student1.getAverageGrade());
console.log(student1.summary());

console.log(student2.getAge());
console.log(student2.getAverageGrade());
console.log(student2.summary());

console.log(student3.getAge());
console.log(student3.getAverageGrade());
console.log(student3.summary());