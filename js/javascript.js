let characters = {
    wrangler: {
        name: "2026 Jeep Wrangler 2-Door Sport",
        make: ""
model:
year:
category:   
color:
price:
photo:
fuelType:  
horsepower:
seatingCapacity:

        describe: function (){
            return `${this.name} Is leader of the Phantom Theives, he besowes the power of Arsene, the pilger of twilight. He had to move away to Tokyo over a crime that he never committed. He will change the hearts of all who did bad.`
        }
        },
    
    
    
    wranglerfour: {
        name:"2026 WRANGLER 4-DOOR SAHARA",
make: ""
model:
year:
category:   
color:
price:
photo:
fuelType:  
horsepower:
seatingCapacity:
    },

    compass: {
        name:"2026 COMPASS LATITUDE 4X4",
make: ""
model:
year:
category:   
color:
price:
photo:
fuelType:  
horsepower:
seatingCapacity:
    },
    
    cherokee: {
        name:"2026 CHEROKEE 4X4",
make: ""
model:
year:
category:   
color:
price:
photo:
fuelType:  
horsepower:
seatingCapacity:
    },


wagoneer: {
        name:"2026 GRAND WAGONEER 4X2",
        make: ""
model:
year:
category:   
color:
price:
photo:
fuelType:  
horsepower:
seatingCapacity:
},
};

document.getElementById('btn1').addEventListener('click', showWrangler);
document.getElementById('btn2').addEventListener('click', showMorgana);
document.getElementById('btn3').addEventListener('click', showRyuji);
document.getElementById('btn4').addEventListener('click', showAnn);
document.getElementById('btn5').addEventListener('click', showYusuke);

function showWrangler
() {
                document.getElementById('name').textContent = characters.wrangler.name;
                document.getElementById('health').textContent = characters.wrangler.health;
                document.getElementById('attack').textContent = characters.wrangler.attack;
                document.getElementById('defense').textContent = characters.wrangler.defense;
                document.getElementById('sp').textContent = characters.wrangler.sp;
                document.getElementById('describe').textContent = characters.wrangler.describe();
            }

            function showMorgana() {
                document.getElementById('name').textContent = characters.morgana.name;
                 document.getElementById('health').textContent = characters.morgana.health;
             document.getElementById('attack').textContent = characters.morgana.attack;
             document.getElementById('defense').textContent = characters.morgana.defense;
             document.getElementById('sp').textContent = characters.morgana.sp;
                document.getElementById('describe').textContent = characters.morgana.describe();
            }
            function showRyuji() {
                document.getElementById('name').textContent = characters.ryuji.name;
                 document.getElementById('health').textContent = characters.ryuji.health;
             document.getElementById('attack').textContent = characters.ryuji.attack;
             document.getElementById('defense').textContent = characters.ryuji.defense;
             document.getElementById('sp').textContent = characters.ryuji.sp;
                document.getElementById('describe').textContent = characters.ryuji.describe();
            }
            function showAnn() {
                document.getElementById('name').textContent = characters.ann.name;
                 document.getElementById('health').textContent = characters.ann.health;
             document.getElementById('attack').textContent = characters.ann.attack;
             document.getElementById('defense').textContent = characters.ann.defense;
             document.getElementById('sp').textContent = characters.ann.sp;
                document.getElementById('describe').textContent = characters.ann.describe();
            }
            function showYusuke() {
                document.getElementById('name').textContent = characters.yusuke.name;
                 document.getElementById('health').textContent = characters.yusuke.health;
             document.getElementById('attack').textContent = characters.yusuke.attack;
             document.getElementById('defense').textContent = characters.yusuke.defense;
             document.getElementById('sp').textContent = characters.yusuke.sp;
                document.getElementById('describe').textContent = characters.yusuke.describe();
            }