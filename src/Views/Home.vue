<template>
  <div class="min-h-screen bg-gray-100 flex flex-col">
    <!-- Header -->
    <header class="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 class="text-2xl font-bold">Programming Hub</h1>
      <button
        @click="logout"
        class="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
      >
        Logout
      </button>
    </header>

    <!-- Hero Section -->
    <section class="bg-white py-12">
      <div class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475"
          alt="Programming"
          class="w-full md:w-1/2 rounded-2xl shadow-lg object-cover"
        />

        <div class="text-center md:text-left">
          <h2 class="text-3xl font-bold text-gray-800 mb-4">
            Welcome, {{ Auth?.currentUser?.email}} 👋
          </h2>
          <p class="text-gray-600 text-lg">
            Learn, build, and grow your programming skills with us.
          </p>
        </div>
      </div>
    </section>

    <!-- Cards Section -->
    <main class="flex-1 py-12">
      <div class="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Card 1 -->
        <div class="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Web Development</h3>
          <p class="text-gray-600">
            Learn HTML, CSS, JavaScript, Vue, and modern frontend tools.
          </p>
        </div>

        <!-- Card 2 -->
        <div class="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Backend Programming</h3>
          <p class="text-gray-600">
            Build APIs using Node.js, databases, and server-side logic.
          </p>
        </div>

        <!-- Card 3 -->
        <div class="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Problem Solving</h3>
          <p class="text-gray-600">
            Improve your logic with algorithms and data structures.
          </p>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-gray-300 text-center py-4">
      © 2026 Programming Hub
    </footer>
  </div>
</template>





<script setup>

import { useRouter } from 'vue-router';
import  {Auth}  from '@/firebase/config'
   


 const router = useRouter();
 const logout = () =>{
    localStorage.removeItem('user_token');
    localStorage.removeItem('user_data');
    router.push('/login')
 }



</script>

<style scoped>

</style>