/*
- This solution.ts file is an example; replace it with your own code.
- Use the same function names and parameter names as in the problem statement.
- Write only the code inside the function bodies and return the result.
- Do not use any console.log statements or comments.
*/

const getSwallowVelocity = (type: 'african' | 'european'): string => {
  if (type === 'african') {
    return 'Roughly 11 meters per second.';
  }
  return "I... I don't know that!";
};

const isCatLiquid = (isAsleep: boolean, containerShape: string): boolean => {
  return isAsleep && containerShape !== 'none';
};

class Wizard {
  name: string;
  favoriteSpell: string;

  constructor(name: string, favoriteSpell: string) {
    this.name = name;
    this.favoriteSpell = favoriteSpell;
  }

  castSpell(): string {
    return `${this.name} casts ${this.favoriteSpell}!`;
  }
}


// Problem - 1:
type FormatValue = number | string | boolean;

const formatValue = (input: FormatValue): FormatValue => {
  if (typeof input === 'string') {
    return input.toUpperCase();
  } else if (typeof input === 'number') {
    return input * 10;
  } else {
    return !input;
  }
};

console.log(formatValue('hello'));
console.log(formatValue(5));
console.log(formatValue(true));

//Problem 2:
const getLength = <T>(input: T) => {
  if (typeof input === 'string') {
    return input.length;
  } else if (Array.isArray(input)) {
    return input.length;
  }
};

console.log(getLength('typescript'));
console.log(getLength([10, 20, 30, 40]));

// Problem 3:

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }

}


const person1 = new Person('John Doe', 30);
console.log(person1.getDetails());

const person2 = new Person('Alice', 25);
console.log(person2.getDetails());


// Problem 4:
interface Books {
  title: string,
  rating: number;
};
const filterByRating = (books: Books[]): Books[] => {
  const bookRating = books.filter(book => {
    if (book.rating > 4) {
      return book;
    }
  });

  return bookRating;
};

const books = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
];

console.log(filterByRating(books));

// Problem 5:
interface ActiveUsers {
  id: number,
  name: string,
  email: string,
  isActive: boolean;
}
const filterActiveUsers = (users: ActiveUsers[]): ActiveUsers[] => {
  return users.filter(user => {
    if (user.isActive) {
      return user;
    }
  });
};

const users = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];

console.log(filterActiveUsers(users));

// Problem 6:
interface Book {
  title: string,
  author: string,
  publishedYear: number,
  isAvailable: boolean;
}

const printBookDetails = (books: Book) => {
  console.log(`Title: ${books.title}, Author: ${books.author}, Published: ${books.publishedYear}, Available: ${books.isAvailable}`);
};

const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};

printBookDetails(myBook);

// Problem 7:
type UniqueValue = number | string;
const getUniqueValues = (arry1: UniqueValue[], arry2: UniqueValue[]) => {
  const result = [...new Set([...arry1, ...arry2])];
  return result;
};

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
console.log(getUniqueValues(array1, array2));

// Problem 8:
interface Products {
  name: string,
  price: number,
  quantity: number;
  discount?: number;
}

function calculateTotalPrice(products: Products[]) {
  return products.reduce((accumulator, product) => {

    const discount = product.discount ?? 0;
    const discountCalculation = product.price * product.quantity * (discount / 100);
    return accumulator + (product.price * product.quantity - discountCalculation);

  }, 0);
}

const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];

console.log(calculateTotalPrice(products));