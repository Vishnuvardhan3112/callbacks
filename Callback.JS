// console.log("One");
// console.log("Two");
// console.log("Three");


// function hello(){
//     console.log("hello");
// }

// setTimeout(hello,2000)//Timeout 2s=2000ms;


// function hello(){
//     console.log("hello");
// }

// setTimeout(()=>{
//     console.log("hello");
// },4000)//Timeout 2s=2000ms;

// setTimeout(()=>{
//     console.log("hello");
// },4000)//Timeout 2s=2000ms;

// console.log("One");
// console.log("Two");
// setTimeout(()=>{
//     console.log("hello");
// },4000)//Timeout 2s=2000ms;
// console.log("Three");
// console.log("Four");


// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b); //Here calculator function will pass a,b inside sumCallback and do the work
// }
// calculator(1,2,sum); 

// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b); //Here calculator function will pass a,b inside sumCallback and do the work
// }
// calculator(1,2,sum()); 


// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sum){
//     sum(a,b); //Here calculator function will pass a,b inside sumCallback and do the work
// }
// calculator(1,2,sum);


// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sum){
//     sum(a,b); //Here calculator function will pass a,b inside sumCallback and do the work
// }
// calculator(1,2,(a,b)=>{
//     console.log(a+b);
// });


// const hello=()=>{
//     console.log("hello");
// }
// setTimeout(hello,3000);


//Nesting
// let age=19;
// if (age>=18){
//     if(age>=60){
//         console.log("senoir");
//     }else{
//         console.log("middle");
//     }
// }else{
//     console.log("child")
// }


// for(let i=0;i<=5;i++){
//     for(let j=0;j<=5;j++){
//         console.log(j);
//     }
// }

// for(let i=0;i<5;i++){
//     for(let j=0;j<5;j++){
//         console.log(j);
//     }
// }


// for(let i=0;i<5;i++){
//     let str="";
//     for(let j=0;j<5;j++){
//         str=str+j;
//     }
//     console.log(str);
// }


// for(let i=0;i<5;i++){
//     let str="";
//     for(let j=0;j<5;j++){
//         str=str+j;
//     }
//     console.log(i,str);
// }


// function getData(dataID){
//     console.log("data",dataID);
// }


// function getData(dataID){
//     setTimeout(()=>{
//         console.log("data",dataID);
//     },2000)
// }


// function getData(dataID){
//     setTimeout(()=>{
//         console.log("data",dataID);
//     },2000);
// }
// getData(1);
// getData(2);
// getData(3);


// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID)
//         getNextData();
//     },2000);
// }
// getData(1,getData(2));


// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID)
//         getNextData();
//     },2000);
// }
// getData(1,()=>{
//     getData(2)
// });


// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }
// getData(1,()=>{
//     getData(2);
// })


// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3);
//     });
// })

//Callback Hell--Nested Callback
// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }
// getData(1,()=>{
//     console.log("getting data2 ...");
//     getData(2,()=>{
//         console.log("getting data3 ...");
//         getData(3);
//     });
// })


// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a promise");
// })


// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a promise");
//     resolve(123);
// })

// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a promise");
//     resolve("Shaswati & Vishnu");
// })


// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a promise");
//     reject("some error");
// })


// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a promise");
//     reject(123);
// })


// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a promise");
//     reject(123);
// })

// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
//     })
// }


// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         if(getNextData){
//             getNextData();
//         }
//     },5000);
//     });
// }


// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         // console.log("data",dataID);
//         // resolve("Success");
//         reject("error");
//         if(getNextData){
//             getNextData();
//         }
//     },5000);
//     });
// }



// const getPromise=()=>{
// return new Promise((resolve,reject)=>{
//     console.log("I am a promise");
//     resolve("Success");
// })
// }

// let promise=getPromise();
// promise.then(()=>{  //if we give promise.then our work will be completed, then what work need to be done should give inside the arrow function
// console.log("promise fullfilled");
// });


// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am a promise");
//         // resolve("Success");
//         reject("error");
//     })
//     }
    
//     let promise=getPromise();
//     promise.then(()=>{  //if we give promise.then our work will be completed, then what work need to be done should give inside the arrow function
//     console.log("promise fullfilled");
//     });

// promise.catch(()=>{
//     console.log("rejected");
// })    


// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am a promise");
//         // resolve("Success");
//         reject("Network Error");
//     })
//     }
    
//     let promise=getPromise();
//     promise.then(()=>{  //if we give promise.then our work will be completed, then what work need to be done should give inside the arrow function
//     console.log("promise fullfilled");
//     });

// promise.catch((err)=>{
//     console.log("rejected",err);
// })


// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am a promise");
//         resolve("Success");
//         // reject("Network Error");
//     })
//     }
    
//     let promise=getPromise();
//     promise.then((res)=>{  //if we give promise.then our work will be completed, then what work need to be done should give inside the arrow function
//     console.log("promise fullfilled",res);
//     });

// promise.catch((err)=>{
//     console.log("rejected",err);
// })


// function ascynFunc(){

// }


// function asyncFunc(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data1");
//             resolve("Success");
//         },4000)
//     })
// }

// console.log("fetching data1");
// let p1=asyncFunc();
// p1.then((res)=>{
//     console.log(res);
// })


// function asyncFunc1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data1");
//             resolve("Success");
//         },4000)
//     })
// }

// console.log("fetching data1...");
// let p1=asyncFunc1();
// p1.then((res)=>{
//     console.log(res);
// })

// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data2");
//             resolve("Success");
//         },4000)
//     })
// }

// console.log("fetching data2...");
// let p2=asyncFunc2();
// p2.then((res)=>{
//     console.log(res);
// })


// function asyncFunc1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("Success");
//         },4000)
//     })
// }
// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("Success");
//         },4000)
//     })
// }
// console.log("fetching data1...");
// let p1=asyncFunc1();
// p1.then((res)=>{
//     console.log(res);
//     console.log("fetching data2...");
//     let p2=asyncFunc2();
//     p2.then((res)=>{
//         console.log(res);
//     })
// })


// function asyncFunc1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("Success");
//         },4000)
//     })
// }
// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("Success");
//         },4000)
//     })
// }
// console.log("fetching data1...");
// asyncFunc1().then((res)=>{
//     console.log(res);
//     console.log("fetching data2...");
//     asyncFunc2().then((res)=>{
//         console.log(res);
//     })
// })


// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         if(getNextData){
//             getNextData();
//         }
//     },5000);
//     });
// }

// let p1=getData(1);
// p1.then((res)=>{
//     console.log(res);
// })


// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }

// getData(1).then((res)=>{
//     console.log(res);
// })


// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }

// getData(1).then((res)=>{
//     console.log(res);
// getData(2).then((res)=>{
//     console.log(res);
// })    
// })


// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }

// getData(1)
//     .then((res)=>{
//     return getData(2);
//     })    
//     .then((res)=>{
//         console.log(res);
//     });


// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }

// console.log("getting data1 ...");
// getData(1)
//     .then((res)=>{
//         console.log("getting data2 ...");
//     return getData(2);
//     })    
//     .then((res)=>{
//         console.log("getting data3 ...");
//         return getData(3);
//         })
//         .then((res)=>{
//             console.log(res);
//         })


// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }

// console.log("getting data1 ...");
// getData(1)
//     .then((res)=>{
//         console.log("getting data2 ...");
//     return getData(2);
//     })    
//     .then((res)=>{
//         console.log("getting data3 ...");
//         return getData(3);
//         })
//         .then((res)=>{
//             console.log(res);
//         })

// // callback Hell        
// getData(1,()=>{
//     console.log("getting data2 ...");
//     getData(2,()=>{
//         console.log("getting data3 ...");
//         getData(3,()=>{
//             console.log("getting data4 ...");
//             getData(4);
//         });
//     });
// })        


// function hello(){
//     console.log("hello");
// }


// async function hello(){
//     console.log("hello");
// }

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }


// function api(){
//     return new Promise((resolve,reject)=>{
//         setTimeout((res)=>{
//         console.log("Weather data");
//         resolve(200);
//     },2000)
//     })
// }

// await api();

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }


// function api(){
//     return new Promise((resolve,reject)=>{
//         setTimeout((res)=>{
//         console.log("Weather data");
//         resolve(200);
//     },2000)
//     })
// }

// async function getweatherdata(){
//     await api();
// }

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }


// function api(){
//     return new Promise((resolve,reject)=>{
//         setTimeout((res)=>{
//         console.log("Weather data");
//         resolve(200);
//     },2000)
//     })
// }

// async function getweatherdata(){
//     await api();
//     await api();
// }

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }


// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }

// //Async-Await
// async function getAllData(){
//     await getData(1);
//     await getData(2);
//     await getData(3);
// }


// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }

//Async-Await
// async function getAllData(){
//     console.log("getting data1 ...")
//     await getData(1);
//     console.log("getting data2 ...")
//     await getData(2);
//     console.log("getting data3 ...")
//     await getData(3);
//     console.log("getting data4 ...")
//     await getData(4);
//     console.log("getting data5 ...")
//     await getData(5);
// }


// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataID);
//         resolve("Success");
//         },5000);
//     });
// }

// (async function (){
//     console.log("getting data1 ...")
//     await getData(1);
//     console.log("getting data2 ...")
//     await getData(2);
//     console.log("getting data3 ...")
//     await getData(3);
//     console.log("getting data4 ...")
//     await getData(4);
//     console.log("getting data5 ...")
//     await getData(5);
// })();

// console.log("one");
// console.log("Two");
// console.log("Three");

// function hello(){
//     console.log("hello");
// }
// setTimeout(hello,3000);

// function Shaswati(){
//     console.log("Shaswati");
// }
// setTimeout(Shaswati,3000);

// function shaswati(){
//     console.log("shaswati");
// }
// setTimeout(()=>{
//     console.log("shaswati")
// },3000);

// function Hanuman(){
//     console.log("Hanuman");
// }
// setTimeout(()=>{
//     console.log("Hanuman")
// },5000);

// console.log("Hanuman");
// console.log("Vishnu");
// setTimeout(()=>{
//     console.log("Shaswati")
// },6000);
// console.log("Hanuman");
// console.log("Vishnu");

// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(1,2,sum);

// function multiply(a,b){
//     console.log(a*b);
// }
// function calculator(a,b,multiplyCallback){
//     multiplyCallback(a,b);
// }
// calculator(1,2,multiply);

// function sub(a,b){
//     console.log(a-b);
// }
// function calculator(a,b,subCallback){
//     subCallback(a,b);
// }
// calculator(10,4,sub());

// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sum){
//     sum(a,b);
// }
// calculator(2,4,sum);

// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sum){
//     sum(a,b);
// }
// calculator(3,6,(a,b)=>{
//     console.log(a+b);
// })

// function multiply(a,b){
//     console.log(a*b);
// }
// function calculator(a,b,multiply){
//     multiply(a,b);
// }
// calculator(6,6,(a,b)=>{
//     console.log(a*b);
// })

// const Hanuman=()=>{
//     console.log("Hanuman");
// }
// setTimeout(Hanuman,6000);

// let age=19;
// if (age>=19){
//     if(age=60){
//         console.log("senior");
//     }else{
//         console.log("Junior");
//     }
// }else{
//     console.log("Child");
// }

// let age=20;
// if (age>=18){
//     if(age>=24){
//         console.log("Senior");
//     }else{
//         console.log("Junior");
//     }
// }else{
//     console.log("Child");
// }

// for(let i=0;i<=5;i++){
// for(let j=0;j<=5;j++){
// console.log(j);    
// }
// }

// for(let i=0;i<5;i++){
//     for(let j=0;j<5;j++){
//         console.log(j);
//     }
// }

// for(let i=0;i<5;i++){
//     let str="";
//     for(let j=0;j<5;j++){
//          str=str+j;
//     }
//     console.log(str);
// }

// for(let i=0;i<5;i++){
//     let str="";
//     for(let j=0;j<5;j++){
//         str=str+j;
//     }
//     console.log(i,str);
// }

// function getData(dataID){
//     console.log("data=",dataID);
// }

// function getData(dataID){
//     setTimeout(()=>{
//         console.log("data",dataID);
//     },3000);
// }

// function getData(dataID){
//     setTimeout(()=>{
//         console.log("data",dataID);
//     },3000);
// }
// getData(1);
// getData(2);
// getData(3);

// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID);
//         getNextData();
//     },3000);
// }
// getData(1,getData(2));

// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID);
//     },3000);
//     if(getNextData){
//         getNextData();
//     }
// }
// getData(1,()=>{
//     getData(2);
// })

// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID);
//         if(getNextData){
//             getNextData();
//         }
//     },3000);
// }
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3);
//     })
// })

// function getData(dataID,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataID);
//         if(getNextData){
//             getNextData();
//         }
//     },3000);
// }
// getData(1,()=>{
//     console.log("getting data1...");
//     getData(2,()=>{
//         console.log("getting data2...");
//         getData(3);
//     })
// })

// let promise=new Promise((reject,resolve)=>{
//     console.log("I am Hanuman");
// })

// let promise=new Promise((reject,resolve)=>{
//     console.log("Hello Shaswati!");
// })

// let promise=new Promise((resolve,reject)=>{
//     console.log("Hello shaswati!");
//     resolve("Shaswati&Vishnu");
// })

// let promise=new Promise((resolve,reject)=>{
//     console.log("I am promise");
//     reject("some error");
// })

// let promise=new Promise((resolve,reject)=>{
//     console.log("I am promise");
//     reject("123");
// })

// let promise=new Promise((resolve,reject)=>{
//     console.log("I am promise");
//     reject(123);
// })
// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             if(getNextData){
//                 getNextData();
//             }
//         },5000)
//     })
// }

// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             if(getNextData){
//                 getNextData();
//             }
//         },6000);
//     })
// }

// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//             if(getNextData){
//                 getNextData();
//             }
//         },6000);
//     })
// }

// function getData(dataID,getNextData){
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             if(getNextData){
//                 getNextData();
//             }
//         },5000);
//     })
// }

// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             reject("error");
//         },6000);
//     })
// }

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am promise");
//         resolve("success");
//     })
// }
// let promise=getPromise();
// promise.then(()=>{
//     console.log("promise fullfilled");
// })

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am promise");
//         reject("error");
//     })
// }
// let promise=getPromise();
// promise.catch(()=>{
//     console.log("Promise rejected");
// })

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am promise");
//         reject("error");
//     })
// }
// let promise=getPromise();
// promise.then(()=>{
//     console.log("promise fullfilled");
// })

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am promise");
//         reject("error");
//     })
// }
// let promise=getPromise();
// promise.then(()=>{
//     console.log("promise fullfilled");
// })
// promise.catch(()=>{
//     console.log("rejected");
// })

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am promise");
//         resolve("success");
//     })
// }
// let promise=getPromise();
// promise.then((res)=>{
//     console.log("promise fullfilled",res);
// })
// promise.catch(()=>{
//     console.log("rejected",err)
// })

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am promise");
//         reject("Network error");
//     })
// }
// let promise=getPromise();
// promise.then((res)=>{
//     console.log("promise fullfilled",res);
// })
// promise.catch((err)=>{
//     console.log("rejected",err);
// })

// function asyncFunc(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data1");
//             resolve("success");
//         },3000);
//     })
// }
// console.log("fetching data1");
// let p1=asyncFunc();
// p1.then((res)=>{
//     console.log(res);
// })

// function ascynFunc(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data");
//             resolve("success");
//         },3000);
//     })
// }
// console.log("fetching data1");
// let p1=ascynFunc();
// p1.then((res)=>{
//     console.log(res)
// })

// function asyncFunc1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data1");
//             resolve("success");
//         },3000);
//     })
// }
// console.log("fetching data1");
// let p1=asyncFunc1();
// p1.then((res)=>{
//     console.log(res);
// })
// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data2");
//             resolve("success")
//         },3000);
//     })
// }
// console.log("fetching data2");
// let p2=asyncFunc2();
// p2.then((res)=>{
//     console.log(res);
// })

// function asyncFunc1(){
//     return new Promise((reslove,reject)=>{
//         setTimeout(()=>{
//             console.log("some data1");
//             reslove("success")
//         },3000)
//     })
// }
// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data2");
//             resolve("success");
//         },3000);
//     })
// }
// console.log("fetching data1");
// let p1=asyncFunc1();
// p1.then((res)=>{
//     console.log(res);
// console.log("fetching data2");
// let p2=asyncFunc2();
// p2.then((res)=>{
//     console.log(res);
// })
// })

// function asyncFunc1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data1");
//             resolve("success");
//         },3000);
//     })
// }
// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some data2");
//             resolve("success");
//         },3000);
//     })
// }
// console.log("fetching data1...");
// asyncFunc1().then((res)=>{
//     console.log(res);
//     console.log("fetching data2...")
//     asyncFunc2().then((res)=>{
//         console.log(res);
//     })
// })

// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success")
//             if(getNextData){
//                 getNextData();
//             }
//         },3000);
//     })
// }
// let p1=getData(1);
// p1.then((res)=>{
//     console.log(res);
// })

// function getData(dataID,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//             },6000);
//     })
// }
// getData(1).then((res)=>{
//     console.log(res);
// })

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//         },6000);
//     })
// }
// getData(1).then((res)=>{
//     console.log(res);
// })
// getData(2).then((res)=>{
//     console.log(res)
// })

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success")
//         },6000);
//     })
// }
// getData(1).then((res)=>{
//     return getData(2)
// })
// .then((res)=>{
//     console.log(res);
// })

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//         },6000)
//     })
// }
// getData(1).then((res)=>{
//     return getData(2)
// })
// .then((res)=>{
//     return getData(3)
// })
// .then((res)=>{
//     console.log(res);
// })

// function getData(dataID){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//         },6000);
//     })
// }
// console.log("getting data1...")
// getData(1).then((res)=>{
//     console.log("getting data2...")
//     return getData(2)
// })
// .then((res)=>{
//     console.log("getting data3...");
//     return getData(3)
// })
// .then((res)=>{
//     console.log(res);
// })

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//         },6000);
//     })
// }
// console.log("getting data1...");
// getData(1).then((res)=>{
//     console.log("getting data2...");
//     return getData(2);
// })
// .then((res)=>{
//     console.log("getting data3...");
//     return getData(3);
// })
// .then((res)=>{
//     console.log(res);
// })
// getData(1,()=>{
//     console.log("getting data1...");
//     getData(2,()=>{
//         console.log("getting data2...");
//         getData(3,()=>{
//             console.log("getting data3...")
//             getData(4);
//         })
//     })
// })

// function Shaswati(){
//     console.log("Shaswati")
// }

// async function Shaswati(){
//     console.log("Shaswati");
// }
// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID)
//             resolve("success");
//         },5000)
//     })
// }

// function api(){
//     return new Promise((resolve, reject)=>{
//         setTimeout((res)=>{
//             console.log("weather data");
//             resolve("success");
//         })
//     })
// }

// await api();

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//         },6000);
//     })
// }

// function api(){
//     return new Promise((reslove,reject)=>{
//         setTimeout((res)=>{
//             console.log("weather data");
//             reslove("success");
//         },6000);
//     })
// }

// async function getweatherdata(){
//     await api();
// }
// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",data);
//             resolve("success");
//         },5000);
//     })
// }

// function api(){
//     return new Promise((reslove,reject)=>{
//         setTimeout((res)=>{
//             console.log("weather data");
//             reslove("success");
//         },6000);
//     })
// }
// async function getweatherdata(){
//     await api();
//     await api();
// }
// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//         },6000);
//     })
// }

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//         },6000);
//     })
// }
// async function getAllData(){
//     console.log("getting data1...");
//     await getData(1);
//     console.log("getting data2...");
//     await getData(2);
//     console.log("getting data3...");
//     await getData(3);
//     console.log("getting data4...");
//     await getData(4);
//     console.log("getting data5...");
//     await getData(5);
//     console.log("getting data6...");
//     await getData(6);
// }

// function getData(dataID){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataID);
//             resolve("success");
//         },6000);
//     })
// }
// (async function getAllData(){
//     console.log("getting data1...");
//     await getData(1);
//     console.log("getting data2...");
//     await getData(2);
//     console.log("getting data3...");
//     await getData(3);
//     console.log("getting data4...");
//     await getData(4);
//     console.log("getting data5...");
//     await getData(5);
// })();