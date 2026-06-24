<script setup>
import {useAuth}  from '../services/auth'
import { useRouter } from "vue-router";

const router = useRouter();
const { logout } = useAuth()
const isAuthenticated = localStorage.getItem('isAuthenticated')
const user = JSON.parse(localStorage.getItem('user'))

let letter = ''
if(user){
    // letter = user.firstname[0]
    // Change line 12 to:
letter = user.firstname?.[0] || ''
}

function logOut(){
    logout()
    router.push('/').then(() => {
        router.go(0)
    });
}
</script>

<template>
    <v-app-bar color="Black">
        <v-app-bar-title>

        <router-link to="/">
            <v-img src="/logo.png" width="12%" height="50px"></v-img>
        </router-link>

        </v-app-bar-title>
        <v-btn to="/">Home</v-btn>
        <v-btn to="/admin">Admin</v-btn>
        <v-btn to="/books">Books</v-btn> 
        <v-btn to="/cart">Cart</v-btn>
        <v-btn to="/library">Library</v-btn>
        <v-btn to="/wish_list">Wishlist</v-btn>
        <!-- <v-btn to="/profile" v-if="isAuthenticated">Profile </v-btn> -->
        <v-btn icon="mdi-account" v-if="isAuthenticated" variant="tonal">{{letter}}
            <v-menu activator="parent">
                <v-list>
                    <v-list-item>
                        <v-btn color="primary" to="/profile">Profile</v-btn>                        
                    </v-list-item>
                    <v-list-item>
                        <v-btn color="primary" @click="()=> { logOut()}">Logout</v-btn>                        
                    </v-list-item>
                </v-list>
            </v-menu>
        </v-btn>
        <v-btn to="Login"v-else>Login</v-btn>
    </v-app-bar>
</template>