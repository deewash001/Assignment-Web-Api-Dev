// Question 1: Create a class Student with private properties name and age. Use a constructor to initialize them and a public method displayDetails() to display the student information.
{
  class Student {
    private name: string;
    private age: number;

    constructor(name: string, age: number) {
      this.name = name;
      this.age = age;
    }

    public displayDetails(): void {
      console.log(`Q1 -> Student Name: ${this.name}, Age: ${this.age}`);
    }
  }

  new Student("Diwash", 22).displayDetails();
}

// Question 2: Create a class BankAccount with a private property balance. Add methods deposit(amount) and withdraw(amount) to update the balance. Display the final balance.
{
  class BankAccount {
    private balance: number = 0;

    public deposit(amount: number): void {
      if (amount > 0) this.balance += amount;
    }

    public withdraw(amount: number): void {
      if (amount > 0 && amount <= this.balance) this.balance -= amount;
      else console.log("Q2 -> Insufficient balance or invalid amount");
    }

    public displayBalance(): void {
      console.log(`Q2 -> Final Balance: ${this.balance}`);
    }
  }

  const acc = new BankAccount();
  acc.deposit(1000);
  acc.withdraw(300);
  acc.displayBalance();
}

// Question 3: Create a class Employee with private properties name and salary. Create public methods to set and get the employee's salary.
{
  class Employee {
    private name: string;
    private salary: number;

    constructor(name: string, salary: number) {
      this.name = name;
      this.salary = salary;
    }

    public setSalary(salary: number): void {
      this.salary = salary;
    }

    public getSalary(): number {
      return this.salary;
    }
  }

  const emp = new Employee("John", 30000);
  emp.setSalary(35000);
  console.log(`Q3 -> Salary: ${emp.getSalary()}`);
}

// Question 4: Create a class Mobile with a private property price. Create a method setPrice() to update the price and getPrice() to return the price.
{
  class Mobile {
    private price: number = 0;

    public setPrice(price: number): void {
      this.price = price;
    }

    public getPrice(): number {
      return this.price;
    }
  }

  const m = new Mobile();
  m.setPrice(599);
  console.log(`Q4 -> Price: ${m.getPrice()}`);
}

// Question 5: Create a class Rectangle with private properties length and width. Add methods to set the dimensions and calculate the area.
{
  class Rectangle {
    private length: number = 0;
    private width: number = 0;

    public setDimensions(length: number, width: number): void {
      this.length = length;
      this.width = width;
    }

    public calculateArea(): number {
      return this.length * this.width;
    }
  }

  const r = new Rectangle();
  r.setDimensions(10, 5);
  console.log(`Q5 -> Area: ${r.calculateArea()}`);
}

// Question 6: Create a class PasswordManager with a private property password. Add a method checkPassword(input) that checks whether the entered password matches the stored password.
{
  class PasswordManager {
    private password: string;

    constructor(password: string) {
      this.password = password;
    }

    public checkPassword(input: string): boolean {
      return input === this.password;
    }
  }

  const pm = new PasswordManager("secret123");
  console.log(`Q6 -> Correct password? ${pm.checkPassword("secret123")}`);
  console.log(`Q6 -> Wrong password?   ${pm.checkPassword("abc")}`);
}

// Question 7: Create a class Product with a private property stock. Add methods addStock(quantity) and sellProduct(quantity). Do not allow the stock to become negative.
{
  class Product {
    private stock: number = 0;

    public addStock(quantity: number): void {
      if (quantity > 0) this.stock += quantity;
    }

    public sellProduct(quantity: number): void {
      if (quantity > 0 && quantity <= this.stock) {
        this.stock -= quantity;
      } else {
        console.log("Q7 -> Not enough stock to sell");
      }
    }

    public getStock(): number {
      return this.stock;
    }
  }

  const p = new Product();
  p.addStock(50);
  p.sellProduct(20);
  p.sellProduct(100); // not allowed
  console.log(`Q7 -> Stock left: ${p.getStock()}`);
}

// Question 8: Create a class Person with a private property age. Add a method setAge(age) that only accepts ages between 1 and 100 and a method getAge() to return the age.
{
  class Person {
    private age: number = 1;

    public setAge(age: number): void {
      if (age >= 1 && age <= 100) this.age = age;
      else console.log("Q8 -> Invalid age (must be between 1 and 100)");
    }

    public getAge(): number {
      return this.age;
    }
  }

  const p = new Person();
  p.setAge(25);
  p.setAge(150); // rejected
  console.log(`Q8 -> Age: ${p.getAge()}`);
}

/* ========================================================================
   SECTION 2: INHERITANCE (Questions 9 - 16)
   ======================================================================== */

// Question 9: Create a parent class Animal with a property name and a method eat(). Create a child class Dog that inherits from Animal and has an additional method bark().
{
  class Animal {
    constructor(public name: string) {}

    eat(): void {
      console.log(`Q9 -> ${this.name} is eating`);
    }
  }

  class Dog extends Animal {
    bark(): void {
      console.log(`Q9 -> ${this.name} says Woof!`);
    }
  }

  const d = new Dog("Buddy");
  d.eat();
  d.bark();
}

// Question 10: Create a parent class Person with properties name and age. Create a child class Student that adds a property studentId.
{
  class Person {
    constructor(public name: string, public age: number) {}
  }

  class Student extends Person {
    constructor(name: string, age: number, public studentId: number) {
      super(name, age);
    }
  }

  const s = new Student("Maila", 27, 911);
  console.log(`Q10 -> ${s.name}, ${s.age}, ID: ${s.studentId}`);
}

// Question 11: Create a parent class Vehicle with properties brand and speed. Create a child class Car with an additional property numberOfDoors.
{
  class Vehicle {
    constructor(public brand: string, public speed: number) {}
  }

  class Car extends Vehicle {
    constructor(brand: string, speed: number, public numberOfDoors: number) {
      super(brand, speed);
    }
  }

  const c = new Car("Toyota", 180, 4);
  console.log(`Q11 -> ${c.brand}, ${c.speed} km/h, ${c.numberOfDoors} doors`);
}

// Question 12: Create a parent class Employee with properties name and salary. Create a child class Manager with an additional property department.
{
  class Employee {
    constructor(public name: string, public salary: number) {}
  }

  class Manager extends Employee {
    constructor(name: string, salary: number, public department: string) {
      super(name, salary);
    }
  }

  const m = new Manager("Sara", 80000, "Sales");
  console.log(`Q12 -> ${m.name}, ${m.salary}, Dept: ${m.department}`);
}

// Question 13: Create a parent class Shape with a method display(). Create child classes Circle and Square that inherit from Shape.
{
  class Shape {
    display(): void {
      console.log("Q13 -> This is a shape");
    }
  }

  class Circle extends Shape {}
  class Square extends Shape {}

  new Circle().display();
  new Square().display();
}

// Question 14: Create a parent class Device with a method turnOn(). Create child classes Laptop and Mobile that inherit from Device.
{
  class Device {
    turnOn(): void {
      console.log("Q14 -> Device is turned on");
    }
  }

  class Laptop extends Device {}
  class Mobile extends Device {}

  new Laptop().turnOn();
  new Mobile().turnOn();
}

// Question 15: Create a parent class Account with a property accountHolder. Create child classes SavingsAccount and CurrentAccount, each with their own additional property.
{
  class Account {
    constructor(public accountHolder: string) {}
  }

  class SavingsAccount extends Account {
    constructor(accountHolder: string, public interestRate: number) {
      super(accountHolder);
    }
  }

  class CurrentAccount extends Account {
    constructor(accountHolder: string, public overdraftLimit: number) {
      super(accountHolder);
    }
  }

  const sa = new SavingsAccount("Alice", 4.5);
  const ca = new CurrentAccount("Bob", 5000);
  console.log(`Q15 -> ${sa.accountHolder}, Interest Rate: ${sa.interestRate}%`);
  console.log(`Q15 -> ${ca.accountHolder}, Overdraft Limit: ${ca.overdraftLimit}`);
}

// Question 16: Create a parent class Food with properties name and price. Create a child class Pizza with an additional property size. Use super() to initialize the parent properties.
{
  class Food {
    name: string;
    price: number;

    constructor(name: string, price: number) {
      this.name = name;
      this.price = price;
    }
  }

  class Pizza extends Food {
    size: string;

    constructor(name: string, price: number, size: string) {
      super(name, price); // initialize parent properties
      this.size = size;
    }
  }

  const pz = new Pizza("Margherita", 12, "Large");
  console.log(`Q16 -> ${pz.name}, $${pz.price}, Size: ${pz.size}`);
}

/* ========================================================================
   SECTION 3: POLYMORPHISM / METHOD OVERRIDING (Questions 17 - 24)
   ======================================================================== */

// Question 17: Create a parent class Animal with a method makeSound(). Create child classes Dog and Cat that override the method with different sounds.
{
  class Animal {
    makeSound(): void {
      console.log("Q17 -> Some generic animal sound");
    }
  }

  class Dog extends Animal {
    makeSound(): void {
      console.log("Q17 -> Dog: Woof!");
    }
  }

  class Cat extends Animal {
    makeSound(): void {
      console.log("Q17 -> Cat: Meow!");
    }
  }

  new Dog().makeSound();
  new Cat().makeSound();
}

// Question 18: Create a parent class Shape with a method calculateArea(). Create child classes Circle and Rectangle that implement their own area calculation.
{
  class Shape {
    calculateArea(): number {
      return 0;
    }
  }

  class Circle extends Shape {
    constructor(private radius: number) {
      super();
    }
    calculateArea(): number {
      return Math.PI * this.radius * this.radius;
    }
  }

  class Rectangle extends Shape {
    constructor(private length: number, private width: number) {
      super();
    }
    calculateArea(): number {
      return this.length * this.width;
    }
  }

  console.log(`Q18 -> Circle Area: ${new Circle(5).calculateArea().toFixed(2)}`);
  console.log(`Q18 -> Rectangle Area: ${new Rectangle(4, 6).calculateArea()}`);
}

// Question 19: Create a parent class Vehicle with a method move(). Create child classes Car, Bike, and Airplane that override the method.
{
  class Vehicle {
    move(): void {
      console.log("Q19 -> Vehicle is moving");
    }
  }

  class Car extends Vehicle {
    move(): void {
      console.log("Q19 -> Car drives on the road");
    }
  }

  class Bike extends Vehicle {
    move(): void {
      console.log("Q19 -> Bike is pedaled/ridden on the road");
    }
  }

  class Airplane extends Vehicle {
    move(): void {
      console.log("Q19 -> Airplane flies in the sky");
    }
  }

  [new Car(), new Bike(), new Airplane()].forEach((v) => v.move());
}

// Question 20: Create a parent class Employee with a method calculateSalary(). Create child classes FullTimeEmployee and PartTimeEmployee that calculate salaries differently.
{
  class Employee {
    calculateSalary(): number {
      return 0;
    }
  }

  class FullTimeEmployee extends Employee {
    constructor(private monthlySalary: number) {
      super();
    }
    calculateSalary(): number {
      return this.monthlySalary;
    }
  }

  class PartTimeEmployee extends Employee {
    constructor(private hoursWorked: number, private hourlyRate: number) {
      super();
    }
    calculateSalary(): number {
      return this.hoursWorked * this.hourlyRate;
    }
  }

  console.log(`Q20 -> Full-time salary: ${new FullTimeEmployee(50000).calculateSalary()}`);
  console.log(`Q20 -> Part-time salary: ${new PartTimeEmployee(80, 200).calculateSalary()}`);
}

// Question 21: Create a parent class Payment with a method pay(). Create child classes CashPayment, CardPayment, and OnlinePayment that override the method.
{
  class Payment {
    pay(): void {
      console.log("Q21 -> Processing payment");
    }
  }

  class CashPayment extends Payment {
    pay(): void {
      console.log("Q21 -> Paid using Cash");
    }
  }

  class CardPayment extends Payment {
    pay(): void {
      console.log("Q21 -> Paid using Card");
    }
  }

  class OnlinePayment extends Payment {
    pay(): void {
      console.log("Q21 -> Paid using Online Banking");
    }
  }

  [new CashPayment(), new CardPayment(), new OnlinePayment()].forEach((p) => p.pay());
}

// Question 22: Create a parent class Notification with a method send(). Create child classes EmailNotification and SMSNotification that implement different sending messages.
{
  class Notification {
    send(): void {
      console.log("Q22 -> Sending notification");
    }
  }

  class EmailNotification extends Notification {
    send(): void {
      console.log("Q22 -> Sending an Email notification");
    }
  }

  class SMSNotification extends Notification {
    send(): void {
      console.log("Q22 -> Sending an SMS notification");
    }
  }

  new EmailNotification().send();
  new SMSNotification().send();
}

// Question 23: Create a class Printer with a method print(). Create child classes ColorPrinter and BlackAndWhitePrinter that override the method.
{
  class Printer {
    print(): void {
      console.log("Q23 -> Printing document");
    }
  }

  class ColorPrinter extends Printer {
    print(): void {
      console.log("Q23 -> Printing in full color");
    }
  }

  class BlackAndWhitePrinter extends Printer {
    print(): void {
      console.log("Q23 -> Printing in black and white");
    }
  }

  new ColorPrinter().print();
  new BlackAndWhitePrinter().print();
}

// Question 24: Create a parent class Instrument with a method play(). Create child classes Guitar, Piano, and Drum that override the method.
{
  class Instrument {
    play(): void {
      console.log("Q24 -> Playing an instrument");
    }
  }

  class Guitar extends Instrument {
    play(): void {
      console.log("Q24 -> Strumming the guitar");
    }
  }

  class Piano extends Instrument {
    play(): void {
      console.log("Q24 -> Playing the piano keys");
    }
  }

  class Drum extends Instrument {
    play(): void {
      console.log("Q24 -> Beating the drum");
    }
  }

  [new Guitar(), new Piano(), new Drum()].forEach((i) => i.play());
}

/* ========================================================================
   SECTION 4: ABSTRACTION (Questions 25 - 32)
   ======================================================================== */

// Question 25: Create an abstract class Shape with an abstract method calculateArea(). Create a child class Circle that implements the method.
{
  abstract class Shape {
    abstract calculateArea(): number;
  }

  class Circle extends Shape {
    constructor(private radius: number) {
      super();
    }
    calculateArea(): number {
      return Math.PI * this.radius ** 2;
    }
  }

  console.log(`Q25 -> Circle Area: ${new Circle(7).calculateArea().toFixed(2)}`);
}

// Question 26: Create an abstract class Animal with an abstract method makeSound(). Create child classes Dog and Cat with their own implementations.
{
  abstract class Animal {
    abstract makeSound(): void;
  }

  class Dog extends Animal {
    makeSound(): void {
      console.log("Q26 -> Dog: Woof!");
    }
  }

  class Cat extends Animal {
    makeSound(): void {
      console.log("Q26 -> Cat: Meow!");
    }
  }

  new Dog().makeSound();
  new Cat().makeSound();
}

// Question 27: Create an abstract class Vehicle with an abstract method start() and a normal method stop(). Create a child class Car.
{
  abstract class Vehicle {
    abstract start(): void;

    stop(): void {
      console.log("Q27 -> Vehicle stopped");
    }
  }

  class Car extends Vehicle {
    start(): void {
      console.log("Q27 -> Car started");
    }
  }

  const car = new Car();
  car.start();
  car.stop();
}

// Question 28: Create an abstract class Employee with an abstract method calculateSalary(). Create child classes FullTimeEmployee and PartTimeEmployee.
{
  abstract class Employee {
    abstract calculateSalary(): number;
  }

  class FullTimeEmployee extends Employee {
    constructor(private monthlySalary: number) {
      super();
    }
    calculateSalary(): number {
      return this.monthlySalary;
    }
  }

  class PartTimeEmployee extends Employee {
    constructor(private hours: number, private rate: number) {
      super();
    }
    calculateSalary(): number {
      return this.hours * this.rate;
    }
  }

  console.log(`Q28 -> Full-time: ${new FullTimeEmployee(45000).calculateSalary()}`);
  console.log(`Q28 -> Part-time: ${new PartTimeEmployee(60, 150).calculateSalary()}`);
}

// Question 29: Create an abstract class Payment with an abstract method processPayment(amount). Create child classes CashPayment and CardPayment.
{
  abstract class Payment {
    abstract processPayment(amount: number): void;
  }

  class CashPayment extends Payment {
    processPayment(amount: number): void {
      console.log(`Q29 -> Paid ${amount} in cash`);
    }
  }

  class CardPayment extends Payment {
    processPayment(amount: number): void {
      console.log(`Q29 -> Paid ${amount} by card`);
    }
  }

  new CashPayment().processPayment(500);
  new CardPayment().processPayment(1200);
}

// Question 30: Create an abstract class Appliance with an abstract method operate() and a normal method turnOff(). Create child classes Fan and WashingMachine.
{
  abstract class Appliance {
    abstract operate(): void;

    turnOff(): void {
      console.log("Q30 -> Appliance turned off");
    }
  }

  class Fan extends Appliance {
    operate(): void {
      console.log("Q30 -> Fan is rotating");
    }
  }

  class WashingMachine extends Appliance {
    operate(): void {
      console.log("Q30 -> Washing machine is washing clothes");
    }
  }

  const fan = new Fan();
  fan.operate();
  fan.turnOff();

  const wm = new WashingMachine();
  wm.operate();
  wm.turnOff();
}

// Question 31: Create an abstract class Account with an abstract method calculateInterest(). Create child classes SavingsAccount and FixedDepositAccount with different interest calculations.
{
  abstract class Account {
    constructor(protected balance: number) {}
    abstract calculateInterest(): number;
  }

  class SavingsAccount extends Account {
    // simple interest at 4% per year
    calculateInterest(): number {
      return this.balance * 0.04;
    }
  }

  class FixedDepositAccount extends Account {
    constructor(balance: number, private years: number) {
      super(balance);
    }
    // 7% per year for the given number of years
    calculateInterest(): number {
      return this.balance * 0.07 * this.years;
    }
  }

  console.log(`Q31 -> Savings interest: ${new SavingsAccount(10000).calculateInterest()}`);
  console.log(`Q31 -> Fixed deposit interest: ${new FixedDepositAccount(10000, 3).calculateInterest()}`);
}

// Question 32: Create an abstract class Game with an abstract method start(). Create child classes FootballGame and CricketGame that implement the method.
{
  abstract class Game {
    abstract start(): void;
  }

  class FootballGame extends Game {
    start(): void {
      console.log("Q32 -> Football game started: 11 players per team");
    }
  }

  class CricketGame extends Game {
    start(): void {
      console.log("Q32 -> Cricket game started: toss and first innings begin");
    }
  }

  new FootballGame().start();
  new CricketGame().start();
}

/* ========================================================================
   SECTION 5: INTERFACES (Questions 33 - 40)
   ======================================================================== */

// Question 33: Create an interface StudentDetails with properties name, age, and address. Create an object that follows the interface.
{
  interface StudentDetails {
    name: string;
    age: number;
    address: string;
  }

  const student: StudentDetails = {
    name: "Bandhana",
    age: 21,
    address: "Dhading, Nepal",
  };

  console.log(`Q33 -> ${student.name}, ${student.age}, ${student.address}`);
}

// Question 34: Create an interface EmployeeDetails with properties id, name, and salary. Create a class Employee that implements the interface.
{
  interface EmployeeDetails {
    id: number;
    name: string;
    salary: number;
  }

  class Employee implements EmployeeDetails {
    constructor(public id: number, public name: string, public salary: number) {}
  }

  const e = new Employee(1, "Kalu", 15000);
  console.log(`Q34 -> ID: ${e.id}, Name: ${e.name}, Salary: ${e.salary}`);
}

// Question 35: Create an interface Vehicle with properties brand and speed and a method start(). Create a class Car that implements the interface.
{
  interface Vehicle {
    brand: string;
    speed: number;
    start(): void;
  }

  class Car implements Vehicle {
    constructor(public brand: string, public speed: number) {}

    start(): void {
      console.log(`Q35 -> ${this.brand} car started, top speed ${this.speed} km/h`);
    }
  }

  new Car("Honda", 200).start();
}

// Question 36: Create an interface Shape with a method calculateArea(). Create a class Rectangle that implements the interface.
{
  interface Shape {
    calculateArea(): number;
  }

  class Rectangle implements Shape {
    constructor(private length: number, private width: number) {}

    calculateArea(): number {
      return this.length * this.width;
    }
  }

  console.log(`Q36 -> Rectangle Area: ${new Rectangle(8, 3).calculateArea()}`);
}

// Question 37: Create an interface Payment with a method pay(amount: number). Create classes CashPayment and CardPayment that implement the interface.
{
  interface Payment {
    pay(amount: number): void;
  }

  class CashPayment implements Payment {
    pay(amount: number): void {
      console.log(`Q37 -> Paid ${amount} using Cash`);
    }
  }

  class CardPayment implements Payment {
    pay(amount: number): void {
      console.log(`Q37 -> Paid ${amount} using Card`);
    }
  }

  new CashPayment().pay(250);
  new CardPayment().pay(900);
}

// Question 38: Create an interface Animal with a method makeSound(). Create classes Dog and Cat that implement the interface.
{
  interface Animal {
    makeSound(): void;
  }

  class Dog implements Animal {
    makeSound(): void {
      console.log("Q38 -> Dog: Woof!");
    }
  }

  class Cat implements Animal {
    makeSound(): void {
      console.log("Q38 -> Cat: Meow!");
    }
  }

  new Dog().makeSound();
  new Cat().makeSound();
}

// Question 39: Create an interface User with properties username and email and a method displayDetails(). Create a class Admin that implements the interface and adds an extra property role.
{
  interface User {
    username: string;
    email: string;
    displayDetails(): void;
  }

  class Admin implements User {
    role: string;

    constructor(public username: string, public email: string, role: string) {
      this.role = role;
    }

    displayDetails(): void {
      console.log(`Q39 -> Username: ${this.username}, Email: ${this.email}, Role: ${this.role}`);
    }
  }

  new Admin("admin01", "admin@example.com", "Super Admin").displayDetails();
}

// Question 40: Create an interface Device with properties brand and model and a method turnOn(). Create classes Laptop and Mobile that implement the interface.
{
  interface Device {
    brand: string;
    model: string;
    turnOn(): void;
  }

  class Laptop implements Device {
    constructor(public brand: string, public model: string) {}

    turnOn(): void {
      console.log(`Q40 -> Laptop ${this.brand} ${this.model} is booting up`);
    }
  }

  class Mobile implements Device {
    constructor(public brand: string, public model: string) {}

    turnOn(): void {
      console.log(`Q40 -> Mobile ${this.brand} ${this.model} is powering on`);
    }
  }

  new Laptop("Dell", "XPS 13").turnOn();
  new Mobile("Samsung", "Galaxy S24").turnOn();
}