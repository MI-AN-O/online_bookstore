<script setup>

</script>

<template>
    <v-app-bar color="light-blue-darken-4">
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
        <v-btn to="/profile">Profile</v-btn>
        <v-btn to="/wish_list">Wishlist</v-btn>
    </v-app-bar>
</template>