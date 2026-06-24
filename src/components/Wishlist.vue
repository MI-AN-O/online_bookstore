<script setup>
import { useCartStore } from '../stores/cart';
const cart = useCartStore().cart

</script>

<template>
    
    <v-container>
          <div v-if="cart.length == 0" class="mt-12">
              <v-card color="secondary">
                  <div class="text-display-small mb-12 mt-12 text-center">
                      Your wishlist is empty
                  </div>
                  <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn to="/books" variant="elevated">Browse Books</v-btn>
                      <v-spacer></v-spacer>
                  </v-card-actions>
              </v-card>
          </div>
          </v-container>
</template>