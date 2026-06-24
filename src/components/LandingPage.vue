<script setup>

</script>

<template>
    <v-container max-width="100%">
        <v-row>
            <v-col>
                <v-carousel cycle>
                    <v-carousel-item src="/Carousel1.jpeg" contain height="100%">

                    </v-carousel-item>

                    <v-carousel-item src="/Carousel2.jpeg" contain height="100%">

                    </v-carousel-item>

                    <v-carousel-item src="/Carousel3.jpeg" cover>

                    </v-carousel-item>

                    <v-carousel-item src="/carousel4.jpg" cover>

                    </v-carousel-item>

                    
                </v-carousel>
            </v-col>
        </v-row>
    </v-container>

<!-- About us-->
 <v-container class="bg-secondary" max-width="100%">
    <v-row>
        <v-col class="text-centre">
            <div class="text-display-medium mb-12">
                Welcome to READ 
            </div>

            <div class="text-title-large font-weight-light text-medium-emphasis mb-8  ">
                Welcome to READ, a digital sanctuary built for those who believe in the magic of turning pages. Whether you are hunting for your next gripping thriller, a cozy memoir, or a beautifully bound classic, we curate our shelves to inspire, educate, and transport you. Here, every book has a home, and every reader has a place.
            </div>

             <div class="text-title-large font-weight-light text-medium-emphasis mb-8 ">
                Dive into our curated collections, explore our latest bestsellers, or join our community of book lovers today. The perfect escape is just a click away. Start browsing our virtual aisles below and let your next great adventure begin.
            </div>
        </v-col>
    </v-row>
 </v-container>

 <!-- Our Bestsellers -->
  <v-container max-width="100%">
    <v-row>
    <v-col md="3">
        <v-card>
            <v-img src="/Book1.jpeg" cover> </v-img>

                <v-card-title>
                    example text
                </v-card-title>

                <v-card-subtitle>
                    example subtitle
                </v-card-subtitle>

                <v-btn to="/cart" >Add to cart
                </v-btn>
            
           
        </v-card>
    </v-col>
    
    <v-col md="3">
        <v-card>
            <v-img src="/Book2.jpeg" cover> </v-img>
                <v-card-title>
                    example text
                </v-card-title>

                <v-card-subtitle>
                    example subtitle
                </v-card-subtitle>

                <v-btn to="/cart" >Add to cart
                </v-btn>
            
           
        </v-card>
    </v-col>

    <v-col md="3">
        <v-card>
            <v-img
                src="/Book3.jpeg" cover> </v-img>
                <v-card-title>
                    example text
                </v-card-title>

                <v-card-subtitle>
                    example subtitle
                </v-card-subtitle>

                <v-btn to="/cart" >Add to cart
                </v-btn>
            
            
        </v-card>
    </v-col>

    <v-col md="3">
        <v-card>
            <v-img
                src="Book4.jpeg" cover> </v-img>
                <v-card-title>
                    example text
                </v-card-title>

                <v-card-subtitle>
                    example subtitle
                </v-card-subtitle>

                <v-btn to="/cart" >Add to cart
                </v-btn>
            
        </v-card>
    </v-col>

    </v-row>
  </v-container>

 <!-- Footer -->
  <v-container background="primary" max-width="100%" >
    <v-row>
        <v-col>
            <div align="center">
                <router-link to="/">
                    <v-img src="/logo.png" width="50%" height="50%" ></v-img>
                </router-link>

                <p> Copyright Soma Online Book Store &copy; 2026</p>
            </div>
        </v-col>
        <v-col md="4" >
            <div class="text-center">
                <p>Follow us on:</p>
                <v-icon icon="mdi-instagram"></v-icon>
                <v-icon icon="mdi-twitter"></v-icon>
                <v-icon icon="mdi-facebook"></v-icon>
            </div>
        </v-col>
        <v-col md="4">
            <div class="text-center">
                <p> Contact Us:</p>
                <p>Email: info@somaonline.com</p>
                <p>Phone: 254712345789</p>
            </div>
        </v-col>
    </v-row>
  </v-container>
</template>