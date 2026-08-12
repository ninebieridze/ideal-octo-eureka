 
import { results } from './data.js';

function isEmpty(str) {
    return str === "";
}
console.log(isEmpty(""));        
console.log(isEmpty("ნინი"));   

function convertToGEL(priceInUSD, exchangeRate) {
    return priceInUSD * exchangeRate;
}
const price = 9;       
const rate = 2.70;      
console.log(convertToGEL(price, rate));  

function getCountryByCurrency(code) {
    switch (code) {
        case "USD": return "United States";
        case "EUR": return "European Union";
        case "GEL": return "Georgia";
        default: return "Unknown currency";
    }
}
console.log(getCountryByCurrency("USD")); 

function toLowerCaseString(text) {
    return text.toLowerCase();
}
console.log(toLowerCaseString("MY NAME IS JANE"));

function filterNumbers(numbers) {
    return numbers.filter(num => num > 100);
}
console.log(filterNumbers([49, 111, 77, 300, 200, 150]));  

function findObjectById(items, idToFind) {
    return items.find(item => item.id === idToFind);
}
const users = [
    { id: "a1", name: "ნინი" },
    { id: "b2", name: "დათა" },
    { id: "c3", name: "ქეთა" }
];
console.log(findObjectById(users, "b2"));  

 
function getCheapestCountry(data) {
    const cheapestItem = data.reduce((min, current) => {
        const currentPrice = current.content.flightQuotes.cheapest.rawPrice;
        const minPrice = min.content.flightQuotes.cheapest.rawPrice;
        
        return currentPrice < minPrice ? current : min;
    });

    return cheapestItem.content.location.name;
}

console.log(getCheapestCountry(results)); 