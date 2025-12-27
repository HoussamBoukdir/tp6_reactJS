let t1=["Ahmed", "Ali", "Nabil", "Said"];

let t2=t1.slice(1, 3);//3-1=2 elets
console.log(t2);//[ 'Ali', 'Nabil' ]

let t3=t1.slice();
console.log(t3);//[ 'Ahmed', 'Ali', 'Nabil', 'Said' ]

let t4=t1.slice(-3, -1);
console.log(t4);//[ 'Ali', 'Nabil' ]

let t5=t1.slice(1);
console.log(t5);//[ 'Ali', 'Nabil', 'Said' ]


