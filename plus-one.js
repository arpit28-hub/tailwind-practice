// const persons = [
//   {
//     id: 1,
//     name: "Arpit Sharma",
//     username: "arpit01",
//     password: "pass123",
//     orders: [
//       { orderId: 101, item: "Laptop", amount: 55000 },
//       { orderId: 102, item: "Mouse", amount: 800 },
//     ],
//   },

//   {
//     id: 2,
//     name: "Riya Patel",
//     username: "riya_p",
//     password: "riya@2025",
//     orders: [{ orderId: 103, item: "Headphones", amount: 2500 }],
//   },

//   {
//     id: 3,
//     name: "Karan Verma",
//     username: "karan_v",
//     password: "kverma098",
//     orders: [
//       { orderId: 104, item: "Keyboard", amount: 1800 },
//       { orderId: 105, item: "Monitor", amount: 12000 },
//     ],
//   },

//   {
//     id: 4,
//     name: "Sneha Singh",
//     username: "sneha_s",
//     password: "sneha#12",
//     orders: [],
//   },

//   {
//     id: 5,
//     name: "Rahul Mehta",
//     username: "rahul_m",
//     password: "rahul@998",
//     orders: [{ orderId: 106, item: "Phone Case", amount: 499 }],
//   },
// ];

// // login
// function fakeLogin(username, password) {
//   return new Promise((resolve, reject) => {
//     console.log("1.Checking the credentials...");
//     setTimeout(() => {
//       const profile = persons.find((item) => {
//         return password === item.password;
//       });
//       if (profile) {
//         resolve(profile.id);
//       } else {
//         reject("invalid credentials...");
//       }
//     }, 1000);
//   });
// }

// function findId(id) {
//   return new Promise((resolve, reject) => {
//     console.log("2.finding the user profile...");
//     setTimeout(() => {
//       const profile = persons.find((item) => {
//         return id === item.id;
//       });
//       if (profile) {
//         resolve(profile);
//       } else {
//         reject("user doen't exist");
//       }
//     }, 1000);
//   });
// }

// fakeLogin("arpit", "pass123")
//   .then((result1) => findId(result1))
//   .then((result2) => console.log(result2));

// const baseApi = (baseUrl) => (url) => {
//   return baseUrl + url;
// };

// function greet(){
// }

// debouncing = wait for the user to type something 
