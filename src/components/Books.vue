<script setup>
import {ref} from 'vue'
import { useBooksStore } from '../stores/books'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart';

const router = useRouter()
const booksStore = useBooksStore()
const books= booksStore.books

function view(book){
   booksStore.updateSelectedBook(book) // keep track of the selected item
    router.push('/view_book')
}

//cart
const cartStore = useCartStore()
const quantity = ref(1)
function buy(book){
    book.quantity = quantity.value
    cartStore.updateCart(book)
}
</script>

<template>
    <v-container>
        <v-row>
            <v-col>
                <div class="text-display-medium mb-12 text-center">
                    Browse Books 
                </div>
            </v-col>
        </v-row>
        <v-row>
            <v-col v-for="book in books">

                <v-card>
            <v-img
                :src="book.Image" cover> </v-img>
                <v-card-title>{{ book.name }}</v-card-title>
                <v-card-subtitle>{{ book.price }}</v-card-subtitle>
                <v-card-text>{{ book.description }}</v-card-text>
                <v-card-text>By:{{ book.author }}</v-card-text>
                <v-card-actions>
                <v-btn color="primary" variant="elevated" @click="buy" ></v-btn>
                <v-btn to="/view_book" color="primary" variant="elevated" @click="view(book)">View Book</v-btn>
            </v-card-actions>
        
        </v-card>
            </v-col>
        </v-row>

    </v-container>
</template>