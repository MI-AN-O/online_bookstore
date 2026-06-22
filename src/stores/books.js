import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useBooksStore = defineStore('books',  {
   state: () => {
      const books ={
          0:{
              Image:"/Book1.jpeg",
              name:"Art of War",
              price:1800,
              description:"abcd",
              author: "Chinua Achebe",
              long_description: "",
              genre:"",
              rating:"5"
      
          },
          
          1:{
              Image:"/Book2.jpeg",
              name:"Art of War",
              price:1800,
              description:"abcd",
              author: "Chinua Achebe",
              long_description: "",
              genre:"",
              rating:"5"
      
          },
      
          2:{
              Image:"/Book3.jpeg",
              name:"Art of War",
              price:1800,
              description:"abcd",
              author: "Chinua Achebe",
              long_description: "",
              genre:"",
              rating:"5"
      
          },
      
          3:{
              Image:"/Book4.jpeg",
              name:"Art of War",
              price:1800,
              description:"abcd",
              author: "Chinua Achebe",
              long_description: "",
              genre:"",
              rating:"5"
      
          }
      }
       const selectedBook = ref(null)

       return{
           books,
           selectedBook
       }
   },
   actions:{
       updateSelectedBook (payload) {
           this.selectedBook = payload
       },
   },
   persist: true,
})