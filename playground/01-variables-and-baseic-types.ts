const site = 'Toolshop';
let attempts = 3;
attempts = attempts + 1;

const price = 99.9;
const inStock = true;

const tags: string[] = ['hand tools', 'hammer']

let orderStatus: 'passed' | ' failed' | 'skipped'; 
orderStatus = 'passed'; 

let anything: any = 5; 
let unknowValue: unknown; 


const suiteName: string = "100 thieves";
const numberOfTests: number = 10; 
let isCiRun: boolean;
const browsers: string[] = ['Chromium', 'Firefox', 'WebKit']; 

let runResult: 'passed' | 'failed' | 'flaky'; 
const templateString = `Suite "Login" ran 5 tests on 3 browsers (CI:true)`;
console.log(templateString);

