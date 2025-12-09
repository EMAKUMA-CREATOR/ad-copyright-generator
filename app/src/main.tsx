import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// firebase-lucid removed to fix production error
// import { db as lucidDb } from "firebase-lucid"
// import Product from './models/Product.ts'
import { db as firestoreDb } from "./services/firebase"
import { collection, addDoc } from "firebase/firestore"
// import Order from './models/Order.ts'
// import User from './models/User.ts'

// lucidDb.initialize removed to fix production error
// lucidDb.initialize({
//   apiKey: "AIzaSyCZJk7nXdjLtuDAuqg5y8MpUrbeh9tVo",
//   authDomain: "coursetest-3b114.firebaseapp.com",
//   projectId: "coursetest-3b114",
//   storageBucket: "coursetest-3b114.firebasestorage.app",
//   messagingSenderId: "748407099144",
//   appId: "1:748407099144:web:a187608a5987df0d6126bd",
// })

// Test firebase-lucid
// console.log(
//   await Product.create({
//     name: "Product A",
//     content: "This is product A",
//     description: "Detailed description of product A",
//     price: 99.99,
//     status: true,
//     tags: ["electronics", "gadget"],
//   })
// )



// 註冊
// await auth.register({
//   email: "lu7766@example.com",
//   password: "qqqwww",
//   displayName: "Jac", // 可選
// })
// // 登入
// await auth.login({
//   email: "lu7766@example.com",
//   password: "qqqwww",
// })
// await Product.query().where("price", ">", 50).delete()
// console.log(
//   await Product.create({
//     name: "Product BBB",
//     content: "This is product B",
//     description: "Detailed description of product B",
//     price: 99.99,
//     status: true,
//     tags: ["electronics", "gadget"],
//   })
// )
// const user = await User.create({
//   name: "Jac",
// })

console.log("App starting...")
  ; (async () => {
    try {
      // const products = await Product.query().get()
      // const user = auth.user()
      // await Order.create({
      //   buyer_id: user!.id,
      //   product_ids: products.map((p) => p.id!),
      // })

      // Test standard SDK
      try {
        const docRef = await addDoc(collection(firestoreDb, "test_collection"), {
          test: "data",
          timestamp: new Date()
        });
        console.log("Standard SDK - Document written with ID: ", docRef.id);
      } catch (e) {
        console.error("Standard SDK - Error adding document: ", e);
      }
      // console.log(await User.query().preload("orders").get())
      // console.log(await Order.query().preload("buyer").get())
    } catch (err) {
      console.error("Async initialization failed:", err);
    }
  })()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
