const student = {
    name:'Roman',
    id: 23103408,
    address: 'movie cinema',
    isSingle: true,
    friends: ['Simanto', 'hassan', 'amir', 'apu'],
    movies:[{name: 'premalu', year: 2018}, {name: 'king khan', year: 2015}],
    act: function(){
        console.log('Acting like sakib khan.');
    },
    car: {
        brand: 'Tesla',
        price: '50000$',
        model: 2025,
        manufacturer: {
            name: 'Tesla',
            ceo: 'Elon Mask',
            country: 'USA',
        }
    }
}
// console.log(student.car);
console.log(student.act);
student.act();