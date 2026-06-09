let characters = {
    wrangler: {
        name: "2026 Jeep Wrangler 2-Door Sport",
        photo:"jeepwrangler.avif",
        make: "Make: Jeep",
model: "Model: Wrangler",
year:"Year: 2026",
category:  "Category: Compact SUV / 4x4", 
color:"Colors: White, Red, Blue, Green, Silver, Black, Grey, Lime, Brown, Purple, Orange",
price:"Price: Starting at 36,035",
photo:"",
fuelType:  "Fuel Type: Regular",
horsepower:"Horsepower: 285",
seatingCapacity:"Seating Capacity: 4",

        describe: function (){
            return `${this.name} Is leader of the Phantom Theives, he besowes the power of Arsene, the pilger of twilight. He had to move away to Tokyo over a crime that he never committed. He will change the hearts of all who did bad.`
        }
        },
    
    
    
    wranglerfour: {
        name:"2026 WRANGLER 4-DOOR SAHARA",
photo:"jeepwrangler4door.avif",
        make: "Make: Jeep",
model:"Model: Wrangler",
year:"Year: 2026",
category:  "Category: Compact SUV", 
color:"Colors: White, Red, Blue, Green, Silver, Black, Grey, Lime, Brown, Purple, Orange",
price:"Price: Starting at 48,910",
photo:"jeepwrangler4door.avif",
fuelType:  "Fuel Type: Regular",
horsepower:"Horsepower: 285",
seatingCapacity:"Seating Capacity: 5",
describe: function (){
            return `${this.name} Is leader of the Phantom Theives, he besowes the power of Arsene, the pilger of twilight. He had to move away to Tokyo over a crime that he never committed. He will change the hearts of all who did bad.`
        }
    },

    compass: {
        name:"2026 COMPASS LATITUDE 4X4",
        photo:"jeepcompass.avif",
make: "Make: Jeep",
model:"Model: Compass",
year:"Year: 2026",
category: "Category: Compact SUV",  
color:"Colors: White, Blue, Red, Black, Cyan, Orange, Silver",
price:"Price: Starting at 29,550",
photo:"", 
fuelType:  "Fuel Type: Regular",
horsepower:"Horsepower: 200",
seatingCapacity:"Seating Capacity: 5",
describe: function (){
            return `${this.name} Is leader of the Phantom Theives, he besowes the power of Arsene, the pilger of twilight. He had to move away to Tokyo over a crime that he never committed. He will change the hearts of all who did bad.`
        }
    },
    
    cherokee: {
        name:"2026 CHEROKEE 4X4",
        photo:"jeepcherokee.avif",
make: "Make: Jeep",
model:"Model: Cherokee",
year:"Year: 2026",
category:  "Category: Mid-size SUV", 
color:"Color: White, Red, Blue, Black, Silver, Brown, Grey ",
price:"Price: Staring at 35,000",
photo:"",
fuelType:  "Fuel Type: Regular",
horsepower:"Horsepower: 210",
seatingCapacity:"Seating Capacity: 5",
describe: function (){
            return `${this.name} Is leader of the Phantom Theives, he besowes the power of Arsene, the pilger of twilight. He had to move away to Tokyo over a crime that he never committed. He will change the hearts of all who did bad.`
        }
    },


wagoneer: {
        name:"2026 GRAND WAGONEER 4X2",
        photo:"grandwagoneer.avif",
        make: "Make: Jeep",
model:"Model: Wagoneer",
year:"Year: 2026",
category:   "Category: Full-size Luxury SUV",
color:"Color: White, Red, Blue, Brown, Cyan, Black, Silver",
price:"Price: Starting at 63,995",
photo:"",
fuelType:  "Fuel Type: Plus",
horsepower:"Horsepower: 420",
seatingCapacity:"Seating Capacity: 7",
describe: function (){
            return `${this.name} Is leader of the Phantom Theives, he besowes the power of Arsene, the pilger of twilight. He had to move away to Tokyo over a crime that he never committed. He will change the hearts of all who did bad.`
        }
},
};

document.getElementById('btn1').addEventListener('click', showWrangler);
document.getElementById('btn2').addEventListener('click', showWranglerfour);
document.getElementById('btn3').addEventListener('click', showCompass);
document.getElementById('btn4').addEventListener('click', showCherokee);
document.getElementById('btn5').addEventListener('click', showWagoneer);

function showWrangler
() {
                document.getElementById('name').textContent = characters.wrangler.name;
                    document.getElementById('photo').src = characters.wrangler.photo;
                document.getElementById('make').textContent = characters.wrangler.make;
                document.getElementById('model').textContent = characters.wrangler.model;
                document.getElementById('year').textContent = characters.wrangler.year;
                document.getElementById('category').textContent = characters.wrangler.category;
                 document.getElementById('color').textContent = characters.wrangler.color;
                document.getElementById('price').textContent = characters.wrangler.price;
            
                document.getElementById('fuelType').textContent = characters.wrangler.fuelType;
                document.getElementById('horsepower').textContent = characters.wrangler.horsepower;
                 document.getElementById('seatingCapacity').textContent = characters.wrangler.seatingCapacity;
                document.getElementById('describe').textContent = characters.wrangler.describe();
            }

            function showWranglerfour() {
                document.getElementById('name').textContent = characters.wranglerfour.name;
                 document.getElementById('photo').src = characters.wranglerfour.photo;
                 document.getElementById('make').textContent = characters.wranglerfour.make;
                document.getElementById('model').textContent = characters.wranglerfour.model;
                document.getElementById('year').textContent = characters.wranglerfour.year;
                document.getElementById('category').textContent = characters.wranglerfour.category;
                 document.getElementById('color').textContent = characters.wranglerfour.color;
                document.getElementById('price').textContent = characters.wranglerfour.price;
               
                document.getElementById('fuelType').textContent = characters.wranglerfour.fuelType;
                document.getElementById('horsepower').textContent = characters.wranglerfour.horsepower;
                 document.getElementById('seatingCapacity').textContent = characters.wranglerfour.seatingCapacity;
                document.getElementById('describe').textContent = characters.wranglerfour.describe();
            }
            function showCompass() {
                document.getElementById('name').textContent = characters.compass.name;
                  document.getElementById('make').textContent = characters.compass.make;
                document.getElementById('model').textContent = characters.compass.model;
                document.getElementById('year').textContent = characters.compass.year;
                document.getElementById('category').textContent = characters.compass.category;
                 document.getElementById('color').textContent = characters.compass.color;
                document.getElementById('price').textContent = characters.compass.price;
                document.getElementById('photo').src = characters.compass.photo;
                document.getElementById('fuelType').textContent = characters.compass.fuelType;
                document.getElementById('horsepower').textContent = characters.compass.horsepower;
                 document.getElementById('seatingCapacity').textContent = characters.compass.seatingCapacity;
                document.getElementById('describe').textContent = characters.compass.describe();
            }
            function showCherokee() {
                document.getElementById('name').textContent = characters.cherokee.name;
                document.getElementById('make').textContent = characters.cherokee.make;
                document.getElementById('model').textContent = characters.cherokee.model;
                document.getElementById('year').textContent = characters.cherokee.year;
                document.getElementById('category').textContent = characters.cherokee.category;
                 document.getElementById('color').textContent = characters.cherokee.color;
                document.getElementById('price').textContent = characters.cherokee.price;
                document.getElementById('photo').src = characters.cherokee.photo;
                document.getElementById('fuelType').textContent = characters.cherokee.fuelType;
                document.getElementById('horsepower').textContent = characters.cherokee.horsepower;
                 document.getElementById('seatingCapacity').textContent = characters.cherokee.seatingCapacity;
                document.getElementById('describe').textContent = characters.cherokee.describe();
            }
            function showWagoneer() {
                document.getElementById('name').textContent = characters.wagoneer.name;
                  document.getElementById('make').textContent = characters.wagoneer.make;
                document.getElementById('model').textContent = characters.wagoneer.model;
                document.getElementById('year').textContent = characters.wagoneer.year;
                document.getElementById('category').textContent = characters.wagoneer.category;
                 document.getElementById('color').textContent = characters.wagoneer.color;
                document.getElementById('price').textContent = characters.wagoneer.price;
                document.getElementById('photo').src = characters.wagoneer.photo;
                document.getElementById('fuelType').textContent = characters.wagoneer.fuelType;
                document.getElementById('horsepower').textContent = characters.wagoneer.horsepower;
                 document.getElementById('seatingcapacity').textContent = characters.wagoneer.seatingCapacity;
                document.getElementById('describe').textContent = characters.wagoneer.describe();
            }