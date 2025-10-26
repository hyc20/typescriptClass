// class Person {
//   name : string;
//   // constructor (name: string){
//   //   console.log( `Person 생성지: `+name)
//   //   this.name = name;
//   // }

// }

// class Person {
//   name: string = 'hong'; 
//   age : number = 22;
  // constructor(name: string, age:number){
  //   this.name = name;
  //   this.age = age;
  // }
//}


// class Person {
//   name: string=  'hong';
//   //age : number; //strict 설정 값 자동 생성 
// }
// const p1 : Person = new Person();
// const p1  = new Person();
// console.log(p1);

//const p1  = new Person('hong');

// class Person {
//   name: string=  'hong';
//   age! : number;//프로퍼티를 선언하는 곳 또는 생성자에서 값을 할당하지 않는 경우 
//                   !기호로 값을 할당하는 작업이 필요하다는 표시 
// }

// const p1  = new Person();
// console.log(p1);
// p1.age = 20;//! 기호를 갖는 프로퍼티에 값 할당
// console.log(p1.age);

// class Person {
//   name: string=  'hong';
//   age : number;
//   constructor (age : number){
//     this.age = age;
//   }
// }
// const p1 : Person = new Person(20);
// console.log(p1);
// console.log(p1.age);
// console.log(p1.name);
// class Person {
//   name : string = 'hong';
//  age : number;//접근 제어자는 public이 디폴트 
  //javascript에서 private를 지원하지 않아 프로퍼티나 메소드 앞예 _를 붙여서 사용했다

 // constructor(age? : number){//생성자에 async를 설정할 수 없다
//     if(age === undefined){
//       this.age = 20;
//     }else{
//       this.age =age;
//     }
//   }
// }
// const p1 : Person = new Person();
// const p2 : Person = new Person(44);

// console.log(p1);
// console.log(p1.age);

// console.log(p2);
// console.log(p2.age);
//class Person {

  // name : string;
  // age : number;
  // public constructor(name:string, age : number){
  //   this.name =name;
  //   this.age = age;
  // }  

  //멤버 변수 선언하지 않고 매개변수 생성자 만드는 방법
  //public constructor(private _name:string, private _age : number){

  //}
  // public getName(){
  //   return this.name;
  // }
  // get name(){
  //   console.log("get name");
  //   return this._name;
  // }
  // public setName(name : string){
  //   this.name = name;
  // }
//   set name(n : string){
//     console.log("set name");
//     this._name = n;
//   }
// }
// const p1 = new Person('hong', 30);
// console.log(p1.name); //getter
// console.log();
// p1.name ="yongchun" //setter
// console.log();
// console.log(p1.name);//getter


// class Person {
//   public readonly name: string = "Hong"
  // private readonly conuntry : string = "Korea";
  //   private readonly conuntry : string;

  // public constructor(private _name:string, private _age : number){
  //   this.conuntry = "Korea";
  // } 
  // hello(){
  //   this.conuntry ='China';//readonly 때문에 클래스 내부에서도 변경 불가능
  // }
//}
// const p1 = new Person('hong', 30);
// console.log(p1.name); //getter
//console.log();
//p1.name ="yongchun" //readonly 키워드 붙어 있기 때문에 set 불가능
// console.log();
// console.log(p1.name);//getter

//class => object
//a반 {hong : 'male', jade:'male'}
//b반 {chloe: 'female', alex: 'male', anna: 'female'}
//index signature
//class Student {
  // [index: string] : string;
  //[index: string] : "male" | "female"; //다른 값을 가질 수 없도록 male female로 값을 한정
  // mark : "male" = "male";
//}
// const a = new Student();
// a.hong = "male";
// a.jade = "male";
// console.log(a);
// const b = new Student();
// b.chloe = "female";
// b.alex = "male";
// b.anna = "female";
// console.log(b);

//static 
// class Person {
//   public static CITY = "Seoul";
//   public static hello (){
//     console.log('hello~~');
//   };
//   public static change (){
//     Person.CITY = "LA";
//   };
// };
// const p1 = new Person();
// Person.hello();
// console.log(Person.CITY);
// Person.change();
// console.log(Person.CITY);

//singleton
// class ClassName{
//   private static instance : ClassName | null = null;

//   public static getInstance(): ClassName {
//     if(ClassName.instance === null){
//       ClassName.instance =  new ClassName();  
//     }
//     return ClassName.instance;
//   };

//   private constructor(){

//   }
// }
// const a = ClassName.getInstance();
// const b = ClassName.getInstance();
// console.log(a);
// console.log(b);
// console.log(a===b);

//상속
// class Parent {
//   constructor(protected _name: string, private _age: number){

//   };
//   public print():void {
//     console.log(`이름은 ${this._name}이고 나이는 ${this._age}`);
//   };
//   protected printName(): void {
//     console.log(this._name, this._age);
//   }
// };

// const p = new Parent('hong',20);
// p.print();

//class Child extends Parent {
  // public _name : string = "Hong jr"
//   public gender : string = "male";
//   constructor(age: number){
//     super("Hong jr", age);
//     this.printName();
//   }
// };
// const c = new Child("Son", 5);
// console.log(c._name);//override
// const c = new Child(5);
// c.gender = "female";
// console.log(c.gender);
// c.print();

//추상 클래스 abstract class
abstract class AbstractPerson {
  protected _name : string = "hong";

  abstract setName(name : string): void;//추상 클래스의 메소드는 선언부만 있다
}
//new AbstractPerson();//추상클래스는 객체 생성 불가
class Person extends AbstractPerson {
  
  setName(name : string): void {
    this._name = name;
  }
};
const p = new Person();
p.setName("hong");


