class Course {
  constructor(title) { this.title = title; }
  describe() { return `Course: ${this.title}`; }
}
const course = new Course("JavaScript");
const describe = course.describe.bind(course);
console.log(describe());
console.log(Object.getPrototypeOf(course) === Course.prototype);
