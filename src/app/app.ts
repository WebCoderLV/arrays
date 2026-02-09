import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  ngOnInit() {
    this.spliceDemo();
  }

  spliceDemo() {
    let fruits = ['Apple', 'Banana', 'Orange', 'Grapes', 'Mango', 'Pineapple', 'Orange'];
    let filtered = fruits
      .join(', ')
      .split(', ')
      .filter((f) => f !== 'Orange');
    console.log(filtered);
  }

  // arrayDemo() {
  // let numbers: number[] = [];
  // let strings: string[] = [];
  // let booleans: boolean[] = [];
  // const numbers = [1, 2, 3];
  // const strings = ['one', 'two', 'three'];
  // const booleans = [true, false];
  // this.output.set({
  //   numbers,
  //   strings,
  //   booleans,
  // });
  // }

  // let numbers = [1, 2, 3, 4, 5];
  // numbers.reduce((acc, x) => acc + x, 0); // 15

  // let numbers: number[] = [];
  // let strings: string[] = [];
  // let booleans: boolean[] = [];

  // numbers: Array<number> = [];

  // let numbers = [1, 2, 3];
  // let numbers = new Array(1, 2, 3);
  // let numbers = Array.of(1, 2, 3);
  // let numbers = new Array(3);
  // let numbers = Array.from([1, 2, 3], x => x * 2);
  // let list: Array<number | string> = [1, 'two', 3];
  // let matrix: number[][] = [[1, 2], [3, 4], [5, 6]];

  // let first = numbers[0];
  // numbers.length;
  // let last = numbers[numbers.length - 1];

  // let fruits = ['Apple', 'Banana'];
  // fruits.push('Orange'); // Orange pievieno beigās
  // fruits.pop(); // Noņem pēdējo elementu
  // fruits.unshift('Strawberry'); // Strawberry pievieno sākumā
  // fruits.shift(); // Noņem pirmo elementu
  // fruits.splice(2, 1); // Noņem 1 elementu no indeksa 2

  // let fruits = ['Apple', 'Banana'];
  // let citrus: string[] = ['Orange', 'Lemon'];
  // let berries: string = 'Strawberry';
  // let produce: string[] = [...citrus, berries]; !!!!!!!!!!!!!

  // // Replace 1 element at index 1
  // fruits.splice(1, 1, 'Strawberry');

  // let fruits = ['Apple', 'Banana', 'Orange'];
  // fruits.includes('Banana'); // true
  // let index = fruits.indexOf('Apple'); // 0
  // let lastIndex = fruits.lastIndexOf('Orange'); // 2
  // let fruit = fruits.find(f => f === 'Orange'); // 'Orange' !!!!!!!!!!!

  // let doubled = numbers.map(x => x * 2);  // Cits piemers:  !!!!!!!!!!!!!
  // let uppercasedFruits = fruits.map(fruit => fruit.toUpperCase());

  // let evens = numbers.filter(x => x % 2 === 0); // Cits piemers: !!!!!!!!!!!!
  // let numbers = [1, 5, 10, 15];
  // let bigNumbers = numbers.filter(n => n > 5); // Tagad bigNumbers ir [10, 15]

  // let sum = numbers.reduce((acc, x) => acc + x, 0);

  // fruits.sort(); // Sorts alphabetically
  // numbers.sort((a, b) => a - b); // Sorts numerically

  // let joined = fruits.join(', '); // "Apple, Banana, Orange"
}
