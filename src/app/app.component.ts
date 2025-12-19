import { Component } from '@angular/core';
import { Iadmin, Ibooks, Icustomer, Ideveloper, Idriver, Iemployee, Igaming, Iproduct, Iproducts, Istd, Iteacher, Iusers, Ivendor } from './shared/models/student';
import { postarr } from './shared/components/data1';
import { PRODUCTS } from './shared/components/products.';
import { BOOKS } from './shared/components/books';
import { GAMING } from './shared/components/gaming';
import { PRODUCT} from './shared/components/products1';




@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'EXAMPLES OF NGFOR';

  skills : string[] = ["HTML", "CSS", "JS", "SASS", "BOOTSTRAP", "TS"];

  fruits : string[] =  ["apple", "banana", "mango", "orange", "grapes", "pineapple"];

  vehicals :string[] = ["car", "bike", "bus", "train", "flight", "ship"];

  colours :string[] = ["red", "blue", "green", "yellow", "black", "white"];

  languages: string[] = ["java", "python", "javascript", "c", "cpp", "ruby"];

  cities :string[] = ["pune", "mumbai", "delhi", "chennai", "kolkata", "bangalore"];

  devices :string[] = ["mobile", "laptop", "tv", "ipad"];

  sports: string[] = ["cricket", "kabaddi", "football", "tennice"];



  stdarr:Istd[] = [
    {
        fname: "Rahul",
        lname: "Patil",
        contact: 9876543210,
    },
    {
        fname: "Amit",
        lname: "Sharma",
        contact: 9123456789,
    },
    {
        fname: "Sneha",
        lname: "Deshmukh",
        contact: 9988776655,
    }
];

teachers:Iteacher[] = [
    { fname: "Ravi", lname: "Sir", contact: 9000011111},
    { fname: "Anita", lname: "Maam",  contact: 9000022222},
    { fname: "Sanjay", lname: "Joshi", contact: 9000033333}
];

employees:Iemployee[] = [
    { fname: "Suresh", lname: "Kumar",  contact: 9111122233},
    { fname: "Mahesh", lname: "Joshi", contact: 9222233344},
    { fname: "Kiran", lname: "Patel",  contact: 9333344455}
];


customers:Icustomer[] = [
    { fname: "Rohan", lname: "Verma",  contact: 9444455566},
    { fname: "Neha", lname: "Singh", contact: 9555566677},
    { fname: "Pooja", lname: "Gupta",  contact: 9666677788}
];


admins:Iadmin[] = [
    { fname: "Admin", lname: "One", contact: 9777788899},
    { fname: "Admin", lname: "Two",  contact: 9888899900},
    { fname: "Admin", lname: "Three", contact: 9999900001}
];


vendors:Ivendor[] = [
    { fname: "Vikas", lname: "Jain", contact: 9000090001},
    { fname: "Pooja", lname: "Mehta",  contact: 9000090002},
    { fname: "Aakash", lname: "Shah",  contact: 9000090003}
];

developers:Ideveloper[] = [
    { fname: "rr", lname: "r", contact: 9777788899},
    { fname: "kk", lname: "k",  contact: 9888899900},
    { fname: "tt", lname: "t", contact: 9999900001}
];


drivers:Idriver[] = [
    { fname: "Vikas", lname: "v", contact: 9000090001},
    { fname: "Pooja", lname: "p",  contact: 9000090002},
    { fname: "Aakash", lname: "a",  contact: 9000090003}
];

postarr:Iusers[] = postarr;

PRODUCTS:Iproducts[] = PRODUCTS;

BOOKS:Ibooks[] = BOOKS;

GAMING:Igaming[] = GAMING

PRODUCT:Iproduct[] = PRODUCT

}
