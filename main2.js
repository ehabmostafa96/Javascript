var employee1 = {
    name : "Ahmed Khaled" ,
    age : 25 ,
    jobTitle : "Officer" ,
    isManager : false ,
    country : null ,
    city : null ,
    skills : ["Office" , "Teamwork" , "AI" , "Language"],
    salary : [7000 , 7200 , 7500],

}

var employee2 = {
    name : "Mohamed Saber" ,
    age : 24 ,
    jobTitle : "Accountant" ,
    isManager : false ,
    country : null ,
    city : null ,
    skills : ["Excel" , "PowerBI" , "AI" , "Language"],
    salary : [14000 , 16000 , 16300],

}

var employee3 = {
    name : "Sayed Ali" ,
    age : 22 ,
    jobTitle : "Sales" ,
    isManager : true ,
    country : null ,
    city : null ,
    skills : ["Management" , "Leadership" , "CMA" , "Language"],
    salary : [17000 , 18000 , 20500],

}
var student1 = 0
var student2 = 1
var student3 = 2
var allEmployees = ["employee1" , "employee2" , "employee3"]
var allStudents = ["student1" , "student2" , "student3"]
var total = employee1.salary[0] + employee1.salary[1] + employee1.salary[2]
var avg1 = [employee1.salary[0] + employee1.salary[1] + employee1.salary[2]] / employee1.salary.length
var avg2 = [employee2.salary[0] + employee2.salary[1] + employee2.salary[2]] / employee2.salary.length
var avg3 = [employee3.salary[0] + employee3.salary[1] + employee3.salary[2]] / employee3.salary.length

console.log(total)
console.log(allEmployees)
console.log(avg1)
console.log(avg2)
console.log(avg3)
console.log(employee1.name , employee1.jobTitle);
console.log(employee2.name , employee2.jobTitle);
console.log(employee3.name , employee3.jobTitle);
console.log(employee1.isManager);
console.log(employee2.isManager);
console.log(employee3.isManager);
console.log(employee1.skills.length);
console.log(employee2.skills.length);
console.log(employee3.skills.length);
console.log([employee1.salary[0] + employee1.salary[1] + employee1.salary[2]] / employee1.salary.length)
console.log([employee2.salary[0] + employee2.salary[1] + employee2.salary[2]] / employee2.salary.length)
console.log([employee3.salary[0] + employee3.salary[1] + employee3.salary[2]] / employee3.salary.length)
console.log(employee1.salary[0] + employee1.salary[1])
console.log(employee2.salary[0] + employee2.salary[1])
console.log(employee3.salary[0] + employee3.salary[1])
console.log(employee1.salary[0] + employee1.salary[1] + employee1.salary[2] + employee2.salary[0] + employee2.salary[1] + employee2.salary[2] + employee3.salary[0] + employee3.salary[1] + employee3.salary[2])
console.log(typeof employee1.name);
console.log(typeof employee1.age);
console.log(typeof employee1.jobTitle);
console.log(typeof employee1.isManager);
console.log(typeof employee1.country);
console.log(typeof employee1.city);
console.log(typeof employee1.skills);
console.log(typeof employee1.salary);
console.log(allStudents[0])
console.log(allStudents[1])
console.log(allStudents[2])

console.log ("My Name is" + " " + employee1.name + " " + "and" + " " + "I am" + " " + employee1.age + " " + "Years Old" + " " + "I work as" + " " + employee1.jobTitle + " " + " My salary is" + " " + employee1.salary[0] + " " + "I live in" + " " + employee1.city + " " + employee1.country + " " + "and I am a manager" + " " + employee1.isManager + " " + "my skills are" + " " + employee1.skills.length )
console.log ("My Name is" + " " + employee2.name + " " + "and" + " " + "I am" + " " + employee2.age + " " + "Years Old" + " " + "I work as" + " " + employee2.jobTitle + " " + " My salary is" + " " + employee2.salary[0] + " " + "I live in" + " " + employee2.city + " " + employee2.country + " " + "and I am a manager" + " " + employee2.isManager + " " + "my skills are" + " " + employee2.skills.length )
console.log ("My Name is" + " " + employee3.name + " " + "and" + " " + "I am" + " " + employee3.age + " " + "Years Old" + " " + "I work as" + " " + employee3.jobTitle + " " + " My salary is" + " " + employee3.salary[0] + " " + "I live in" + " " + employee3.city + " " + employee3.country + " " + "and I am a manager" + " " + employee3.isManager + " " + "my skills are" + " " + employee3.skills.length )