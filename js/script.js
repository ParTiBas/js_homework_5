// -------------------------------------1---------------------------------------------

// 1) написати об*єкт студента який буде виводити ім*я, спеціальнісь,
// середній бал і кількість пропущених занять
// 2) написати метод який буде виводити цю інформацію
// 3) написати три варіанти студентів
// 4) прикріпити знначення за допомогою  call apply bind

// const infoStudent = {
//   showInfo: function () {
//     console.log(
//       `Ім'я: ${this.name}
// Спеціальність: ${this.specialty}
// Середній бал: ${this.avgGrade}
// Пропущені заняття: ${this.missedClasses}`
//     );
//   },
// };

// const student1 = {
//   name: "Олена",
//   specialty: "Комп'ютерні науки",
//   avgGrade: 4.6,
//   missedClasses: 2,
// };

// const student2 = {
//   name: "Андрій",
//   specialty: "Дизайн",
//   avgGrade: 4.1,
//   missedClasses: 5,
// };

// const student3 = {
//   name: "Марія",
//   specialty: "Економіка",
//   avgGrade: 3.8,
//   missedClasses: 8,
// };

// infoStudent.showInfo.bind(student1)();
// infoStudent.showInfo.call(student2);
// infoStudent.showInfo.apply(student3);

// ------------------------------2-----------------------------------

// Написати дві кнопки і закріпити на них функції при натисканні на кнопку
// html - має видати коротке визначення що це таке при натисканні на кнопку css - має видати коротке визначення що це таке

// const names = {
//   showDefinition() {
//     console.log(this.definition);
//   },
// };

// const html = {
//   definition: "html - це не мова",
// };
// const css = {
//   definition: "css - це мова",
// };

// // names.showDefinition.bind(html)();

// document
//   .querySelector("#html")
//   .addEventListener("click", names.showDefinition.bind(html));

// document
//   .querySelector("#css")
//   .addEventListener("click", names.showDefinition.bind(css));

// ------------------------------------3-----------------------------------------

// Написати функцію магазин, яка отримує назву товару, ціну за кг і кількість
// товару функція має повертати назву товару і вартість перевірити на варіантах:
// 1) banana 30,  4,5
// 2) cherry  58,   1,3
// 3) jrange 89. 3,4

// function shop(name, price, amount) {
//   const total = price * amount;
//   return `товар ${name} коштує ${total} грн.`;
// }

// console.log(shop("banana", 30, 4.5));
// console.log(shop("cherry", 58, 1.3));
// console.log(shop("orange", 89, 3.4));
