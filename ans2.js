function Student(name, batch, marks) {
    this.name = name;
    this.batch = batch;
    this.marks = marks
}

Student.prototype.getAverage = function() {
    let total = 0;
    // for(let i = 0; i<this.marks.length; i++) {
    //     total += marks[i]
    // }
    // return totla/this.marks.length;
    let len = 0;
    for(let i in this.marks) {
        total += this.marks[i]
        len++;
    }
    return total/len;
}

Student.prototype.getGrade = function() {
    let avg = this.getAverage();
    if(avg >= 85) {
        return "A";
    }
    else if(avg >= 70) {
        return "B";
    }
    else if(avg >= 50) {
        return "C";
    }
    else {
        return "F";
    }
}

Student.prototype.addMarks = function(subject, score) {
    this.marks[subject] = score
}

Student.prototype.getDetails = function() {
    // Student s = new Student(this.name, this.batch, this.marks)
    // return s;
    return {
        name: this.name,
        batch: this.batch,
        marks: this.marks
    }
}

const s1 = new Student(
  "Aman",
  "SST-2029",
  {
    javascript: 80,
    react: 75,
    node: 90
  }
);

console.log(s1.getAverage());
console.log(s1.getGrade());

// console.log(s1.getAverage === s2.getAverage);