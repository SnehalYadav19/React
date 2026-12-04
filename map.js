// // map-filter
// /*map-filter - dono hi array pe chalter hain aur dono ka kaam hain 
// kauch perform krna. aur ek naya array return krna

//  map aur filter jab bhi chalenge to ek naya array ayga.

// var arr = [1,2,3,4,5];
// map - har elem par kuch kro aur naya arr me rakho
// map ke andar hain function aur function ke andar ata hain value.

// cont ans = arr.map(val => val*12)

// map ke andar return ke vajah se hi elem naya array mein pplce hota hain

// ek array hain usme jo numbers 5 se bade hain usmne 5 jod do aur jo choote hain 5 se unhe 
// jaise ka taisa return krdo 
// */

// var state = [11,22,3,5,1,41,4,2,123,4323,4,21];
// const ans = state.map(elem => elem>5 ? elem+5 : elem)

// /*
// map filter mein ek hi fark hain , map sare bande lautata hain matlab ki count kam nhi hoga
// ,filter bando ko kam kr sakta hian

// ek array mein nums jo ki 5 se bade hain unme 10 add krdo
// */

// var arr = [ 
//     {name:"harsh"  , gender : "male"},
//     {name:"harshita"  , gender : "female"},
//     {name:"harshka"  , gender : "male"},


// ]

// const ans = arr.filter(elem => elem.gender === "female")