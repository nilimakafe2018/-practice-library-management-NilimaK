/*
Library Management System Practice
Step 1: Create a Base Class and Define a class LibraryItem to represent shared properties (title, id, isAvailable) and methods (e.g., checkOut() and returnItem()).
*/

class LibraryItem {
    static previousId = 55;

    constructor(title, isAvailable = true){
        this.isAvailable = isAvailable;
        this.title = title;
        this.generateId();     
    }

    generateId(){        
        this.id = LibraryItem.previousId++;        
    }


    // Method to check out the item
    checkOut(){
        if (this.isAvailable){
            this.isAvailable = false;
            console.log(`'${this.title}' is checked out.`);           
        }
        else{
            console.log(`'${this.title}' is not available.`);
        }
    }

    // Method to return the item
    returnItem(){
        if (!this.isAvailable){
            this.isAvailable = true;
            console.log(`'${this.title}' is returned.`);           
        }
        else{
            console.log(`'${this.title}' is ready for checkout.`);
        }
    }
}


/*
 Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.

*/

class Book extends LibraryItem{
    constructor(title, author, genre ){
        super(title);
        this.author = author;
        this.genre = genre;
        this.isDamaged = false;        
    }

    damageBook(){
        console.log("Somebodies badass kid chewed the book");
        this.isDamaged = true;
    }

    checkOut(){
        if (this.isAvailable && this.isDamaged === false){
            this.isAvailable = false;
            console.log(`'${this.title}' is checked out.`);           
        }

        else{
            console.log(`'${this.title}' is not available.`);
        }
    }


}

// DVD class extends LibraryItem
class DVD extends LibraryItem{
    constructor(title, director, duration, isAvailable = true){
        super(title, isAvailable);
        this.director = director;
        this.duration = duration;
    }

}

class BluRay extends DVD{
    constructor(title, director, duration){
        super(title, director, duration);
        this.resolution = "1440p";
    }
}

// magazine -- issueNumber and publisher
class Magazine extends LibraryItem{
    constructor(title, issueNumber, publisher, isAvailable = true){
        super(title, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
        
    }

}



// Step 3 creating and using objects

let items = [
    new LibraryItem("Lord of the Rings: The Fellowship of the Ring"),
    new LibraryItem("Coding for Dummies"),
    new Book("1984", "George Orwell", "Science Fiction"),
    new DVD("Firefly", "Joss Whedon", 103, false),
    new Magazine("National Geographic", 101, "National Geographic Publishing House"),
    new Magazine("JET", "007", "MI-6", false)
];

for (let item of items){
    let className = item.constructor.name;
    let isConstructorTruthy = item.constructor == true;
    console.log("className = ", className);
    console.log("isConstructorTruthy = ", isConstructorTruthy);
    if (item instanceof Book){

        item.damageBook();
    }
    
    console.log(item);
    item.checkOut();
    item.returnItem();
    console.log();

}
